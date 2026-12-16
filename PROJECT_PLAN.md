# PROJECT PLAN — Vebzio Studio

> **Tagline:** Smart Software, IT Consulting & Digital Growth — Built to Scale  
> **Domain:** `https://vebziostudio.me` (Namecheap DNS + GitHub Pages)  
> **Version:** 2.0.0  
> **Status:** Active Execution (Phase 1)

---

## 1. Executive Summary & Product Vision

Vebzio Studio is a remote-first software engineering, IT consulting, and digital growth studio serving startups, SMEs, manufacturing units, retail/e-commerce brands, and enterprises across **Kolhapur, Pune, and Mumbai (Maharashtra)** as well as PAN-India remote clients.

The platform explicitly communicates and demonstrates that Vebzio Studio engineers across the full digital spectrum:
1. **Static Websites** — ultra-fast, edge-cached, SEO-first marketing sites (`HTML5`, Tailwind CSS, zero runtime bloat).
2. **Dynamic Websites** — CMS-driven, database-backed, multilingual or multi-role business portals.
3. **Web Applications (Web Apps)** — interactive SaaS platforms, customer portals, booking engines, and real-time dashboards.
4. **Custom Software** — tailored ERP/CRM modules, inventory & factory workflow software, API middleware, and AI automation pipelines.

In addition to the public-facing conversion website (`/`), the system includes:
- Full **Privacy Policy** (`/privacy.html`) and **Terms of Service** (`/terms.html`) pages aligned with India's Digital Personal Data Protection (DPDP) Act 2023.
- A **Private Admin & Client Lead Portal** (`/admin.html`) backed by an API server (`server/`) and relational database (`db/`) with authentication, RBAC (`ADMIN`, `MANAGER`, `USER`), lead management, milestone payment verification/webhooks, and GDPR/DPDP account deletion.
- Zero-cost ($0 budget) deployment compatibility: pure static build (`dist/`) served via **GitHub Pages** on `vebziostudio.me` with dual-mode lead capture (Full Node.js + SQLite/PostgreSQL API server OR zero-cost serverless adapter via Supabase Free Tier / Web3Forms + direct WhatsApp & Email consultation handoff).

---

## 2. Requirements Analysis

### 2.1 Functional Requirements

| ID | Feature | Description | Priority |
|---|---|---|---|
| FR-01 | **Authority Hero & Remote Trust Bar** | Live availability badge (`Remote-First Studio • Serving Kolhapur, Pune & Mumbai`), Core Web Vitals badges, explicit capability strip (`Static Websites • Dynamic Websites • Web Apps • Custom Software`), dual CTAs (`Book Free IT Consultation` & `Explore Solutions`). | P0 |
| FR-02 | **Interactive Studio Architecture Card** | Developer-centric tabbed JSON/TypeScript/YAML blueprint inspector highlighting Static/Dynamic Web, Web Apps, Custom Software, AI Automation, BI Analytics, and IT Consulting pillars, with copy-to-clipboard & interactive view switching. | P0 |
| FR-03 | **Comprehensive Service Matrix (7 Core Pillars)** | Interactive breakdown of all 7 service pillars plus explicit Static vs. Dynamic vs. Web App vs. Custom Software comparison matrix so non-technical founders and CTOs both understand scope & fit. | P0 |
| FR-04 | **Filterable Case Study Showcase & Modal** | Filter tabs (`All`, `Web & Apps`, `Custom Software & IT`, `AI & BI Dashboards`, `E-Commerce`) + keyword search + helpful empty state + accessible modal popup showing Problem, Architecture, Tech Stack, and Business Impact. | P0 |
| FR-05 | **4-Step Remote Delivery Process** | `1. Consult & Audit` → `2. Architect & Design` → `3. Engineer & Automate` → `4. Deploy & Support`, tailored for remote Maharashtra workflows. | P0 |
| FR-06 | **Regional & Consulting FAQ Accordion** | Searchable, keyboard-accessible accordion covering Static vs Dynamic vs Custom Software, remote workflows in Kolhapur/Pune/Mumbai, milestone billing, NDA security, and AMC support. | P0 |
| FR-07 | **Multi-Channel Lead Capture** | Validated enquiry form (name, email, phone/WhatsApp, city, service type, budget tier, project brief, DPDP consent, honeypot) submitting to real Backend API (or configured serverless endpoint) + pre-filled WhatsApp & Email actions. | P0 |
| FR-08 | **Theme & Accessibility Controls** | Light/Dark mode toggle with persisted preference, WCAG 2.2 AA color contrast, keyboard navigation, skip-to-content link, reduced-motion support. | P1 |
| FR-09 | **Admin Portal, Auth & RBAC** | Registration, login, logout, password recovery, session management, RBAC (`ADMIN`, `MANAGER`, `USER`), paginated lead pipeline, status transitions, and account deletion. | P1 |
| FR-10 | **Payment Verification & Webhooks** | Server-side milestone invoice payment verification endpoint and HMAC-signed webhook handler with timestamp tolerance and replay/idempotency protection. | P1 |
| FR-11 | **Legal & Compliance Pages** | Dedicated `/privacy.html`, `/terms.html`, and `/404.html` pages with real content (no stub toasts). | P0 |

### 2.2 Non-Functional Requirements

