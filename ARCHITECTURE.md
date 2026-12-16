# SYSTEM ARCHITECTURE — Vebzio Studio

## 1. High-Level Architecture Overview

Vebzio Studio uses a **Decoupled Jamstack + Modular API Architecture** engineered for `$0` static hosting on **GitHub Pages (`vebziostudio.me`)** while preserving a complete, production-hardened **Backend API & Relational Database** for dynamic lead management, authentication, RBAC, and payment webhook verification.

```mermaid
flowchart LR
    Visitor["Public Visitor / B2B Client<br/>(Kolhapur, Pune, Mumbai)"] -->|HTTPS / TLS| GH["GitHub Pages CDN<br/>vebziostudio.me (Namecheap DNS)"]
    Admin["Studio Admin / Manager"] -->|HTTPS / TLS| GH
    GH -->|Static Assets<br/>HTML5, Tailwind CSS, TS Bundles| Browser["Browser Client"]

    Browser -->|JSON over HTTPS + CSRF + Rate Limit| API["Node.js + TypeScript API<br/>/api/v1/*"]
    Browser -.->|Optional $0 Serverless Fallback| Web3["Supabase / Web3Forms Webhook"]
    Browser -.->|Direct Click-to-Chat| WA["WhatsApp Business (+91-9322554318)"]

    API -->|Parameterized Queries / Transactions| DB[("SQLite (Dev/Test) &<br/>PostgreSQL / Supabase (Prod)")]
    Razorpay["Payment Provider<br/>(Milestone Invoices)"] -->|HMAC-SHA256 Signed Webhook| API
```

---

## 2. Technology Stack Selection & Rationale

| Layer | Choice | Rationale |
|---|---|---|
| **Frontend Build & Core** | Vite + TypeScript + HTML5 + Tailwind CSS (compiled) | Zero runtime framework overhead (~25 KB JS), multi-page static export (`index.html`, `privacy.html`, `terms.html`, `admin.html`, `404.html`), strict TypeScript typing, full GitHub Pages compatibility. |
| **Icons & Typography** | Lucide (`lucide` SVG tree-shaken) + `Plus Jakarta Sans`, `Inter`, `JetBrains Mono` | Crisp developer-first aesthetic matching requirements; bundled Lucide SVGs eliminate third-party icon font CLS & network latency. |
| **SEO & Structured Data** | Semantic HTML5, Open Graph, `ProfessionalService`, `ITService`, `FAQPage` JSON-LD, `sitemap.xml`, `robots.txt` | Targets high-intent B2B & SME search queries in Kolhapur, Pune, and Mumbai. |
| **Backend API** | Node.js `v26` + TypeScript (`server/`) | Modular clean architecture: `routes` → `controllers` → `services` → `repositories`, strict Zod schema validation, centralized error handler, structured JSON logs with PII redaction. |
| **Database Layer** | Built-in `node:sqlite` (Dev/CI/Single-node) + PostgreSQL/Supabase SQL Migrations (`db/migrations/postgres/`) | Zero native C++ build friction in local/CI while maintaining identical normalized relational schema, constraints, indexes, and RLS policies for Supabase `$0` PostgreSQL production. |
| **Auth & Security** | Scrypt / Argon2id-class KDF + HMAC-SHA256 JWT + Stateful `sessions` table + HttpOnly/SameSite cookies + Double-submit CSRF | Satisfies full session creation, rotation, revocation, RBAC (`ADMIN`, `MANAGER`, `USER`), password reset, and account deletion. |
| **Testing & QA** | Node `node:test` (Unit & Integration) + Playwright (E2E, Mobile, Accessibility) + Custom Load & OWASP Security Suite | End-to-end verification against live servers. |
| **Hosting & DNS ($0)** | GitHub Actions → GitHub Pages + Namecheap DNS (`vebziostudio.me`) | Zero monthly cost, free automated Let's Encrypt TLS/HTTPS, version-controlled rollback. |

---

## 3. Directory Structure (Clean Modular Separation)

