# Security Configuration — Vebzio Studio (v7.0)

- **Password Hashing:** `Argon2id` (`64 MiB`, `t=3`, `p=1`, 16-byte nonce) in `server/src/utils/crypto.ts`.
- **Sessions & CSRF:** Rotating `HttpOnly`, `SameSite=Lax` refresh cookies + double-submit `vebzio_csrf` / `X-CSRF-Token` + `Origin` allowlist.
- **Hidden Admin Route:** Set `ADMIN_ROUTE_PATH` in `.env` (non-`/admin` / non-`/admin.html`) so `/admin` and `/admin.html` return `404`.
- **PII Encryption at Rest:** `encryptPiiAesGcm` / `decryptPiiAesGcm` (`AES-256-GCM`) + `maskEmail` / `maskPhone` in `server/src/utils/crypto.ts` using `LEAD_ENCRYPTION_KEY`.
- **TOTP 2FA & Recovery Codes:** RFC 6238 TOTP (`generateTotpSecret`, `buildTotpUri`, `verifyTotpCode`) + 8 single-use recovery codes (`generateRecoveryCodes`).
- **Bot Protection:** Honeypot fields on public forms + `verifyTurnstileToken` (`TURNSTILE_SECRET_KEY`) in `server/src/middleware/security.ts`.
- **Zero-Trust Payments:** Server-side HMAC-SHA256 verification + `payment_webhook_events` idempotency.

