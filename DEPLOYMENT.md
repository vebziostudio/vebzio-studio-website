# DEPLOYMENT, DNS & DISASTER RECOVERY GUIDE — Vebzio Studio

## 1. Production Deployment Architecture (`$0` Budget)

- **Frontend Hosting:** GitHub Pages (automated via `.github/workflows/deploy-pages.yml` on push to `main`).
- **Custom Domain:** `vebziostudio.me` via Namecheap DNS (`public/CNAME` copied to `dist/CNAME`).
- **Database & API Options ($0 Free Tiers):**
  - **Static-Only Mode (Zero Backend Needed):** Build & deploy `dist/` to GitHub Pages; connect `VITE_WEB3FORMS_KEY` or `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` (via GitHub Actions repository variables) or fallback to instant WhatsApp & Email consultation handoff.
  - **Full Dynamic API Mode:** Deploy `server/` (Node.js 22+) to Render / Fly.io / Koyeb free tier or VPS, backed by Supabase PostgreSQL (`db/migrations/postgres/001_init.sql`) or persistent SQLite volume.

---

## 2. Step-by-Step Namecheap DNS + GitHub Pages Setup (`vebziostudio.me`)

### Step 1: Configure Namecheap Advanced DNS
Log into Namecheap → **Domain List** → **Manage** (`vebziostudio.me`) → **Advanced DNS** and add the official GitHub Pages records:

| Type | Host | Value | TTL |
|---|---|---|---|
| `A` | `@` | `185.199.108.153` | Automatic |
| `A` | `@` | `185.199.109.153` | Automatic |
| `A` | `@` | `185.199.110.153` | Automatic |
| `A` | `@` | `185.199.111.153` | Automatic |
| `CNAME` | `www` | `vebziostudio.github.io` | Automatic |

*(Remove any conflicting Namecheap parking/URL Redirect records on `@` or `www`.)*

### Step 2: Enable GitHub Pages & Custom Domain
1. Push repository to `github.com/vebziostudio/<repo>`.
2. Go to **Repository Settings → Pages → Source: GitHub Actions**.
3. Under **Custom domain**, enter `vebziostudio.me` and click **Save**.
4. Once DNS propagates, check **Enforce HTTPS** to provision the free Let's Encrypt TLS certificate.

### Step 3: Staging Environment
- Pull requests and non-production branches run full CI (`typecheck`, `test`, `build`, `playwright`) and can deploy preview artifacts or a staging branch (`staging`) to a staging URL (`staging.vebziostudio.me` or Render preview) before merging to `main`.

---

## 3. Production Environment Variables

Configure via GitHub Repository Secrets/Variables (Frontend build) and Hosting Secret Store (Backend API):
- Never commit `.env` files.
- See `.env.example` for the complete variable list.

---

## 4. Database Migrations, Backup & Restore

```bash
# Run migrations safely (idempotent)
npm run db:migrate

# Create verified timestamped backup + SHA-256 checksum
npm run db:backup

# Restore from a backup file into target DB path
node scripts/restore-db.mjs --file backups/<snapshot>.sqlite --target <db-path>
```

---

## 5. Rollback Procedure

1. **GitHub Pages Static Rollback:** Re-run the `.github/workflows/deploy-pages.yml` workflow on the last known-good commit tag, or execute `git revert <bad_commit> && git push origin main` (restores live site within ~90 seconds).
2. **Backend API & Schema Rollback:** Deploy previous container/release tag; apply compensating forward migration if schema changed (never run destructive `DROP` without verified backup).

---

## 6. Disaster Recovery & Incident Response

- **RPO (Recovery Point Objective):** <= 24 hours (daily automated SQLite/Supabase snapshot) or 0 minutes with Supabase PITR.
- **RTO (Recovery Time Objective):** <= 15 minutes for static frontend redeploy; <= 30 minutes for API + database restore.
- **Incident Response Checklist:**
  1. Inspect `/api/v1/health` and structured JSON logs (redacted of PII).
  2. Rotate compromised secrets (`JWT_SECRET`, `COOKIE_SECRET`, `WEBHOOK_SECRET`, `PAYMENT_KEY_SECRET`) immediately if exposure suspected; active sessions auto-invalidate upon secret/session wipe.
  3. Restore database snapshot using `scripts/restore-db.mjs` and verify SHA-256 integrity.
  4. Post-mortem and regression test addition in `tests/`.

---

## 7. Post-Launch SEO Optimization Checklist (Connect More Clients)

Once `https://vebziostudio.me` is live over HTTPS, complete these steps to rank for high-intent B2B and SME searches across Kolhapur, Pune, and Mumbai:

1. **Google Search Console Verification:**
   - Add domain property `vebziostudio.me` via DNS TXT record in Namecheap.
   - Submit `https://vebziostudio.me/sitemap.xml` and request indexing for `/`, `/privacy.html`, and `/terms.html`.
2. **Google Business Profile (Local Pack Visibility):**
   - Set primary category to **Software Company** / **Web Designer** and list service areas: **Kolhapur**, **Pune**, **Mumbai**, and **Maharashtra**.
   - Link website URL `https://vebziostudio.me` and phone `+91-9322554318`.
3. **Structured Data & Rich Results Validation:**
   - Test `https://vebziostudio.me` in Google Rich Results Test to verify `ProfessionalService`, `ITService`, and `FAQPage` JSON-LD parse cleanly.
4. **Conversion & Lead Tracking:**
   - Monitor WhatsApp clicks (`wa.me/919322554318`) and configure `VITE_WEB3FORMS_KEY` in GitHub Secrets so every enquiry form submission lands in your inbox immediately.