- **Budget:** `$0` hosting & infrastructure budget (GitHub Pages for frontend + Namecheap DNS for `vebziostudio.me`; optional free-tier Supabase/Render/Cloudflare for dynamic API or standalone Node.js API).
- **Performance:** Target Lighthouse Performance >= 95, LCP < 1.5s, CLS = 0.00, INP < 100ms, minimal JS bundle size (< 60 KB gzipped for public page).
- **Security:** Input validation (client + server), SQL injection protection via parameterized queries, XSS prevention (strict DOM text insertion + CSP), CSRF double-submit/header protection, rate limiting, Argon2id/scrypt or bcrypt password hashing, zero exposed secrets.
- **SEO & Regional Reach:** Semantic HTML5, Open Graph + Twitter cards, canonical URL (`https://vebziostudio.me/`), `robots.txt`, `sitemap.xml`, `ProfessionalService` + `ITService` + `FAQPage` JSON-LD targeting Kolhapur, Pune, and Mumbai.
- **Testing & Quality:** Automated unit, integration, Playwright E2E, security boundary, and load tests executed against running servers.

---

## 3. Documented Engineering Assumptions

Because the prompt instructs making sensible engineering decisions when minor specifics are omitted, the following verified baseline facts and engineering assumptions are documented:

1. **Verified Brand Contacts (from existing workspace `index.html`):**
   - Phone / WhatsApp: `+91-9322554318` (`https://wa.me/919322554318`)
   - Primary Email: `vebziostudio@gmail.com` (configurable to `hello@vebziostudio.me` once Namecheap email forwarding is enabled)
   - Social Profiles: `https://github.com/vebziostudio`, `https://instagram.com/vebziostudio`
2. **Legacy File Preservation:** The prior monolithic prototype at root `index.html` is archived under `archive/legacy-v1-index.html` so no historical reference is lost while the workspace root hosts the clean, modular production build. The unrelated tool in `Vebzio Studio/webforge/` is left untouched.
3. **Dual-Mode Backend Strategy for `$0` GitHub Pages Hosting:**
   - GitHub Pages serves only static files (`dist/`). Therefore, the frontend is built as a pure static multi-page bundle (`index.html`, `privacy.html`, `terms.html`, `admin.html`, `404.html`) with `CNAME` set to `vebziostudio.me`.
   - Simultaneously, a complete production-ready **Node.js + TypeScript Backend API (`server/`)** with **SQLite (`node:sqlite` for zero-config local/CI execution) + PostgreSQL/Supabase migrations (`db/migrations/postgres/`)** is built and tested.
   - When the user configures `VITE_API_BASE_URL` (e.g., on Render/Fly.io/Railway free tier) or `VITE_WEB3FORMS_KEY` / `VITE_SUPABASE_URL` in GitHub Actions Secrets, the live static site posts enquiries directly to that endpoint; if no remote API URL is configured on a static-only deploy, the enquiry form safely validates, offers an instant one-click pre-filled Email & WhatsApp handoff, and clearly informs the visitor without ever faking API success.
4. **Honesty in Social Proof & Case Studies:** Per Part 4 Rule 11, fabricated client testimonials and fake countdown urgency timers from the old prototype are removed. Case studies are clearly presented as **Solution Blueprints & Representative Engagements** detailing real architectural patterns and realistic target outcomes.

---

## 4. Development Roadmap (Phases 1–9)

| Phase | Scope | Key Deliverables |
|---|---|---|
| **Phase 1** | Requirements & Project Planning | `PROJECT_PLAN.md`, scope, assumptions, roadmap |
| **Phase 2** | Architecture, Database, API & Security Design | `ARCHITECTURE.md`, `DATABASE_SCHEMA.md`, `API_DOCUMENTATION.md`, `SECURITY.md`, `TESTING.md`, `DEPLOYMENT.md`, `README.md`, `.env.example` |
| **Phase 3** | Frontend & Backend Scaffolding | Vite + Tailwind CSS + TypeScript frontend (`src/`), Node.js + TypeScript API (`server/`), SQLite + Postgres migrations (`db/`) |
| **Phase 4** | Core Functionality | Hero, Interactive Architecture Card, 7-Pillar Service Matrix + Static/Dynamic/WebApp/Software comparison, Filterable Case Studies + Modal, 4-Step Process, FAQ Accordion, Multi-Channel Lead Capture, Legal Pages, Admin Portal |
| **Phase 5** | Security & Auth Controls | Auth (register/login/logout/password reset/session rotation), RBAC, rate limiting, CSRF, CORS, CSP, input validation, payment verification + HMAC webhooks, account deletion |
| **Phase 6** | Automated Testing & Debugging | Unit tests, API integration tests, Security OWASP tests, Load tests, Playwright E2E tests (desktop + mobile + a11y + theme + auth + lead flow) |
| **Phase 7** | Performance, SEO & Accessibility | Bundle optimization, local Lucide SVG tree-shaking, self-hosted/optimized assets, JSON-LD, `sitemap.xml`, `robots.txt`, WCAG 2.2 AA verification |
| **Phase 8** | Deployment & Monitoring | GitHub Actions CI/CD + GitHub Pages deploy (`vebziostudio.me`), `CNAME`, Namecheap DNS guide, health/uptime monitoring, structured logger, rollback & DR docs |
| **Phase 9** | Final 50-Point Production Audit | Verification of all 50 checklist items with concrete observed evidence in `AUDIT_REPORT.md` |

