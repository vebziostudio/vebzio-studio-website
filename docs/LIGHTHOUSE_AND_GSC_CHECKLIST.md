# Lighthouse & Google Search Console Checklist — Vebzio Studio

- [ ] Run `node audit.mjs http://localhost:4173` (or `https://vebziostudio.me`) and verify Lighthouse Performance/SEO/Accessibility ≥ 90/95.
- [ ] Verify `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `privacy.html`, `terms.html`, and `refund.html` return HTTP `200`.
- [ ] Verify Open Graph (`og:image`, `og:title`, `og:description`) and JSON-LD (`Organization`, `WebSite`, `WebPage`).
- [ ] Submit `https://vebziostudio.me/sitemap.xml` in Google Search Console.
- [ ] Verify GA4 / GTM conversion events fire on enquiry submission.