```text
vebzio-studio/
├── index.html                  # Primary agency landing page
├── privacy.html                # DPDP / GDPR Privacy Policy
├── terms.html                  # Terms of Service
├── admin.html                  # Admin & Client Lead Portal
├── 404.html                    # Custom 404 page for GitHub Pages
├── public/
│   ├── CNAME                   # vebziostudio.me
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── manifest.webmanifest
│   └── assets/                 # Optimized SVG/WebP visuals & og-image
├── src/
│   ├── styles/                 # Tailwind entry & custom design tokens
│   ├── data/                   # Typed service pillars, case studies, FAQs, JSON configs
│   ├── components/             # Modular UI renderers (modal, architecture tabs, toast, theme)
│   ├── services/               # API client, validation schemas, WhatsApp/mailto builders
│   ├── pages/                  # Page entry scripts (main.ts, admin.ts, legal.ts)
│   └── utils/                  # DOM sanitization, focus trap, formatting helpers
├── server/
│   ├── src/
│   │   ├── config/             # Env validation & config loader
│   │   ├── db/                 # DB connection, migration runner, transaction wrapper
│   │   ├── middleware/         # Auth, RBAC, CSRF, CORS, Rate Limiter, Security Headers, Logger
│   │   ├── repositories/       # Parameterized data access (users, sessions, leads, invoices, audits)
│   │   ├── services/           # Business logic (auth, leads, payment verification, webhooks)
│   │   ├── routes/             # Versioned API routes (/api/v1/*)
│   │   ├── utils/              # Crypto, password hashing, PII redaction, error classes
│   │   ├── app.ts              # Express/HTTP app composition
│   │   └── index.ts            # Server entrypoint & graceful shutdown
├── db/
│   ├── migrations/
│   │   ├── sqlite/             # SQLite DDL migrations (001_init.sql ...)
│   │   └── postgres/           # PostgreSQL / Supabase DDL + RLS policies
│   └── seeds/                  # Non-production sample/dev seed utilities
├── tests/
│   ├── unit/                   # Validation, crypto, UI state & helper unit tests
│   ├── integration/            # Live API + DB integration tests
│   ├── security/               # OWASP Top 10 boundary tests (SQLi, XSS, CSRF, RBAC, rate limit)
│   ├── load/                   # Concurrent throughput & latency verification
│   └── e2e/                    # Playwright browser journeys (desktop, mobile, dark mode, a11y)
├── .github/workflows/          # CI tests + GitHub Pages deployment
└── docs & root *.md            # Complete engineering & audit documentation
```

---

## 4. User Roles & Permissions Matrix

| Role | Description | Capabilities |
|---|---|---|
| **Public Visitor (`ANON`)** | Prospective B2B/SME client browsing `vebziostudio.me` | View all public content, filter case studies, submit project enquiry (`POST /api/v1/enquiries`), register a portal account (`USER`), request password reset. |
| **Client User (`USER`)** | Authenticated client tracking their own consultation or milestone invoice | View own profile (`GET /api/v1/auth/me`), submit enquiries, verify own milestone payments (`POST /api/v1/payments/verify`), delete own account (`DELETE /api/v1/account`). Cannot view other users' enquiries. |
| **Studio Manager (`MANAGER`)** | Delivery lead / project manager | All `USER` permissions + view & paginate all client enquiries (`GET /api/v1/enquiries`), update enquiry status & notes (`PATCH /api/v1/enquiries/:id`), view milestone invoices. Cannot delete enquiries or manage admin users. |
| **Super Admin (`ADMIN`)** | Studio owner / lead architect | Full access: all `MANAGER` permissions + delete enquiries (`DELETE /api/v1/enquiries/:id`), view system telemetry (`GET /api/v1/metrics`), view security audit logs (`GET /api/v1/audit-logs`), manage user roles (`PATCH /api/v1/admin/users/:id/role`). |

---

## 5. Authentication & Authorization Flow

1. **Registration:** Client submits `name`, `email`, `password` (min 10 chars, complexity checked). Server normalizes email, hashes password with per-user random salt using `crypto.scryptSync` (high cost `N=16384, r=8, p=1` / or Argon2id when configured) + constant-time comparison (`crypto.timingSafeEqual`), creates `USER` row in `users` table inside transaction.
2. **Login & Session Creation:** Server verifies credentials (rate-limited + account lockout after 5 consecutive failures), generates opaque refresh token (stored hashed in `sessions` table with expiry & IP/User-Agent metadata) and short-lived HMAC-SHA256 Access Token (`15m`) + CSRF Token. Sets `HttpOnly`, `SameSite=Lax` (or `Strict`), `Secure` (in production HTTPS) cookies.
3. **Authorization Middleware:** `requireAuth` validates access token + checks session revocation; `requireRole(['ADMIN', 'MANAGER'])` enforces RBAC strictly server-side; resource-level checks verify `resource.user_id === req.user.id` for `USER` role.
4. **Refresh & Rotation:** `POST /api/v1/auth/refresh` atomically revokes the old refresh token and issues a rotated pair inside a transaction; reuse of a revoked refresh token triggers immediate revocation of the user's session family.
5. **Password Recovery:** `POST /api/v1/auth/forgot-password` generates a 256-bit cryptographic token, stores its SHA-256 hash + 30-minute expiry in `password_reset_tokens`, never enumerates whether an email exists in the HTTP response, and resets password inside an atomic transaction that also invalidates all active sessions.
6. **Account Deletion:** `DELETE /api/v1/account` requires authenticated password confirmation, executes inside a database transaction to revoke all sessions, delete/anonymize personal records while preserving immutable financial invoice audit hashes if required, and clears cookies.

