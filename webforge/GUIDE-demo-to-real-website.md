# Complete Guide — Demo Link → Closing the Client → Building the Real Website

**For:** freelance / agency web designers working with local Indian businesses
**Pairs with:** `index.html` (the WebForge prompt generator)

---

## Part A — Which link do I show my client for the demo?

Three options. Start with Option 1 today; move to Option 2 as soon as you have 2–3 clients.

### Option 1 — Free platform subdomain (₹0, works today)

| Platform | Free limits | Demo link looks like | Verdict |
|---|---|---|---|
| **Netlify** ⭐ | 100 GB bandwidth/mo, 300 build min, unlimited sites, **free custom domain + SSL**, free forms | `shivneri-jewellers.netlify.app` | Best overall. Drag-and-drop deploy, no GitHub needed |
| **Cloudflare Pages** | **Unlimited bandwidth**, 500 builds/mo, commercial use allowed | `shivneri-jewellers.pages.dev` | Best when a demo gets heavy traffic |
| **Vercel** | 100 GB/mo, 200 projects | `shivneri-jewellers.vercel.app` | ⚠️ Hobby plan is **non-commercial only** per their fair-use policy — fine for a demo, not for a paid client site |
| GitHub Pages | 100 GB/mo, 1 GB repo | `username.github.io/project` | Works, but slower to set up than Netlify Drop |

**Fastest path (2 minutes):**
1. Open `https://app.netlify.com/drop`
2. Drag the folder Antigravity produced onto the page
3. It is live instantly. Create a free account so you can rename the site and keep it.

> ⚠️ **Do NOT use Google Business Profile websites (`.business.site`).** Google shut that feature down in **March 2024**, and the redirects stopped working on **10 June 2024**. If a client shows you one, that is your opening line: *"Sir, that Google website was closed by Google itself — that's exactly why customers can't reach you."*

### Option 2 — Your own agency domain + subfolders (₹800–1,200/year) ⭐⭐

Buy **one** domain for your agency and give every client demo a folder on it:

```
demo.shreewebstudio.com/shivneri-jewellers
demo.shreewebstudio.com/patil-hospital
shreewebstudio.netlify.app/shivneri-jewellers      ← the free version of the same idea
```

**Why this closes deals:** the client sees *your* brand beside *his* demo. It reads as "a company with many clients", gives you a permanent portfolio, and old demos keep working as proof of your work.

**Setup (10 minutes):**
1. Buy the domain — Cloudflare Registrar is at-cost; GoDaddy/Hostinger/BigRock if the client wants an Indian GST invoice.
2. Create one Netlify site named `demo`, add your domain as a custom domain, paste the DNS records Netlify gives you where you bought the domain.
3. One folder per client: `/shivneri-jewellers/index.html`, `/patil-hospital/index.html`.
4. Build `demo.yourdomain.com/index.html` as a card grid of all demos — instant portfolio.
5. Re-drag the whole folder to Netlify Drop whenever you add a client.

### Option 3 — Temporary tunnel (live screen-share only)

```bash
npx serve .                       # serves the folder on :3000
npx localtunnel --port 3000       # gives a public URL
# or: cloudflared tunnel --url http://localhost:3000
```
Good for "look at this right now". Bad for "take your time and decide" — the link dies when you close your laptop.

---

## Part B — Naming the demo + the 7-day rule

1. **Name it after the client, not after you.** `shivneri-jewellers.netlify.app`, never `my-demo-7.netlify.app`. He should feel it is already his.
2. **Put his logo and his real phone number on it.** Seeing his own number work triggers ownership.
3. **Say the expiry out loud:** *"This demo link is live for 7 days — it's a temporary address. Once you confirm, I move it to shivnerijewellers.com, registered in your name."* Honest, and it creates a deadline without pressure tactics.
4. **Never send a bare link.** Send it with a 30-second voice note: what to look at first + one question (*"check the rate card on your phone and tell me if the format is right"*).
5. **Make the first viewing happen on HIS phone, in front of you.** Never let him see it alone for the first time.
6. **Test the WhatsApp preview yourself first** — paste the link in a WhatsApp chat to yourself. If the preview card is ugly, the OG image is wrong.

---

## Part C — Demo → Payment: the closing sequence

