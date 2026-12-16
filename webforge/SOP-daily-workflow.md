# WebForge — How to make this agent work for you in real time

A step-by-step operating manual. The tool is built; this is how it turns into money.

---

## 0 · The one-paragraph version

**WebForge** holds the client's information and produces the documents. **Google Antigravity** writes the website code from the prompt WebForge generates. **Netlify** hosts it for free. **WhatsApp** closes the deal. You only do four things by hand: meet the client, read the plan Antigravity writes, check the site on a real phone, and ask for the money.

---

## 1 · Set it up once (60 minutes, do this today)

| # | Task | Where |
|---|---|---|
| 1 | Open `index.html` in Chrome → menu → **Save and share → Install page as app**. It gets its own icon and works with **no internet**. | Chrome |
| 2 | Keep a copy in Google Drive so any computer can open it. | Drive |
| 3 | Fill **Agency settings** — name, phone, email, address, **GSTIN**, SAC `998314`, invoice prefix, demo domain. Every invoice, proposal and WhatsApp message reads from here. | Clients tab |
| 4 | Set your **3 packages** to your real rates. Never edit prices in front of a client. | Packages tab |
| 5 | Buy your agency domain, create `demo.youragency.com` on Netlify. | Registrar + Netlify |
| 6 | Install **Google Antigravity** and sign in. | antigravity.google |
| 7 | Create a Drive folder `WebForge-backups` for the monthly backup. | Drive |

> Installing as an app matters: the whole tool is one HTML file with no server. It runs offline, on a laptop, in front of a client, in a shop with bad network.

---

## 2 · Who does what

| Tool | Role | How often you touch it |
|---|---|---|
| **WebForge** | The brain — clients, prompts, money, documents, renewals | Every client contact |
| **Antigravity** | The hands — writes the website from your prompt | Twice per client (build, then refine) |
| **Netlify** | The shelf — hosts demo and live site | Once per client (drag & drop) |
| **WhatsApp** | The mouth — closes deals, collects money | Daily |

---

## 3 · The client meeting — 15 minutes, laptop open

1. **Client + Business tabs.** Type his answers *while he speaks*. His exact words go in the notes box — that is what makes the AI copy sound like him instead of like a template.
2. **Business tab → Smart suggestions.** Pick his business type → **Insert all**. You instantly have the sections, local SEO keywords, FAQs and photo list for his industry.
3. **Design tab.** Ask *"which colours do you like?"* and click a palette. He chooses; you never argue about design.
4. **Packages tab.** Turn the laptop to him. Let him pick one of the three. Say the price — then **stop talking**.
5. **Client tab.** Status → `Lead`. Set *Next follow-up* two days out.
6. Before he leaves, send the **Content checklist PDF** (Export tab) on WhatsApp.

---

## 4 · The build — same day or next morning

1. Create a folder named after the slug shown on the Build tab. Open that folder in Antigravity.
2. **Documents tab → Copy master prompt** → paste into Antigravity's Agent panel → send.
3. **Read `PLAN.md` before letting it code.** If the plan misunderstands the business, correct it there — ten times cheaper than after the code exists.
4. Let it build. Run the site locally. Tick through the **QC tab** on a real phone (not the browser preview).
5. Drag the folder onto `app.netlify.com/drop`. On your own phone, test: call button, WhatsApp link, map pin, contact form.
6. Paste the link in a WhatsApp chat to yourself — if the preview card looks bad, the OG image is wrong.
7. Status → `Demo sent`, set the demo-sent date, send the **demo WhatsApp message** from the WhatsApp tab.

---

## 5 · Your daily 20 minutes

**Morning — 5 min**
Open the Clients tab. Anything in **Renewals & follow-ups** gets done first. That is money already promised to you.

**Morning — 5 min**
Every client on `Demo sent` for more than 2 days gets the follow-up message. Use the WhatsApp tab — do not type it fresh. Consistency closes more deals than cleverness.

**Evening — 10 min**
Build or refine. For changes use the **Round-2 refine prompt**; it explicitly forbids Antigravity from touching anything you did not list.

---

## 6 · Weekly and monthly

| When | Do this | Why |
|---|---|---|
| **Friday** | Export the **Excel workbook**, read the Money sheet's *Outstanding* column, chase anyone who owes you | Cash flow |
| **Friday** | Read the **conversion %** on the dashboard | Below 40% = your demo or pricing needs work, not your effort |
| **1st of month** | **Full backup** (.json) to Drive; send the workbook to your CA | Your renewal income lives in that file |
| **Quarterly** | Raise package prices 10%. Existing AMC clients keep their old rate | Loyalty is worth something; say so |

