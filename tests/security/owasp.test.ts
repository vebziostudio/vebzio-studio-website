import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { createAppServer } from '../../server/src/app.js';
import { loadConfig } from '../../server/src/config/env.js';
import { UserRepository } from '../../server/src/repositories/userRepository.js';
import { escapeHtml } from '../../src/utils/dom.js';

function extractCookies(setCookieHeaders: string[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const raw of setCookieHeaders) {
    const first = raw.split(';')[0] ?? '';
    const idx = first.indexOf('=');
    if (idx > 0) {
      out[first.slice(0, idx).trim()] = decodeURIComponent(first.slice(idx + 1).trim());
    }
  }
  return out;
}

test('Production config rejects default or weak secrets on startup', () => {
  assert.throws(() => {
    loadConfig({
      NODE_ENV: 'production',
      JWT_SECRET: 'dev_only_jwt_secret_replace_with_32_plus_random_bytes_in_prod'
    });
  }, /Security boot check failed/);
});

test('OWASP Top 10 security boundaries: SQLi, XSS, CSRF, CORS, Rate Limit, Lockout, Headers, Payload Size', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vebzio-sec-'));
  const dbPath = path.join(tmpDir, 'sec.sqlite');
  const config = loadConfig({
    ...process.env,
    NODE_ENV: 'test',
    PORT: '0',
    SQLITE_DB_PATH: dbPath,
    RATE_LIMIT_MAX_AUTH: '8',
    RATE_LIMIT_MAX_PUBLIC: '25'
  });

  const bundle = createAppServer(config);
  await new Promise<void>((resolve) => bundle.server.listen(0, '127.0.0.1', resolve));
  const addr = bundle.server.address();
  const baseUrl = `http://127.0.0.1:${typeof addr === 'object' && addr ? addr.port : 0}`;

  try {
    // 1. Security Headers & Non-Leaky Error Handling
    const health = await fetch(`${baseUrl}/api/v1/health`);
    assert.equal(health.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(health.headers.get('x-frame-options'), 'DENY');
    assert.equal(health.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
    assert.ok(health.headers.get('content-security-policy')?.includes("default-src 'none'"));

    const malformedRes = await fetch(`${baseUrl}/api/v1/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{bad-json'
    });
    assert.equal(malformedRes.status, 400);
    const malformedBody = await malformedRes.text();
    assert.equal(malformedBody.includes('SyntaxError'), false);

    // 2. CORS Strict Origin Allowlist
    const evilCors = await fetch(`${baseUrl}/api/v1/enquiries`, {
      method: 'OPTIONS',
      headers: { Origin: 'https://evil-attacker.example' }
    });
    assert.equal(evilCors.status, 403);
    assert.equal(evilCors.headers.get('access-control-allow-origin'), null);

    const allowedCors = await fetch(`${baseUrl}/api/v1/enquiries`, {
      method: 'OPTIONS',
      headers: { Origin: 'https://vebziostudio.me' }
    });
    assert.equal(allowedCors.status, 204);
    assert.equal(allowedCors.headers.get('access-control-allow-origin'), 'https://vebziostudio.me');

    // 3. Oversized Payload Rejection (>64KB)
    const hugeBody = JSON.stringify({ projectBrief: 'A'.repeat(70_000) });
    const hugeRes = await fetch(`${baseUrl}/api/v1/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: hugeBody
    });
    assert.equal(hugeRes.status, 413);

    // 4. Honeypot Bot Trap Rejection
    const botRes = await fetch(`${baseUrl}/api/v1/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Spam Bot',
        email: 'bot@spam.example',
        phone: '+91 98220 12345',
        city: 'Mumbai',
        solutionType: 'Static Website',
        budgetRange: 'Under ₹25,000',
        projectBrief: 'Automated SEO spam message attempting link injection.',
        consentAccepted: true,
        websiteUrl: 'https://spam-link.example'
      })
    });
    assert.equal(botRes.status, 400);

    // 5. XSS Escaping Utility + Parameterized SQLi Resilience
    const xssPayload = `<script>alert("xss")</script><img src=x onerror=alert(1)>`;
    const escaped = escapeHtml(xssPayload);
    assert.equal(escaped.includes('<script>'), false);
    assert.ok(escaped.includes('&lt;script&gt;'));

    // Register Admin and login
    await fetch(`${baseUrl}/api/v1/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Security Admin',
        email: 'secadmin@vebziostudio.me',
        password: 'SecAdminPass#2026'
      })
    });
    const repo = new UserRepository(bundle.db.db);
    const adminUser = repo.findByEmail('secadmin@vebziostudio.me')!;
    repo.updateRole(adminUser.id, 'ADMIN');

    const loginAdmin = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'secadmin@vebziostudio.me', password: 'SecAdminPass#2026' })
    });
    const adminJar = extractCookies(loginAdmin.headers.getSetCookie());

    // SQL injection string in search query does not break DB or dump table
    const sqliQuery = encodeURIComponent(`' OR '1'='1'; DROP TABLE enquiries; --`);
    const sqliRes = await fetch(`${baseUrl}/api/v1/enquiries?q=${sqliQuery}`, {
      headers: { Cookie: `vebzio_access=${encodeURIComponent(adminJar.vebzio_access!)}` }
    });
    assert.equal(sqliRes.status, 200);
    const sqliData = (await sqliRes.json()) as { data: { items: unknown[] } };
    assert.equal(sqliData.data.items.length, 0);

    // 6. CSRF Protection blocks state-changing cookie requests without valid X-CSRF-Token or Origin
    const noCsrfLogout = await fetch(`${baseUrl}/api/v1/auth/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: `vebzio_access=${encodeURIComponent(adminJar.vebzio_access!)}; vebzio_csrf=${encodeURIComponent(adminJar.vebzio_csrf!)}`
      },
      body: '{}'
    });
    assert.equal(noCsrfLogout.status, 403);

    const badOriginLogout = await fetch(`${baseUrl}/api/v1/auth/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://evil-csrf.example',
        Cookie: `vebzio_access=${encodeURIComponent(adminJar.vebzio_access!)}; vebzio_csrf=${encodeURIComponent(adminJar.vebzio_csrf!)}`,
        'X-CSRF-Token': adminJar.vebzio_csrf!
      },
      body: '{}'
    });
    assert.equal(badOriginLogout.status, 403);

    // 7. Brute-force Account Lockout & Rate Limiting
    bundle.rateLimiter.reset();
    await fetch(`${baseUrl}/api/v1/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Lock Target',
        email: 'locktarget@example.in',
        password: 'TargetPass#2026'
      })
    });

    for (let i = 0; i < 4; i++) {
      const failRes = await fetch(`${baseUrl}/api/v1/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'locktarget@example.in', password: 'WrongPassword#1' })
      });
      assert.equal(failRes.status, 401);
    }

    const lockRes = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'locktarget@example.in', password: 'WrongPassword#1' })
    });
    assert.equal(lockRes.status, 423);

    // Rate limit hits 429 after 8 auth requests in window
    let hit429 = false;
    for (let i = 0; i < 6; i++) {
      const rlRes = await fetch(`${baseUrl}/api/v1/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'nobody@example.in' })
      });
      if (rlRes.status === 429) {
        hit429 = true;
        assert.ok(rlRes.headers.get('retry-after'));
        break;
      }
    }
    assert.equal(hit429, true);
  } finally {
    await bundle.close();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

