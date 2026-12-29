# Deployment Guide — Vebzio Studio

This document follows the **Vebzio Studio × Elite Engineering v7.0** deployment checklist.

## 1. Static Frontend Hosting (GitHub Pages / Vercel / Cloudflare Pages)
- Build command: `npm run build:web` (outputs to `dist/`).
- Custom domain: `vebziostudio.me` via `public/CNAME` + Cloudflare/Namecheap DNS (`A` / `CNAME` records + `Enforce HTTPS`).

## 2. Dynamic API & Database (VPS / Render / Fly.io + Supabase/Neon)
- Build API: `npm run build:api` (`dist-server/`).
- Start API: `npm run start:api`.
- Required production env vars (see `.env.example`):
  - `NODE_ENV=production`
  - `JWT_SECRET`, `COOKIE_SECRET`, `WEBHOOK_SECRET`, `PAYMENT_KEY_SECRET`, `LEAD_ENCRYPTION_KEY` (all ≥ 32 random chars)
  - `ADMIN_ROUTE_PATH` (set to a secret path in production so `/admin` and `/admin.html` return `404`)
  - `TURNSTILE_SECRET_KEY` + `VITE_TURNSTILE_SITE_KEY`
  - `DATABASE_URL` (PostgreSQL / Supabase) or `SQLITE_DB_PATH`

## 3. Pre-Launch Audit & Verification
1. Run `npm run typecheck`
2. Run `npm test`
3. Run `npm run build`
4. Run `node audit.mjs http://localhost:4173` against `npm run preview` and resolve any failures in `audit-report.md` (which is git-ignored).

