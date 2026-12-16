# API DOCUMENTATION — Vebzio Studio (`v1`)

**Base Path:** `/api/v1`  
**Content-Type:** `application/json`  
**Auth Scheme:** `HttpOnly` cookie (`vebzio_access`) + `Authorization: Bearer <token>` support + `X-CSRF-Token` header for cookie-authenticated state-changing requests.

---

## Standard Response Envelope

**Success:**
```json
{
  "ok": true,
  "data": {},
  "meta": { "requestId": "req_01J..." }
}
```

**Error:**
```json
{
  "ok": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "One or more fields failed validation.",
    "details": [{ "field": "email", "reason": "Must be a valid email address" }]
  },
  "meta": { "requestId": "req_01J..." }
}
```

---

## 1. Health & Telemetry

### `GET /api/v1/health`
- **Auth:** Public
- **Response (`200 OK`):** `{ ok: true, data: { status: "healthy", database: "ok", uptimeSeconds, timestamp, version } }`

### `GET /api/v1/metrics`
- **Auth:** Required (`ADMIN`)
- **Response (`200 OK`):** Request counts, latency percentiles (p50/p95), error rates, active sessions, enquiry counts by city/solution type.

---

## 2. Authentication & Account Management

### `POST /api/v1/auth/register`
- **Auth:** Public (rate-limited)
- **Body:** `{ fullName, email, password }` (`password` >= 10 chars, mixed case + digit + symbol)
- **Responses:** `201 Created`, `400 VALIDATION_ERROR`, `409 EMAIL_EXISTS`, `429 RATE_LIMITED`

### `POST /api/v1/auth/login`
- **Auth:** Public (rate-limited + 5-attempt lockout)
- **Body:** `{ email, password }`
- **Responses:** `200 OK` (sets `vebzio_access`, `vebzio_refresh`, and `vebzio_csrf` cookies + returns safe user object), `401 INVALID_CREDENTIALS`, `423 ACCOUNT_LOCKED`, `429 RATE_LIMITED`

### `POST /api/v1/auth/refresh`
- **Auth:** Refresh cookie + CSRF check
- **Behavior:** Rotates refresh token & access token atomically; revokes token family on replay detection.
- **Responses:** `200 OK`, `401 INVALID_SESSION`

### `POST /api/v1/auth/logout`
- **Auth:** Authenticated (CSRF protected)
- **Behavior:** Marks current session `revoked_at` in DB and clears auth cookies.
- **Responses:** `200 OK`

### `POST /api/v1/auth/forgot-password`
- **Auth:** Public (rate-limited)
- **Body:** `{ email }`
- **Responses:** `200 OK` (uniform non-enumerating message; in test/dev mode with explicit `RETURN_DEV_RESET_TOKEN=true` exposes token only in test runner, never in production)

### `POST /api/v1/auth/reset-password`
- **Auth:** Public (valid reset token required)
- **Body:** `{ token, newPassword }`
- **Responses:** `200 OK`, `400 INVALID_OR_EXPIRED_TOKEN`

### `GET /api/v1/auth/me`
- **Auth:** Required (`USER`, `MANAGER`, `ADMIN`)
- **Responses:** `200 OK`, `401 UNAUTHORIZED`

### `DELETE /api/v1/account`
- **Auth:** Required + CSRF + `{ password }` re-authentication
- **Behavior:** Permanently deletes user account, revokes all sessions, anonymizes/unlinks owned enquiries inside an atomic DB transaction, clears cookies.
- **Responses:** `200 OK`, `401 INVALID_PASSWORD`

---

## 3. Enquiries (Lead Capture & CRM Pipeline)

### `POST /api/v1/enquiries`
- **Auth:** Optional (public visitors or logged-in users; rate-limited; honeypot checked)
- **Headers:** Optional `Idempotency-Key`
- **Body:**
  ```json
  {
    "fullName": "Aarav Deshmukh",
    "email": "aarav@kolhapurengineering.in",
    "phone": "+919822012345",
    "companyName": "Deshmukh Precision Castings",
    "city": "Kolhapur",
    "solutionType": "Custom Software",
    "budgetRange": "₹1,00,000 – ₹3,00,000",
    "projectBrief": "Need custom factory inventory & dispatch web application with ERP sync.",
    "consentAccepted": true,
    "websiteUrl": ""
  }
  ```
- **Responses:** `201 Created`, `200 OK` (idempotent replay), `400 VALIDATION_ERROR`, `429 RATE_LIMITED`

### `GET /api/v1/enquiries`
- **Auth:** Required (`ADMIN`, `MANAGER`) — returns `403 FORBIDDEN` for `USER`
- **Query Params:** `?limit=20&cursor=<createdAt_id>&status=NEW&city=Pune&q=erp`
- **Responses:** `200 OK` with `{ items, nextCursor, totalCount }`

### `PATCH /api/v1/enquiries/:id`
- **Auth:** Required (`ADMIN`, `MANAGER`) + CSRF
- **Body:** `{ status?, note? }`
- **Responses:** `200 OK`, `403 FORBIDDEN`, `404 NOT_FOUND`

### `DELETE /api/v1/enquiries/:id`
- **Auth:** Required (`ADMIN` only) + CSRF
- **Responses:** `200 OK`, `403 FORBIDDEN`, `404 NOT_FOUND`

---

## 4. Payments & Webhooks (Milestone Billing Verification)

### `POST /api/v1/invoices`
- **Auth:** Required (`ADMIN`, `MANAGER`) + CSRF
- **Body:** `{ enquiryId?, userId?, orderRef, amountPaise, currency }`
- **Responses:** `201 Created`

### `POST /api/v1/payments/verify`
- **Auth:** Required (`USER` owns invoice, or `ADMIN`/`MANAGER`) + CSRF
- **Body:** `{ orderRef, paymentId, signature }`
- **Behavior:** Server-side HMAC-SHA256 verification against `PAYMENT_KEY_SECRET` (with optional provider API lookup adapter) and atomic transition of `invoices.status` to `PAID` inside a DB transaction. Never accepts client-asserted `"paid": true`.
- **Responses:** `200 OK`, `400 SIGNATURE_MISMATCH`, `403 FORBIDDEN`, `404 INVOICE_NOT_FOUND`

### `POST /api/v1/webhooks/payment`
- **Auth:** Provider HMAC signature header (`X-Payment-Signature`) + timestamp header (`X-Payment-Timestamp`)
- **Behavior:**
  1. Verifies raw request body HMAC-SHA256 using `crypto.timingSafeEqual`.
  2. Rejects stale timestamps (> 300s skew) to prevent replay attacks.
  3. Enforces idempotency via unique `payment_webhook_events.event_id` inside transaction.
- **Responses:** `200 OK`, `401 INVALID_WEBHOOK_SIGNATURE`, `400 STALE_WEBHOOK_TIMESTAMP`

---

## 5. Admin & Audit Endpoints

### `GET /api/v1/audit-logs`
- **Auth:** Required (`ADMIN`)
- **Query Params:** `?limit=50&cursor=...`

### `PATCH /api/v1/admin/users/:id/role`
- **Auth:** Required (`ADMIN`) + CSRF
- **Body:** `{ role: "USER" | "MANAGER" | "ADMIN" }`

