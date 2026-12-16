# Vebzio Studio — Smart Software, IT Consulting & Digital Growth

> **Remote-First Engineering Studio • Serving Kolhapur, Pune, Mumbai & PAN India**  
> Live Domain Target: [`https://vebziostudio.me`](https://vebziostudio.me)

Vebzio Studio builds **Static Websites**, **Dynamic Websites**, **Full-Stack Web Applications**, and **Custom Software**, backed by IT consulting, UI/UX engineering, E-Commerce payment integrations, AI automation pipelines, BI analytics dashboards, and technical/regional SEO.

---

## Architecture & Engineering Documentation

- [Project Plan & Requirements](PROJECT_PLAN.md)
- [System Architecture](ARCHITECTURE.md)
- [Database Schema & Migrations](DATABASE_SCHEMA.md)
- [API Documentation (`v1`)](API_DOCUMENTATION.md)
- [Security Architecture & Threat Model](SECURITY.md)
- [Testing & Verification Strategy](TESTING.md)
- [Deployment, DNS & Disaster Recovery](DEPLOYMENT.md)
- [50-Point Production Audit Report](AUDIT_REPORT.md) *(generated in Phase 9)*

---

## Quick Start (Local Development)

### Prerequisites
- Node.js `>= 22.0.0` (verified on `v26.13.0`)
- npm `>= 10.0.0`

### Installation & Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env

# 3. Run database migrations & optional dev seed
npm run db:migrate

# 4. Start frontend (Vite) + backend API server concurrently
npm run dev
```

- Frontend Dev Server: `http://localhost:5173`
- Backend API Server: `http://localhost:3001/api/v1/health`
- Admin & Client Lead Portal: `http://localhost:5173/admin.html`

---

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Run Vite frontend and TypeScript backend API together |
| `npm run build` | Build static production site into `dist/` (ready for GitHub Pages) |
| `npm run typecheck` | Strict TypeScript type checking across frontend & backend |
| `npm test` | Run unit, integration, and security test suites |
| `npm run test:e2e` | Run Playwright E2E, mobile, and accessibility checks |
| `npm run test:load` | Execute concurrent API load benchmark |
| `npm run db:migrate` | Apply idempotent database migrations |
| `npm run db:backup` | Create checksummed SQLite backup snapshot |

