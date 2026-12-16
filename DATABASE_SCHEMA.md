# DATABASE SCHEMA — Vebzio Studio

## 1. Overview & Dual-Engine Parity

Vebzio Studio maintains normalized relational schema parity across:
- **SQLite (`db/migrations/sqlite/`)** — powered by Node.js built-in `node:sqlite` for zero-dependency local development, CI testing, and self-hosted single-node deployment.
- **PostgreSQL / Supabase (`db/migrations/postgres/`)** — production `$0`-tier cloud database with Row-Level Security (RLS) policies and strict least-privilege roles.

All schema mutations are executed via ordered, idempotent migration files tracked in `_migrations`.

---

## 2. Entity-Relationship Diagram

```mermaid
erDiagram
    users ||--o{ sessions : "has"
    users ||--o{ password_reset_tokens : "requests"
    users ||--o{ enquiries : "submits (optional)"
    users ||--o{ invoices : "owns"
    users ||--o{ audit_logs : "triggers"
    enquiries ||--o{ enquiry_notes : "tracks"
    invoices ||--o{ payment_webhook_events : "settled by"

    users {
        TEXT id PK
        TEXT email UK
        TEXT full_name
        TEXT password_hash
        TEXT role
        INTEGER failed_login_attempts
        TEXT locked_until
        TEXT created_at
        TEXT updated_at
        TEXT deleted_at
    }
    sessions {
        TEXT id PK
        TEXT user_id FK
        TEXT refresh_token_hash UK
        TEXT csrf_token_hash
        TEXT ip_address
        TEXT user_agent
        TEXT expires_at
        TEXT revoked_at
        TEXT created_at
    }
    password_reset_tokens {
        TEXT id PK
        TEXT user_id FK
        TEXT token_hash UK
        TEXT expires_at
        TEXT used_at
        TEXT created_at
    }
    enquiries {
        TEXT id PK
        TEXT user_id FK
        TEXT full_name
        TEXT email
        TEXT phone
        TEXT company_name
        TEXT city
        TEXT service_category
        TEXT solution_type
        TEXT budget_range
        TEXT project_brief
        TEXT status
        INTEGER consent_accepted
        TEXT idempotency_key UK
        TEXT source_ip_hash
        TEXT created_at
        TEXT updated_at
    }
    enquiry_notes {
        TEXT id PK
        TEXT enquiry_id FK
        TEXT author_id FK
        TEXT note
        TEXT created_at
    }
    invoices {
        TEXT id PK
        TEXT user_id FK
        TEXT enquiry_id FK
        TEXT order_ref UK
        INTEGER amount_paise
        TEXT currency
        TEXT status
        TEXT provider_payment_id
        TEXT verified_at
        TEXT created_at
    }
    payment_webhook_events {
        TEXT id PK
        TEXT event_id UK
        TEXT invoice_id FK
        TEXT event_type
        TEXT signature_verified
        TEXT payload_hash
        TEXT processed_at
    }
    audit_logs {
        TEXT id PK
        TEXT actor_user_id FK
        TEXT action
        TEXT resource_type
        TEXT resource_id
        TEXT metadata_json
        TEXT created_at
    }
```

---

## 3. Table Specifications, Constraints & Indexes

### 3.1 `users`
- **PK:** `id` (UUID v4 text)
- **Constraints:** `email TEXT NOT NULL UNIQUE`, `role TEXT NOT NULL CHECK (role IN ('ADMIN', 'MANAGER', 'USER'))`, `failed_login_attempts INTEGER NOT NULL DEFAULT 0 CHECK (failed_login_attempts >= 0)`
- **Indexes:** `idx_users_email` (unique lookup during login), `idx_users_role` (admin role queries)

### 3.2 `sessions`
- **PK:** `id` (UUID v4)
- **FK:** `user_id` → `users(id) ON DELETE CASCADE`
- **Constraints:** `refresh_token_hash TEXT NOT NULL UNIQUE`
- **Indexes:** `idx_sessions_user_id`, `idx_sessions_expires_at` (cleanup & validation)

