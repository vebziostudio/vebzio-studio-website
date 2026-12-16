# SECURITY ARCHITECTURE & THREAT MODEL — Vebzio Studio

## 1. Threat Model & OWASP Top 10 Mitigations

| Risk Category | Mitigation Implemented |
|---|---|
| **A01: Broken Access Control** | Default-deny RBAC (`requireAuth` + `requireRole`), server-side ownership checks on invoices/profile, CSRF double-submit token verification (`X-CSRF-Token` matching cookie + Origin/Referer validation), no client-trusted role fields. |
| **A02: Cryptographic Failures** | Password hashing via Node.js `crypto.scryptSync` (`N=16384, r=8, p=1`, 64-byte derived key, 16-byte random salt) or Argon2id, constant-time `timingSafeEqual` comparisons, SHA-256 hashing of stored refresh & reset tokens, HTTPS/TLS enforced in production, `Secure` + `HttpOnly` + `SameSite` cookies. |
| **A03: Injection (SQLi / XSS)** | 100% parameterized prepared SQL statements (`?` bindings), zero string concatenation in SQL; strict frontend DOM text rendering (`textContent` / escaped templates) + `Content-Security-Policy` disallowing inline unsafe scripts. |
| **A04: Insecure Design** | Rate limiting per IP + per route bucket (`auth`, `enquiries`, `webhooks`), brute-force account lockout (`5` failures → 15 min lock), honeypot spam filter, idempotency keys on enquiry & webhook endpoints. |
| **A05: Security Misconfiguration** | Strict environment variable validation on boot (`server/src/config/env.ts`), centralized error handler stripping stack traces in production, security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `HSTS` in prod), strict CORS allowlist. |
| **A06: Vulnerable Components** | Minimal runtime dependencies, `npm audit` executed in CI and local checks, lockfile pinned (`package-lock.json`). |
| **A07: Identification & Auth Failures** | Short-lived access tokens (`15m`), opaque rotated refresh tokens, refresh-reuse family revocation, strong password policy (>=10 chars, upper/lower/number/special), uniform forgot-password responses (no account enumeration). |
| **A08: Software & Data Integrity Failures** | Payment & webhook verification exclusively server-side using HMAC-SHA256 signatures, 5-minute timestamp replay window, and DB unique constraints for idempotency. |
| **A09: Security Logging & Monitoring Failures** | Structured JSON audit & request logs with automatic redaction of `password`, `token`, `authorization`, `cookie`, `secret`, `signature` keys. |
| **A10: SSRF** | Server makes zero arbitrary user-supplied URL fetches; optional webhook URLs come solely from validated server environment configuration. |

---

## 2. Secret Management & Environment Separation

- `.env` is strictly git-ignored (`.gitignore`).
- `.env.example` documents every variable with safe placeholder values (`CHANGE_ME_*`).
- Production secrets (`JWT_SECRET`, `COOKIE_SECRET`, `WEBHOOK_SECRET`, `PAYMENT_KEY_SECRET`) are injected via platform secret stores (GitHub Secrets / hosting provider env vars) and validated for minimum entropy (>= 32 bytes) on startup in production mode.
- **Zero private keys** are ever bundled into `VITE_*` frontend variables.

---

## 3. CORS & Cookie Security Policy

- `CORS_ALLOWED_ORIGINS` explicitly lists allowed origins (e.g., `https://vebziostudio.me`, `https://www.vebziostudio.me`, and `http://localhost:5173` in development). Wildcard `*` with credentials is never permitted.
- Auth cookies use `HttpOnly; Path=/; SameSite=Lax` (and `Secure` when `NODE_ENV=production` or behind TLS proxy).

---

## 4. Data Retention & Privacy Compliance (DPDP Act 2023 / GDPR)

- Explicit consent checkbox required before storing enquiry PII.
- Authenticated users can trigger immediate account deletion (`DELETE /api/v1/account`), which deletes user credentials, revokes sessions, and removes/anonymizes personal identifiers atomically.
- Clear Privacy Policy (`/privacy.html`) and Terms of Service (`/terms.html`) linked from footer and lead capture form.