| Step | What you do / say | Why it works |
|---|---|---|
| 1. Diagnose first | *"How many customers call you a month? How many did you lose because they couldn't see your prices or photos?"* Write his answer down. | He states the problem himself — you never argue |
| 2. Show, don't tell | Open the demo on **his** phone. Scroll slowly. Say nothing for 10 seconds. | Silence after a demo = he imagines owning it |
| 3. Anchor with 3 packages | Show Starter / Business / Premium. Let him pick. Never ask "what's your budget?" | The question becomes *which one*, not *whether* |
| 4. Name the extra cost early | *"The only extra is the domain, ₹999/year, registered in **your** name."* | Kills the hidden-cost fear that stalls small-business deals |
| 5. Ownership guarantee | *"You own the domain, the code and the logins. If you ever leave me, you take everything."* | The #1 fear of Indian small business owners is being locked in by a web guy |
| 6. Small commitment | *"Send the advance and your photos on WhatsApp today — you'll see the first version in 48 hours."* | Speed is your edge over agencies. Use it |
| 7. "I'll think about it" | *"Of course. Should I keep the demo live till Sunday or take it down? Also, your competitor already ranks for 'X in Kolhapur'."* | Gives a reason to answer now, without being pushy |

**Pricing discipline:** never discount more than 10%. If he pushes, remove scope instead of price (*"in that budget we do 3 pages instead of 5"*). Discounting teaches clients your first price is fake.

---

## Part D — Domain for the REAL website

- **Rule:** short, brand-name, `.com`. `shivnerijewellers.com` — no hyphens, no numbers, no "official".
- **Register it in the CLIENT's name and email.** Costs you nothing, and it's the strongest trust signal you can give. If he insists you hold it, keep a written note that he owns it.
- **Where:** Cloudflare Registrar (cheapest renewals), or Hostinger / GoDaddy / BigRock for Indian UPI billing and a GST invoice.
- **Cost reality to tell the client:** `.com` ≈ ₹800–1,200/yr, `.in` ≈ ₹500–800/yr. Avoid `.store` / `.xyz` — they look cheap.
- **Email:** set up `info@hisdomain.com`. Google Workspace ≈ ₹150–250/month, or free with cPanel hosting. A Gmail-only business looks five years behind.

---

## Part E — The real build, step by step

### Stage 1 · Collect (Day 0)
1. Fill steps 1–5 of the WebForge tool **while sitting with the client**. His own words in the notes box are gold for AI copy.
2. Send him the "What you need to give us" list from the **Handover** tab on WhatsApp. Give a deadline.
3. **Take the advance before you start.** No exceptions — this filters out time-wasters.

### Stage 2 · Generate (Day 0–1)
1. Output tab → **Copy Master Prompt**.
2. In Antigravity, create a new empty folder and open it as the workspace.
3. Paste the prompt into the Agent panel.
4. **Let it write `PLAN.md` first and read that plan before it codes.** Correcting a misunderstanding there is 10× cheaper than after the code exists.
5. When it finishes, run it locally and go through the **QC Checklist** tab on a real phone.

### Stage 3 · Demo (Day 2–3)
1. Deploy to Netlify (drag & drop the folder).
2. On your own phone test: call link, WhatsApp link, map pin, contact form delivery.
3. Paste the link into WhatsApp to yourself; fix the OG image if the preview card is ugly.
4. Send with a voice note. Ask for feedback **in one round**, not ten.

### Stage 4 · Launch (Final day)
1. Take the balance payment.
2. Register / point the client's domain → add it as a custom domain in Netlify (or move files to his cPanel).
3. Set up **Google Search Console + Analytics 4 + Google Business Profile** with the *client's* email as owner and yourself as manager.
4. Submit `sitemap.xml` in Search Console.
5. Send the Handover sheet as a PDF + a 5–10 minute screen recording (how to change a photo, a price, a phone number).
6. Add the site to your portfolio and ask for a Google review of **your** agency.

> 💰 **The real money is the AMC, not the website.** Offer ₹4,000–8,000/year for hosting + domain + 6 changes + backup. Twenty AMC clients = ₹1,00,000+/year for very little work — and they never leave you.

---

## Part F — Hosting the real site

