# TESTING STRATEGY & VERIFICATION PLAN — Vebzio Studio

## 1. Testing Pyramid & Coverage Scope

| Layer | Runner | Scope |
|---|---|---|
| **Unit Tests** | `node --test` (TS/ESM) | Input validators (name, email, Indian phone, solution type, budget), password hashing & verification, JWT signing/verification, HMAC payment & webhook signature helpers, PII redaction, DOM escaping utilities. |
| **Integration Tests** | `node --test` against live Express/HTTP + ephemeral SQLite DB | Registration, Login, Logout, Refresh rotation & reuse detection, Password reset, RBAC (`USER` vs `MANAGER` vs `ADMIN`), Enquiry creation + pagination + filtering, Payment verification & Webhook idempotency/replay rejection, Account deletion transactions, Backup & Restore roundtrip. |
| **Security Tests** | `node --test` OWASP boundary suite | SQL injection payloads, XSS sanitization & encoding checks, CSRF rejection without token/origin, CORS forbidden origins, Rate-limit `429` enforcement, Account lockout (`423`), Privilege escalation blocking (`403`), Error leak prevention. |
| **Load Tests** | Node concurrent HTTP benchmark | Peak concurrent `GET /api/v1/health` and `POST /api/v1/enquiries` throughput, p50/p95/p99 latency budgets, zero unhandled server exceptions under burst load. |
| **End-to-End & Accessibility Tests** | Playwright (Headless Chromium) | Hero & capability messaging ("Static, Dynamic, Web Apps, Custom Software"), Interactive Architecture Card tabs, 7-pillar Service Matrix, Filterable Case Studies + Modal open/close/Esc, FAQ Accordion, Lead Form validation & live submission to API, Mobile responsive viewport (`375x812`), Light/Dark theme toggle, Admin Portal login + lead management + account deletion, Keyboard navigation & WCAG 2.2 AA attribute assertions. |

---

## 2. Execution Commands

```bash
npm run test:unit         # Unit tests
npm run test:integration  # API + DB integration tests
npm run test:security     # OWASP Top 10 & auth boundary tests
npm run test:load         # Concurrent latency & burst load test
npm run test:e2e          # Playwright end-to-end suite (builds & tests live preview + API)
npm test                  # Runs unit + integration + security suites
```

---

## 3. Quality Gates

1. Zero skipped or relaxed assertions (`test.skip` prohibited in CI).
2. Zero TypeScript compilation errors (`npm run typecheck`).
3. Production static build (`npm run build`) succeeds with verified SEO files (`CNAME`, `robots.txt`, `sitemap.xml`) in `dist/`.
4. All automated suites pass after final code edits.