---

## 7 · Closing the money loop

| Moment | Action in WebForge |
|---|---|
| He says yes | WhatsApp tab → *Advance payment request* |
| Money arrives | Invoice tab → enter advance → **Advance receipt (PDF)** → send same day |
| Before launch | Invoice tab → **Assign next invoice no.** → **Tax invoice (PDF)** |
| Site goes live | WhatsApp tab → *Website launched*. Enter domain expiry + AMC dates |
| 2 weeks before AMC | Renewals panel flags it → *AMC renewal* message |

**Rule that protects you:** the balance is paid **before** you connect his own domain. After launch you have no leverage.

---

## 8 · When Antigravity gives a bad result

| Symptom | Fix |
|---|---|
| Generic, lorem-style copy | Your Business tab was too thin. Fill USP, services, testimonials and regenerate. The prompt's content rules only work on real input. |
| Ignored your colours | Refine prompt: *"use the CSS variables already defined in styles.css; do not introduce new colours."* |
| Rebuilt things you did not ask for | Use the **Round-2 refine prompt** — it forbids touching anything not listed. |
| Broken on mobile | Refine prompt: *"test at 360px width and remove horizontal overflow."* Then re-check on a real phone. |
| Invented a certificate or fake review | *"Move every unverified claim into [SQUARE BRACKETS]."* Then fill them from the client. |
| Too slow to load | *"Remove any animation library, compress images under 250 KB, report the new Lighthouse score."* |

---

## 9 · What to automate next — and what never to automate

**Worth automating later**
- A real backend so the data syncs between phone and laptop (today it is one file per browser)
- Automatic renewal reminders by email or WhatsApp
- A payment link (Razorpay/UPI) printed on the invoice
- Auto-deploy to Netlify from Antigravity

**Never automate**
- The first meeting
- The demo viewing (it must happen on *his* phone, in front of you)
- Asking for the money

Those three are where the deal is won. A client can feel when a machine is doing it.

---

## 10 · Your files

| File | What it is |
|---|---|
| `index.html` | The whole tool. One file. Copy it anywhere. |
| `app.js` + `shell.html` | The source. Edit `app.js`, then run `python3 build.py`. |
| `test.js` / `audit.js` | 139 functional tests + 27 integrity checks. Run with `node test.js`. |
| `GUIDE-demo-to-real-website.md` | Demo hosting, closing scripts, domain rules. |
| `SOP-daily-workflow.md` | This file. |

**If anything ever behaves strangely:** export a full backup first, then reload the page. Corrupt saves are detected and rebuilt automatically.

---

## The new modules — where each fits in your day

| Moment | Tab | What you do |
|---|---|---|
| Start of a new project | **Start** | Follow the 12 steps in order. Nothing is skipped. |
| Client has no photos | **Design → AI images** | Type a keyword, get 6 working AI image URLs. Free, no API key. Swap in real photos before launch. |
| Sending the quote | **Invoice → Copy UPI payment link** | A `upi://pay` link for the exact balance due. No gateway, no fees. Also a QR image link. |
| Antigravity is building | **Code** | Paste in the floating WhatsApp button, JSON-LD, OG tags, robots.txt, sitemap. Ten minutes saved per site. |
| Client asks for the first change | **Revisions** | Log it. It counts against his free rounds. Send him the "how to send change requests" sheet. |
| Site approved | **Export → Netlify deploy checklist** | Folder layout, drag-and-drop steps, DNS records, domain-connect sequence. |
| Advance paid | **Export → Client portal page** | Download `client-portal.html`, send it to him. Status, links, payments, renewal dates — on his phone. |
| After launch (the upsell) | **Prompts** | 16 prompts pre-filled with his business: GBP posts, Instagram captions, blog, Google Ads, FAQs, legal pages. This is what the AMC actually pays for. |
| Every Monday | **Clients → Renewals** | Every due date with a one-tap WhatsApp reminder. Email templates are in Export → Renewal email pack. |

## Email reminders (free, no account)

The Export centre gives you a **Renewal email pack** with three ready emails:

1. **AMC renewal** — states the due date, lists what the AMC covers, asks for UPI payment.
2. **Domain expiry** — urgent tone, explains the site will stop opening.
3. **Check-in follow-up** — soft, for clients who are not yet due.

They open in your own mail app (`mailto:`), pre-filled with the client's email, subject and body. No email service, no monthly fee.