| Situation | Use | Cost |
|---|---|---|
| Small static site, non-technical client | **Netlify free** (or Cloudflare Pages) | ₹0 |
| Client wants WordPress, wants to edit himself, wants an email id | Hostinger / cPanel shared hosting (Indian billing, UPI, GST invoice) | ₹3,000–6,000/yr |
| Heavy images, lots of traffic, e-commerce later | Cloudflare Pages (unlimited free bandwidth) or a VPS | ₹0 → ₹600/mo |
| You want to resell hosting as AMC | One reseller plan, all clients under it | ~₹8,000–15,000/yr for many sites |

**Golden rule:** create the hosting account with the **client's email as owner** and yourself as collaborator. It protects you from "you stole my website" and protects him from "the web guy disappeared".

---

## Part G — Objections and exact replies

| Objection | Reply |
|---|---|
| "I already have Instagram / Google Maps." | "Instagram is rented space — the algorithm decides who sees you. A website is yours. And when someone searches 'best jeweller in Kolhapur', Instagram does not appear. A website does." |
| "It's too expensive." | "It's ₹19,999 one time — less than one day's sales for you — and it works every day for five years. Compare that to a newspaper ad that dies the same evening." |
| "I can't operate it." | "You don't have to. Send me a photo on WhatsApp, I'll put it up. And I'll give you a 5-minute video showing how to change a price yourself." |
| "My nephew will do it free." | "Free usually means six months. I'll give you a live demo in 48 hours and a written delivery date. If I miss the date, you don't pay the balance." |
| "What if you disappear?" | "The domain, hosting and code are in your name and email from day one. You can hand the logins to anyone tomorrow." |
| "Does a website really bring customers?" | "Not by magic. But today your customers already check Google before visiting. Right now they find your competitor. I'll also set up your Google Business Profile properly — that's what actually brings the calls." |

---

## Part H — Your own agency setup (do once)

- [ ] Buy your agency domain; create `demo.yourdomain.com` as a portfolio of all client demos
- [ ] Free Netlify + Cloudflare accounts under a dedicated agency email
- [ ] WhatsApp Business account with your 3 packages in the catalogue (use the Packages tab as the source)
- [ ] A branded PDF version of the Handover sheet — use it for every client. Paper makes the deal feel real
- [ ] Google Sheet: client · package · amount · advance received · domain expiry · AMC renewal date. **Renewals are where agencies make real money**
- [ ] Ask every happy client for a Google review + permission to show the site in your portfolio

---

## Quick reference — the whole flow in one line

> Fill WebForge (5 tabs) → copy Master Prompt → paste in Antigravity → read `PLAN.md` → build → QC on a real phone → deploy to Netlify → send demo link with a 7-day deadline → 50% advance → launch on client's own domain → Handover PDF + walkthrough video → sell the AMC.

---

## Client portal — what it is and how to use it

A **portal page** is one small `.html` file you generate per client (Export centre → *Client portal page*). It shows him:

- his demo link and live website
- package value, amount paid, balance due
- AMC amount, next renewal date, domain expiry date
- a pre-launch progress bar from your QC checklist
- a WhatsApp / call / email button that reaches you directly

**Security, honestly:** the page asks for the last 4 digits of his mobile number before opening. That is a *courtesy screen, not real security* — anyone who reads the file can see the data inside. It is perfect for sharing payment status and renewal dates with one client. Do **not** put passwords, GST numbers or bank details on it.

**How to send it:** generate the file, then either WhatsApp the `.html` file to him, or drop it into the same Netlify folder as his site so it lives at `hisdomain.com/portal.html`.

## Netlify: the exact sequence

1. Build a folder named `clientname-site` with `index.html`, the other pages, and an `assets/` folder.
2. Open <https://app.netlify.com/drop> and drag the whole folder in.
3. Rename the site (Site settings → Change site name) so the URL is readable.
4. Send that URL to the client. This is the demo.
5. After payment: buy the domain **in the client's own account**, add it under Domain management, and set DNS —
   `A @ 75.2.60.5` and `CNAME www clientname.netlify.app`.
6. Wait for the free SSL (up to 24 hours), then turn on **Force HTTPS**.
7. For any later update: Netlify → Deploys → drag the updated folder. The URL never changes.

Free tier: 100 GB bandwidth/month, unlimited deploys, free SSL. That covers any local business site.