### 3.3 `password_reset_tokens`
- **PK:** `id`
- **FK:** `user_id` → `users(id) ON DELETE CASCADE`
- **Constraints:** `token_hash TEXT NOT NULL UNIQUE`
- **Indexes:** `idx_reset_tokens_user_id`

### 3.4 `enquiries`
- **PK:** `id`
- **FK:** `user_id` → `users(id) ON DELETE SET NULL` (nullable for public anonymous B2B visitors)
- **Constraints:**
  - `city TEXT NOT NULL CHECK (city IN ('Kolhapur', 'Pune', 'Mumbai', 'Other Maharashtra', 'PAN India / Global'))`
  - `solution_type TEXT NOT NULL CHECK (solution_type IN ('Static Website', 'Dynamic Website', 'Web Application', 'Custom Software', 'Mobile App', 'IT Consulting', 'E-Commerce', 'AI Automation & BI', 'Technical SEO'))`
  - `status TEXT NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW', 'REVIEWING', 'SCOPED', 'PROPOSAL_SENT', 'WON', 'ARCHIVED'))`
  - `consent_accepted INTEGER NOT NULL CHECK (consent_accepted = 1)`
  - `idempotency_key TEXT UNIQUE`
- **Indexes (aligned to query patterns):**
  - `idx_enquiries_created_at_id` (`created_at DESC, id DESC`) — fast keyset/cursor pagination
  - `idx_enquiries_status_created` (`status, created_at DESC`) — filtered pipeline views
  - `idx_enquiries_city` (`city`) — regional breakdown (Kolhapur/Pune/Mumbai)

### 3.5 `enquiry_notes`
- **PK:** `id`
- **FK:** `enquiry_id` → `enquiries(id) ON DELETE CASCADE`, `author_id` → `users(id) ON DELETE SET NULL`
- **Indexes:** `idx_enquiry_notes_enquiry_id`

### 3.6 `invoices` & `payment_webhook_events`
- **PK:** `id`
- **FK:** `invoices.user_id` → `users(id) ON DELETE SET NULL`, `invoices.enquiry_id` → `enquiries(id) ON DELETE SET NULL`
- **Constraints:** `order_ref TEXT NOT NULL UNIQUE`, `amount_paise INTEGER NOT NULL CHECK (amount_paise > 0)`, `status IN ('PENDING', 'PAID', 'FAILED', 'REFUNDED')`
- **Webhook Idempotency:** `payment_webhook_events.event_id TEXT NOT NULL UNIQUE` ensures replay protection and exactly-once settlement inside a database transaction.

### 3.7 `audit_logs`
- Immutable security & state-change trail (`USER_REGISTERED`, `LOGIN_SUCCESS`, `LOGIN_FAILED`, `ENQUIRY_CREATED`, `ENQUIRY_UPDATED`, `PAYMENT_VERIFIED`, `ACCOUNT_DELETED`, `ROLE_CHANGED`).
- Sensitive fields (passwords, tokens, raw phone numbers) are strictly redacted before persistence.

---

## 4. Connection Pooling, Transactions & Backup Procedures

- **SQLite:** Configured with `PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;` for concurrent read/write safety and ACID transactions (`BEGIN IMMEDIATE ... COMMIT / ROLLBACK`).
- **PostgreSQL (Supabase):** Pooled via PgBouncer (transaction mode), RLS enabled on every public-schema table, least-privilege `vebzio_app` role granted `SELECT, INSERT, UPDATE, DELETE` only on application tables (no DDL privileges at runtime).
- **Backup & Recovery:** Automated `scripts/backup-db.mjs` produces timestamped SQLite/SQL snapshots with SHA-256 checksums and includes `scripts/restore-db.mjs` verification tested during Phase 6 & Phase 9.

