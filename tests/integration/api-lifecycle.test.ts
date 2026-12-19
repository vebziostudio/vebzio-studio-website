import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import test from 'node:test';
import { createAppServer } from '../../server/src/app.js';
import { loadConfig } from '../../server/src/config/env.js';
import { UserRepository } from '../../server/src/repositories/userRepository.js';
import { computeHmacSha256 } from '../../server/src/utils/crypto.js';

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

function cookieHeader(jar: Record<string, string>): string {
  return Object.entries(jar)
    .filter(([, v]) => Boolean(v))
    .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
    .join('; ');
}

test('Full API lifecycle: Auth, Refresh Rotation, RBAC, Enquiries Pagination, Webhooks, Account Deletion & Backup/Restore', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vebzio-int-'));
  const dbPath = path.join(tmpDir, 'test.sqlite');
  const config = loadConfig({
    ...process.env,
    NODE_ENV: 'test',
    PORT: '0',
    SQLITE_DB_PATH: dbPath,
    RETURN_DEV_RESET_TOKEN: 'true',
    RATE_LIMIT_MAX_AUTH: '100',
    RATE_LIMIT_MAX_PUBLIC: '200'
  });

  const bundle = createAppServer(config);
  await new Promise<void>((resolve) => bundle.server.listen(0, '127.0.0.1', resolve));
  const addr = bundle.server.address();
  const baseUrl = `http://127.0.0.1:${typeof addr === 'object' && addr ? addr.port : 0}`;

  try {
    // 1. Health endpoint
    const healthRes = await fetch(`${baseUrl}/api/v1/health`);
    assert.equal(healthRes.status, 200);
    const healthJson = (await healthRes.json()) as { ok: boolean; data: { database: string } };
    assert.equal(healthJson.ok, true);
    assert.equal(healthJson.data.database, 'ok');

    // 2. Register standard USER and promote an ADMIN & MANAGER directly in repo for RBAC verification
    const regUser = await fetch(`${baseUrl}/api/v1/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Client User',
        email: 'client@pune.in',
        password: 'ClientPass#2026'
      })
    });
    assert.equal(regUser.status, 201);

    const regAdmin = await fetch(`${baseUrl}/api/v1/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Studio Admin',
        email: 'admin@vebziostudio.me',
        password: 'AdminPass#2026'
      })
    });
    assert.equal(regAdmin.status, 201);
    const adminBody = (await regAdmin.json()) as { data: { user: { id: string } } };

    const regMgr = await fetch(`${baseUrl}/api/v1/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Delivery Manager',
        email: 'manager@vebziostudio.me',
        password: 'ManagerPass#2026'
      })
    });
    assert.equal(regMgr.status, 201);
    const mgrBody = (await regMgr.json()) as { data: { user: { id: string } } };

    const userRepo = new UserRepository(bundle.db.db);
    userRepo.updateRole(adminBody.data.user.id, 'ADMIN');
    userRepo.updateRole(mgrBody.data.user.id, 'MANAGER');

    // 3. Client login + Refresh Rotation + Replay Detection
    const loginClient = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'client@pune.in', password: 'ClientPass#2026' })
    });
    assert.equal(loginClient.status, 200);
    const clientCookies = extractCookies(loginClient.headers.getSetCookie());
    assert.ok(clientCookies.vebzio_access);
    assert.ok(clientCookies.vebzio_refresh);
    assert.ok(clientCookies.vebzio_csrf);

    const oldRefreshJar = { ...clientCookies };

    // Valid refresh
    const refreshRes = await fetch(`${baseUrl}/api/v1/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookieHeader(clientCookies),
        'X-CSRF-Token': clientCookies.vebzio_csrf!
      },
      body: JSON.stringify({})
    });
    assert.equal(refreshRes.status, 200);
    const rotatedCookies = extractCookies(refreshRes.headers.getSetCookie());
    assert.notEqual(rotatedCookies.vebzio_refresh, oldRefreshJar.vebzio_refresh);

    // Replay of old refresh token must fail AND revoke the entire session family
    const replayRes = await fetch(`${baseUrl}/api/v1/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookieHeader(oldRefreshJar),
        'X-CSRF-Token': oldRefreshJar.vebzio_csrf!
      },
      body: JSON.stringify({})
    });
    assert.equal(replayRes.status, 401);

    const meAfterFamilyRevoke = await fetch(`${baseUrl}/api/v1/auth/me`, {
      headers: { Cookie: cookieHeader(rotatedCookies) }
    });
    assert.equal(meAfterFamilyRevoke.status, 401);

    // Re-login Client for subsequent tests
    const reloginClient = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'client@pune.in', password: 'ClientPass#2026' })
    });
    const clientJar = extractCookies(reloginClient.headers.getSetCookie());

    // 4. Password recovery flow
    const forgotRes = await fetch(`${baseUrl}/api/v1/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'client@pune.in' })
    });
    assert.equal(forgotRes.status, 200);
    const forgotJson = (await forgotRes.json()) as { data: { devResetToken: string } };
    assert.ok(forgotJson.data.devResetToken);

    const resetRes = await fetch(`${baseUrl}/api/v1/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        token: forgotJson.data.devResetToken,
        newPassword: 'ClientNewPass#2026'
      })
    });
    assert.equal(resetRes.status, 200);

    // Login with new password
    const newLoginRes = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'client@pune.in', password: 'ClientNewPass#2026' })
    });
    assert.equal(newLoginRes.status, 200);
    const activeClientJar = extractCookies(newLoginRes.headers.getSetCookie());

    // 5. Public & Authenticated Enquiries + Idempotency + Pagination
    const cities = ['Kolhapur', 'Pune', 'Mumbai'] as const;
    for (let i = 0; i < 4; i++) {
      const enqRes = await fetch(`${baseUrl}/api/v1/enquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': `idem-key-${i}`,
          ...(i === 0
            ? {
                Cookie: cookieHeader(activeClientJar),
                'X-CSRF-Token': activeClientJar.vebzio_csrf!
              }
            : {})
        },
        body: JSON.stringify({
          fullName: `Founder ${i}`,
          email: `founder${i}@example.in`,
          phone: `+91 98220 0000${i}`,
          companyName: `MH Ventures ${i}`,
          city: cities[i % cities.length],
          solutionType: i % 2 === 0 ? 'Custom Software' : 'Web Application',
          budgetRange: '₹75,000 – ₹2,00,000',
          projectBrief: 'Building scalable custom web software and automated analytics portal.',
          consentAccepted: true
        })
      });
      assert.equal(enqRes.status, 201);
    }

    // Idempotent replay with same key returns 200 and replayed: true
    const replayEnq = await fetch(`${baseUrl}/api/v1/enquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': 'idem-key-1'
      },
      body: JSON.stringify({
        fullName: 'Founder 1',
        email: 'founder1@example.in',
        phone: '+91 98220 00001',
        companyName: 'MH Ventures 1',
        city: 'Pune',
        solutionType: 'Web Application',
        budgetRange: '₹75,000 – ₹2,00,000',
        projectBrief: 'Building scalable custom web software and automated analytics portal.',
        consentAccepted: true
      })
    });
    assert.equal(replayEnq.status, 200);
    const replayEnqJson = (await replayEnq.json()) as { data: { replayed: boolean } };
    assert.equal(replayEnqJson.data.replayed, true);

    // RBAC Check: USER cannot list all enquiries
    const userListEnq = await fetch(`${baseUrl}/api/v1/enquiries`, {
      headers: { Cookie: cookieHeader(activeClientJar) }
    });
    assert.equal(userListEnq.status, 403);

    // Login MANAGER & ADMIN
    const loginMgr = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'manager@vebziostudio.me', password: 'ManagerPass#2026' })
    });
    const mgrJar = extractCookies(loginMgr.headers.getSetCookie());

    const loginAdmin = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@vebziostudio.me', password: 'AdminPass#2026' })
    });
    const adminJar = extractCookies(loginAdmin.headers.getSetCookie());

    // MANAGER can list with pagination (limit=2 -> nextCursor -> page 2)
    const page1 = await fetch(`${baseUrl}/api/v1/enquiries?limit=2`, {
      headers: { Cookie: cookieHeader(mgrJar) }
    });
    assert.equal(page1.status, 200);
    const page1Json = (await page1.json()) as {
      data: { items: Array<{ id: string }>; nextCursor: string | null; totalCount: number };
    };
    assert.equal(page1Json.data.items.length, 2);
    assert.equal(page1Json.data.totalCount, 4);
    assert.ok(page1Json.data.nextCursor);

    const page2 = await fetch(
      `${baseUrl}/api/v1/enquiries?limit=2&cursor=${encodeURIComponent(page1Json.data.nextCursor!)}`,
      { headers: { Cookie: cookieHeader(mgrJar) } }
    );
    const page2Json = (await page2.json()) as { data: { items: Array<{ id: string }> } };
    assert.equal(page2Json.data.items.length, 2);

    const targetEnqId = page1Json.data.items[0]!.id;

    // MANAGER can PATCH status & note, CANNOT DELETE or access /metrics
    const patchEnq = await fetch(`${baseUrl}/api/v1/enquiries/${targetEnqId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookieHeader(mgrJar),
        'X-CSRF-Token': mgrJar.vebzio_csrf!
      },
      body: JSON.stringify({ status: 'SCOPED', note: 'Architecture blueprint reviewed.' })
    });
    assert.equal(patchEnq.status, 200);

    const mgrDelete = await fetch(`${baseUrl}/api/v1/enquiries/${targetEnqId}`, {
      method: 'DELETE',
      headers: {
        Cookie: cookieHeader(mgrJar),
        'X-CSRF-Token': mgrJar.vebzio_csrf!
      }
    });
    assert.equal(mgrDelete.status, 403);

    const mgrMetrics = await fetch(`${baseUrl}/api/v1/metrics`, {
      headers: { Cookie: cookieHeader(mgrJar) }
    });
    assert.equal(mgrMetrics.status, 403);

    // ADMIN can read metrics & audit logs
    const adminMetrics = await fetch(`${baseUrl}/api/v1/metrics`, {
      headers: { Cookie: cookieHeader(adminJar) }
    });
    assert.equal(adminMetrics.status, 200);

    // 5B. Package-linked enquiry persistence & backend price integrity enforcement
    const tamperedPkgRes = await fetch(`${baseUrl}/api/v1/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Tamper Test',
        email: 'tamper@example.in',
        phone: '+91 98220 44556',
        city: 'Mumbai',
        solutionType: 'Web Application',
        budgetRange: '₹25,000 – ₹75,000',
        packageCategory: 'Application Development',
        packageName: 'Professional Application',
        packagePrice: '₹499',
        projectBrief: 'Should reject forged price for official package.',
        consentAccepted: true
      })
    });
    assert.equal(tamperedPkgRes.status, 400);

    const validPkgRes = await fetch(`${baseUrl}/api/v1/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Aarav Joshi',
        email: 'aarav@punecloud.in',
        phone: '+91 98220 55667',
        companyName: 'PuneCloud Systems',
        city: 'Pune',
        solutionType: 'Web Application',
        budgetRange: '₹25,000 – ₹75,000',
        packageCategory: 'Application Development',
        packageName: 'Professional Application',
        packagePrice: '₹29,999',
        projectBrief: 'Looking for role-based dashboards, REST API integration, and email alerts.',
        consentAccepted: true
      })
    });
    assert.equal(validPkgRes.status, 201);
    const validPkgJson = (await validPkgRes.json()) as {
      data: { enquiry: { packageCategory: string; packageName: string; packagePrice: string } };
    };
    assert.equal(validPkgJson.data.enquiry.packageCategory, 'Application Development');
    assert.equal(validPkgJson.data.enquiry.packageName, 'Professional Application');
    assert.equal(validPkgJson.data.enquiry.packagePrice, '₹29,999');

    // 6. Payment Verification & Webhook Security (HMAC + Replay + Idempotency)
    const invRes = await fetch(`${baseUrl}/api/v1/invoices`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookieHeader(adminJar),
        'X-CSRF-Token': adminJar.vebzio_csrf!
      },
      body: JSON.stringify({
        orderRef: 'ORD_VEBZIO_2026_01',
        amountPaise: 7500000,
        currency: 'INR'
      })
    });
    assert.equal(invRes.status, 201);

    // Tampered payment signature rejected
    const badVerify = await fetch(`${baseUrl}/api/v1/payments/verify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookieHeader(adminJar),
        'X-CSRF-Token': adminJar.vebzio_csrf!
      },
      body: JSON.stringify({
        orderRef: 'ORD_VEBZIO_2026_01',
        paymentId: 'pay_valid_1',
        signature: '00000000000000000000000000000000'
      })
    });
    assert.equal(badVerify.status, 400);

    // Webhook signed with timestamp + HMAC settles invoice and enforces idempotency
    const webhookBody = JSON.stringify({
      eventId: 'evt_rzp_001',
      eventType: 'payment.captured',
      orderRef: 'ORD_VEBZIO_2026_01',
      paymentId: 'pay_live_991',
      amountPaise: 7500000
    });
    const tsNow = String(Math.floor(Date.now() / 1000));
    const webhookSig = computeHmacSha256(`${tsNow}.${webhookBody}`, config.webhookSecret);

    const whOk = await fetch(`${baseUrl}/api/v1/webhooks/payment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Payment-Timestamp': tsNow,
        'X-Payment-Signature': webhookSig
      },
      body: webhookBody
    });
    assert.equal(whOk.status, 200);
    const whOkJson = (await whOk.json()) as { data: { status: string } };
    assert.equal(whOkJson.data.status, 'processed');

    // Duplicate webhook event returns duplicate cleanly without double processing
    const whDup = await fetch(`${baseUrl}/api/v1/webhooks/payment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Payment-Timestamp': tsNow,
        'X-Payment-Signature': webhookSig
      },
      body: webhookBody
    });
    assert.equal(whDup.status, 200);
    const whDupJson = (await whDup.json()) as { data: { status: string } };
    assert.equal(whDupJson.data.status, 'duplicate');

    // Stale webhook timestamp rejected
    const staleTs = String(Math.floor(Date.now() / 1000) - 900);
    const staleSig = computeHmacSha256(`${staleTs}.${webhookBody}`, config.webhookSecret);
    const whStale = await fetch(`${baseUrl}/api/v1/webhooks/payment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Payment-Timestamp': staleTs,
        'X-Payment-Signature': staleSig
      },
      body: webhookBody
    });
    assert.equal(whStale.status, 400);

    // 6B. Streamlined Enquiry Defaults + Industry/Timeline + Full CRM Status Pipeline
    const crmEnqRes = await fetch(`${baseUrl}/api/v1/enquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': 'crm-pipeline-test-key-1'
      },
      body: JSON.stringify({
        fullName: 'Siddharth Deshmukh',
        email: 'siddharth@puneclinics.in',
        phone: '+91 98225 44556',
        companyName: 'Sahyadri Health Hub',
        industry: 'Healthcare & Clinics',
        solutionType: 'Website Development',
        expectedTimeline: '1–2 months',
        projectBrief: 'Need a multi-doctor appointment booking website with automated WhatsApp reminders.',
        consentAccepted: true,
        websiteUrl: ''
      })
    });
    assert.equal(crmEnqRes.status, 201);
    const crmEnqJson = (await crmEnqRes.json()) as {
      data: {
        enquiry: {
          id: string;
          city: string;
          budgetRange: string;
          industry: string;
          expectedTimeline: string;
        };
      };
    };
    assert.equal(crmEnqJson.data.enquiry.city, 'PAN India / Global');
    assert.equal(crmEnqJson.data.enquiry.budgetRange, 'To be discussed');
    assert.equal(crmEnqJson.data.enquiry.industry, 'Healthcare & Clinics');
    assert.equal(crmEnqJson.data.enquiry.expectedTimeline, '1–2 months');

    const crmEnqId = crmEnqJson.data.enquiry.id;
    for (const nextStatus of ['CONTACTED', 'QUALIFIED', 'NEGOTIATION', 'LOST'] as const) {
      const stageRes = await fetch(`${baseUrl}/api/v1/enquiries/${crmEnqId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Cookie: cookieHeader(mgrJar),
          'X-CSRF-Token': mgrJar.vebzio_csrf!
        },
        body: JSON.stringify({ status: nextStatus, note: `CRM stage -> ${nextStatus}` })
      });
      assert.equal(stageRes.status, 200);
      const stageJson = (await stageRes.json()) as { data: { enquiry: { status: string } } };
      assert.equal(stageJson.data.enquiry.status, nextStatus);
    }

    const lostListRes = await fetch(`${baseUrl}/api/v1/enquiries?status=LOST`, {
      headers: { Cookie: cookieHeader(adminJar) }
    });
    assert.equal(lostListRes.status, 200);
    const lostListJson = (await lostListRes.json()) as {
      data: { items: Array<{ id: string; industry: string; expected_timeline: string }> };
    };
    const matchedLost = lostListJson.data.items.find((item) => item.id === crmEnqId);
    assert.ok(matchedLost);
    assert.equal(matchedLost?.industry, 'Healthcare & Clinics');
    assert.equal(matchedLost?.expected_timeline, '1–2 months');

    // 7. Account Deletion deletes user and anonymizes enquiry PII
    const delAccount = await fetch(`${baseUrl}/api/v1/account`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookieHeader(activeClientJar),
        'X-CSRF-Token': activeClientJar.vebzio_csrf!
      },
      body: JSON.stringify({ password: 'ClientNewPass#2026' })
    });
    assert.equal(delAccount.status, 200);

    // Confirm user can no longer access /auth/me
    const meAfterDel = await fetch(`${baseUrl}/api/v1/auth/me`, {
      headers: { Cookie: cookieHeader(activeClientJar) }
    });
    assert.equal(meAfterDel.status, 401);

    // Confirm DB backup & restore integrity round-trip
    const backupOut = execFileSync(process.execPath, ['scripts/backup-db.mjs'], {
      env: { ...process.env, SQLITE_DB_PATH: dbPath },
      encoding: 'utf8'
    });
    const backupMatch = backupOut.match(/Backup created:\s*(.+)/);
    assert.ok(backupMatch?.[1]);
    const backupFile = backupMatch[1].trim();
    const restoredPath = path.join(tmpDir, 'restored.sqlite');
    const restoreOut = execFileSync(
      process.execPath,
      ['scripts/restore-db.mjs', '--file', backupFile, '--target', restoredPath],
      { encoding: 'utf8' }
    );
    assert.ok(restoreOut.includes('Restored verified backup'));
    if (fs.existsSync(backupFile)) fs.unlinkSync(backupFile);
    if (fs.existsSync(`${backupFile}.sha256`)) fs.unlinkSync(`${backupFile}.sha256`);

    // Suppress unused variable warning for clientJar
    assert.ok(clientJar.vebzio_csrf);
  } finally {
    await bundle.close();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

