# Should YOU deploy your own agency site? — and exactly how

This guide is about **your** agency — not a client's. It answers "deploy or not?", then gives the full steps for the three ways to host: a **free subdomain**, **your own domain**, and **under a client's (or your) cPanel hosting**. A condensed copy also lives inside the app under **Guide → Part J**.

---

## 1 · Deploy or not? Decide by your stage

| Your stage | Deploy your own site? | Why |
|---|---|---|
| 0–2 clients, no live work to show | **Not yet** | An agency site with an empty portfolio hurts more than no site. Spend the time on outreach — your clients' live sites *are* your portfolio. |
| 3+ live client sites | **Yes** | Now you have proof. Put the live client links on your own site — that single thing closes deals. |
| Charging ₹12,999+ / Premium | **Yes** | At this price the buyer Googles you before paying. If they find nothing, doubt creeps in. |
| Only local referrals / WhatsApp | **Optional** | A Google Business Profile + WhatsApp does more than a website here. A site is a trust-badge, not a channel. |
| No time to keep it updated | **Not yet** | A stale agency site (old year, dead offers) reads worse than none. Only deploy if you'll touch it monthly. |

## 2 · What your agency site must contain (keep it to one page)

- **Live portfolio** — links to 3+ real client sites, each with a one-line result ("3× more enquiry calls").
- **Your three packages** — the same ₹5,999 / ₹12,999 / ₹19,999 rates, so you never quote from memory.
- **Process in 4 steps** — meet → demo in 48h → build → launch. Buyers pay for a clear process.
- **WhatsApp CTA above the fold** — the phone converts; the form is a backup.
- **City SEO** — "web designer in [your city]" in the H1 and the title tag.
- **2–3 testimonials** with real names and areas.

## 3 · Build it with WebForge itself (10 minutes)

1. Clients → **New client**, name it "My Agency".
2. Business type → **Freelancer / Personal brand**; fill city + service area; paste your three packages into Services.
3. The Design tab auto-picks the tech palette and the right language mix for your city.
4. Documents → copy the **Master prompt**, paste into Antigravity, build.
5. Run the **QC** tab on a real phone, then come back for sections 4–6.

## 4 · Deploy free (no domain, live today)

1. Put the built files in one folder called `myagency-site` (`index.html` + `assets/`).
2. Open **https://app.netlify.com/drop** and drag the whole folder in.
3. Site settings → *Change site name* → `youragency` → your link is `https://youragency.netlify.app`.
4. WhatsApp yourself the link and open it on the phone to confirm.

Netlify free tier: 100 GB bandwidth/month, unlimited deploys, free SSL. Enough for any agency page.

## 5 · Connect your own domain (~₹800/yr)

1. Buy `youragency.com` at **Cloudflare Registrar** or **Hostinger** (cheapest renewals). Buy it in **your** account, on your card.
2. Netlify → *Domain management* → *Add custom domain* → enter it.
3. In the domain's DNS add:
   - `A   @   75.2.60.5`
   - `CNAME   www   youragency.netlify.app`
4. Wait up to 24h for the free SSL, then enable **Force HTTPS**.

## 6 · Hosting under a client's (or your) cPanel hosting

Sometimes the client already pays for hosting and wants the site "on their account" — or you keep several sites on one cheap cPanel.

1. Log in to cPanel → **File Manager** → open **public_html**.
2. Main domain: upload your files **directly into public_html**. Extra site: make a folder like `public_html/youragency` (lives at `domain.com/youragency`) or add a **Subdomain** (`youragency.domain.com`) and upload into its folder.
3. Upload as a **.zip** and use "Extract" — far faster than file-by-file.
4. Ensure `index.html` sits at the folder root so the home loads without `/index.html`.
5. SSL: cPanel → **SSL/TLS Status** → "Run AutoSSL" so https works.
6. **Who should own it?** If the *client* pays, keep it on *their* account and get editor access. If *you* host several clients, use *your* account and bill a small hosting/AMC fee — then you control renewals and the site never dies when a client forgets to pay a registrar.

## 7 · Hosting THIS tool (WebForge OS) — the honest limits

- You **can** deploy `index.html` to Netlify/cPanel and open it from any device — it is just a file.
- But your **data lives in each browser's storage**, not on the server. A public link gives every visitor their own **empty** copy; it does *not* share your clients.
- So: host it on an **unlisted** link for convenience, and move data between devices with the **sync code** (Clients tab). Never rely on the server to hold client data.
- If you later want true multi-device shared data, that needs a backend (Supabase/Firebase). You chose to stay offline for now — the right call for a solo setup.

## 8 · Your deploy checklist

| Do | When |
|---|---|
| Free `*.netlify.app` agency page | As soon as 3 client sites are live. |
| Buy `youragency.com` + connect DNS | When you're charging ₹12,999+. |
| Use client cPanel hosting | When the client insists on owning the account — get editor access + an AMC fee. |
| Keep WebForge OS on an unlisted link | Always; sync data with the code, not the server. |
