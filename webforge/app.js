/* ==========================================================================
   WebForge — Web Design Agency OS
   Single-file logic. Data lives in localStorage (db). index.html is generated.
========================================================================== */

const DB_KEY = "webforge.v2";
const OLD_KEY = "webforge.v1";

/* ---------------- reference data ---------------- */
const BIZ_TYPES = [
 "— select —","Retail shop / Showroom","Jewellery","Clothing & Fashion Boutique","Restaurant / Café / Bakery",
 "Sweet shop / Food brand","Salon / Spa / Barber","Gym / Fitness studio","Clinic / Doctor / Hospital",
 "Dentist","Diagnostics / Pathology lab","Pharmacy / Medical store","Coaching class / Institute / School",
 "College / University","Real estate / Builders","Interior design / Architects","Construction / Contractors",
 "Automobile / Car showroom","Garage / Car service","Travel agency / Tour operator","Hotel / Resort / Rooms",
 "Event management / Wedding planner","Photographer / Videographer","CA / Tax consultant","Advocate / Law firm",
 "Insurance agent","Loan / Finance / NBFC","IT company / Software services","Digital marketing agency",
 "Manufacturing / Factory","Trading / Wholesale / Distributor","Agri business / Dairy / Seeds","Logistics / Transport / Courier",
 "NGO / Trust / Religious","Beauty & cosmetics","Electronics / Mobile shop","Furniture / Home décor","Pet clinic / Pet shop",
 "Tailor / Boutique stitching","Printing press","Security services","Cleaning services","Freelancer / Personal brand","Other"
];

const PALETTES = [
 {n:"Jewellery / Luxury", c:["#0E1116","#C9A227","#E8D9A0"]},
 {n:"Restaurant / Food",  c:["#B03A2E","#F4B942","#2E2118"]},
 {n:"Sweet shop",         c:["#E23E57","#FFB627","#FFF3E0"]},
 {n:"Salon / Beauty",     c:["#3B2A3F","#E2A0BF","#F7D6E0"]},
 {n:"Clinic / Health",    c:["#0E7490","#3DDC97","#F0FBFA"]},
 {n:"Gym / Fitness",      c:["#111111","#FF5722","#F5F5F5"]},
 {n:"Education / Coaching",c:["#1E3A8A","#F59E0B","#F8FAFC"]},
 {n:"Real estate",        c:["#1F2937","#C79A4B","#F5F1E8"]},
 {n:"Tech / Startup",     c:["#0B1020","#6D5EF6","#4CC2FF"]},
 {n:"Agri / Dairy",       c:["#2F5D3A","#8BC34A","#F4F7EC"]},
 {n:"Travel / Hotel",     c:["#0F5C6E","#F2A65A","#FFF8EE"]},
 {n:"Corporate / CA",     c:["#16324F","#3F8EFC","#F2F5F9"]},
 {n:"Fashion / Boutique", c:["#1A1A1A","#D4A5A5","#FAF6F2"]},
 {n:"Festive / Indian",   c:["#7A1F3D","#F0A500","#FFF6E5"]}
];

const DEFAULT_PKGS = [
 { id:"basic", name:"Starter Presence", price:"₹5,999", time:"3–4 days", pages:"3 pages (Home, About, Contact)",
   features:
`3-page website: Home, About, Contact
Hero section with gradient/image background, headline, subheadline and a clear CTA button
Services overview — 3 service cards with icons
Why Choose Us — 3–4 key benefits with icons
Testimonials preview (2–3 reviews with names)
About page: business story, mission & values, owner introduction, years of experience, certifications
Image gallery (4–6 photos)
Contact page: form with Name, Email, Phone, Service Interested, Message + validation
Business hours displayed prominently
Embedded Google Map + "Get Directions" link
Click-to-call phone buttons
Floating WhatsApp click-to-chat button (always visible)
Social media links
Sticky navigation bar with smooth scroll and active-section highlighting
Animated hamburger menu for mobile
Fade-in animations on scroll (Intersection Observer)
Back-to-top button
Google Fonts + Font Awesome icons
CSS variables so colours can be changed in one place
Basic SEO: meta description, Open Graph tags, semantic HTML5, alt text, LocalBusiness schema
Mobile-first responsive (320px / 768px / 1024px)
Single HTML file — no build step, opens by double-clicking
1 free revision round
Deployed to free hosting with a live link
Handover PDF + 10-minute walkthrough video` },
 { id:"standard", name:"Business Growth", price:"₹12,999", time:"7–9 days", pages:"6 pages (Home, About, Services, Gallery, Testimonials, Contact)",
   features:
`6-page website: Home, About, Services, Gallery, Testimonials, Contact
Full-screen hero with parallax background, animated headline, 2 CTAs and a scroll indicator
Animated stats counters (4 stats, count-up on scroll)
Services grid — 6 cards with icon, title, description and hover elevation
Why Choose Us — 4–6 benefits in an alternating image-and-text layout
Auto-rotating testimonial slider with star ratings and customer photos
Bold CTA band with contact details
About page: story timeline, founder's message, mission & vision cards, core values, team cards, certifications and awards
Services page: 2–3 paragraph description per service, feature list, price indicator, "Enquire" button
"How We Work" process section (4–5 numbered steps)
Gallery page: masonry grid, 12–18 images, category filtering, lightbox with navigation
Testimonials page: 6–9 detailed reviews, visual rating breakdown bars, link to leave a Google review
Advanced contact form: real-time validation, service dropdown, preferred-contact radio, file upload, success and error states
Full-width Google Map + directions link
Breadcrumb navigation and active-page highlighting
3-column footer with quick links and social icons
Premium design: glassmorphism cards, gradient overlays, 60-30-10 colour rule, 2 Google Fonts, 8px spacing system, layered shadows
Lazy-loaded images, scroll progress bar, cookie consent banner, page loading screen
Advanced SEO: Open Graph + Twitter Cards, LocalBusiness schema, canonical URLs, sitemap reference, favicon and apple-touch-icon
Accessibility (WCAG 2.1): ARIA labels, keyboard navigation, visible focus, 4.5:1 contrast, skip-to-content link
2 free revision rounds
Free hosting + custom domain connection (domain cost extra)
Training so the client can change photos and text himself
30 days free support after launch` },
 { id:"premium", name:"Premium Digital Presence", price:"₹19,999", time:"15–18 days", pages:"10 pages (Home, About, Services, Gallery, Testimonials, Blog, FAQ, Booking, Contact, Privacy)",
   features:
`10-page website: Home, About, Services, Gallery, Testimonials, Blog, FAQ, Booking, Contact, Privacy & Terms
HOME — fullscreen video or slider hero, animated gradient overlay, typing headline, 3 CTAs, trust badges
HOME — 13 sections: stats counters, services grid, about preview with parallax, dark Why-Choose-Us, filterable portfolio, testimonial carousel, process timeline, awards marquee, blog preview, FAQ accordion, CTA band, newsletter signup
ABOUT — company journey timeline, mission & vision, 6–8 core values, leadership flip-cards, full team grid, company culture, certifications, partner logo wall
SERVICES — category tabs, 8–12 detailed services with features and price indicators, package comparison table, 5–6 step workflow, tools/technology grid, service guarantee, case studies, interactive price calculator, service FAQs
GALLERY — masonry layout with 20–30 images, animated category filtering, lightbox with keyboard navigation and zoom, video gallery, before/after comparison slider, Instagram feed block
TESTIMONIALS — aggregate rating, star breakdown bars, filter + sort + search, 12–15 detailed reviews, video testimonials, trust badges, customer success metrics, review submission form
BLOG — featured post, category filters, 6–9 complete posts of 500+ words each, sidebar with search, popular posts, categories, tags and newsletter, pagination
FAQ — search bar, category tabs, 20–30 questions in an accordion
BOOKING — 4-step interactive form: choose service → pick date and time on a calendar → your details → confirmation, with a progress indicator, add-to-calendar and print buttons
CONTACT — 3 contact cards, advanced form with spam protection and file upload, interactive map, live open/closed status for today, download centre for brochure and price list
PRIVACY & TERMS — anchored table of contents, privacy policy, terms of service, refund/cancellation policy, cookie policy
Sticky header with dropdown menus and blur-on-scroll, plus a full-screen animated mobile menu
5-column footer with newsletter signup and payment icons
Full design system: colour shades, 10-step type scale, 8px spacing grid, 5 elevation levels, border-radius scale
Glassmorphism, gradient and mesh backgrounds, 3D card flips, multi-layer parallax
Preloader, scroll progress bar, counter animations, typing effect, staggered reveals
Modals, tooltips, tabs, accordions, carousels, lightbox and a custom-styled video player
Floating elements: WhatsApp widget with chat popup, click-to-call button, back-to-top, cookie consent, announcement bar
Accessibility to WCAG 2.1 AA + security: spam protection, rel="noopener noreferrer", no inline event handlers
3 free revision rounds + unlimited minor changes during the build
1 year free hosting + domain renewal assistance
1 year priority support on WhatsApp (same-day reply)
Full source code, logins and ownership documents handed over` }
];

/* Detailed page-by-page blueprint per package — injected into the master prompt
   so the AI builds exactly this structure instead of inventing its own. */
const PACKAGE_BLUEPRINT = {
 basic: {
  pages:[
   {n:"Home", s:["Hero: background image or gradient with overlay, headline, subheadline, one primary CTA button",
     "Services overview: 3 cards, each with an icon, title and one-line description",
     "Why Choose Us: 3–4 benefits with icons",
     "Testimonials preview: 2–3 short reviews with customer name and area",
     "Quick contact strip: phone, WhatsApp, address and hours",
     "Footer: business name, tagline, quick links, contact info, social icons, copyright, \"Website by\" credit"]},
   {n:"About", s:["Page header with title and background image",
     "Business story: how it started, who runs it, what it stands for",
     "Mission and values as 3–4 short blocks",
     "Owner/team introduction with a photo",
     "Years of experience highlight",
     "Certifications and awards (only if the client supplied them)",
     "Image gallery of 4–6 photos"]},
   {n:"Contact", s:["Contact form: Name, Email, Phone, Service Interested In, Message — with validation and clear error messages",
     "Business hours displayed prominently, today highlighted",
     "Embedded Google Map with a Get Directions link",
     "Direct contact block: click-to-call phone, mailto email, full address",
     "WhatsApp click-to-chat button",
     "Social media links"]}
  ],
  design:"Modern, clean and professional. Single accent colour for CTAs. Google Font (Poppins, Inter or Roboto). Border radius 8–12px. Subtle box shadows. 0.3s ease transitions. Hover lift on cards. No heavy animation libraries — Intersection Observer only.",
  interactive:["Hamburger mobile menu with smooth animation","Smooth scroll to sections from the menu","Contact form with validation and inline messages","Floating WhatsApp button bottom-right","Click-to-call links","Fade-in on scroll via Intersection Observer","Active menu item highlighted by scroll position","Back-to-top button after scrolling 500px"],
  tech:"Single HTML file with embedded CSS and JS. CDN links allowed for Font Awesome 6 and Google Fonts only. No jQuery. Vanilla JS only."
 },
 standard: {
  pages:[
   {n:"Home", s:["Full-screen hero with parallax background, animated headline and subheadline, 2 CTAs (primary + secondary), animated scroll-down indicator",
     "Stats bar: 4 animated counters (years, customers, projects, awards) that count up when scrolled into view",
     "Services overview: 6 cards with icon, title, short description and a Learn More link, hover elevation",
     "Why Choose Us: 4–6 benefits in an alternating image-and-text layout with fade-in",
     "Testimonials: auto-rotating slider, star ratings, circular customer photos, pause on hover",
     "CTA band: bold headline, supporting line, action button, phone and WhatsApp"]},
   {n:"About", s:["Page header with breadcrumb and background image",
     "Our Story with a milestone timeline",
     "Founder's message",
     "Mission and Vision as side-by-side cards",
     "Core Values: 4–6 cards with icons",
     "Team: cards with photo, name, designation, short bio and social links",
     "Certifications and awards display"]},
   {n:"Services", s:["Page header with description",
     "One detailed card per service: icon, name, 2–3 paragraph description, key-features list, price indicator, Enquire button",
     "How We Work: 4–5 numbered process steps with icons and a connecting line",
     "Service promise / guarantee with trust badges"]},
   {n:"Gallery", s:["Page header",
     "Filter bar: All plus 2–3 categories, with smooth transitions",
     "Masonry or grid layout, 12–18 images, lazy loaded",
     "Hover overlay showing the title",
     "Lightbox on click with previous/next and a counter"]},
   {n:"Testimonials", s:["Page header with the aggregate rating and total review count",
     "6–9 detailed review cards: photo, name, designation, star rating, date, review text",
     "Visual rating breakdown bars (5★ to 1★)",
     "Call to action to leave a Google review"]},
   {n:"Contact", s:["Page header",
     "3 contact cards: Visit Us (address + directions), Call Us (all numbers + hours), Email Us (addresses + response time)",
     "Advanced form: name, email, phone, service dropdown, preferred contact method radio, message, optional file upload, loading state on submit, success and error messages",
     "Full-width embedded Google Map with directions link",
     "Weekly business hours with today highlighted"]}
  ],
  design:"Premium and polished. Glassmorphism on cards (backdrop-filter blur, semi-transparent background, subtle border). Gradient overlays. 60-30-10 colour rule. Two Google Fonts (one heading, one body). 8px spacing system. Multi-layer shadows. Border radius 12–20px. Micro-interactions on every interactive element.",
  interactive:["Sticky navigation with a blurred background on scroll","Smooth scroll with header offset","Parallax on hero sections","Lazy loading for images","Intersection Observer reveal animations","Auto-playing testimonial carousel","Image lightbox with keyboard navigation","Gallery filtering with transitions","Real-time form validation","Floating WhatsApp widget","Scroll progress bar at the top of the page","Back-to-top button","Active page highlighting in the nav","Breadcrumb navigation","Cookie consent banner stored in localStorage","Page loading screen"],
  tech:"Single HTML file with embedded CSS and JS. CDN links allowed for Font Awesome 6, Google Fonts, and optionally GLightbox for the lightbox and AOS for scroll animation. No jQuery. Vanilla JS only. If a separate file per page is chosen instead, share one CSS and one JS file across all pages."
 },
 premium: {
  pages:[
   {n:"Home", s:["Fullscreen hero: video background or image slider, animated gradient overlay, subtle particle background, typing-effect headline, 2–3 CTAs, trust badges",
     "Stats counter bar: 4 stats with count-up animation and icons",
     "Services overview: 6–8 cards in a responsive grid with staggered reveal",
     "About preview: two-column image and text with a parallax image and a Read Full Story link",
     "Why Choose Us on a dark background for contrast: 6 reasons with icons",
     "Portfolio showcase: filterable thumbnails with hover overlay and a View All link",
     "Testimonials carousel: 5–7 reviews with quote, name, designation, company, rating and photo",
     "Our Process: 4–5 timeline steps with icons and a connecting line",
     "Awards and certifications logo grid with an infinite marquee",
     "Blog preview: 3 latest posts with image, title, excerpt and date",
     "FAQ preview: 4–5 questions in an accordion",
     "CTA section on a contrasting background with click-to-call and WhatsApp",
     "Newsletter signup with a privacy note"]},
   {n:"About", s:["Page hero with breadcrumb",
     "Our Journey milestone timeline with images",
     "Mission and Vision cards",
     "Core Values: 6–8 cards",
     "Leadership: founder featured, team as flip cards (photo and name in front, bio on the back)",
     "Full team grid",
     "Company culture with office photos",
     "Certifications and awards",
     "Partners and clients logo wall"]},
   {n:"Services", s:["Page hero with overview text",
     "Category tabs or filters if services are grouped",
     "8–12 detailed service blocks alternating left and right: icon, name, 150–200 word description, feature list, starting price, Book Now button",
     "Package comparison table highlighting the recommended option",
     "How We Deliver: 5–6 step workflow diagram",
     "Tools and technologies grid (if applicable)",
     "Service guarantee and trust badges",
     "3–4 case studies in Challenge / Solution / Result format",
     "Interactive price calculator: service dropdown, options, estimated price, Get Accurate Quote button",
     "Service FAQs in an accordion"]},
   {n:"Gallery", s:["Page hero",
     "Filter bar with active highlighting and smooth transitions",
     "Masonry layout, 20–30 images, lazy loaded, animated filtering",
     "Hover overlay: title, category, view icon",
     "Lightbox: prev/next, counter, caption, zoom, keyboard navigation (arrows and ESC)",
     "Video gallery with play overlays opening a modal player",
     "Before/after comparison slider (for salon, renovation or similar businesses)",
     "Instagram feed block linking to the profile",
     "3–4 featured case studies"]},
   {n:"Testimonials", s:["Page hero with overall rating and total review count",
     "Rating summary with visual star breakdown bars",
     "Filter by rating, sort by recent/highest/most helpful, search reviews",
     "12–15 detailed review cards: photo, name, designation, rating, date, title, 100–200 word review, service availed, verified badge",
     "Video testimonials in a modal player",
     "Trust badges and external platform ratings with links",
     "Customer success metrics",
     "Review submission form, or a prominent link to Google Reviews"]},
   {n:"Blog", s:["Page hero with a search bar",
     "Featured post in a large card",
     "Category filter tabs",
     "Grid of 6–9 complete posts of 500+ words each: 16:9 image, category tag, title, excerpt, author with avatar, date, read time",
     "Sidebar: search, popular posts with thumbnails, categories with counts, tag cloud, newsletter, social follow",
     "Pagination or Load More"]},
   {n:"FAQ", s:["Page hero with a search bar and a contact link",
     "Category tabs: General, Services, Pricing, Support, Policies",
     "20–30 questions in an accordion with smooth expand and an icon rotation",
     "Still have questions: quick contact form plus phone, WhatsApp and email options"]},
   {n:"Booking", s:["Page hero: Book an Appointment",
     "Step 1 — select a service from clickable cards showing name, icon and price",
     "Step 2 — interactive calendar with available dates highlighted and time slots in 30-minute intervals",
     "Step 3 — customer details: name, email, phone, address, additional requirements",
     "Step 4 — confirmation summary with edit buttons, terms checkbox and Confirm Booking",
     "Progress indicator and per-step validation",
     "Success screen with Add to Calendar and Print buttons",
     "Urgent booking: direct call and WhatsApp buttons"]},
   {n:"Contact", s:["Page hero",
     "3 contact cards: Visit Us, Call Us, Email Us",
     "Advanced form: first and last name, email, phone, company, service dropdown, how you heard about us, message, file attachment, preferred contact method, best time to contact, spam protection, loading state",
     "Interactive Google Map with a directions link",
     "Weekly hours with a live open/closed status for today",
     "Social media buttons",
     "Alternative contact: WhatsApp chat and meeting link",
     "Download centre: brochure, catalogue, price list"]},
   {n:"Privacy & Terms", s:["Anchored table of contents",
     "Privacy policy: information collected, how it is used, data security, third-party services, cookies, user rights, contact",
     "Terms of service: acceptance, service description, user responsibilities, payment terms, intellectual property, limitation of liability, governing law, dispute resolution",
     "Refund and cancellation policy",
     "Cookie policy and how to manage cookies"]}
  ],
  design:"Ultra-premium. A full design system in CSS variables: primary, secondary and accent each with light/base/dark shades, eight neutral greys, and semantic success/warning/error colours. A 10-step type scale (12, 14, 16, 18, 20, 24, 30, 36, 48, 60px) with 1.2 line-height on headings and 1.6 on body. An 8px spacing grid (8, 16, 24, 32, 48, 64, 96, 128). Five elevation levels of box-shadow. Border radius scale 8 / 12 / 20 / 30 / full. Glassmorphism with backdrop-filter blur, gradient and mesh backgrounds, 3D transforms with preserve-3d, and multi-layer parallax. Two Google Fonts.",
  interactive:["Professional preloader that fades out","Scroll progress bar at the top","Count-up number animations triggered in viewport","Typing effect on the hero headline with a blinking cursor","Staggered fade, slide and scale reveals via Intersection Observer","Hover: buttons scale and deepen their shadow, cards lift, images zoom to 1.1, links animate their underline, icons rotate or pulse","Modals with fade and scale entrance, backdrop blur, close on backdrop or ESC, focus trapped inside","Tooltips that avoid the viewport edge","Keyboard-accessible tabs with an animated active indicator","Accordions with icon rotation","Carousels with autoplay, pause on hover, arrows, dots, swipe support and infinite loop","Lightbox with zoom, captions, thumbnails and keyboard navigation","Custom-styled video player","Forms with floating labels, focus and error states, character counts, input masks and drag-and-drop file upload with preview and progress","Floating WhatsApp widget with a chat popup and prefilled message","Floating click-to-call button on mobile with a pulsing ring","Back-to-top appearing after 500px","Cookie consent banner remembering the choice in localStorage","Dismissible announcement bar"],
  tech:"Single HTML file with embedded CSS and JS. CDN links allowed for Font Awesome 6.5, Google Fonts (2 fonts), and optionally AOS, GLightbox and Swiper.js. Strict mode, DOMContentLoaded, event delegation, debounced scroll handlers, try/catch error handling. No jQuery, no console.log left in the output."
 }
};

/* business-type intelligence: match keywords -> suggestions */
const BIZ_INTEL = [
 {k:["jewellery","jeweler","gold","silver"],
  s:["Hero with the best bridal set photo + making-charge transparency line","Live rate card table (gold/silver per gram + making %)","Collections grid: Bridal, Daily wear, Silver, Gifting","Old-gold exchange policy explained in 3 steps","BIS hallmark certificate photo + certificate number","Store visit CTA with map and festive timing"],
  kw:["best jeweller in {city}","gold jewellery shop {city}","bridal jewellery set {city}","silver articles {city}","old gold exchange {city}","BIS hallmarked jewellery {city}"],
  f:["Are your ornaments BIS hallmarked?","What are your making charges per gram?","Do you buy back or exchange old gold?","Can I see the design before you make it?","Do you give a certificate and bill with GST?","How long does a custom order take?"],
  t:["BIS hallmark certified","Transparent making-charge rate card","Free lifetime polishing","Old gold exchanged at live rate"],
  p:["Shop board + interior","Bridal sets on velvet trays","Close-up of hallmark stamp","Owner/team at the counter","Rate card board","Customer receiving an order"]},

 {k:["restaurant","cafe","bakery","food","sweet","hotel kitchen"],
  s:["Hero with the signature dish + “Order on WhatsApp” button","Full menu with prices, grouped by category","Photo gallery of dishes (grid, not carousel)","Today's special / offers banner","Table booking form with date-time-party size","Location, parking info and hours"],
  kw:["best {type} in {city}","{type} near me {city}","{city} {type} menu price","pure veg {type} {city}","birthday party hall {city}"],
  f:["Do you have pure veg / Jain options?","What are your timings and do you deliver?","Is parking available?","Do you take bulk or party orders?","Do you accept UPI?","Can I book a table for 20 people?"],
  t:["FSSAI licence displayed","Fresh ingredients sourced daily","Hygiene-rated kitchen","4.5★ with 500+ Google reviews"],
  p:["Signature dish close-up","Interior seating","Kitchen/pass","Menu board","Team in uniform","Packaging for delivery"]},

 {k:["salon","spa","barber","beauty","parlour","cosmetic"],
  s:["Hero with a styled result photo + “Book appointment” button","Service menu with prices and duration","Before/after gallery","Staff profiles with specialities","Online booking form (service, date, time, stylist)","Offers and membership packages"],
  kw:["best salon in {city}","hair salon {city}","bridal makeup {city}","spa near me {city}","mens haircut {city}"],
  f:["Do I need an appointment or can I walk in?","How long does a bridal makeup session take?","Which brands of products do you use?","Do you offer home service?","What are your bridal package rates?","Do you have separate timing for ladies?"],
  t:["Certified stylists","Branded products only","Sterilised tools for every client","Bridal specialists with 200+ brides"],
  p:["Styling in progress","Before/after pairs","Salon interior","Product shelf","Team photo","Bridal makeup result"]},

 {k:["clinic","doctor","hospital","dentist","diagnostic","pathology","pharmacy","medical"],
  s:["Hero with doctor photo + “Book appointment” button","Doctor profile: qualification, experience, registration number","Services / treatments list with plain-language descriptions","Appointment form (name, phone, problem, preferred time)","Timings, emergency contact and insurance accepted","Patient testimonials + clinic photos"],
  kw:["best {type} in {city}","doctor near me {city}","{type} clinic {city}","dentist {city}","pathology lab {city}"],
  f:["Do I need an appointment?","What are your consultation fees?","Do you accept insurance / cashless?","What are your emergency timings?","Do you provide reports online?","Which languages does the doctor speak?"],
  t:["Registered practitioner (registration no. displayed)","Modern diagnostic equipment","Reports on WhatsApp within hours","Cashless insurance accepted"],
  p:["Doctor in consultation","Reception/waiting area","Equipment","Certificates on the wall","Clinic entrance","Staff team"]},

 {k:["coaching","institute","school","college","academy","class","education"],
  s:["Hero with results banner + “Book free demo class” button","Courses / batches table with fees, timing and duration","Results and toppers section with photos and scores","Faculty profiles with qualifications","Student testimonials + parent reviews","Admission enquiry form + demo class booking"],
  kw:["best coaching in {city}","{subject} classes {city}","{type} near me","cbse tuition {city}","competitive exam coaching {city}"],
  f:["What are the batch timings and fees?","Do you take a demo class before admission?","What is the batch size?","Do you provide study material and tests?","What were your results last year?","Is there a refund policy?"],
  t:["Toppers with 95%+ every year","Small batches (max 25 students)","Weekly tests + parent reports","Experienced faculty"],
  p:["Classroom in session","Toppers with mark sheets","Faculty teaching","Study material","Notice board of results","Building entrance"]},

 {k:["real estate","builder","property","interior","architect","construction","contractor"],
  s:["Hero with the best project render/photo + “Download brochure” button","Projects / portfolio grid with location, size and price band","Services list with a clear process (consult → design → execute → handover)","Floor plans / elevation gallery","Client testimonials + handover photos","Enquiry form with budget and requirement dropdown"],
  kw:["builders in {city}","{type} in {city}","interior designers {city}","2 bhk flat {city}","construction contractor {city}"],
  f:["What is the price per sq ft?","What is included in the quote — material and labour?","How long does the project take?","Do you provide 3D designs before starting?","What is the payment schedule?","Do you give a warranty on the work?"],
  t:["RERA registered (number displayed)","Fixed-price quotes, no hidden extras","On-time handover track record","In-house design + execution team"],
  p:["Completed project exterior","Interior finished rooms","3D design vs actual photo","Site in progress","Team on site","Client at handover"]},

 {k:["gym","fitness","yoga","crossfit"],
  s:["Hero with an action shot + “Start free trial” button","Programmes & membership pricing table","Trainer profiles with certifications","Timetable of batches and classes","Transformation gallery (before/after)","Join-now form with goal selection"],
  kw:["gym near me {city}","best gym in {city}","personal trainer {city}","yoga classes {city}"],
  f:["What are the membership fees?","Do you offer a free trial?","What are the timings for ladies batch?","Is a diet plan included?","Do you have personal training?","Can I freeze my membership?"],
  t:["Certified trainers","Imported equipment","Diet plan included","Separate ladies batch"],
  p:["Members training","Equipment area","Trainer demonstrating","Transformation before/after","Reception","Class in session"]},

 {k:["travel","tour","hotel","resort","rooms","holiday"],
  s:["Hero with destination shot + “Get quote on WhatsApp”","Tour packages table: duration, inclusions, price","Destination gallery","Itinerary sample (day-wise) as a downloadable PDF","Booking enquiry form with dates and travellers","Customer trip photos + reviews"],
  kw:["{city} tour packages","travel agent in {city}","best {type} in {city}","family tour package from {city}"],
  f:["What is included in the package price?","Is GST extra on the package?","Can the itinerary be customised?","What is the advance and cancellation policy?","Do you arrange flights and trains too?","Is travel insurance included?"],
  t:["Government-approved travel agent","1000+ happy travellers","24×7 on-trip support","Best-price guarantee"],
  p:["Destination hero shots","Hotel rooms","Group tour photos","Vehicle used","Happy customers","Itinerary PDF page"]},

 {k:["automobile","car","showroom","garage","service","two wheeler","bike"],
  s:["Hero with the flagship model + “Book test drive / service”","Models or services grid with starting price","Offers and exchange bonus banner","Booking form: model, budget, date, exchange yes/no","Service packages and price list","Location, hours and pickup-drop info"],
  kw:["{brand} showroom {city}","car service in {city}","best garage {city}","second hand car {city}"],
  f:["What is the on-road price?","Do you accept old vehicle exchange?","Is finance/loan available and at what rate?","How long does a full service take?","Do you provide pickup and drop?","What is the warranty on service work?"],
  t:["Authorised dealer / certified mechanics","Genuine spare parts only","Transparent service estimate before work","Free pickup & drop"],
  p:["Showroom front","Vehicles on display","Service bay","Mechanic at work","Delivery moment","Waiting lounge"]},

 {k:["clothing","boutique","fashion","garment","tailor","saree","dress"],
  s:["Hero with the season collection + “WhatsApp for prices”","Collection categories (Sarees, Kurtis, Menswear, Kids)","Lookbook gallery with 30+ photos","Custom stitching service with measurement process","Festive offers banner","Visit-store section with timings and map"],
  kw:["best clothing store in {city}","saree shop {city}","boutique in {city}","designer {type} {city}"],
  f:["What is the price range?","Do you provide custom stitching?","How many days does stitching take?","Can I return or exchange?","Do you have a bridal collection?","Do you ship outside the city?"],
  t:["New stock every week","Custom stitching in-house","Exchange within 7 days","Bridal collection specialists"],
  p:["Store interior racks","Mannequin styling","Fabric close-ups","Trial room","Owner with customer","Festive display"]},

 {k:["ca","tax","accountant","advocate","lawyer","legal","insurance","loan","finance","nbfc"],
  s:["Hero with a clear one-line promise + “Book consultation”","Practice areas / services list with what each includes","About: qualification, bar council / ICAI registration number","Process: how engagement works in 4 steps","Fee structure or “request a quote” form","Contact with confidentiality note"],
  kw:["CA firm in {city}","best {type} in {city}","income tax filing {city}","GST registration {city}","lawyer for {matter} {city}"],
  f:["What are your fees for this service?","How long does the process take?","What documents do I need to give you?","Will you handle department follow-ups?","Is the first consultation free?","Do you keep client data confidential?"],
  t:["ICAI / Bar Council registered (number displayed)","15+ years of practice","Strict client confidentiality","Fixed-fee engagement letters"],
  p:["Professional headshot","Office interior","Certificates/registration","Team","Meeting with a client","Credentials wall"]},

 {k:["it ","software","digital marketing","agency","web design","seo"],
  s:["Hero with outcome-focused headline + “Get a free audit”","Services grid with deliverables and timeline","Portfolio / case studies with before-after numbers","Process: discovery → design → build → launch → support","Pricing bands or “request a quote”","Team and tech stack"],
  kw:["web design company in {city}","{type} services {city}","seo agency {city}","app developer {city}"],
  f:["How much does a website cost?","How long will it take?","Will I own the website and domain?","Do you provide maintenance after launch?","Can you rank us on Google?","Do you work on a contract?"],
  t:["Written ownership of code and domain","Fixed timeline with milestone payments","In-house design + development","Post-launch support included"],
  p:["Work screenshots","Team working","Client logos","Process diagram","Office","Founder photo"]},

 {k:["manufactur","factory","trading","wholesale","distributor","export","supplier","agri","dairy","seed"],
  s:["Hero with plant/product shot + “Request a quote”","Product catalogue with specifications and packing details","Infrastructure: capacity, machinery, certifications","Quality control process explained","Dealer/enquiry form with requirement and quantity","Downloads: catalogue PDF, certificates, company profile"],
  kw:["{product} manufacturer in {city}","{product} supplier {city}","wholesale {product} {city}","{type} in {city}"],
  f:["What is your minimum order quantity?","What certifications do you have?","Can you supply in bulk on a monthly contract?","What is the lead time?","Do you supply pan-India / export?","Can we get samples?"],
  t:["ISO certified manufacturing","In-house quality lab","Pan-India supply network","Bulk-order pricing"],
  p:["Plant/machinery","Production line","Products packed","Quality lab","Warehouse","Team/management"]},

 {k:["event","wedding planner","photograph","videograph","decor"],
  s:["Hero with the best event photo + “Check your date” button","Services with package inclusions and price bands","Portfolio galleries separated by event type","Date availability enquiry form","Meet-the-team and equipment list","Client testimonials with event photos"],
  kw:["wedding planner in {city}","best photographer {city}","event management {city}","wedding decoration {city}"],
  f:["What is included in the package?","How many hours of coverage do you provide?","How many edited photos and how soon?","Do you travel outside the city?","What is the advance to block a date?","Do you provide a drone?"],
  t:["300+ events covered","Same-day teaser edits","Professional cinema-grade equipment","Fixed-price packages, no surprises"],
  p:["Best wedding frames","Decor setups","Candid moments","Behind the scenes","Equipment","Team on duty"]},

 {k:["ngo","trust","temple","religious","charity"],
  s:["Hero with mission line + “Donate now” button","What we do — programmes with impact numbers","Gallery of activities and beneficiaries","Donation section with 80G details and QR/UPI","Volunteer / join us form","Annual report download + governance transparency"],
  kw:["ngo in {city}","donate {cause} {city}","{type} near me"],
  f:["Is my donation eligible for 80G tax benefit?","How is the money used — can I see accounts?","How can I volunteer?","Can I donate in kind instead of money?","Do you give donation receipts?","Where exactly do you work?"],
  t:["80G and 12A registered (numbers displayed)","Audited accounts published yearly","100% of donations to programmes","Ground-level impact reports"],
  p:["Field activities","Beneficiaries (with consent)","Volunteers","Distribution drives","Certificates","Annual report page"]}
];

const QC_GROUPS = [
 {g:"Content", items:[
  'No lorem ipsum or "Your text here" anywhere (search for lorem, placeholder, TODO)',
  "Business name, phone, email and address are correct everywhere including the footer",
  "All [SQUARE BRACKET] placeholders replaced or listed for the client",
  "Photos belong to the client, correctly cropped, none stretched",
  "Testimonials are real (name + area), not invented people",
  "Prices match exactly what the client told you",
  "Language is correct and natural — got a native speaker to check one page"]},
 {g:"Links & leads", items:[
  "Every Call button dials the right number on a mobile",
  "WhatsApp link opens a chat with a sensible prefilled message",
  "Contact form actually delivers — tested and message received",
  "Google Map shows the right pin and Get Directions works",
  "Social links open the correct profiles",
  "No dead links or 404s — clicked every link on every page"]},
 {g:"Mobile (test on a real phone)", items:[
  "On a 360px phone nothing scrolls sideways",
  "Text is readable without zooming (body min 16px)",
  "Call / WhatsApp reachable with one thumb from any section",
  "Header does not cover content; menu opens and closes",
  "Images do not cover text on small screens",
  "Page loads in under 3 seconds on mobile data"]},
 {g:"Speed & SEO", items:[
  "Lighthouse mobile: Performance 90+, SEO 100, Accessibility 95+",
  "No single image over 250 KB",
  "Title tag and meta description unique on every page",
  "LocalBusiness schema passes the Rich Results Test",
  "sitemap.xml and robots.txt are reachable",
  "Pasted the link in WhatsApp and the OG preview card looks good"]},
 {g:"Branding", items:[
  "Colours match the client palette exactly",
  "Logo is not stretched or blurry (SVG or 2× PNG)",
  "Favicon shows in the browser tab",
  "Footer credit to your agency is present"]},
 {g:"Security & backup", items:[
  "HTTPS padlock is showing",
  "Form spam protection in place (honeypot or captcha)",
  "No passwords or API keys visible in the source code",
  "Full site backup saved on your drive and Google Drive"]},
 {g:"Delivery", items:[
  "Deployed and live at the demo/production URL",
  "README.md and HANDOVER.md are in the project folder",
  "Handover sheet sent to the client as a PDF",
  "Client logins created with the CLIENT's email as owner",
  "Walkthrough screen-recording sent to the client",
  "Balance payment received before connecting the client's own domain",
  "Google Search Console, Analytics 4 and Business Profile set up in the client's account"]}
];

/* WhatsApp message templates */
const WA = {
 en:{
  intro:{t:"First contact / intro",b:"Namaste {first} ji,\n\nI am {agency}. As we discussed, I build websites for businesses like {biz} — sites that actually bring calls and WhatsApp enquiries from Google.\n\nI will prepare a FREE demo website for {biz} so you can see exactly what you will get before paying anything. It will take me about 2 days.\n\nCould you send me your logo, 8–10 photos of your shop and products, and your service list with prices? I will start today."},
  content:{t:"Content request list",b:"{first} ji, to start work on the {biz} website I need these:\n\n1. Logo (a photo of the board also works)\n2. 10–20 photos: shop front, products/work, you and your team\n3. Service list with prices\n4. Full address, phone numbers, timings, Google Maps location\n5. GST / certificate numbers to display\n6. 3 customer names with one line of feedback each\n7. Instagram / Facebook / Google Business Profile links\n8. Preferred domain name (I will check availability)\n\nSend whatever you have — I will start with that and keep asking as we go."},
  demo:{t:"Demo link sent",b:"{first} ji, your demo website is READY 🎉\n\n👉 {demo}\n\nPlease open it on your mobile — that is how most of your customers will see it. Check especially:\n• the Call and WhatsApp buttons\n• the service list and prices\n• the photo gallery and your address on the map\n\nThis demo link is live for 7 days. Once you confirm, I will move it to your own domain in YOUR name.\n\nTell me what changes you want — I have kept {rev} free for you."},
  followup1:{t:"Follow-up 1 (2 days later)",b:"{first} ji, did you get a chance to see the demo?\n{demo}\n\nMost people check it on their phone in the evening when it is quiet. If anything needs changing — text, photos, colours — just tell me and I will update it the same day.\n\nShould I keep the demo live for a few more days?"},
  followup2:{t:"Follow-up 2 (5 days later)",b:"{first} ji, just a small reminder — the {biz} demo link closes in 2 days:\n{demo}\n\nI am not pushing you. I only want you to know that right now, when someone in {city} searches for your type of business on Google, your competitor is showing up and you are not. That is the gap this website closes.\n\nThe {pkg} package is {price}. If budget is the only issue, tell me openly — I can reduce the scope instead of the quality."},
  advance:{t:"Advance payment request",b:"{first} ji, thank you for confirming 🙏\n\nPackage: {pkg}\nTotal: {price}\nAdvance ({advPct}%): {adv}\n\nPayment: {pay}\n\nOnce I receive the advance I will start today and send you the first version within 48 hours. I will also register the domain in your name — so please send the exact name you want on it."},
  launch:{t:"Website launched",b:"{first} ji, congratulations — {biz} is now LIVE! 🎉\n\n🌐 {prod}\n\nDone and handed over to you:\n• Website on your own domain\n• Google Search Console + Analytics\n• Google Business Profile updated\n• All logins are in your email\n\nI have also sent a short video showing how to change a photo, a price and a phone number yourself.\n\nOne request: if you are happy with the work, please write a Google review for {agency}. It helps me a lot."},
  amc:{t:"AMC / domain renewal",b:"{first} ji, a reminder: your {biz} website domain and AMC are due for renewal on {due}.\n\nAmount: {amc}\nThis covers hosting, domain renewal, {rev} changes and a monthly backup.\n\nIf the domain expires the website will stop opening, so please renew it before that date. Send the amount on {pay} and I will renew it the same day."}
 },
 mr:{
  intro:{t:"पहिला संपर्क",b:"नमस्कार {first} जी,\n\nमी {agency}. आपल्यासारख्या व्यवसायांसाठी मी वेबसाइट तयार करतो — अशी वेबसाइट जी Google वरून खरोखर फोन आणि WhatsApp वर विचारणा आणते.\n\n{biz} साठी मी एक मोफत डेमो वेबसाइट बनवतो, जेणेकरून पैसे देण्यापूर्वी तुम्हाला नेमके काय मिळणार आहे ते दिसेल. यासाठी सुमारे २ दिवस लागतील.\n\nकृपया तुमचा लोगो, दुकानाचे आणि उत्पादनांचे ८–१० फोटो आणि दरासह सेवांची यादी पाठवा. मी आजच सुरुवात करतो."},
  content:{t:"माहितीची यादी",b:"{first} जी, {biz} ची वेबसाइट सुरू करण्यासाठी हे हवे आहे:\n\n१. लोगो (पाट्याचा फोटो चालेल)\n२. १०–२० फोटो: दुकान, उत्पादने/काम, तुम्ही आणि तुमची टीम\n३. दरासह सेवांची यादी\n४. पूर्ण पत्ता, फोन नंबर, वेळा, Google Maps लोकेशन\n५. GST / प्रमाणपत्र क्रमांक\n६. ३ ग्राहकांची नावे व त्यांचे एक वाक्य\n७. Instagram / Facebook / Google Business Profile लिंक\n८. आवडते डोमेन नाव\n\nजे आहे ते पाठवा, मी त्यावरून सुरुवात करतो."},
  demo:{t:"डेमो लिंक पाठवली",b:"{first} जी, तुमची डेमो वेबसाइट तयार आहे 🎉\n\n👉 {demo}\n\nकृपया तुमच्या मोबाइलवर उघडा — तुमचे बहुतांश ग्राहक तसेच पाहतील. विशेषतः पहा:\n• Call आणि WhatsApp बटणे\n• सेवांची यादी आणि दर\n• फोटो गॅलरी आणि नकाशावरील पत्ता\n\nही डेमो लिंक ७ दिवस चालू राहील. तुम्ही होकार दिल्यावर मी तुमच्या स्वतःच्या नावाच्या डोमेनवर ती हलवतो.\n\nकाय बदल हवे ते सांगा — {rev} मोफत आहेत."},
  followup1:{t:"पहिला रिमाइंडर (२ दिवसांनी)",b:"{first} जी, डेमो पाहण्याची संधी मिळाली का?\n{demo}\n\nबहुतेक लोक संध्याकाळी शांत वेळी मोबाइलवर पाहतात. मजकूर, फोटो किंवा रंगांमध्ये काही बदल हवा असल्यास सांगा — मी त्याच दिवशी करतो.\n\nडेमो काही दिवस आणखी चालू ठेवू का?"},
  followup2:{t:"दुसरा रिमाइंडर (५ दिवसांनी)",b:"{first} जी, छोटीशी आठवण — {biz} ची डेमो लिंक २ दिवसांत बंद होईल:\n{demo}\n\nमी तुमच्यावर दबाव आणत नाही. फक्त एवढे सांगायचे आहे की आज {city} मध्ये कोणी तुमच्या व्यवसायाचा Google वर शोध घेतले तर तुमचा स्पर्धक दिसतो, तुम्ही नाही. हाच फरक वेबसाइट भरून काढते.\n\n{pkg} पॅकेज {price} चे आहे. फक्त बजेटचा प्रश्न असेल तर मोकळेपणाने सांगा — गुणवत्ता कमी न करता काम कमी करू शकतो."},
  advance:{t:"अॅडव्हान्स विनंती",b:"{first} जी, होकाराबद्दल धन्यवाद 🙏\n\nपॅकेज: {pkg}\nएकूण: {price}\nअॅडव्हान्स ({advPct}%): {adv}\n\nपेमेंट: {pay}\n\nअॅडव्हान्स मिळताच मी आजच काम सुरू करतो आणि ४८ तासांत पहिली आवृत्ती पाठवतो. डोमेन तुमच्या नावाने नोंदवायचे आहे, म्हणून नेमके नाव पाठवा."},
  launch:{t:"वेबसाइट चालू झाली",b:"{first} जी, अभिनंदन — {biz} आता LIVE आहे! 🎉\n\n🌐 {prod}\n\nतुमच्याकडे सोपवले:\n• तुमच्या स्वतःच्या डोमेनवर वेबसाइट\n• Google Search Console + Analytics\n• Google Business Profile अद्ययावत\n• सर्व लॉगिन तुमच्या ईमेलवर\n\nफोटो, दर आणि फोन नंबर स्वतः कसा बदलावा याचा लहान व्हिडिओही पाठवला आहे.\n\nएक विनंती: काम आवडले असल्यास {agency} साठी Google review लिहा."},
  amc:{t:"AMC / डोमेन नूतनीकरण",b:"{first} जी, आठवण: {biz} चे डोमेन आणि AMC {due} रोजी नूतनीकरणासाठी आहे.\n\nरक्कम: {amc}\nयात होस्टिंग, डोमेन नूतनीकरण, {rev} बदल आणि मासिक बॅकअप समाविष्ट आहे.\n\nडोमेन मुदत संपल्यास वेबसाइट उघडणार नाही, म्हणून आधीच नूतनीकरण करा. {pay} वर रक्कम पाठवा, मी त्याच दिवशी नूतनीकरण करतो."}
 },
 hi:{
  intro:{t:"पहला संपर्क",b:"नमस्ते {first} जी,\n\nमैं {agency}। आपके जैसे व्यापार के लिए मैं वेबसाइट बनाता हूँ — ऐसी वेबसाइट जो Google से सच में कॉल और WhatsApp enquiry लाती है।\n\n{biz} के लिए मैं एक मुफ़्त डेमो वेबसाइट बनाता हूँ, ताकि पैसे देने से पहले आपको दिख जाए कि आपको क्या मिलेगा। इसमें करीब 2 दिन लगेंगे।\n\nकृपया आपका लोगो, दुकान और प्रोडक्ट के 8–10 फोटो, और दाम के साथ सर्विस की लिस्ट भेजें। मैं आज ही शुरू कर दूँगा।"},
  content:{t:"जानकारी की लिस्ट",b:"{first} जी, {biz} की वेबसाइट शुरू करने के लिए ये चाहिए:\n\n1. लोगो (बोर्ड की फोटो भी चलेगी)\n2. 10–20 फोटो: दुकान, प्रोडक्ट/काम, आप और आपकी टीम\n3. दाम के साथ सर्विस लिस्ट\n4. पूरा पता, फोन नंबर, टाइमिंग, Google Maps लोकेशन\n5. GST / सर्टिफिकेट नंबर\n6. 3 ग्राहकों के नाम और एक लाइन की राय\n7. Instagram / Facebook / Google Business Profile लिंक\n8. पसंद का डोमेन नाम\n\nजो है वो भेज दें, मैं उसी से शुरू कर दूँगा।"},
  demo:{t:"डेमो लिंक भेजी",b:"{first} जी, आपकी डेमो वेबसाइट तैयार है 🎉\n\n👉 {demo}\n\nकृपया अपने मोबाइल पर खोलें — आपके ज़्यादातर ग्राहक ऐसे ही देखेंगे। ख़ास तौर पर देखें:\n• Call और WhatsApp बटन\n• सर्विस लिस्ट और दाम\n• फोटो गैलरी और नक्शे पर पता\n\nयह डेमो लिंक 7 दिन चालू रहेगी। आप हाँ कहेंगे तो मैं इसे आपके अपने नाम के डोमेन पर ले जाऊँगा।\n\nबताइए क्या बदलाव चाहिए — {rev} मुफ़्त हैं।"},
  followup1:{t:"पहला रिमाइंडर (2 दिन बाद)",b:"{first} जी, डेमो देखने का मौक़ा मिला?\n{demo}\n\nज़्यादातर लोग शाम को फुर्सत में मोबाइल पर देखते हैं। टेक्स्ट, फोटो या रंग में कुछ बदलना हो तो बताइए — मैं उसी दिन कर दूँगा।\n\nडेमो कुछ दिन और चालू रखूँ?"},
  followup2:{t:"दूसरा रिमाइंडर (5 दिन बाद)",b:"{first} जी, छोटी सी याद — {biz} की डेमो लिंक 2 दिन में बंद हो जाएगी:\n{demo}\n\nमैं आप पर दबाव नहीं डाल रहा। बस इतना बताना है कि आज {city} में जब कोई आपका काम Google पर खोजता है, तो आपका कॉम्पिटीटर दिखता है, आप नहीं। यही फ़र्क़ वेबसाइट भरती है।\n\n{pkg} पैकेज {price} का है। अगर सिर्फ़ बजेट की बात है तो खुलकर बताइए — क्वालिटी कम किए बिना काम कम कर सकता हूँ।"},
  advance:{t:"एडवांस पेमेंट",b:"{first} जी, हाँ कहने के लिए धन्यवाद 🙏\n\nपैकेज: {pkg}\nकुल: {price}\nएडवांस ({advPct}%): {adv}\n\nपेमेंट: {pay}\n\nएडवांस मिलते ही मैं आज काम शुरू कर दूँगा और 48 घंटे में पहला वर्शन भेजूँगा। डोमेन आपके नाम पर रजिस्टर करना है, इसलिए नाम भेज दें।"},
  launch:{t:"वेबसाइट लाइव",b:"{first} जी, बधाई हो — {biz} अब LIVE है! 🎉\n\n🌐 {prod}\n\nआपको सौंपा गया:\n• आपके अपने डोमेन पर वेबसाइट\n• Google Search Console + Analytics\n• Google Business Profile अपडेट\n• सारे लॉगिन आपकी ईमेल पर\n\nफोटो, दाम और फोन नंबर खुद कैसे बदलें, इसकी छोटी वीडियो भी भेज दी है।\n\nएक गुज़ारिश: काम पसंद आया हो तो {agency} के लिए Google review लिख दीजिए।"},
  amc:{t:"AMC / डोमेन रिन्यूअल",b:"{first} जी, याद दिला रहा हूँ: {biz} का डोमेन और AMC {due} को रिन्यू होना है।\n\nरकम: {amc}\nइसमें होस्टिंग, डोमेन रिन्यूअल, {rev} बदलाव और महीने का बैकअप शामिल है।\n\nडोमेन ख़त्म होने पर वेबसाइट खुलना बंद हो जाएगी, इसलिए उससे पहले रिन्यू करा लें। {pay} पर रकम भेजें, मैं उसी दिन रिन्यू कर दूँगा।"}
 }
};

/* ---------------- state ---------------- */
let db = null;
let state = null;      // active client record
let currentOut = "prompt";
let currentDoc = "invoice";
let waLang = "en";
let guideBuilt = false;

function blankClient(){
  return {
    id: "c" + Date.now().toString(36) + Math.random().toString(36).slice(2,6),
    createdAt: new Date().toISOString().slice(0,10),
    updatedAt: "",
    status: "lead",
    client:{name:"",role:"",phone:"",email:"",city:"",prefLang:"",biz:"",bizType:"",address:"",hours:"",social:"",goal:"",budget:"",notes:""},
    biz:{services:"",price:"",usp:"",audience:"",area:"",years:"",certs:"",numbers:"",testimonials:"",competitors:"",inspo:""},
    design:{primary:"#0E1116",secondary:"#C9A227",accent:"#E8D9A0",
      style:"Modern & clean (lots of white space)",font:"Modern sans-serif (Inter / Poppins)",
      motion:"Subtle & professional (recommended)",radius:"Soft rounded (12–16px)",
      layout:"Single page (long scroll, sections)",lang:"English",notes:"",auto:true},
    terms:{advance:"50% advance, 50% before launch",revisions:"2 rounds included",delivery:"7 working days",amc:"",pay:"UPI / NEFT"},
    tech:{stack:"Plain HTML + CSS + JS (single folder, easiest to host — RECOMMENDED for demos)",
      structure:"Single index.html, pages as sections (easiest to host — recommended)",
      form:"WhatsApp message to client (no backend needed — best for demos)",
      host:"Netlify (free, 100 GB, drag & drop, custom domain free)",
      whatsapp:"Yes — always visible",map:"Yes",
      images:"Free stock placeholders (Picsum / LoremFlickr) + notes naming the real photo to replace each",
      demoDomain:"",slug:"",extra:"",avoid:"",auto:true},
    pkgId:"standard",
    money:{priceOverride:"",advancePaid:"",balancePaid:"",paidNote:"",invoiceNo:"",invoiceDate:"",clientGstin:"",placeOfSupply:""},
    dates:{demoSent:"",launched:"",domainExpiry:"",amcDue:"",nextFollowUp:""},
    qc:{},
    refine:"",
    revisions:[]
  };
}
function blankDB(){
  return {
    version:2, clients:[], activeId:null, seq:1,
    settings:{agencyName:"",agencyPhone:"",agencyEmail:"",agencyAddress:"",gstin:"",gstRate:18,
      sac:"998314",invoicePrefix:"INV",demoDomain:"demo.youragency.com",upiId:""},
    packages: JSON.parse(JSON.stringify(DEFAULT_PKGS)),
    templates:[]
  };
}

/* ---------------- helpers ---------------- */
const $ = (s,r=document)=>r.querySelector(s);
const $$ = (s,r=document)=>Array.from(r.querySelectorAll(s));
const esc = s => String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const setPath=(o,p,v)=>{p.split(".").reduce((a,k,i,arr)=> i===arr.length-1 ? (a[k]=v) : (a[k]=a[k]||{}), o);};
const getPath=(o,p)=>p.split(".").reduce((a,k)=> (a==null?a:a[k]), o);
const has = v => v!=null && String(v).trim()!=="";
const OR = (v,fb)=> has(v) ? String(v).trim() : fb;
const slugify = s => String(s||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const toNum = s => { const n=parseFloat(String(s==null?"":s).replace(/[^0-9.\-]/g,"")); return isNaN(n)?0:n; };
const inr = n => "₹" + Math.round(n).toLocaleString("en-IN");
const inr2 = n => "₹" + n.toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2});
const digits = s => String(s||"").replace(/\D/g,"");
const todayISO = ()=> new Date().toISOString().slice(0,10);
const fmtDate = iso => { if(!iso) return "—"; const d=new Date(iso+"T00:00:00"); if(isNaN(d)) return iso;
  return d.toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}); };
const daysUntil = iso => { if(!iso) return null; const d=new Date(iso+"T00:00:00"); if(isNaN(d)) return null;
  return Math.ceil((d - new Date(new Date().toDateString()))/86400000); };

const ONES=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"];
const TENS=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];
function twoDigits(n){ return n<20 ? ONES[n] : TENS[Math.floor(n/10)] + (n%10 ? " "+ONES[n%10] : ""); }
function inWords(num){
  num = Math.floor(Math.abs(num));
  if(num===0) return "Zero";
  const p=[];
  const cr=Math.floor(num/10000000); num%=10000000;
  const la=Math.floor(num/100000);  num%=100000;
  const th=Math.floor(num/1000);    num%=1000;
  const hu=Math.floor(num/100);     num%=100;
  if(cr) p.push(twoDigits(cr)+" Crore");
  if(la) p.push(twoDigits(la)+" Lakh");
  if(th) p.push(twoDigits(th)+" Thousand");
  if(hu) p.push(ONES[hu]+" Hundred");
  if(num) p.push(twoDigits(num));
  return p.join(" ");
}

function save(){
  try{
    if(state) state.updatedAt = todayISO();
    localStorage.setItem(DB_KEY, JSON.stringify(db));
    const c=$("#chipSave"); c.textContent="Saved ✓"; c.className="pill ok";
    clearTimeout(save._t); save._t=setTimeout(()=>{c.textContent="Autosaved";c.className="pill";},1200);
  }catch(e){ console.warn(e); }
}
function load(){
  db = blankDB();
  try{
    const raw = localStorage.getItem(DB_KEY);
    if(raw){
      const d = JSON.parse(raw);
      const base = blankDB();
      // merge settings/packages so new fields appear for old saves
      Object.assign(base.settings, d.settings||{});
      if(Array.isArray(d.packages) && d.packages.length) base.packages = d.packages;
      if(Array.isArray(d.templates)) base.templates = d.templates;
      base.seq = Number(d.seq)||1;
      base.clients = Array.isArray(d.clients) ? d.clients.map(normaliseClient) : [];
      base.activeId = d.activeId || (base.clients[0] && base.clients[0].id) || null;
      db = base;
      return;
    }
    // migrate from v1 single-client save
    const old = localStorage.getItem(OLD_KEY);
    if(old){
      const v1 = JSON.parse(old);
      const c = normaliseClient(v1);
      c.client.name = v1.client && v1.client.name || "Imported client";
      db.clients.push(c); db.activeId = c.id;
    }
  }catch(e){ console.warn("load failed", e); db = blankDB(); }
  if(!db.clients.length){ const c = blankClient(); db.clients.push(c); db.activeId = c.id; }
  if(!db.clients.some(c=>c.id===db.activeId)) db.activeId = db.clients[0].id;
}
function normaliseClient(raw){
  const b = blankClient();
  const src = raw||{};
  ["client","biz","design","terms","tech","money","dates","qc"].forEach(k=>{
    if(src[k] && typeof src[k]==="object") Object.assign(b[k], src[k]);
  });
  b.id = src.id || b.id;
  b.createdAt = src.createdAt || b.createdAt;
  b.updatedAt = src.updatedAt || "";
  b.status = src.status || "lead";
  b.pkgId = src.pkgId || (src.pkgs ? (src.pkgs.find(p=>p.selected)||{}).id : null) || "standard";
  b.refine = src.refine || "";
  return b;
}
function active(){ return state; }
function pkg(){ return db.packages.find(p=>p.id===(state&&state.pkgId)) || db.packages[0]; }
function slug(){ return slugify((state.tech.slug || state.client.biz || state.client.name) || "client-site") || "client-site"; }
function demoUrl(){
  const base = OR(state.tech.demoDomain, db.settings.demoDomain || "demo.youragency.com").replace(/^https?:\/\//,"").replace(/\/$/,"");
  return base.includes("/") ? base : base + "/" + slug();
}
function dealPrice(){ const o = toNum(state.money.priceOverride); return o>0 ? o : toNum(pkg().price); }
function advancePct(){ const m=String(state.terms.advance||"").match(/(\d+)\s*%/); return m?Math.min(100,parseInt(m[1])):50; }
function clientLabel(c){ return (c.client.biz || c.client.name || "Untitled") + (c.client.city ? " · "+c.client.city.split(",")[0] : ""); }
function toast(msg){ const t=$("#toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(toast._t); toast._t=setTimeout(()=>t.classList.remove("show"),1800); }

/* ---------------- derived ---------------- */
function hexName(hex){
  const h=String(hex||"").replace("#","").toLowerCase();
  const n=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);
  if(isNaN(n)) return "brand";
  const lum=(0.299*n+0.587*g+0.114*b)/255;
  if(h==="000000"||lum<0.12) return "deep dark / near-black";
  if(h==="ffffff"||lum>0.95) return "white";
  const mx=Math.max(n,g,b), mn=Math.min(n,g,b);
  if(mx-mn<28) return lum>0.7?"light grey / silver":lum>0.35?"grey / taupe":"charcoal";
  if(n>160&&g>120&&b<110&&n>b+70) return (n>200&&g>150) ? "gold / mustard" : "warm orange / terracotta";
  if(n>g&&n>b) return g>120?"warm orange / terracotta":"red / maroon";
  if(g>n&&g>b) return b>120?"teal / turquoise":"green";
  if(b>n&&b>g) return n>120?"purple / violet":"blue";
  return "muted neutral";
}
function contrastText(hex){
  const h=String(hex||"").replace("#","");
  const n=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);
  return ((0.299*n+0.587*g+0.114*b)/255)>0.6 ? "#111" : "#fff";
}
function langInstruction(){
  const l = state.design.lang||"English";
  if(l.startsWith("Bilingual: Marathi")) return "Write ALL content in BOTH Marathi and English. Build a working language switcher in the header that toggles the whole page (data-attributes or two JSON content files). Marathi must be grammatically correct and natural (not machine-translated), in Devanagari script.";
  if(l.startsWith("Bilingual: Hindi")) return "Write ALL content in BOTH Hindi and English. Build a working language switcher in the header that toggles the whole page. Hindi must be natural and correct, in Devanagari script.";
  if(l==="Marathi") return "Write ALL website content in MARATHI (Devanagari script). Use natural, respectful Marathi that a Maharashtra customer would use. Load a Devanagari-capable web font. Set <html lang=\"mr\">.";
  if(l==="Hindi") return "Write ALL website content in HINDI (Devanagari script), natural and not machine-translated. Load a Devanagari-capable web font. Set <html lang=\"hi\">.";
  if(l==="Hinglish") return "Write content in HINGLISH — Hindi in Latin script mixed with English business words, the way people actually type on WhatsApp in India. Set <html lang=\"hi\">.";
  return "Write ALL website content in clear, professional ENGLISH. Simple sentences, Indian English spelling, no Americanisms.";
}
function formInstruction(){
  const f = state.tech.form||"";
  const num = OR(state.client.phone,"[CLIENT NUMBER WITH COUNTRY CODE]");
  if(f.indexOf("Both")===0) return "Contact form must (a) build a prefilled WhatsApp message to "+num+" and open it in a new tab, AND (b) send the same data by email via Formspree (endpoint in a CONFIG file at the top, with a comment showing where to paste the Formspree ID).";
  if(f.indexOf("Email")===0) return "Contact form must submit to Formspree (or Netlify Forms if deployed there). Put the endpoint in a CONFIG object at the top of the JS with a clear comment. Show an inline success and error message; never reload the page.";
  if(f.indexOf("Google")===0) return "Embed a Google Form for enquiries and keep a WhatsApp button next to it as the faster option.";
  return "The contact form needs NO backend: on submit, build a prefilled WhatsApp message (wa.me/"+num+"?text=…) from the form fields and open it in a new tab. Show an inline \"Opening WhatsApp…\" confirmation. This is intentional — the client has no server.";
}
function pagesPlan(){
  const p=pkg(); const layout=state.design.layout||"";
  const m=(p.pages||"").match(/\d+/);
  const n = m ? Math.min(12,parseInt(m[0])) : (layout.indexOf("Single page (long")===0?1:5);
  if(n<=1 || layout.indexOf("Single page (long")===0){
    return "This is a SINGLE-PAGE site. Build these sections in this order on one index page:\n"+
"1. Sticky header: logo, nav links that scroll to sections, phone number, \"WhatsApp Us\" button\n"+
"2. Hero: business name, one-line value promise, 2 CTAs (Call Now / WhatsApp), hero image, trust strip (\""+OR(state.biz.years,"[years in business]")+" · "+OR(state.biz.numbers,"[customers served]")+" · "+OR(state.biz.certs,"[certificate]")+"\")\n"+
"3. About: story, owner photo, why the business exists\n"+
"4. Services / Products: card grid with icon, title, 1-line description, price hint\n"+
"5. Gallery: 8–12 images in a grid with lightbox\n"+
"6. Why Choose Us: 4 differentiators with icons, 2 lines each\n"+
"7. Price list / rate card: clean table (only if prices were provided)\n"+
"8. Testimonials: 3 cards with name + area\n"+
"9. FAQ: 6 questions in an accordion\n"+
"10. Location + hours + Google Map embed\n"+
"11. Contact: form, click-to-call, WhatsApp, email, address\n"+
"12. Footer: quick links, social, copyright, \"Website by "+OR(db.settings.agencyName,"[your agency]")+"\"";
  }
  return "Build a MULTI-PAGE site with "+n+" pages:\n"+
"• index.html — Home (hero, intro, top 3–4 services, gallery preview, testimonials preview, map, CTA band)\n"+
"• about.html — full story, owner/team, values, certificates, timeline\n"+
"• services.html — every service/product with detail cards (or one page per service if the package allows)\n"+
"• gallery.html — full photo gallery with category filters + lightbox\n"+
"• contact.html — form, map, hours, all phone numbers, directions link\n"+
"Shared header + footer on every page (build once, reuse). Mark the active page in the nav.";
}
function intelFor(bizType){
  const t = String(bizType||"").toLowerCase();
  if(!t || t.indexOf("select")===0) return null;
  for(const it of BIZ_INTEL){ for(const k of it.k){ if(t.indexOf(k)>=0) return it; } }
  return {
    s:["Hero with the best product/service photo and a clear promise","About the business + owner story","Services/products grid with prices","Gallery of real work","Why choose us (4 points)","Testimonials with names","FAQ (6 questions)","Location, hours and contact form"],
    kw:["best "+t+" in {city}", t+" near me {city}", t+" services {city}", t+" price {city}"],
    f:["What are your charges?","How long does it take?","Do you provide a warranty or guarantee?","Where exactly are you located?","What are your working hours?","How do I pay — UPI accepted?"],
    t:["Experienced local business","Transparent pricing","Quality guarantee","Fast response on WhatsApp"],
    p:["Shop/office front","Products or completed work","Team photo","Working process","Certificates","Happy customers"]
  };
}
function fillTokens(txt){
  const p=pkg(), price=dealPrice(), adv=Math.round(price*advancePct()/100);
  const map={
    first: (state.client.name||"Sir").split(" ")[0],
    biz: OR(state.client.biz,"your business"),
    demo: "https://"+demoUrl(),
    prod: "https://"+(slug()+".com"),
    price: inr(price),
    advance: inr(adv),
    adv: inr(adv),
    advPct: String(advancePct()),
    pkg: p.name,
    rev: OR(state.terms.revisions,"2 rounds"),
    amc: OR(state.terms.amc, "your AMC amount"),
    pay: OR(state.terms.pay,"UPI"),
    agency: OR(db.settings.agencyName,"my agency"),
    city: (state.client.city||"your city").split(",")[0],
    due: fmtDate(state.dates.amcDue),
    type: String(state.client.bizType||"business").toLowerCase()
  };
  return txt.replace(/\{(\w+)\}/g,(m,k)=> (k in map) ? map[k] : m);
}

/* ==========================================================================
   DOCUMENT BUILDERS
========================================================================== */
function buildPrompt(){
  const p=pkg(), c=state.client, b=state.biz, d=state.design, t=state.tech;
  const bp = PACKAGE_BLUEPRINT[p.id] || PACKAGE_BLUEPRINT.standard;
  const feat=(p.features||"").split("\n").filter(x=>x.trim()).map(x=>"   - "+x.trim()).join("\n");
  const svc = has(b.services) ? b.services.split("\n").filter(Boolean).map((x,i)=>(i+1)+". "+x.trim()).join("\n")
    : "(not provided — infer 5–7 realistic services for this type of business and mark them clearly as editable)";
  const intel = intelFor(c.bizType);
  const city = (c.city||"[city]").split(",")[0];
  const single = String(t.structure||"").toLowerCase().indexOf("separate") < 0;
  let intelBlock = "";
  if(intel){
    intelBlock =
"\n# INDUSTRY PLAYBOOK FOR THIS BUSINESS TYPE ("+OR(c.bizType,"")+")\n"+
"Use these as a starting point, adapt them to the specifics above:\n"+
"Sections that matter for this industry:\n"+intel.s.map(x=>"   • "+x).join("\n")+"\n"+
"Local SEO keywords to target (city = "+city+"):\n"+intel.kw.map(x=>"   • "+x.replace(/\{city\}/g,city).replace(/\{type\}/g,String(c.bizType||"business").toLowerCase())).join("\n")+"\n"+
"FAQ questions customers actually ask:\n"+intel.f.map(x=>"   • "+x).join("\n")+"\n"+
"Trust signals to surface:\n"+intel.t.map(x=>"   • "+x).join("\n")+"\n"+
"Do NOT invent certifications or numbers — if the client did not supply one, put it in [SQUARE BRACKETS].\n";
  }
  return "# ROLE\n"+
"You are a world-class senior full-stack web developer and award-winning UI/UX designer working inside Google Antigravity. You build real, production-ready websites end to end: architecture, design system, copy, code, SEO, deployment. You do not stop at a mockup — you deliver runnable, deployed, client-ready code.\n\n"+
"# PROJECT\nBuild a complete, ready-to-launch business website for a real paying client.\n\n"+
"## CLIENT & BUSINESS INFORMATION\n"+
"- Business name: "+OR(c.biz,"[ASK / infer from brief]")+"\n"+
"- Industry / business type: "+OR(c.bizType,"[ASK]")+"\n"+
"- Tagline / slogan: "+OR(b.usp ? b.usp.split("\n")[0] : "", "[write one from the business type and city]")+"\n"+
"- Owner / contact person: "+OR(c.name,"—")+(has(c.role)?" ("+c.role+")":"")+"\n"+
"- Phone (WhatsApp): "+OR(c.phone,"[client phone]")+"\n"+
"- Email: "+OR(c.email,"[client email]")+"\n"+
"- Full address: "+OR(c.address,"[client address]")+"\n"+
"- City: "+city+(has(b.area)?"   Service area: "+b.area.trim():"")+"\n"+
"- Working hours: "+OR(c.hours,"[hours]")+"\n"+
"- Established: "+OR(b.years,"[year]")+"\n"+
"- Certifications: "+OR(b.certs,"—")+"\n"+
"- Proof numbers (years, customers, rating): "+OR(b.numbers,"—")+"\n"+
"- Social profiles: "+OR(c.social,"none found")+"\n"+
"- Existing testimonials to use verbatim:\n"+
(has(b.testimonials)? b.testimonials.split("\n").filter(Boolean).map(x=>"   • "+x.trim()).join("\n") : "   (none supplied — write 3 realistic placeholder testimonials, flag them MUST-REPLACE, and never attribute a fake review to a real-sounding person)")+"\n\n"+
"## BUSINESS GOAL (the whole site is optimised for this)\n"+OR(c.goal,"More enquiries from local customers")+"\n"+
"A visitor must be able to call, WhatsApp or enquire within 2 taps from anywhere on the site.\n\n"+
"## WHAT THEY SELL\n"+svc+"\n\n"+
"Price range: "+OR(b.price,"(not given — do not invent prices; use \"Call for today's price\" instead)")+"\n\n"+
"## UNIQUE SELLING POINTS (use these in headings, not buried in paragraphs)\n"+OR(b.usp,"(not given — derive 4 honest differentiators from the business type and mark them for client confirmation)")+"\n\n"+
"## TARGET CUSTOMER\n"+OR(b.audience,"Local customers searching on Google and Google Maps")+"\n\n"+
"## LOCATION & LOCAL MARKET (use this for local SEO, language and trust)\n"+buildLocalSection()+"\n\n"+
"## COMPETITORS TO BEAT\n"+OR(b.competitors,"(not given)")+"\n\n"+
"## LOOK THE CLIENT LIKED\n"+OR(b.inspo,"(no reference given — follow the design system below)")+"\n\n"+
"## CLIENT'S OWN WORDS / CONSTRAINTS\n"+OR(c.notes,"(none recorded)")+"\n"+
intelBlock+"\n"+
"# PACKAGE PURCHASED — THIS IS THE EXACT SCOPE\n"+
"Package: "+p.name+"   |   Price: "+p.price+"   |   Delivery: "+p.time+"   |   Size: "+p.pages+"\n\n"+
"Build EXACTLY this scope. Do not silently drop any item. Do not add heavy features that break the delivery time.\n"+feat+"\n\n"+
"If an item is impossible in the chosen stack, implement the closest equivalent and list the substitution in HANDOVER.md.\n\n"+
"# SITE STRUCTURE — BUILD EXACTLY THESE PAGES AND SECTIONS\n"+
bp.pages.map(function(pg,i){
  return "## PAGE "+(i+1)+" — "+pg.n.toUpperCase()+"\n"+pg.s.map(function(s){ return "   • "+s; }).join("\n");
}).join("\n\n")+"\n\n"+
"Shared header and footer on every page (build once, reuse). Mark the active page in the navigation.\n\n"+
"# DESIGN SYSTEM (follow exactly — do not invent your own)\n"+
"- Design level for this package: "+bp.design+"\n"+
"- Requested style: "+d.style+"\n"+
"- Font pairing: "+d.font+" — load from Google Fonts with preconnect and system fallbacks.\n"+
"- Corner radius: "+d.radius+"\n"+
"- Motion level: "+d.motion+(d.motion.indexOf("None")===0?" — no scroll animations at all.":"")+"\n"+
"- Brand colour tokens (define as CSS variables in :root and use everywhere — never hard-code a colour twice):\n"+
"    --color-primary:   "+d.primary+"   /* "+hexName(d.primary)+" */\n"+
"    --color-secondary: "+d.secondary+" /* "+hexName(d.secondary)+" */\n"+
"    --color-accent:    "+d.accent+"    /* "+hexName(d.accent)+" — buttons, CTAs, links */\n"+
"  Derive light and dark shades from these. Add a readable white/very-light background and a dark text colour.\n"+
"- Extra design instructions from the client: "+OR(d.notes,"(none)")+"\n"+
"- Every text/colour pair must meet WCAG AA contrast (4.5:1). If the accent is too light for white text, use dark text on it.\n\n"+
"# LANGUAGE\n"+langInstruction()+"\n\n"+
"# INTERACTIVE FEATURES REQUIRED FOR THIS PACKAGE\n"+
bp.interactive.map(function(x){ return "   • "+x; }).join("\n")+"\n"+
"   • Contact form delivery: "+formInstruction()+"\n"+
"   • Floating WhatsApp button: "+t.whatsapp+" — link to wa.me/"+OR(c.phone,"[number]")+"\n"+
"   • Google Map: "+t.map+(t.map.indexOf("Yes")===0?" — embed \""+OR(c.address,"[address]")+"\" with a Get Directions link.":"")+"\n\n"+
"# TECHNICAL SPECIFICATION\n"+bp.tech+"\n"+
"- Structure: "+(single ? "ONE self-contained index.html with embedded CSS and JS, and each page rendered as a section shown/hidden by the nav. It must open correctly by double-clicking the file." : "A separate .html file per page sharing one styles.css and one main.js.")+"\n"+
"- Deployment target: "+t.host+" — must deploy with zero build configuration.\n"+
"- Breakpoints: 320px, 375px, 425px, 768px, 1024px, 1440px, 1920px. Mobile-first.\n"+
"- Touch targets at least 44×44px. Body text at least 16px on mobile.\n"+
"- Nothing may scroll horizontally at any width.\n"+
(has(t.extra)?"\n## EXTRA REQUIREMENTS\n"+t.extra.trim()+"\n":"")+
(has(t.avoid)?"\n## STRICTLY AVOID\n"+t.avoid.trim()+"\n":"")+"\n"+
"# IMAGES\n"+
"- Source: "+t.images+"\n"+
"- DO NOT use source.unsplash.com — that service was shut down in June 2024 and returns 503.\n"+
"- For temporary placeholders use https://picsum.photos/WIDTH/HEIGHT or https://loremflickr.com/WIDTH/HEIGHT/keyword (both return real images), sized correctly with width and height attributes so the layout never jumps.\n"+
"- Above every image add an HTML comment naming the exact real photo the client must supply.\n"+
"- Every image needs descriptive alt text. loading=\"lazy\" below the fold. Compress: no single image over 250 KB.\n\n"+
"# PROJECT IDENTITY (use these exact strings)\n"+
"- Project slug / folder name / deploy name: "+slug()+"\n"+
"- Intended live URL: https://"+demoUrl()+"\n"+
"- Footer credit on every page: \"Website by "+OR(db.settings.agencyName,"[agency]")+"\"\n"+
"- Title and OG tags must make the WhatsApp link preview show the business name, not the URL.\n\n"+
"# CONTENT RULES (most important section — do not skip)\n"+
"1. NO lorem ipsum, no \"Your text here\", no TODO comments. Every word must be final, publishable copy.\n"+
"2. Write REAL copy for THIS business: real headings, real service descriptions, real benefits, using the client's city, business type, services and USPs.\n"+
"3. Headlines state a benefit, not a feature. Bad: \"Our Services\". Good: a promise containing the outcome.\n"+
"4. Length: hero 6–12 words, section intros max 2 sentences, service cards 1–2 lines, service detail 150–200 words only on the Services page.\n"+
"5. Every section ends with a clear next step (Call / WhatsApp / Enquire / Book).\n"+
"6. Use Indian context naturally: local area names, festival and seasonal relevance, rupee pricing, \"walk-in welcome\", \"call before visiting\".\n"+
"7. Unknown facts become realistic [SQUARE BRACKETS] listed in the Client-must-confirm list — never invent a certification, a registration number, or a review attributed to a real-sounding person.\n"+
"8. Service descriptions: 100–150 words each on overview cards is too long — keep them short. Save the detail for the Services page.\n"+
"9. Include local SEO keywords naturally: \""+OR(c.bizType,"service")+" in "+city+"\" plus 3 variations.\n\n"+
"# SEO REQUIREMENTS\n"+
"- Unique <title> (55–60 chars) and meta description (150–160 chars) per page: business name + city + main service.\n"+
"- <html lang=\""+(String(d.lang).indexOf("Marathi")>=0?"mr":String(d.lang).indexOf("Hindi")>=0?"hi":"en-IN")+"\">.\n"+
"- Semantic HTML5: header, nav, main, section, article, aside, footer. One H1 per page. No skipped heading levels.\n"+
"- Descriptive alt text on every image; alt=\"\" on purely decorative ones.\n"+
"- JSON-LD: LocalBusiness + Organization + BreadcrumbList schema with name, address, geo, telephone, openingHours, priceRange, sameAs. aggregateRating ONLY if real reviews exist.\n"+
"- sitemap.xml, robots.txt, canonical URLs, favicon, apple-touch-icon.\n"+
"- Open Graph (og:title, description, image 1200×630, url, type, site_name) and Twitter Card tags.\n"+
"- Descriptive link text — never \"click here\". External links get rel=\"noopener noreferrer\".\n\n"+
"# PERFORMANCE & ACCESSIBILITY\n"+
"- Lighthouse mobile 90+ for Performance, SEO, Accessibility and Best Practices.\n"+
"- WebP/AVIF where possible, explicit width and height, preload the hero image, lazy load the rest.\n"+
"- Defer non-critical JS, async independent scripts, minimise HTTP requests.\n"+
"- Debounce and throttle scroll handlers; use requestAnimationFrame for animation.\n"+
"- WCAG 2.1 AA: ARIA labels on icon-only buttons, logical tab order, visible focus indicators, skip-to-content link, form labels properly associated, descriptive error messages, respect prefers-reduced-motion.\n"+
"- Full keyboard navigation, including modals (trap focus, close on ESC) and carousels.\n"+
"- Works in the latest 2 versions of Chrome, Firefox, Safari and Edge. Feature detection, not browser detection.\n\n"+
"# CODE QUALITY\n"+
"- CSS organised: variables and reset, base, layout, components, utilities, animations, media queries last. No !important. Comment complex selectors.\n"+
"- JS in strict mode inside DOMContentLoaded, organised by purpose, event delegation where sensible, try/catch around risky calls, no console.log left in.\n"+
"- Keep content separate from layout: a CONFIG object at the top of the JS holding phone, whatsapp, email, address, mapQuery and formEndpoint, so I can reuse this for my next client.\n"+
"- No dead code, no unused CSS, no console errors, no console warnings.\n"+
"- Comment every major section so the client's next developer can find things.\n\n"+
"# HANDOVER DOCUMENT — MANDATORY\n"+
"Create HANDOVER.md containing:\n"+
"1. What is included in the "+p.name+" package (paste the scope list above).\n"+
"2. Every login and credential the client needs, with instructions to change passwords.\n"+
"3. Step-by-step: how to change a photo, a phone number and a price.\n"+
"4. Where the site is hosted and how to update it.\n"+
"5. Support: what is covered free, for how long ("+OR(state.terms.amc,"—")+"), and how to raise a request.\n"+
"6. A \"Client must confirm\" checklist of every [SQUARE BRACKET] placeholder used.\n"+
"7. Which placeholder images must be replaced with the client's real photos.\n"+
"Also print a plain-language summary of the handover at the end of your final message so I can read it out to the client.\n\n"+
"# EXECUTION PLAN (follow this order)\n"+
"1. Read this brief and write PLAN.md first: page list, section list, file list, CDN libraries, and open questions. Do not write any website code before PLAN.md exists.\n"+
"2. Build the design tokens and base styles, then the shared header and footer.\n"+
"3. Build the homepage end to end with REAL copy — it is the page that sells, so give it the most effort.\n"+
"4. Build the remaining pages, reusing components.\n"+
"5. Add SEO tags, schema, sitemap and the OG image.\n"+
"6. Wire the contact form, WhatsApp links and map, then test every link.\n"+
"7. Self-review against the checklist below and FIX what fails. Never report \"done\" with failing items.\n"+
"8. Write README.md and HANDOVER.md, then give me the final summary.\n\n"+
"# SELF-REVIEW CHECKLIST (verify every line before finishing)\n"+
"[ ] Every page and section listed under SITE STRUCTURE exists\n"+
"[ ] Zero lorem ipsum, placeholder text or TODO comments\n"+
"[ ] All phone, WhatsApp, email and map links are correct and use the real client details\n"+
"[ ] No source.unsplash.com URLs anywhere\n"+
"[ ] 320px width: no horizontal scroll, thumb-reachable CTA, body text 16px+\n"+
"[ ] Colour tokens used everywhere, contrast AA compliant\n"+
"[ ] One H1 per page, semantic tags, alt text on all images\n"+
"[ ] LocalBusiness schema validates, sitemap and robots present\n"+
"[ ] Lighthouse mobile ≥ 90 across Performance, SEO, Accessibility, Best Practices\n"+
"[ ] Every package scope item present\n"+
"[ ] Keyboard-only navigation works, including modals and carousels\n"+
"[ ] Site works when opened directly from disk, and deploys to "+t.host+" unchanged\n"+
"[ ] README.md and HANDOVER.md written, placeholders listed\n\n"+
"# FINAL DELIVERY MESSAGE\nReply with:\n"+
"1. What you built, page by page.\n2. How to run it locally (the exact command).\n"+
"3. How to deploy it to "+t.host+" (exact steps).\n"+
"4. Every CDN library used, with versions.\n"+
"5. How to customise colours, content and images.\n"+
"6. The list of [PLACEHOLDERS] the client must confirm.\n"+
"7. Anything you substituted, and why.\n"+
"8. The contents of HANDOVER.md.\n\n"+
"Start with step 1: write PLAN.md, then begin building.";
}

function buildRefine(){
  const changes = OR(state.refine,"(write the changes you want in the box above, then copy this prompt)");
  return "# ROUND 2 — REVISION REQUEST\n\n"+
"You already built this website in this workspace. Do NOT rebuild it from scratch and do NOT change anything that is not listed below.\n\n"+
"## BUSINESS (context)\n- Business: "+OR(state.client.biz,"—")+" ("+OR(state.client.bizType,"—")+")\n"+
"- Package: "+pkg().name+"\n- Site language: "+state.design.lang+"\n"+
"- Design tokens must stay: "+state.design.primary+" / "+state.design.secondary+" / "+state.design.accent+"\n\n"+
"## CHANGES REQUIRED\n"+changes+"\n\n"+
"## RULES FOR THIS ROUND\n"+
"1. Change ONLY what is listed above. Everything else stays exactly as it is.\n"+
"2. Keep all existing SEO tags, schema, sitemap and analytics in place — update them if a page changed.\n"+
"3. Keep the same file structure and the CONFIG object at the top of the JS.\n"+
"4. No new dependencies unless a change absolutely requires one — if it does, say why before adding it.\n"+
"5. After editing, re-check mobile at 360px and re-run the Lighthouse check. Report the new scores.\n"+
"6. Update README.md and HANDOVER.md if any of the changes affect them.\n\n"+
"## REPORT BACK\n"+
"List every file you changed and why, confirm nothing else was touched, and give the new Lighthouse scores.\n"+
"If any requested change would break something else, stop and tell me before doing it.";
}

function buildHandover(){
  const p=pkg(), c=state.client;
  const items=(p.features||"").split("\n").filter(x=>x.trim());
  const finalDomain = (c.biz ? slugify(c.biz) : "yourbusiness") + ".com";
  const days = (OR(state.terms.delivery,p.time).match(/\d+/) || ["5"])[0];
  return "CLIENT HANDOVER SHEET\n=====================\n"+
"Prepared for : "+OR(c.name,"—")+(has(c.role)?", "+c.role:"")+"\n"+
"Business     : "+OR(c.biz,"—")+" ("+OR(c.bizType,"—")+")\n"+
"Phone        : "+OR(c.phone,"—")+"      Email: "+OR(c.email,"—")+"\n"+
"Address      : "+OR(c.address,"—")+"\n"+
"Package      : "+p.name+"\n"+
"Amount       : "+inr(dealPrice())+"   ("+OR(state.terms.advance,"50% advance / 50% on delivery")+")\n"+
"Delivery     : "+OR(state.terms.delivery,p.time)+"\n"+
"Website link : https://"+demoUrl()+"\n"+
"Prepared by  : "+OR(db.settings.agencyName,"[Your agency name]")+" · "+OR(db.settings.agencyPhone,"[phone]")+"\n\n"+
"-------------------------------------------------------\n"+
"WHAT YOU GET WITH THE "+p.name.toUpperCase()+" PACKAGE\n"+
"-------------------------------------------------------\n"+
items.map((x,i)=>String(i+1).padStart(2,"0")+". "+x.trim()).join("\n")+"\n\n"+
"-------------------------------------------------------\nWHAT YOU NEED TO GIVE US (to start the work)\n-------------------------------------------------------\n"+
" 1. Your logo (any format, even a photo of the board is fine)\n"+
" 2. 10–20 clear photos: shop/outside board, products or work, you/your team, customers (with permission)\n"+
" 3. Exact service list with prices (or \"call for price\")\n"+
" 4. Full address, phone number(s), working hours, Google Maps pin location\n"+
" 5. GST number / registration / certificates you want displayed\n"+
" 6. 3–5 customer names + one line each (real reviews only)\n"+
" 7. Instagram / Facebook / Google Business Profile links\n"+
" 8. Domain name preference (we check availability): ____________.com\n"+
" 9. Advance payment as per the terms above\n"+
"10. Signed confirmation of this sheet (WhatsApp \"confirmed\" is fine)\n\n"+
"-------------------------------------------------------\nWHAT HAPPENS AFTER YOU CONFIRM\n-------------------------------------------------------\n"+
"Day 1        : We collect the content + advance payment, and start the design.\n"+
"Day 2–"+String(days).padStart(2," ")+" : We build the website. We send you a DEMO link first.\n"+
"             : You review the demo on your own mobile and send your changes.\n"+
"             : "+OR(state.terms.revisions,"2 free revision rounds")+" included.\n"+
"Final day    : Balance payment → we connect your own domain ("+finalDomain+") → site goes LIVE.\n"+
"After launch : You get all logins, a walkthrough video and "+OR(state.terms.amc,"support")+".\n\n"+
"-------------------------------------------------------\nYOUR OWNERSHIP (in writing)\n-------------------------------------------------------\n"+
"• You own the domain name (registered in YOUR name / your email).\n"+
"• You own the website code and all content.\n"+
"• You get the admin login and the full source code.\n"+
"• The hosting account is created with YOUR email as owner.\n"+
"• We never hold your domain or website hostage. You can move to any agency.\n\n"+
"-------------------------------------------------------\nEXTRA COSTS (paid directly by you, in your name)\n-------------------------------------------------------\n"+
"• Domain name (.com)          : ~₹800 – ₹1,200 per year\n"+
"• Hosting                     : ₹0 (free plan) or ₹3,000 – ₹6,000/year (paid hosting + email)\n"+
"• Google Workspace email id   : ~₹150 – ₹250 per month (optional)\n"+
"• Paid Google/Meta ads        : your budget, your account\n"+
"Nothing else. No hidden monthly charges from us.\n\n"+
"-------------------------------------------------------\nSUPPORT & MAINTENANCE\n-------------------------------------------------------\n"+
"Free support period : 30 days after launch\n"+
"What's free         : fixing bugs, small text/photo changes, \"site not opening\" issues\n"+
"AMC (optional)      : "+OR(state.terms.amc,"₹4,000/year")+" — hosting + domain renewal + 6 changes/year + monthly backup\n"+
"Not included        : new pages, new features, content writing beyond the package\n\n"+
"-------------------------------------------------------\nSIGN-OFF\n-------------------------------------------------------\n"+
"Client name & signature : ______________________  Date: __________\n"+
"WhatsApp confirmation   : \"I confirm the "+p.name+" package at "+inr(dealPrice())+"\"\n";
}

function buildProposal(){
  const p=pkg(), c=state.client, b=state.biz;
  const others=db.packages.filter(x=>x.id!==p.id);
  const priceNum=dealPrice();
  const first=(c.name||"Sir").split(" ")[0];
  const city=(c.city||"your area").split(",")[0];
  return "WEBSITE PROPOSAL\n================\n"+
"To      : "+OR(c.name,"Sir/Madam")+", "+OR(c.biz,"your business")+"\n"+
"From    : "+OR(db.settings.agencyName,"[Your agency name]")+(has(db.settings.agencyPhone)?" · "+db.settings.agencyPhone:"")+"\n"+
"Date    : "+new Date().toLocaleDateString("en-IN",{day:"2-digit",month:"long",year:"numeric"})+"\n"+
"Subject : Business website for "+OR(c.biz,"your business")+" — "+OR(c.bizType,"")+"\n\n"+
"Dear "+first+",\n\n"+
"Thank you for your time. As discussed, here is the plan for your website. The aim is simple:\n"+
"when someone in "+city+" searches for \""+OR(c.bizType,"your service")+"\" on Google, they should find you,\n"+
"trust you, and call you.\n\n"+
"WHAT I RECOMMEND FOR YOU\n------------------------\n"+
p.name+" — "+p.pages+", ready in "+p.time+"\n"+
"Price: "+inr(priceNum)+" ("+OR(state.terms.advance,"50% advance, balance before launch")+")\n\n"+
"Included:\n"+(p.features||"").split("\n").filter(x=>x.trim()).map(x=>"  • "+x.trim()).join("\n")+"\n\n"+
"LIVE DEMO\n---------\n"+
"I have prepared a working demo of your website so you can see exactly what you will get\n"+
"before you pay the full amount:\n\n    👉 https://"+demoUrl()+"\n\n"+
"Open it on your mobile — that is how 90% of your customers will see it.\n"+
"This demo link is active for 7 days.\n\n"+
"OTHER OPTIONS (for comparison)\n------------------------------\n"+
others.map(o=>"  "+o.name+" — "+o.pages+", "+o.time+" — "+o.price).join("\n")+"\n\n"+
"WHY THIS MATTERS FOR "+OR(c.biz,"YOUR BUSINESS").toUpperCase()+"\n"+
"--------------------------------------------------------------\n"+
"  • "+bizBenefit()+"\n"+
"  • Your customers already check a business on Google before visiting. No website = they go to the competitor.\n"+
"  • A website works 24×7 and never asks for a salary. One extra customer a month usually pays for it.\n"+
"  • "+(has(b.usp)? "Your strengths — "+b.usp.split("\n")[0].trim()+" — deserve to be seen by everyone, not only walk-in customers." : "A professional site makes a small business look like an established one.")+"\n\n"+
"TIMELINE\n--------\n"+
OR(state.terms.delivery,p.time)+" from the day I receive your content and the advance payment.\n"+
"You will get a demo link within the first 2–3 days, and can request "+OR(state.terms.revisions,"2 rounds of")+" changes.\n\n"+
"INVESTMENT\n----------\n"+
"Website ("+p.name+")".padEnd(29)+": "+inr(priceNum)+"\n"+
"Domain name (your name)".padEnd(29)+": ~₹999/year (I will register it for you)\n"+
"Hosting".padEnd(29)+": ₹0 on the free plan (paid option available)\n"+
"Total to start".padEnd(29)+": "+inr(priceNum)+" — "+OR(state.terms.advance,"50/50")+"\n\n"+
"Payment: "+OR(state.terms.pay,"UPI / NEFT")+"\n\n"+
"NEXT STEP\n---------\n"+
"Reply on WhatsApp with \"CONFIRMED\" and send your logo, 10–15 photos and the price list.\n"+
"I will start the same day.\n\n"+
OR(db.settings.agencyName,"[Your name]")+"\n"+OR(db.settings.agencyPhone,"[phone]")+"\n";
}
function bizBenefit(){
  const g=(state.client.goal||"").toLowerCase();
  if(g.indexOf("call")>=0) return "More direct calls — the call button sits on every screen of the website.";
  if(g.indexOf("whatsapp")>=0) return "Direct WhatsApp enquiries — customers message you without saving your number.";
  if(g.indexOf("order")>=0) return "Customers can see your full catalogue and order without visiting the shop.";
  if(g.indexOf("credib")>=0) return "Instant credibility — customers trust a business that has a proper website.";
  if(g.indexOf("rank")>=0) return "You show up on Google when people search for your service in your city.";
  return "Customers find you on Google, see your work, and contact you directly.";
}

function buildObjections(){
  const p=pkg(), price=dealPrice();
  const city=(state.client.city||"your city").split(",")[0];
  const type=OR(state.client.bizType,"your type of business");
  const first=(state.client.name||"Sir").split(" ")[0];
  const his=OR(state.client.notes,"(nothing recorded — listen for these in the meeting and write them down)");
  return "OBJECTION REPLIES — "+OR(state.client.biz,"client")+"\n"+
"Package on the table: "+p.name+" at "+inr(price)+"\n\n"+
"HIS OWN WORDS (recorded):\n"+his+"\n\n"+
"------------------------------------------------------\nREADY REPLIES\n------------------------------------------------------\n\n"+
"\"I already have Instagram / Google Maps.\"\n"+
"  → Instagram is rented space — the algorithm decides who sees you. A website is yours.\n"+
"    And when someone searches \"best "+type+" in "+city+"\", Instagram does not appear.\n"+
"    A website does. I will also fix your Google Business Profile properly.\n\n"+
"\"It's too expensive.\"\n"+
"  → It is "+inr(price)+" one time — less than one day's sales for you — and it works every day\n"+
"    for five years. Compare that to a newspaper ad that dies the same evening.\n"+
"    And the domain is only ₹999/year, registered in YOUR name.\n\n"+
"\"I can't operate it.\"\n"+
"  → You don't have to. Send me a photo on WhatsApp, I will put it up. I also give you a\n"+
"    5-minute video showing how to change a price or a photo yourself.\n\n"+
"\"My nephew will do it free.\"\n"+
"  → Free usually means six months. I will give you a live demo in 48 hours and a written\n"+
"    delivery date. If I miss the date, you do not pay the balance.\n\n"+
"\"What if you disappear?\"\n"+
"  → The domain, hosting and code are in your name and email from day one.\n"+
"    You can hand the logins to anyone tomorrow. I will put that in writing.\n\n"+
"\"Does a website really bring customers?\"\n"+
"  → Not by magic. But today your customers already check Google before visiting — right now\n"+
"    they find your competitor. A website plus a correct Google Business Profile is what\n"+
"    actually brings the calls. I set both up.\n\n"+
"\"I'll think about it.\"\n"+
"  → Of course, "+first+" ji. Should I keep the demo live till Sunday, or take it down?\n"+
"    Also — your competitor is already ranking for \""+type+" in "+city+"\".\n\n"+
"------------------------------------------------------\nRULES\n------------------------------------------------------\n"+
"• Never discount more than 10%. Remove scope instead of price.\n"+
"• Always answer a price objection with ownership: \"the domain will be in your name\".\n"+
"• Ask for the advance the same day — momentum dies in 48 hours.\n"+
"• Write down every objection he gives, so you can answer it in the next meeting.\n";
}

function buildContentChecklist(){
  const intel=intelFor(state.client.bizType);
  const c=state.client;
  return "CONTENT CHECKLIST — please send these on WhatsApp\n"+
"Business: "+OR(c.biz,"—")+"   |   Contact: "+OR(c.name,"—")+" ("+OR(c.phone,"—")+")\n"+
"Prepared by: "+OR(db.settings.agencyName,"[agency]")+"\n\n"+
"Send whatever you have — I will start with that and keep asking as we go.\n\n"+
"[ ] 1.  LOGO — any format. Even a clear photo of your shop board works.\n"+
"[ ] 2.  PHOTOS (10–20, clear, landscape, good light)\n"+
(intel? intel.p.map(x=>"        • "+x).join("\n") :
"        • Shop / office front and interior\n        • Products or completed work\n        • You and your team\n        • Working process\n        • Certificates")+"\n"+
"[ ] 3.  SERVICE / PRODUCT LIST with prices (or say \"call for price\")\n"+
"[ ] 4.  ADDRESS exactly as it should appear + Google Maps pin\n"+
"[ ] 5.  PHONE NUMBERS (which one should ring first?) + WhatsApp number\n"+
"[ ] 6.  WORKING HOURS, including holidays\n"+
"[ ] 7.  CERTIFICATES — GST no., licence, registration, awards (photos are fine)\n"+
"[ ] 8.  NUMBERS you can quote — years in business, customers served, Google rating\n"+
"[ ] 9.  TESTIMONIALS — 3 to 5 customer names with one line each (real only)\n"+
"[ ] 10. SOCIAL LINKS — Instagram, Facebook, Google Business Profile, YouTube\n"+
"[ ] 11. DOMAIN NAME you want (I will check availability): ______________.com\n"+
"[ ] 12. PAYMENT — advance as per the agreed terms\n\n"+
"------------------------------------------------------\n"+
"WHY EACH ITEM MATTERS\n------------------------------------------------------\n"+
"Photos      → the single biggest thing that makes a site look real\n"+
"Prices      → transparency converts; hiding prices loses enquiries\n"+
"Testimonials→ people believe other customers, not your claims\n"+
"Certificates→ remove the \"is this a genuine business?\" doubt\n"+
"Google pin  → most local customers tap \"Get Directions\", not the address\n\n"+
"Once I have items 1–5 I can start building. The rest can follow during the build.\n";
}

/* ---------------- invoice / receipt ---------------- */
function gstCalc(){
  const base=dealPrice();
  const registered = has(db.settings.gstin);
  const rate = registered ? (toNum(db.settings.gstRate)||0) : 0;
  const tax = Math.round(base*rate)/100;
  return { base, rate, tax, half:Math.round(tax/2*100)/100, total: Math.round((base+tax)*100)/100, registered };
}
function buildInvoiceHTML(){
  const g=gstCalc(), c=state.client, s=db.settings;
  const invNo = OR(state.money.invoiceNo, (s.invoicePrefix||"INV")+"-DRAFT");
  const invDate = OR(state.money.invoiceDate, todayISO());
  const rows =
    "<tr><td>Website design &amp; development — "+esc(OR(c.biz,"client"))+" ("+esc(pkg().name)+")</td>"+
    "<td>"+esc(OR(s.sac,"998314"))+"</td><td class='right'>1</td><td class='right'>"+inr2(g.base)+"</td><td class='right'>"+inr2(g.base)+"</td></tr>";
  const taxRows = g.registered
    ? "<tr><td colspan='4' class='right'>CGST @ "+(g.rate/2)+"%</td><td class='right'>"+inr2(g.half)+"</td></tr>"+
      "<tr><td colspan='4' class='right'>SGST @ "+(g.rate/2)+"%</td><td class='right'>"+inr2(g.half)+"</td></tr>"
    : "<tr><td colspan='4' class='right'>GST</td><td class='right'>Not applicable (unregistered)</td></tr>";
  const paid = toNum(state.money.advancePaid)+toNum(state.money.balancePaid);
  const due = Math.max(0, g.total-paid);
  return "<div class='inv'>"+
  "<div class='row' style='justify-content:space-between;align-items:flex-start'>"+
    "<div><h3>"+esc(OR(s.agencyName,"Your Agency Name"))+"</h3>"+
    "<div class='muted'>"+esc(OR(s.agencyAddress,"Agency address"))+"<br/>"+
    "Ph: "+esc(OR(s.agencyPhone,"—"))+" · Email: "+esc(OR(s.agencyEmail,"—"))+
    (g.registered?"<br/>GSTIN: <b>"+esc(s.gstin)+"</b>":"<br/>(Unregistered — Bill of Supply)")+"</div></div>"+
    "<div style='text-align:right'><h3 style='font-size:17px'>"+(g.registered?"TAX INVOICE":"BILL OF SUPPLY")+"</h3>"+
    "<div class='muted'>No: <b>"+esc(invNo)+"</b><br/>Date: "+esc(fmtDate(invDate))+"<br/>"+
    "Place of supply: "+esc(OR(state.money.placeOfSupply,"—"))+"</div></div>"+
  "</div><hr style='border-color:#d6dbe6'/>"+
  "<div class='muted' style='margin-bottom:4px'><b>BILLED TO</b></div>"+
  "<div><b>"+esc(OR(c.biz,OR(c.name,"Client name")))+"</b><br/>"+
  "<span class='muted'>"+esc(OR(c.address,""))+"<br/>"+
  (has(c.phone)?"Ph: "+esc(c.phone)+"<br/>":"")+
  (has(state.money.clientGstin)?"GSTIN: "+esc(state.money.clientGstin)+"<br/>":"")+
  esc(OR(c.email,""))+"</span></div>"+
  "<table><thead><tr><th>Description of service</th><th>SAC</th><th class='right'>Qty</th><th class='right'>Rate</th><th class='right'>Amount</th></tr></thead><tbody>"+
  rows+
  "<tr><td colspan='4' class='right'><b>Taxable value</b></td><td class='right'>"+inr2(g.base)+"</td></tr>"+
  taxRows+
  "<tr><td colspan='4' class='right tot'>TOTAL</td><td class='right tot'>"+inr2(g.total)+"</td></tr>"+
  "</tbody></table>"+
  "<p style='font-size:13px'><b>Amount in words:</b> "+inWords(g.total)+" Rupees only</p>"+
  "<table><tbody>"+
  "<tr><td>Advance received</td><td class='right'>"+inr2(paid)+"</td></tr>"+
  "<tr><td><b>Balance due</b></td><td class='right'><b>"+inr2(due)+"</b></td></tr>"+
  (has(state.money.paidNote)?"<tr><td class='muted' colspan='2'>Payment note: "+esc(state.money.paidNote)+"</td></tr>":"")+
  "</tbody></table>"+
  "<p class='muted' style='margin-top:18px'>Terms: "+esc(OR(state.terms.advance,"50% advance, 50% before launch"))+
  ". Delivery: "+esc(OR(state.terms.delivery,pkg().time))+". Domain and hosting charges, if any, are billed directly to the client.<br/>"+
  "Bank / UPI: "+esc(OR(state.terms.pay,"UPI / NEFT"))+"</p>"+
  "<div style='margin-top:26px;text-align:right'><div class='muted'>For "+esc(OR(s.agencyName,"Agency"))+"</div>"+
  "<div style='height:44px'></div><div class='muted'>Authorised signatory</div></div>"+
  "</div>";
}
function buildReceiptHTML(){
  const s=db.settings, c=state.client;
  const adv=toNum(state.money.advancePaid);
  const total=dealPrice();
  return "<div class='inv'>"+
  "<div class='row' style='justify-content:space-between;align-items:flex-start'>"+
  "<div><h3>PAYMENT RECEIPT</h3><div class='muted'>"+esc(OR(s.agencyName,"Your Agency Name"))+"<br/>"+
  esc(OR(s.agencyAddress,""))+"<br/>Ph: "+esc(OR(s.agencyPhone,"—"))+
  (has(s.gstin)?"<br/>GSTIN: "+esc(s.gstin):"")+"</div></div>"+
  "<div style='text-align:right'><div class='muted'>Receipt no: <b>"+esc(OR(state.money.invoiceNo,(s.invoicePrefix||"INV")+"-R"))+"</b><br/>"+
  "Date: "+esc(fmtDate(OR(state.money.invoiceDate,todayISO())))+"</div></div></div>"+
  "<hr style='border-color:#d6dbe6'/>"+
  "<table><tbody>"+
  "<tr><td>Received with thanks from</td><td><b>"+esc(OR(c.biz,OR(c.name,"Client")))+"</b></td></tr>"+
  "<tr><td>Towards</td><td>Advance for website development — "+esc(pkg().name)+" package</td></tr>"+
  "<tr><td>Payment mode</td><td>"+esc(OR(state.money.paidNote,OR(state.terms.pay,"UPI / NEFT")))+"</td></tr>"+
  "<tr><td>Advance received</td><td class='tot'>"+inr2(adv)+"</td></tr>"+
  "<tr><td>Total project value</td><td>"+inr2(total)+"</td></tr>"+
  "<tr><td><b>Balance payable</b></td><td><b>"+inr2(Math.max(0,total-adv-toNum(state.money.balancePaid)))+"</b> (before launch)</td></tr>"+
  "</tbody></table>"+
  "<p style='font-size:13px'><b>In words:</b> "+inWords(adv)+" Rupees only</p>"+
  "<div style='margin-top:26px;text-align:right'><div style='height:44px'></div><div class='muted'>Authorised signatory</div></div>"+
  "</div>";
}

/* ---------------- guide ---------------- */
function buildGuide(){
  const intelDemo = "shivneri-jewellers";
  return ""+
"<h2>Part 0 · The new modules, in one minute</h2>"+
"<table><tr><th>Tab</th><th>What it gives you</th><th>Use it when</th></tr>"+
"<tr><td><b>Start</b></td><td>The whole workflow as 12 clickable steps.</td><td>Every new project, and to onboard a partner.</td></tr>"+
"<tr><td><b>Prompts</b></td><td>16 ready prompts: build, refine, About story, SEO titles, local keywords, GBP description and weekly post, Instagram captions, Google Ads copy, testimonial requests, review replies, FAQs, blog, legal pages, AI image prompts. Every one is pre-filled with <i>this</i> client's details.</td><td>Right after launch — this is your upsell and your AMC value.</td></tr>"+
"<tr><td><b>Code</b></td><td>12 copy-paste snippets: floating WhatsApp, click-to-call, map embed, LocalBusiness JSON-LD, Open Graph tags, form-to-WhatsApp, robots.txt, sitemap, Netlify _redirects, back-to-top, cookie banner, before/after slider.</td><td>While Antigravity is building — paste these into the generated site.</td></tr>"+
"<tr><td><b>Revisions</b></td><td>A change-request log against the free rounds in his package, plus a “how to send change requests” sheet you can send him.</td><td>The moment he asks for the first change. This protects your free-rounds limit.</td></tr>"+
"<tr><td><b>Design → 🪄 Auto-design</b></td><td>Reads the whole client record — business type, services, USP, price range, target customer, city and service area — then chooses the palette, style, typeface, motion, radius, layout and website language for you. It also tells you <b>why</b> each choice was made, so you can defend it in the meeting. Location-aware: it detects the state and city tier, picks Marathi/Hindi bilingual for tier-2 towns, switches in a Devanagari-capable font, lists the nearby areas to target, and flags the local festival window. It re-runs by itself as you fill the Client and Business tabs; change any design field and it steps back to manual control.</td><td>Every client, straight after the Business tab. Change nothing if the reasons read right.</td></tr>"+
"<tr><td><b>Design → AI images</b></td><td>Six working AI image URLs from a keyword — no API key, no account, no cost.</td><td>Client has no photos. Use them for the demo, swap in real photos before launch.</td></tr>"+
"<tr><td><b>Packages → smart terms</b></td><td>Advance, revision rounds and delivery are now dropdowns. Picking a package re-suggests them for its size (Premium → 3 rounds, 10 days) so you never quote a 3-page delivery time on a 10-page job.</td><td>Right after he picks a package.</td></tr>"+
"<tr><td><b>Build → auto-select</b></td><td>Stack, structure, form, hosting, WhatsApp, map and image source are chosen from the earlier tabs, each with a one-line reason under it. WordPress appears only if he says he wants to edit it himself; the map is dropped for businesses with no walk-in shop. Change any field to take manual control.</td><td>After the Design tab.</td></tr>"+
"<tr><td><b>Build → suggestions</b></td><td>Client-specific “Add” chips (jeweller → live rate card, BIS hallmark badge), common Add shortcuts, and a Strictly-avoid list. Tap a chip to add it to the prompt; tap again to remove.</td><td>While writing extra instructions.</td></tr>"+
"<tr><td><b>Invoice → UPI</b></td><td>A UPI payment link and a QR image link for the exact balance due.</td><td>When you send the invoice. No payment gateway, no fees, no approval.</td></tr>"+
"<tr><td><b>Clients → Renewals</b></td><td>Every due date with a one-tap WhatsApp reminder, plus email reminder templates in the Export centre.</td><td>Every Monday morning. This is your recurring income.</td></tr>"+
"<tr><td><b>Export → Portal</b></td><td>A shareable one-page client portal (.html) with status, links, payments and renewal dates. Opens on his phone, no login system needed.</td><td>After he pays the advance. It stops the “what is happening with my site?” messages.</td></tr>"+
"<tr><td><b>Export → Netlify checklist</b></td><td>Exact folder layout, drag-and-drop steps, DNS records and the domain-connect sequence.</td><td>Every deployment. Print it once, keep it in your folder.</td></tr>"+
"</table>"+
"<p><b>Still fully offline.</b> Nothing above needs an account or an internet connection except the AI image URLs and the UPI/QR links, which naturally only work online when you actually use them. Everything else runs from the single index.html file on your phone or laptop.</p>"+
"<h2>Part A · Which link do I show my client for the demo?</h2>"+
"<p>Three choices. Start with Option 1 today; move to Option 2 as soon as you have 2–3 clients — it costs about ₹800/year and is the single biggest trust upgrade you can buy.</p>"+
"<h3>Option 1 — Free platform subdomain (₹0, works today)</h3>"+
"<table><tr><th>Platform</th><th>Free limits</th><th>Demo link looks like</th><th>Verdict</th></tr>"+
"<tr><td><b>Netlify</b> ⭐</td><td>100 GB bandwidth/mo, 300 build min, unlimited sites, <b>free custom domain + SSL</b>, free forms</td><td><code>"+intelDemo+".netlify.app</code></td><td>Best balance. Drag-and-drop deploy, no GitHub needed.</td></tr>"+
"<tr><td><b>Cloudflare Pages</b></td><td>Unlimited bandwidth, 500 builds/mo, commercial use allowed</td><td><code>"+intelDemo+".pages.dev</code></td><td>Best when a demo suddenly gets heavy traffic.</td></tr>"+
"<tr><td><b>Vercel</b></td><td>100 GB/mo, 200 projects</td><td><code>"+intelDemo+".vercel.app</code></td><td>⚠️ Hobby plan is <b>non-commercial only</b> per their fair-use policy. Fine for a demo, not for a paid client site.</td></tr>"+
"<tr><td>GitHub Pages</td><td>100 GB/mo, 1 GB repo</td><td><code>username.github.io/project</code></td><td>Works, but slower to set up than Netlify Drop.</td></tr></table>"+
"<div class='tip'><b>Fastest path (2 minutes):</b> open <span class='code'>app.netlify.com/drop</span> → drag the folder Antigravity produced → live instantly. Create a free account so you can rename the site and keep it.</div>"+
"<div class='warn'><b>Do NOT use</b> Google Business Profile websites (<span class='code'>.business.site</span>) — Google shut that feature down in March 2024 and the redirects ended on 10 June 2024. If a client shows you one, that is your opening line: <i>“Sir, that Google website has been closed by Google itself — that is why customers cannot reach you.”</i></div>"+
"<h3>Option 2 — Your own agency domain + subfolders (₹800–1,200/year) ⭐⭐</h3>"+
"<p>Buy <b>one</b> domain for your agency and give every client demo a folder on it:</p>"+
"<pre class='code'>demo.shreewebstudio.com/"+intelDemo+"\ndemo.shreewebstudio.com/patil-hospital\nshreewebstudio.netlify.app/"+intelDemo+"     ← free version of the same idea</pre>"+
"<p><b>Why this closes deals:</b> the client sees <i>your</i> brand next to <i>his</i> demo. It signals “a company with many clients”, gives you a permanent portfolio, and old demos keep working as proof of your work.</p>"+
"<h4>Setup (10 minutes)</h4><ol>"+
"<li>Buy the domain — Cloudflare Registrar is at-cost; GoDaddy/Hostinger/BigRock if the client wants an Indian GST invoice.</li>"+
"<li>Create one Netlify site named <code>demo</code>, add your domain as a custom domain, paste the DNS records where you bought the domain.</li>"+
"<li>One folder per client: <code>/"+intelDemo+"/index.html</code>, <code>/patil-hospital/index.html</code>.</li>"+
"<li>Build <code>demo.yourdomain.com/index.html</code> as a card grid of all demos — instant portfolio. The <b>Generate portfolio page</b> button on the Clients tab writes this file for you.</li>"+
"<li>Re-drag the whole folder to Netlify Drop whenever you add a client.</li></ol>"+
"<h3>Option 3 — Temporary tunnel (live screen-share only)</h3>"+
"<pre class='code'>npx serve .                    # serves the folder on :3000\nnpx localtunnel --port 3000    # gives a public URL\n# or: cloudflared tunnel --url http://localhost:3000</pre>"+
"<p>Good for “look at this right now”. Bad for “take your time and decide” — the link dies when you close your laptop.</p>"+

"<h2>Part B · Naming the demo + the 7-day rule</h2><ol>"+
"<li><b>Name it after the client, not after you.</b> <code>"+intelDemo+".netlify.app</code> beats <code>my-demo-7.netlify.app</code>. He should feel the site is already his.</li>"+
"<li><b>Put his logo and his real phone number on it.</b> When he sees his own number working, ownership kicks in.</li>"+
"<li><b>Say the expiry out loud:</b> “This demo link is live for 7 days — a temporary address. Once you confirm, I move it to <i>shivnerijewellers.com</i>, registered in your name.” Honest, and it creates a deadline without pressure tactics.</li>"+
"<li><b>Never send a bare link.</b> Use the <b>WhatsApp tab</b> — it writes the message for you with the link, the package and the revision count already filled in.</li>"+
"<li><b>Make the first viewing happen on HIS phone, in front of you.</b> Never let him see it alone for the first time.</li>"+
"<li><b>Test the WhatsApp preview yourself first</b> — paste the link in a chat to yourself. If the preview card is ugly, the OG image is wrong.</li></ol>"+

"<h2>Part C · Demo → Payment: the closing sequence</h2>"+
"<table><tr><th>Step</th><th>What you do / say</th><th>Why it works</th></tr>"+
"<tr><td>1. Diagnose first</td><td>“How many customers call you a month? How many did you lose because they couldn't see your prices or photos?” Write his answer down in the client notes.</td><td>He states the problem himself — you never argue.</td></tr>"+
"<tr><td>2. Show, don't tell</td><td>Open the demo on <b>his</b> phone. Scroll slowly. Say nothing for 10 seconds.</td><td>Silence after a demo = he imagines owning it.</td></tr>"+
"<tr><td>3. Anchor with 3 packages</td><td>Show Starter / Business / Premium. Let him pick. Never ask “what's your budget?”</td><td>The question becomes <i>which one</i>, not <i>whether</i>.</td></tr>"+
"<tr><td>4. Name the extra cost early</td><td>“The only extra is the domain, ₹999/year, registered in <b>your</b> name.”</td><td>Kills the hidden-cost fear that stalls small-business deals.</td></tr>"+
"<tr><td>5. Ownership guarantee</td><td>“You own the domain, the code and the logins. If you ever leave me, you take everything.”</td><td>The #1 fear of Indian small business owners is being locked in by a web guy.</td></tr>"+
"<tr><td>6. Small commitment</td><td>“Send the advance and your photos today — you'll see the first version in 48 hours.” Then send the <b>advance payment</b> WhatsApp message and raise the receipt.</td><td>Speed is your edge over agencies.</td></tr>"+
"<tr><td>7. “I'll think about it”</td><td>“Of course. Should I keep the demo live till Sunday or take it down?” Then set a <b>Next follow-up</b> date on the Clients tab.</td><td>Gives a reason to answer now without being pushy.</td></tr></table>"+
"<div class='note'><b>Pricing discipline:</b> never discount more than 10%. If he pushes, remove scope instead of price (“in that budget we do 3 pages instead of 5”). Discounting teaches clients your first price is fake.</div>"+

"<h2>Part D · Domain for the REAL website</h2><ul>"+
"<li><b>Rule:</b> short, brand-name, <code>.com</code>. <code>shivnerijewellers.com</code> — no hyphens, no numbers, no “official”.</li>"+
"<li><b>Register it in the CLIENT's name and email.</b> Costs you nothing and is the strongest trust signal you can give. If he insists you hold it, keep a written note that he owns it.</li>"+
"<li><b>Where:</b> Cloudflare Registrar (cheapest renewals), or Hostinger / GoDaddy / BigRock for Indian UPI billing and a GST invoice.</li>"+
"<li><b>Cost reality:</b> .com ≈ ₹800–1,200/yr, .in ≈ ₹500–800/yr. Avoid .store / .xyz — they look cheap.</li>"+
"<li><b>Email:</b> set up <code>info@hisdomain.com</code>. Google Workspace ≈ ₹150–250/month, or free with cPanel hosting.</li></ul>"+

"<h2>Part E · The real build — step by step</h2>"+
"<h3>Stage 1 · Collect (Day 0)</h3><ol>"+
"<li>Fill steps 2–6 <b>while sitting with the client</b>. His own words in the notes box are gold for AI copy.</li>"+
"<li>Send the <b>Client content checklist</b> (Documents tab) on WhatsApp.</li>"+
"<li><b>Take the advance before you start.</b> Raise the receipt the same day — it filters out time-wasters.</li></ol>"+
"<h3>Stage 2 · Generate (Day 0–1)</h3><ol>"+
"<li>Documents tab → Copy Master Prompt.</li>"+
"<li>In Antigravity, create a new empty folder and open it as the workspace.</li>"+
"<li>Paste the prompt into the Agent panel.</li>"+
"<li><b>Let it write PLAN.md first and read that plan before it codes.</b> Correcting a misunderstanding there is 10× cheaper than after the code exists.</li>"+
"<li>For changes, use the <b>Round-2 refine prompt</b> — it forbids the agent from touching anything you did not list.</li></ol>"+
"<h3>Stage 3 · Demo (Day 2–3)</h3><ol>"+
"<li>Deploy to Netlify (drag &amp; drop the folder).</li>"+
"<li>Tick through the <b>QC tab</b> on a real phone.</li>"+
"<li>Set status to <b>Demo sent</b> and set the demo-sent date.</li>"+
"<li>Send the demo WhatsApp message.</li></ol>"+
"<h3>Stage 4 · Launch (Final day)</h3><ol>"+
"<li>Take the balance payment; raise the invoice from the Invoice tab.</li>"+
"<li>Register/point the client's domain → add it as a custom domain in Netlify (or move files to his cPanel).</li>"+
"<li>Set up Search Console + Analytics 4 + Google Business Profile with the <b>client's</b> email as owner, yourself as manager.</li>"+
"<li>Submit sitemap.xml.</li>"+
"<li>Send the Handover sheet as a PDF + a 5–10 minute walkthrough recording.</li>"+
"<li>Set status to <b>Launched</b>, enter the <b>domain expiry</b> and <b>AMC renewal</b> dates, and send the launch message.</li></ol>"+
"<div class='tip'><b>The real money is the AMC, not the website.</b> Offer ₹4,000–8,000/year for hosting + domain + 6 changes + backup. Twenty AMC clients = ₹1,00,000+/year for very little work — and they never leave you. The Renewals panel on the Clients tab exists so you never miss one.</div>"+

"<h2>Part F · Hosting the real site</h2>"+
"<table><tr><th>Situation</th><th>Use</th><th>Cost</th></tr>"+
"<tr><td>Small static site, non-technical client</td><td><b>Netlify free</b> (or Cloudflare Pages)</td><td>₹0</td></tr>"+
"<tr><td>Client wants WordPress, wants to edit himself, wants an email id</td><td>Hostinger / cPanel shared hosting (Indian billing, UPI, GST invoice)</td><td>₹3,000–6,000/yr</td></tr>"+
"<tr><td>Heavy images, lots of traffic, e-commerce later</td><td>Cloudflare Pages (unlimited free bandwidth) or a VPS</td><td>₹0 → ₹600/mo</td></tr>"+
"<tr><td>You want to resell hosting as AMC</td><td>One reseller plan, all clients under it</td><td>~₹8,000–15,000/yr for many sites</td></tr></table>"+
"<p><b>Golden rule:</b> create the hosting account with the client's email as owner and yourself as collaborator. It protects you from “you stole my website” and protects him from “the web guy disappeared”.</p>"+

"<h2>Part G · Running it as a business</h2><ul>"+
"<li><b>Use the pipeline honestly.</b> A client stuck on “Demo sent” for 10 days is not a client — move him to Lost and stop losing evenings on him.</li>"+
"<li><b>Follow up on the date you set,</b> not when you remember. The Clients tab shows what is due.</li>"+
"<li><b>Raise the invoice before you launch,</b> not after. After launch you lose all leverage.</li>"+
"<li><b>Renewal dates are revenue.</b> A missed domain expiry destroys trust instantly; a reminder two weeks early is why clients stay.</li>"+
"<li><b>Ask every happy client for a Google review</b> of your agency and permission to show the site in your portfolio.</li>"+
"<li><b>Back up this tool's data monthly</b> (Backup button). It is your client database — losing it is losing your renewal income.</li></ul>"+

"<h2>Part H · Your own agency setup (do once)</h2><ol>"+
"<li>Fill the <b>Agency settings</b> on the Clients tab — it drives every invoice, proposal and WhatsApp message.</li>"+
"<li>Buy your agency domain; create <code>demo.yourdomain.com</code> using the portfolio generator.</li>"+
"<li>Free Netlify + Cloudflare accounts under a dedicated agency email.</li>"+
"<li>WhatsApp Business account with your 3 packages in the catalogue.</li>"+
"<li>Print the Handover sheet as a branded PDF — use it for every client. Paper makes the deal feel real.</li>"+
"<li>Keep the Clients tab as your only source of truth. One place, no notebooks.</li></ol>"+

"<h2>Part I · Your real-time operating system (how to actually run this daily)</h2>"+
"<p>The tool only pays you if it is part of a routine. This is the routine.</p>"+
"<h3>I.1 — Set it up once (about 60 minutes, do today)</h3><ol>"+
"<li><b>Host it once, open it everywhere.</b> Drag the <span class='code'>webforge</span> folder onto <span class='code'>app.netlify.com/drop</span>. It becomes a website (and, because it ships with a manifest + service worker, your phone will offer to <b>install it as an app</b> and it then works fully offline). Open the same link on your laptop and your phone.</li>"+
"<li><b>Keep laptop and phone in step.</b> The database lives in each browser. When you switch devices, use <b>Clients → Copy sync code</b> on one and <b>Paste sync code</b> on the other. It is instant and needs no internet.</li>"+
"<li>Fill <b>Agency settings</b> (Clients tab): name, phone, email, address, GSTIN, SAC 998314, invoice prefix, and your demo domain. Every invoice, proposal and WhatsApp message reads from here.</li>"+
"<li>Set your <b>3 packages</b> to your real rates (Packages tab). These are your prices — do not let a client edit them in the meeting.</li>"+
"<li>Buy your agency domain and create <span class='code'>demo.youragency.com</span> on Netlify.</li>"+
"<li>Install <b>Google Antigravity</b> and sign in.</li>"+
"<li>Make a Google Drive folder called <span class='code'>WebForge-backups</span>. Your monthly backup goes there.</li></ol>"+

"<h3>I.2 — Who does what</h3>"+
"<table><tr><th>Tool</th><th>Role</th><th>You touch it</th></tr>"+
"<tr><td><b>WebForge</b></td><td>The brain — client data, prompts, money, documents, renewals</td><td>Every client contact</td></tr>"+
"<tr><td><b>Antigravity</b></td><td>The hands — writes the website code from your prompt</td><td>Twice per client (build + refine)</td></tr>"+
"<tr><td><b>Netlify</b></td><td>The shelf — hosts the demo and the live site</td><td>Once per client (drag &amp; drop)</td></tr>"+
"<tr><td><b>WhatsApp</b></td><td>The mouth — closes the deal and collects money</td><td>Daily</td></tr></table>"+

"<h3>I.3 — The client meeting (15 minutes, laptop open)</h3><ol>"+
"<li><b>Tabs 2–3 (Client, Business).</b> Type his answers <i>while he speaks</i>. His exact words go in the notes box — that is what makes the AI copy sound like him.</li>"+
"<li><b>Tab 3 → Smart suggestions.</b> Pick his business type, click <i>Insert all</i>. You now have sections, keywords and FAQs you did not have to think of.</li>"+
"<li><b>Tab 4 (Design).</b> Ask “what colours do you like?” and click the palette. He chooses; you do not argue.</li>"+
"<li><b>Tab 5 (Packages).</b> Turn the laptop to him. Let him pick one of the three. Say the price, then stop talking.</li>"+
"<li><b>Tab 2 → Status = Lead</b>, set <i>Next follow-up</i> for 2 days out.</li>"+
"<li>Send the <b>content checklist PDF</b> on WhatsApp before he leaves.</li></ol>"+

"<h3>I.4 — The build (same day or next morning)</h3><ol>"+
"<li>Create a folder named after the slug shown on the Build tab. Open that folder in Antigravity.</li>"+
"<li>Documents tab → <b>Copy master prompt</b> → paste into Antigravity's Agent panel → send.</li>"+
"<li><b>Read PLAN.md before letting it code.</b> If the plan is wrong, correct it there — it is ten times cheaper than after.</li>"+
"<li>Let it build. When it stops, run the site locally and tick through the <b>QC tab</b> on your phone.</li>"+
"<li>Drag the folder onto <span class='code'>app.netlify.com/drop</span>. Test call, WhatsApp, map and form on your own phone.</li>"+
"<li>Status → <b>Demo sent</b>, set the demo-sent date, send the <b>demo WhatsApp message</b>.</li></ol>"+

"<h3>I.5 — Your daily 20 minutes</h3>"+
"<ul>"+
"<li><b>Morning (5 min):</b> open the Clients tab. Anything in <i>Renewals &amp; follow-ups</i> gets done first — that is money already promised to you.</li>"+
"<li><b>Morning (5 min):</b> every client on <b>Demo sent</b> older than 2 days gets the follow-up message. Use the WhatsApp tab, do not type it fresh.</li>"+
"<li><b>Evening (10 min):</b> build or refine. Use the <b>Round-2 refine prompt</b> for changes — never re-paste the whole brief.</li></ul>"+

"<h3>I.6 — Weekly and monthly</h3>"+
"<ul>"+
"<li><b>Friday:</b> export the <b>Excel workbook</b>. Check the Money sheet's outstanding column. Chase anyone who owes you.</li>"+
"<li><b>Friday:</b> look at the conversion % on the dashboard. Below 40% means your demo or your pricing needs work — not your effort.</li>"+
"<li><b>1st of the month:</b> <b>Full backup</b> to Google Drive. Export the workbook for your CA.</li>"+
"<li><b>Quarterly:</b> raise your package prices by 10%. Existing AMC clients stay on their old rate — that is what loyalty is worth.</li></ul>"+

"<h3>I.7 — When Antigravity gives you a bad result</h3>"+
"<table><tr><th>Symptom</th><th>Fix</th></tr>"+
"<tr><td>Generic lorem-style copy</td><td>Your Business tab was too thin. Fill USP, services and testimonials, then regenerate — the prompt's content rules only work on real input.</td></tr>"+
"<tr><td>Ignored your colours</td><td>Say it in the refine prompt: “use the CSS variables already defined in styles.css; do not introduce new colours.”</td></tr>"+
"<tr><td>It rebuilt things you did not ask for</td><td>Use the Round-2 refine prompt — it explicitly forbids touching anything not listed.</td></tr>"+
"<tr><td>Layout breaks on mobile</td><td>Add to the refine prompt: “test at 360px width and remove horizontal overflow.” Then re-check on a real phone.</td></tr>"+
"<tr><td>Invented a certificate or fake review</td><td>Tell it to move every unverified claim into [SQUARE BRACKETS]. Then fill them from the client.</td></tr></table>"+

"<h3>I.8 — What to automate next, and what never to automate</h3>"+
"<p><b>Worth automating later:</b> a real backend (so the data syncs across phone and laptop), automatic renewal reminders by email/WhatsApp, and a payment link on the invoice.</p>"+
"<p><b>Never automate:</b> the first meeting, the demo viewing, and asking for money. Those three are where the deal is won, and a client can feel when a machine is doing it.</p>"+

"<h2>Part J · Should YOU deploy your own agency site? (and exactly how)</h2>"+
"<p>This part is about <b>your</b> agency — not a client. It answers “deploy or not?”, then gives the full steps for a free subdomain, your own domain, and hosting under a client's cPanel. A printable copy is saved as <b>GUIDE-deploy-my-agency.md</b>.</p>"+

"<h3>J.1 — Deploy or not? Decide by your stage</h3>"+
"<table><tr><th>Your stage</th><th>Deploy your own site?</th><th>Why</th></tr>"+
"<tr><td>0–2 clients, no live work to show</td><td><b>Not yet</b></td><td>An agency site with an empty portfolio hurts more than no site. Spend the time on outreach; your clients' live sites ARE your portfolio.</td></tr>"+
"<tr><td>3+ live client sites</td><td><b>Yes</b></td><td>Now you have proof. Put the live client links on your own site — that single thing closes deals.</td></tr>"+
"<tr><td>Charging ₹12,999+ / Premium</td><td><b>Yes</b></td><td>At this price the buyer Googles you before paying. If they find nothing, doubt creeps in.</td></tr>"+
"<tr><td>Only local referrals / WhatsApp</td><td><b>Optional</b></td><td>A Google Business Profile + WhatsApp does more than a website here. A site is a trust-badge, not a channel.</td></tr>"+
"<tr><td>No time to keep it updated</td><td><b>Not yet</b></td><td>A stale agency site (old year, dead offers) reads worse than none. Only deploy if you'll touch it monthly.</td></tr></table>"+

"<h3>J.2 — What your agency site must contain (keep it to one page)</h3>"+
"<ul><li><b>Live portfolio</b> — links to 3+ real client sites, each with a one-line result (“3× more calls”).</li>"+
"<li><b>Your three packages</b> — the same ₹5,999 / ₹12,999 / ₹19,999 rates, so you never quote from memory.</li>"+
"<li><b>Process in 4 steps</b> — meet → demo in 48h → build → launch. Buyers pay for a clear process.</li>"+
"<li><b>WhatsApp CTA above the fold</b> — the phone converts; the form is a backup.</li>"+
"<li><b>City SEO</b> — “web designer in [your city]” in the H1 and title.</li>"+
"<li><b>2–3 testimonials</b> with real names and areas.</li></ul>"+

"<h3>J.3 — Build it with this very tool (10 minutes)</h3>"+
"<ol><li>Clients → <b>New client</b>, name it “My Agency”.</li>"+
"<li>Business type → <b>Freelancer / Personal brand</b>; fill city + service area; paste your three packages into Services.</li>"+
"<li>The Design tab auto-picks the tech palette and English/Devanagari mix for your city.</li>"+
"<li>Documents → copy the <b>Master prompt</b>, paste into Antigravity, build.</li>"+
"<li>Run the QC tab on a real phone, then come back here for J.4–J.6.</li></ol>"+

"<h3>J.4 — Deploy free (no domain, live today)</h3>"+
"<ol><li>Put the built files in one folder called <b>myagency-site</b> (index.html + assets/).</li>"+
"<li>Open <b>https://app.netlify.com/drop</b> and drag the folder in.</li>"+
"<li>Site settings → Change site name → <b>youragency</b> → your link is <b>https://youragency.netlify.app</b>.</li>"+
"<li>Send yourself the link on WhatsApp; open it on the phone to confirm.</li></ol>"+

"<h3>J.5 — Connect your own domain (~₹800/yr)</h3>"+
"<ol><li>Buy <b>youragency.com</b> at Cloudflare Registrar or Hostinger (cheapest renewals). Buy it in <b>your</b> account, your card.</li>"+
"<li>Netlify → Domain management → Add custom domain → enter it.</li>"+
"<li>In the domain's DNS add: <b>A @ 75.2.60.5</b> and <b>CNAME www youragency.netlify.app</b>.</li>"+
"<li>Wait up to 24h for the free SSL, then enable <b>Force HTTPS</b>.</li></ol>"+

"<h3>J.6 — Hosting under a client's (or your) cPanel hosting instead</h3>"+
"<p>Sometimes the client already pays for hosting and wants the site “on their account” — or you keep several sites on one cheap cPanel. The steps:</p>"+
"<ol><li>Log in to cPanel → <b>File Manager</b> → open <b>public_html</b>.</li>"+
"<li>For the main domain: upload your files <b>directly into public_html</b>. For an extra site: make a folder like <b>public_html/youragency</b> (it lives at domain.com/youragency) or add a <b>Subdomain</b> (youragency.domain.com) and upload into its folder.</li>"+
"<li>Upload as a <b>.zip</b> and use “Extract” — far faster than file-by-file.</li>"+
"<li>Set the default page: ensure <b>index.html</b> is at the folder root so the home loads without /index.html.</li>"+
"<li>SSL: cPanel → <b>SSL/TLS Status</b> → “Run AutoSSL” so https works.</li>"+
"<li>Who should own it? If the <b>client</b> pays, keep it on <b>their</b> account and get editor access; if <b>you</b> host several clients, use <b>your</b> account and bill a small hosting/AMC fee — then you control renewals.</li></ol>"+

"<h3>J.7 — Hosting THIS tool (WebForge OS) — the honest limits</h3>"+
"<ul><li>You can deploy <b>index.html</b> to Netlify/cPanel and open it from any device — it is just a file.</li>"+
"<li>But your <b>data lives in each browser's storage</b>, not on the server. A public link gives every visitor their own <b>empty</b> copy; it does NOT share your clients.</li>"+
"<li>So: host it on an <b>unlisted</b> link for convenience, and move data between your devices with the <b>sync code</b> (Clients tab). Never rely on the server to hold client data.</li>"+
"<li>If you later want true multi-device shared data, that needs a backend (Supabase/Firebase) — you chose to stay offline for now, which is the right call for a solo setup.</li></ul>"+

"<h3>J.8 — Your deploy checklist</h3>"+
"<table><tr><th>Do</th><th>When</th></tr>"+
"<tr><td>Free *.netlify.app agency page</td><td>As soon as 3 client sites are live.</td></tr>"+
"<tr><td>Buy youragency.com + connect DNS</td><td>When you're charging ₹12,999+.</td></tr>"+
"<tr><td>Use client cPanel hosting</td><td>When the client insists on owning the account — get editor access + AMC fee.</td></tr>"+
"<tr><td>Keep WebForge OS on an unlisted link</td><td>Always; sync data with the code, not the server.</td></tr></table>";
}

/* ==========================================================================
   RENDERING
========================================================================== */
function renderChips(){
  $("#clientPicker").value = state.id;
  const st={lead:"Lead",demo:"Demo sent",advance:"Advance paid",building:"Building",launched:"Launched",amc:"On AMC",lost:"Lost"};
  const cs=$("#chipStatus"); cs.className="pill";
  cs.innerHTML="<span class='badge s-"+esc(state.status)+"'>"+esc(st[state.status]||state.status)+"</span>";
  $("#chipPkg").textContent = pkg().name+" · "+inr(dealPrice());
  const paid=toNum(state.money.advancePaid)+toNum(state.money.balancePaid);
  const mc=$("#chipMoney");
  mc.innerHTML = "Paid <b>"+inr(paid)+"</b> / "+inr(dealPrice());
  mc.className = paid>=dealPrice()&&dealPrice()>0 ? "pill ok" : "pill";
}
function renderClients(){
  const q=($("#cliSearch").value||"").toLowerCase(), f=$("#cliFilter").value;
  const list=db.clients.filter(c=>{
    if(f && c.status!==f) return false;
    if(!q) return true;
    return clientLabel(c).toLowerCase().indexOf(q)>=0 || String(c.client.phone||"").indexOf(q)>=0;
  });
  const rows=list.map(c=>{
    const price=(()=>{const o=toNum(c.money.priceOverride); return o>0?o:toNum((db.packages.find(p=>p.id===c.pkgId)||db.packages[0]).price);})();
    const paid=toNum(c.money.advancePaid)+toNum(c.money.balancePaid);
    const st={lead:"Lead",demo:"Demo sent",advance:"Advance paid",building:"Building",launched:"Launched",amc:"On AMC",lost:"Lost"};
    const dom=daysUntil(c.dates.domainExpiry), amc=daysUntil(c.dates.amcDue);
    const warn = (dom!==null&&dom<=30) || (amc!==null&&amc<=30);
    return "<tr data-id='"+esc(c.id)+"'>"+
      "<td><span class='clickable' data-open='"+esc(c.id)+"'>"+esc(clientLabel(c))+"</span><div class='muted' style='font-size:11.5px'>"+esc(OR(c.client.bizType,""))+"</div></td>"+
      "<td><span class='badge s-"+esc(c.status)+"'>"+esc(st[c.status]||c.status)+"</span></td>"+
      "<td>"+esc((db.packages.find(p=>p.id===c.pkgId)||{}).name||"—")+"</td>"+
      "<td class='right'>"+inr(price)+"</td>"+
      "<td class='right'>"+inr(paid)+"</td>"+
      "<td class='right'>"+(price-paid>0?inr(price-paid):"—")+"</td>"+
      "<td style='font-size:12px'>"+(warn?"<span style='color:#f5b642'>":"<span>")+
        (dom!==null?"Domain "+fmtDate(c.dates.domainExpiry)+" ("+dom+"d)":"Domain —")+"<br/>"+
        (amc!==null?"AMC "+fmtDate(c.dates.amcDue)+" ("+amc+"d)":"AMC —")+"</span></td>"+
      "<td>"+esc(fmtDate(c.createdAt))+"</td></tr>";
  }).join("");
  $("#clientTable").innerHTML = "<thead><tr><th>Client</th><th>Status</th><th>Package</th><th class='right'>Price</th><th class='right'>Paid</th><th class='right'>Due</th><th>Renewals</th><th>Created</th></tr></thead><tbody>"+
    (rows || "<tr><td colspan='8'><div class='empty'>No clients match. Click <b>＋ New client</b> to start.</div></td></tr>")+"</tbody>";

  // stats
  const all=db.clients;
  const priceOf=c=>{const o=toNum(c.money.priceOverride);return o>0?o:toNum((db.packages.find(p=>p.id===c.pkgId)||db.packages[0]).price);};
  const paidOf=c=>toNum(c.money.advancePaid)+toNum(c.money.balancePaid);
  const won=all.filter(c=>["advance","building","launched","amc"].indexOf(c.status)>=0);
  const lost=all.filter(c=>c.status==="lost").length;
  const closed=won.length+lost;
  const conv = closed? Math.round(won.length/closed*100):0;
  const totalWon=won.reduce((s,c)=>s+priceOf(c),0);
  const totalPaid=all.reduce((s,c)=>s+paidOf(c),0);
  const outstanding=all.filter(c=>c.status!=="lost").reduce((s,c)=>s+Math.max(0,priceOf(c)-paidOf(c)),0);
  const mrr=all.filter(c=>c.status==="amc").length;
  $("#statCards").innerHTML =
   stat("Clients saved", all.length,"")+
   stat("Pipeline value", inr(all.filter(c=>["lead","demo"].indexOf(c.status)>=0).reduce((s,c)=>s+priceOf(c),0)),"blue")+
   stat("Won (deals)", inr(totalWon),"green")+
   stat("Money received", inr(totalPaid),"green")+
   stat("Outstanding", inr(outstanding), outstanding>0?"amber":"")+
   stat("Conversion", closed?conv+"%":"—","blue")+
   stat("On AMC", mrr,"blue")+
   stat("Lost", lost, lost?"red":"");
}
function stat(k,v,cls){ return "<div class='stat'><div class='k'>"+esc(k)+"</div><div class='v "+(cls||"")+"'>"+esc(v)+"</div></div>"; }

function renderRenewals(){
  const items=[];
  db.clients.forEach(c=>{
    [["domainExpiry","Domain expiry"],["amcDue","AMC renewal"],["nextFollowUp","Follow-up"]].forEach(([k,label])=>{
      const d=daysUntil(c.dates[k]);
      if(d===null) return;
      if(d<=45) items.push({c,label,d,date:c.dates[k]});
    });
  });
  items.sort((a,b)=>a.d-b.d);
  $("#renewalList").innerHTML = items.length
    ? "<div class='tbl-wrap'><table><thead><tr><th>Client</th><th>What</th><th>Date</th><th>Days left</th><th></th></tr></thead><tbody>"+
      items.map(i=>"<tr><td><span class='clickable' data-open='"+esc(i.c.id)+"'>"+esc(clientLabel(i.c))+"</span></td><td>"+esc(i.label)+"</td><td>"+esc(fmtDate(i.date))+"</td>"+
      "<td>"+(i.d<0?"<b style='color:#ff6b6b'>OVERDUE "+(-i.d)+"d</b>":i.d<=14?"<b style='color:#f5b642'>"+i.d+" days</b>":i.d+" days")+"</td>"+
      "<td>"+(i.label==="AMC renewal"?"<button class='btn xs' data-wa='amc' data-open='"+esc(i.c.id)+"'>💬 Renewal msg</button>":"")+"</td></tr>").join("")+
      "</tbody></table></div>"
    : "<div class='empty'>Nothing due in the next 45 days. Enter domain expiry and AMC dates for each client and they will show up here automatically.</div>";
}
function renderIntel(){
  const intel=intelFor(state.client.bizType);
  const body=$("#intelBody");
  if(!intel){ body.innerHTML="<div class='empty'>Pick a <b>business type</b> on the Client tab and this box fills with sections, local SEO keywords, FAQs and trust signals for that industry.</div>"; return; }
  const city=(state.client.city||"your city").split(",")[0];
  const block=(title,arr,extra)=>"<div class='intelbox'><b>"+esc(title)+"</b>"+(extra?" <span style='color:var(--mut2);font-size:12px'>"+esc(extra)+"</span>":"")+"<div style='margin-top:6px'>"+arr.map(x=>"<span class='tag'>"+esc(x)+"</span>").join("")+"</div></div>";
  body.innerHTML =
    block("Sections that convert for this industry", intel.s)+
    block("Local SEO keywords to target", intel.kw.map(x=>x.replace(/\{city\}/g,city).replace(/\{type\}/g,String(state.client.bizType||"business").toLowerCase())))+
    block("FAQ questions customers actually ask", intel.f)+
    block("Trust signals to surface", intel.t)+
    block("Photos to ask the client for", intel.p)+
    "<div class='row' style='margin-top:6px'>"+
    "<button class='btn sm' data-ins='services'>＋ Add to services</button>"+
    "<button class='btn sm' data-ins='usp'>＋ Add to USP</button>"+
    "<button class='btn sm' data-ins='notes'>＋ Add SEO keywords to notes</button>"+
    "<span style='color:var(--mut2);font-size:12px'>These also get injected into the master prompt automatically.</span></div>";
}
function renderQC(){
  const done=QC_GROUPS.reduce((s,g)=>s+g.items.filter((it,i)=>state.qc[g.g+"::"+i]).length,0);
  const total=QC_GROUPS.reduce((s,g)=>s+g.items.length,0);
  const pct= total?Math.round(done/total*100):0;
  $("#qcLabel").textContent=done+" / "+total+" done";
  $("#qcPct").textContent=pct+"%";
  $("#qcFill").style.width=pct+"%";
  $("#qcBody").innerHTML=QC_GROUPS.map(g=>"<div class='qcgrp'><h3>"+esc(g.g)+"</h3>"+
    g.items.map((it,i)=>{ const key=g.g+"::"+i, on=!!state.qc[key];
      return "<label class='qcitem"+(on?" done":"")+"'><input type='checkbox' data-qc='"+esc(key)+"'"+(on?" checked":"")+" /><span>"+esc(it)+"</span></label>";
    }).join("")+"</div>").join("");
}
function renderWA(){
  $("#waTo").textContent = OR(state.client.name,"—")+" · "+OR(state.client.phone,"no number saved");
  const set=WA[waLang]||WA.en;
  $("#waList").innerHTML=Object.keys(set).map(k=>{
    const m=set[k], text=fillTokens(m.b);
    const link=waLink(text);
    return "<div class='msg'><div class='mhead'><span class='mtitle'>"+esc(m.t)+"</span>"+
      "<span style='flex:1'></span>"+
      "<button class='btn sm' data-wacopy='"+esc(k)+"'>📋 Copy</button>"+
      "<a class='btn sm green' href='"+esc(link)+"' target='_blank' rel='noopener'>💬 Open in WhatsApp</a></div>"+
      "<pre>"+esc(text)+"</pre></div>";
  }).join("");
}
function waLink(text){
  const p=digits(state.client.phone);
  return "https://wa.me/"+(p||"")+"?text="+encodeURIComponent(text);
}
function renderInv(){
  $("#invBox").innerHTML = currentDoc==="receipt" ? buildReceiptHTML() : buildInvoiceHTML();
}
function renderOutput(){
  const o=OUTS[currentOut];
  $("#outTitle").textContent=o.title;
  $("#refineWrap").style.display = currentOut==="refine" ? "block" : "none";
  const text=o.fn();
  $("#outBox").textContent=text;
  const words=text.split(/\s+/).filter(Boolean).length;
  $("#metaWords").textContent=words.toLocaleString("en-IN")+" words";
  $("#metaChars").textContent=text.length.toLocaleString("en-IN")+" characters";
  $("#metaPkg").textContent="Package: "+pkg().name+" ("+inr(dealPrice())+")";
}
const OUTS = {
  prompt:{title:"🧠 Master Prompt for Antigravity", fn:buildPrompt},
  refine:{title:"🔁 Round-2 Refine Prompt", fn:buildRefine},
  handover:{title:"📦 Client Handover Sheet", fn:buildHandover},
  proposal:{title:"📄 Proposal / Quotation", fn:buildProposal},
  objections:{title:"🛡 Objection Replies", fn:buildObjections},
  content:{title:"📷 Client Content Checklist", fn:buildContentChecklist}
};
function render(){
  if(!state){ return; }
  renderChips(); renderClients(); renderRenewals(); renderIntel(); renderQC(); renderWA(); renderInv(); renderOutput(); renderExport(); renderOverview(); renderRevisions(); renderLibrary(); renderSnippets(); renderAutoDesign(); buildTermSelects(); renderTechWhy(); renderSuggestions();
  // colour preview
  const d=state.design;
  $("#colorPreview").innerHTML =
    "<div style='display:flex;gap:8px;flex-wrap:wrap;font-size:12px'>"+
    [["Primary",d.primary],["Secondary",d.secondary],["Accent",d.accent]].map(function(pair){
      return "<div style='flex:1;min-width:130px;border:1px solid var(--line);border-radius:10px;overflow:hidden'>"+
        "<div style='height:44px;background:"+esc(pair[1])+"'></div>"+
        "<div style='padding:7px 9px'><div style='font-weight:700'>"+pair[0]+"</div>"+
        "<div style='color:var(--mut2)'>"+esc(String(pair[1]).toUpperCase())+" · "+hexName(pair[1])+"</div></div></div>";
    }).join("")+"</div>"+
    "<div style='margin-top:12px;border:1px solid var(--line);border-radius:10px;padding:14px;background:"+esc(d.accent)+"22'>"+
    "<div style='font-size:19px;font-weight:800;color:"+esc(d.primary)+"'>"+esc(OR(state.client.biz,"Your Business Name"))+"</div>"+
    "<div style='color:#555;font-size:13px;margin:3px 0 10px'>Live preview of the palette on a sample hero</div>"+
    "<span style='display:inline-block;background:"+esc(d.accent)+";color:"+contrastText(d.accent)+";padding:8px 16px;border-radius:10px;font-weight:700;font-size:13px'>WhatsApp Us</span>"+
    "<span style='display:inline-block;border:1.5px solid "+esc(d.secondary)+";color:"+esc(d.secondary)+";padding:8px 16px;border-radius:10px;font-weight:700;font-size:13px;margin-left:8px'>Call Now</span></div>";
  $("#demoHint").innerHTML = "Demo link will be: <b>https://"+esc(demoUrl())+"</b>";
  if(!guideBuilt){ $("#guideBody").innerHTML=buildGuide(); guideBuilt=true; }
}

/* ---------------- builders of static UI ---------------- */
function buildNav(){
  const tabs=[["overview","Start"],["clients","Clients"],["client","Client"],["business","Business"],["design","Design"],["packages","Packages"],
    ["tech","Build"],["output","Documents"],["library","Prompts"],["snippets","Code"],["revision","Revisions"],["invoice","Invoice"],["whatsapp","WhatsApp"],["qc","QC"],["export","Export"],["guide","Guide"]];
  $("#nav").innerHTML=tabs.map(function(t,i){
    return "<button class='tab"+(i===0?" active":"")+"' data-goto='"+t[0]+"'><span class='n'>"+(i+1)+"</span>"+t[1]+"</button>";
  }).join("");
}
function buildBizTypes(){
  $("#bizType").innerHTML=BIZ_TYPES.map(function(t){
    return "<option"+(t.indexOf("—")===0?" disabled":"")+">"+esc(t)+"</option>";
  }).join("");
}
function buildPalettes(){
  $("#paletteRow").innerHTML=PALETTES.map(function(p,i){
    return "<div class='swatch' title='"+esc(p.n)+" — click to apply' data-pal='"+i+"' style='background:linear-gradient(135deg,"+p.c[0]+" 0 33%,"+p.c[1]+" 33% 66%,"+p.c[2]+" 66% 100%)'></div>";
  }).join("");
  $$("#paletteRow .swatch").forEach(function(el){
    el.onclick=function(){
      const p=PALETTES[+el.dataset.pal];
      state.design.primary=p.c[0]; state.design.secondary=p.c[1]; state.design.accent=p.c[2];
      syncInputs(); render(); save(); toast(p.n+" palette applied");
    };
  });
}
function buildPackages(){
  $("#pkgWrap").innerHTML=db.packages.map(function(p,i){
    return "<div class='pkg"+(state.pkgId===p.id?" sel":"")+"' data-i='"+i+"'>"+
      "<div class='pname'>"+esc(p.name)+"</div><div class='pprice'>"+esc(p.price)+"</div>"+
      "<div class='pmeta'>"+esc(p.time)+" · "+esc(p.pages)+"</div>"+
      "<label>Package name</label><input type='text' data-p='"+i+".name' value='"+esc(p.name)+"' />"+
      "<label>Price</label><input type='text' data-p='"+i+".price' value='"+esc(p.price)+"' />"+
      "<label>Delivery time</label><input type='text' data-p='"+i+".time' value='"+esc(p.time)+"' />"+
      "<label>Pages / size</label><input type='text' data-p='"+i+".pages' value='"+esc(p.pages)+"' />"+
      "<label>What is included (one per line)</label><textarea data-p='"+i+".features'>"+esc(p.features)+"</textarea>"+
      "<div class='pkgdetails'>"+(p.features||"").split("\n").filter(Boolean).length+" items in this package</div></div>";
  }).join("");
  $$("#pkgWrap .pkg").forEach(function(el){
    el.onclick=function(e){
      if(e.target.matches("input,textarea,label")) return;
      state.pkgId=db.packages[+el.dataset.i].id;
      applySmartTerms(); if(state.tech.auto!==false) applyAutoTech(true);
      buildPackages(); render(); save(); toast(db.packages[+el.dataset.i].name+" selected — terms suggested");
    };
  });
  $$("#pkgWrap [data-p]").forEach(function(inp){
    inp.oninput=function(){
      const parts=inp.dataset.p.split(".");
      db.packages[+parts[0]][parts[1]]=inp.value;
      const card=inp.closest(".pkg");
      if(parts[1]==="name") card.querySelector(".pname").textContent=inp.value;
      if(parts[1]==="price") card.querySelector(".pprice").textContent=inp.value;
      if(parts[1]==="features") card.querySelector(".pkgdetails").textContent=inp.value.split("\n").filter(Boolean).length+" items in this package";
      render(); save();
    };
  });
}
function buildPicker(){
  $("#clientPicker").innerHTML=db.clients.map(function(c){
    return "<option value='"+esc(c.id)+"'>"+esc(clientLabel(c))+"</option>";
  }).join("");
}
function bindInputs(){
  $$("[data-k]").forEach(function(el){ el.oninput=function(){
      const k=el.dataset.k;
      setPath(state, k, el.value);
      const isDesign=k.indexOf("design.")===0, isTech=k.indexOf("tech.")===0, isCB=(k.indexOf("client.")===0||k.indexOf("biz.")===0);
      if(isDesign){ if(state.design.auto!==false){ state.design.auto=false; toast("Manual control — auto-design paused"); } }
      else if(isTech){ if(TECH_KEYS.indexOf(k.slice(5))>=0 && state.tech.auto!==false){ state.tech.auto=false; toast("Manual build control — paused"); } }
      else if(isCB){
        if(state.design.auto) applyAutoDesign(true);
        if(state.tech.auto!==false) applyAutoTech(true);
      }
      render(); save();
    }; });
  $$("[data-m]").forEach(function(el){ el.oninput=function(){ setPath(state.money, el.dataset.m, el.value); render(); save(); }; });
  $$("[data-d]").forEach(function(el){ el.oninput=function(){ setPath(state.dates, el.dataset.d, el.value); render(); save(); }; });
  $$("[data-s]").forEach(function(el){ el.oninput=function(){ db.settings[el.dataset.s]=el.value; render(); save(); }; });
}
function syncInputs(){
  $$("[data-k]").forEach(function(el){ const v=getPath(state, el.dataset.k); el.value = v==null?"":v; });
  $$("[data-m]").forEach(function(el){ const v=getPath(state.money, el.dataset.m); el.value = v==null?"":v; });
  $$("[data-d]").forEach(function(el){ const v=getPath(state.dates, el.dataset.d); el.value = v==null?"":v; });
  $$("[data-s]").forEach(function(el){ const v=db.settings[el.dataset.s]; el.value = v==null?"":v; });
  $("#refineInput").value = state.refine||"";
}
function switchClient(id){
  const c=db.clients.find(x=>x.id===id); if(!c) return;
  db.activeId=id; state=c; syncInputs(); buildPackages(); render(); save();
}

/* ---------------- navigation ---------------- */
function go(page){
  $$(".page").forEach(function(s){ s.classList.toggle("active", s.dataset.page===page); s.classList.toggle("printing", s.dataset.page===page); });
  $$("#nav .tab").forEach(function(b){ b.classList.toggle("active", b.dataset.goto===page); });
  window.scrollTo({top:0,behavior:"smooth"});
}

/* ---------------- actions ---------------- */
function newClient(){
  const c=blankClient();
  c.tech.demoDomain = db.settings.demoDomain||"";
  db.clients.unshift(c); db.activeId=c.id; state=c;
  buildPicker(); syncInputs(); buildPackages(); render(); save(); go("client");
  toast("New client created");
}
function dupClient(){
  const copy=JSON.parse(JSON.stringify(state));
  copy.id="c"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  copy.createdAt=todayISO(); copy.updatedAt="";
  copy.client.name=(copy.client.name||"")+" (copy)";
  copy.status="lead"; copy.qc={};
  copy.money={priceOverride:copy.money.priceOverride,advancePaid:"",balancePaid:"",paidNote:"",invoiceNo:"",invoiceDate:"",clientGstin:"",placeOfSupply:copy.money.placeOfSupply};
  copy.dates={demoSent:"",launched:"",domainExpiry:"",amcDue:"",nextFollowUp:""};
  db.clients.unshift(copy); db.activeId=copy.id; state=copy;
  buildPicker(); syncInputs(); render(); save(); toast("Client duplicated");
}
function delClient(){
  if(db.clients.length<=1){ toast("Keep at least one client"); return; }
  if(!confirm("Delete "+clientLabel(state)+" permanently?")) return;
  db.clients=db.clients.filter(c=>c.id!==state.id);
  db.activeId=db.clients[0].id; state=db.clients[0];
  buildPicker(); syncInputs(); buildPackages(); render(); save(); toast("Client deleted");
}
function saveTemplate(){
  const name=prompt("Template name (e.g. “Jewellery + Standard”):", OR(state.client.bizType,"Template")+" + "+pkg().name);
  if(!name) return;
  db.templates.push({id:"t"+Date.now().toString(36),name:name,
    design:JSON.parse(JSON.stringify(state.design)),terms:JSON.parse(JSON.stringify(state.terms)),
    tech:JSON.parse(JSON.stringify(state.tech)),pkgId:state.pkgId,
    bizServices:state.biz.services,bizUsp:state.biz.usp});
  save(); renderExport(); toast("Template saved");
}
function applyTemplate(){
  if(!db.templates.length){ toast("No templates saved yet"); return; }
  const list=db.templates.map(function(t,i){ return i+". "+t.name; }).join("\n");
  const pick=prompt("Which template? Enter the number:\n\n"+list,"0");
  const t=db.templates[parseInt(pick,10)];
  if(!t){ toast("Cancelled"); return; }
  state.design=JSON.parse(JSON.stringify(t.design));
  state.terms=JSON.parse(JSON.stringify(t.terms));
  state.tech=JSON.parse(JSON.stringify(t.tech));
  state.pkgId=t.pkgId;
  if(t.bizServices) state.biz.services=t.bizServices;
  if(t.bizUsp) state.biz.usp=t.bizUsp;
  syncInputs(); buildPackages(); render(); save(); toast("Template “"+t.name+"” applied");
}
function toCSV(){
  const cols=["Client","Business","Type","City","Phone","Email","Status","Package","Price","Advance","Balance","Paid","Outstanding","Created","Demo sent","Launched","Domain expiry","AMC due","Demo link"];
  const rows=db.clients.map(function(c){
    const price=(function(){const o=toNum(c.money.priceOverride);return o>0?o:toNum((db.packages.find(p=>p.id===c.pkgId)||db.packages[0]).price);})();
    const paid=toNum(c.money.advancePaid)+toNum(c.money.balancePaid);
    const base=OR(c.tech.demoDomain,db.settings.demoDomain||"").replace(/^https?:\/\//,"").replace(/\/$/,"");
    const s=slugify(c.tech.slug||c.client.biz||c.client.name||"client-site")||"client-site";
    return [c.client.name,c.client.biz,c.client.bizType,c.client.city,c.client.phone,c.client.email,c.status,
      (db.packages.find(p=>p.id===c.pkgId)||{}).name||"",price,c.money.advancePaid,c.money.balancePaid,paid,Math.max(0,price-paid),
      c.createdAt,c.dates.demoSent,c.dates.launched,c.dates.domainExpiry,c.dates.amcDue,"https://"+(base.includes("/")?base:base+"/"+s)];
  });
  const q=v=>'"'+String(v==null?"":v).replace(/"/g,'""')+'"';
  return [cols.map(q).join(",")].concat(rows.map(r=>r.map(q).join(","))).join("\r\n");
}
function download(name,content,type){
  const blob=new Blob([content],{type:type||"text/plain;charset=utf-8"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=name; a.click();
  setTimeout(function(){URL.revokeObjectURL(a.href);},1000);
}
function buildPortfolioHTML(){
  const s=db.settings;
  const live=db.clients.filter(function(c){ return ["demo","advance","building","launched","amc"].indexOf(c.status)>=0; });
  const cards=live.map(function(c){
    const base=OR(c.tech.demoDomain,s.demoDomain||"demo.youragency.com").replace(/^https?:\/\//,"").replace(/\/$/,"");
    const sl=slugify(c.tech.slug||c.client.biz||c.client.name||"site")||"site";
    const url="https://"+(base.includes("/")?base:base+"/"+sl);
    const d=c.design;
    return "    <a class=\"card\" href=\""+esc(url)+"\" target=\"_blank\" rel=\"noopener\">\n"+
      "      <div class=\"thumb\" style=\"background:linear-gradient(135deg,"+esc(d.primary)+","+esc(d.secondary)+")\"><span>"+esc((c.client.biz||"?").slice(0,2).toUpperCase())+"</span></div>\n"+
      "      <div class=\"body\"><h3>"+esc(OR(c.client.biz,"Business"))+"</h3>\n"+
      "      <p>"+esc(OR(c.client.bizType,""))+(has(c.client.city)?" · "+esc(c.client.city.split(",")[0]):"")+"</p>\n"+
      "      <span class=\"go\">View live site →</span></div>\n    </a>";
  }).join("\n");
  return "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\" />\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\" />\n"+
"<title>"+esc(OR(s.agencyName,"Our"))+" — Website Portfolio</title>\n<style>\n"+
"*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,'Segoe UI',Arial,sans-serif;background:#0b0d12;color:#e8ecf5}\n"+
"header{padding:56px 20px 32px;text-align:center;background:linear-gradient(180deg,#12151d,#0b0d12)}\n"+
"h1{margin:0 0 8px;font-size:32px}header p{color:#95a0b8;margin:0 auto;max-width:60ch}\n"+
".grid{display:grid;gap:18px;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));padding:32px 20px 60px;max-width:1100px;margin:0 auto}\n"+
".card{display:block;text-decoration:none;color:inherit;background:#171b25;border:1px solid #2a3141;border-radius:14px;overflow:hidden;transition:.2s}\n"+
".card:hover{transform:translateY(-4px);border-color:#8b5cf6}\n"+
".thumb{height:120px;display:grid;place-items:center}.thumb span{font-size:34px;font-weight:800;color:#ffffffcc}\n"+
".body{padding:14px 16px 18px}.body h3{margin:0 0 4px;font-size:16px}.body p{margin:0 0 10px;color:#95a0b8;font-size:13px}\n"+
".go{color:#a78bfa;font-weight:700;font-size:13px}\nfooter{text-align:center;color:#6d7791;font-size:13px;padding:24px}\n</style>\n</head>\n<body>\n"+
"<header>\n  <h1>"+esc(OR(s.agencyName,"Our"))+"</h1>\n  <p>Websites we have designed and built for businesses like yours. Click any card to open the live site.</p>\n</header>\n"+
"<div class=\"grid\">\n"+(cards||"    <p style='color:#95a0b8'>No live projects yet.</p>")+"\n</div>\n"+
"<footer>"+esc(OR(s.agencyName,""))+" · "+esc(OR(s.agencyPhone,""))+" · "+esc(OR(s.agencyEmail,""))+"</footer>\n</body>\n</html>";
}

/* ---------------- event wiring ---------------- */
document.addEventListener("click",function(e){
  const g=e.target.closest("[data-goto]"); if(g){ go(g.dataset.goto); return; }
  const o=e.target.closest("[data-out]"); if(o){ currentOut=o.dataset.out; renderOutput(); return; }
  const dc=e.target.closest("[data-doc]"); if(dc){ currentDoc=dc.dataset.doc; renderInv(); return; }
  const open=e.target.closest("[data-open]"); if(open){ switchClient(open.dataset.open); go(open.hasAttribute("data-wa")?"whatsapp":"clients"); return; }
  const ins=e.target.closest("[data-ins]"); if(ins){ insertIntel(ins.dataset.ins); return; }
  const x=e.target.closest("[data-x]");
  if(x){
    const all=X_CLIENT.concat(X_BIZ);
    const item=all.find(function(i){ return i.t===x.dataset.x; });
    if(item){ try{ item.a(); }catch(err){ toast("Export failed: "+err.message); } }
    return;
  }
  const ta=e.target.closest("[data-tpl-apply]");
  if(ta){ applyTemplateObj(db.templates[+ta.dataset.tplApply]); toast("Template applied"); return; }
  const te=e.target.closest("[data-tpl-exp]");
  if(te){ const t=db.templates[+te.dataset.tplExp]; download(slugify(t.name)+".webforge-template.json", tplFile(t), "application/json"); toast("Template file downloaded"); return; }
  const td=e.target.closest("[data-tpl-del]");
  if(td){ if(!confirm("Delete this template?")) return; db.templates.splice(+td.dataset.tplDel,1); renderExport(); save(); toast("Template deleted"); return; }
});
document.addEventListener("input",function(e){
  const qc=e.target.closest("[data-qc]");
  if(qc){
    if(e.target.checked) state.qc[qc.dataset.qc]=true; else delete state.qc[qc.dataset.qc];
    qc.closest(".qcitem").classList.toggle("done", e.target.checked);
    renderQC(); save();
  }
});
function insertIntel(kind){
  const intel=intelFor(state.client.bizType); if(!intel){ toast("Pick a business type first"); return; }
  const city=(state.client.city||"your city").split(",")[0];
  const add=(field,lines)=>{
    const cur=String(getPath(state,field)||"").trim();
    const merged=cur ? cur.replace(/\s+$/,"")+"\n"+lines.join("\n") : lines.join("\n");
    setPath(state,field,merged); syncInputs(); render(); save(); toast("Added to "+field);
  };
  if(kind==="services") add("biz.services", intel.s);
  if(kind==="usp") add("biz.usp", intel.t);
  if(kind==="notes") add("tech.extra", ["Local SEO keywords to target:", intel.kw.map(x=>"• "+x.replace(/\{city\}/g,city).replace(/\{type\}/g,String(state.client.bizType||"business").toLowerCase())).join("\n"), "FAQ questions to include:", intel.f.map(x=>"• "+x).join("\n")].flat());
}
$("#clientPicker").onchange=function(){ switchClient(this.value); };
$("#cliSearch").oninput=renderClients;
$("#cliFilter").onchange=renderClients;
$("#btnNewClient").onclick=newClient;
$("#btnDupClient").onclick=dupClient;
$("#btnDelClient").onclick=delClient;
$("#btnSaveTemplate").onclick=saveTemplate;
$("#btnApplyTemplate").onclick=applyTemplate;
$("#resetPkgs").onclick=function(){
  const keep=state.pkgId;
  db.packages=JSON.parse(JSON.stringify(DEFAULT_PKGS));
  if(!db.packages.some(p=>p.id===keep)) state.pkgId="standard";
  buildPackages(); render(); save(); toast("Packages reset");
};
$("#btnIntelAll").onclick=function(){
  const intel=intelFor(state.client.bizType); if(!intel){ toast("Pick a business type first"); return; }
  const city=(state.client.city||"your city").split(",")[0];
  state.biz.services = (String(state.biz.services||"").trim()+"\n"+intel.s.join("\n")).trim();
  state.biz.usp = (String(state.biz.usp||"").trim()+"\n"+intel.t.join("\n")).trim();
  state.tech.extra = (String(state.tech.extra||"").trim()+"\nLocal SEO keywords: "+intel.kw.map(x=>x.replace(/\{city\}/g,city)).join(", ")).trim();
  syncInputs(); render(); save(); toast("All suggestions inserted");
};
$("#btnCopy").onclick=async function(){
  const txt=OUTS[currentOut].fn();
  try{ await navigator.clipboard.writeText(txt); toast("Copied to clipboard ✓"); }
  catch(err){
    const ta=document.createElement("textarea"); ta.value=txt; document.body.appendChild(ta); ta.select();
    document.execCommand("copy"); ta.remove(); toast("Copied ✓");
  }
};
$("#btnDownload").onclick=function(){
  const map={prompt:"antigravity-prompt",refine:"round2-refine",handover:"client-handover",proposal:"proposal",objections:"objection-replies",content:"content-checklist"};
  download(slug()+"-"+map[currentOut]+".txt", OUTS[currentOut].fn()); toast("Downloaded");
};
$("#btnPrint").onclick=function(){ printNow(OUTS[currentOut].title.replace(/^[^A-Za-z]*/,"")); };
$("#btnPrintGuide").onclick=function(){ go("guide"); printNow("Complete Guide", false); };
$("#btnQcPrint").onclick=function(){ printNow("Pre-launch QC Checklist"); };
$("#btnInvPdf").onclick=function(){ printNow(currentDoc==="receipt"?"Payment Receipt":"Tax Invoice"); };
$("#btnDownloadMd").onclick=function(){
  const map={prompt:"antigravity-prompt",refine:"round2-refine",handover:"client-handover",proposal:"proposal",objections:"objection-replies",content:"content-checklist"};
  download(slug()+"-"+map[currentOut]+".md", OUTS[currentOut].fn()); toast("Markdown downloaded");
};
$("#fileTpl").onchange=function(e){ const f=e.target.files[0]; if(f) importTemplateFile(f); e.target.value=""; };
$("#btnQcReset").onclick=function(){ if(!confirm("Clear all ticks for this client?")) return; state.qc={}; renderQC(); save(); };
$("#btnQcText").onclick=async function(){
  const lines=["PRE-LAUNCH QC — "+OR(state.client.biz,"client")+" · "+pkg().name,""];
  QC_GROUPS.forEach(function(g){ lines.push(g.g.toUpperCase());
    g.items.forEach(function(it,i){ lines.push((state.qc[g.g+"::"+i]?"[x] ":"[ ] ")+it); }); lines.push(""); });
  const txt=lines.join("\n");
  try{ await navigator.clipboard.writeText(txt); toast("Checklist copied ✓"); }catch(err){ toast("Copy failed"); }
};
$("#btnInvNo").onclick=function(){
  const s=db.settings;
  const yr=new Date().getFullYear();
  state.money.invoiceNo=(s.invoicePrefix||"INV")+"-"+yr+"-"+String(db.seq).padStart(3,"0");
  if(!state.money.invoiceDate) state.money.invoiceDate=todayISO();
  db.seq++; syncInputs(); renderInv(); save(); toast("Invoice no. assigned");
};
$("#waLang").onchange=function(){ waLang=this.value; renderWA(); };
$("#refineInput").oninput=function(){ state.refine=this.value; renderOutput(); save(); };
$("#btnBackup").onclick=function(){ download("webforge-backup-"+todayISO()+".json", JSON.stringify(db,null,2), "application/json"); toast("Backup downloaded"); };
$("#btnRestore").onclick=function(){ $("#fileRestore").click(); };
$("#fileRestore").onchange=function(e){
  const f=e.target.files[0]; if(!f) return;
  const r=new FileReader();
  r.onload=function(){
    try{
      const d=JSON.parse(r.result);
      if(!d.clients || !Array.isArray(d.clients)) throw new Error("no clients array");
      localStorage.setItem(DB_KEY, JSON.stringify(d));
      location.reload();
    }catch(err){ toast("Invalid backup file"); }
  };
  r.readAsText(f);
};
$("#btnCsv").onclick=function(){ download("webforge-clients-"+todayISO()+".csv", toCSV(), "text/csv;charset=utf-8"); toast("CSV downloaded"); };
$("#btnPortfolio").onclick=function(){ download("portfolio-index.html", buildPortfolioHTML(), "text/html;charset=utf-8"); toast("portfolio-index.html downloaded"); };
$("#btnFill").onclick=function(){
  state.status="demo";
  state.client={name:"Rohit Patil",role:"Proprietor",phone:"919876543210",email:"rohit@shivnerijewellers.com",
    city:"Kolhapur, Maharashtra",prefLang:"Marathi",biz:"Shivneri Jewellers",bizType:"Jewellery",
    address:"Shop No. 4, Laxmi Road, Near Mahadwar Gate, Kolhapur 416002",
    hours:"Mon–Sat 10:00–20:30, Sun 11:00–14:00",social:"instagram.com/shivnerijewellers",
    goal:"More calls / walk-in customers (local leads)",budget:"₹20,000 one-time",
    notes:"Competitor nearby has a big showroom and a nice Instagram. Client cannot edit websites himself. Most customers come from Google Maps."};
  state.biz={services:"Gold & silver jewellery\nBridal sets on order\nOld-gold exchange & repair\nCustom name pendants\nBIS hallmarked daily-wear",
    price:"Silver from ₹499 · Gold sets ₹25,000–₹3,00,000 · Making charges 8–14%",
    usp:"35 years in Kolhapur\nBIS hallmarked, rate card displayed openly\nFree lifetime polishing\nOld gold exchanged at live rate",
    audience:"Brides and families in Kolhapur & Sangli, 25–55",
    area:"Kolhapur city, Panhala, Kagal, Ichalkaranji",years:"Since 1989 (35+ years)",
    certs:"BIS Hallmark certified · GST registered",numbers:"12,000+ families served · 4.8★ with 340+ Google reviews",
    testimonials:"“Making charges were shown to us before billing. That is rare.” — Sunita K., Rajarampuri\n“Got my mother's old chain exchanged at the live rate, no deductions.” — Amit P., Shahupuri",
    competitors:"Big showroom on Station Road (weak website)\nInstagram-only jeweller in Ichalkaranji",
    inspo:"Clean like a premium showroom site, but with Indian festive warmth"};
  state.design={primary:"#0E1116",secondary:"#C9A227",accent:"#E8D9A0",
    style:"Premium / luxury (dark, gold, elegant)",font:"Elegant serif (Playfair / Cormorant)",
    motion:"Subtle & professional (recommended)",radius:"Soft rounded (12–16px)",
    layout:"Single page (long scroll, sections)",lang:"Bilingual: Marathi + English (language switcher)",
    notes:"Show the shop photo in the hero. Must include the live making-charge rate card table. Indian faces only."};
  state.terms={advance:"50% advance, 50% before launch",revisions:"2 rounds included",delivery:"7 working days",
    amc:"₹4,500/year — hosting, domain renewal, 6 changes, monthly backup",pay:"UPI / NEFT"};
  state.tech.demoDomain="demo.shreewebstudio.com"; state.tech.slug="shivneri-jewellers";
  state.pkgId="standard";
  state.money={priceOverride:"",advancePaid:"10000",balancePaid:"",paidNote:"UPI 18 Sep",invoiceNo:"",invoiceDate:"",clientGstin:"",placeOfSupply:"Maharashtra"};
  const d=new Date(); const plus=function(n){ const x=new Date(d.getTime()+n*86400000); return x.toISOString().slice(0,10); };
  state.dates={demoSent:plus(-2),launched:"",domainExpiry:plus(355),amcDue:plus(20),nextFollowUp:plus(2)};
  if(!db.settings.agencyName){
    Object.assign(db.settings,{agencyName:"ShreeWeb Studio",agencyPhone:"919876500000",
      agencyEmail:"hello@shreewebstudio.com",agencyAddress:"Laxmi Road, Kolhapur 416002",
      gstin:"27ABCDE1234F1Z5",gstRate:18,sac:"998314",invoicePrefix:"SW",demoDomain:"demo.shreewebstudio.com"});
  }
  syncInputs(); buildPackages(); render(); save(); go("output"); toast("Example client loaded");
};

/* ==========================================================================
   EXPORT ENGINE — Excel workbook (.xlsx), PDF pipeline, template files
   No external libraries: the .xlsx is written as a real OOXML package.
========================================================================== */

/* ---------- ZIP (stored entries) ---------- */
const CRC_TABLE=(function(){ const t=[]; for(let n=0;n<256;n++){ let c=n; for(let k=0;k<8;k++) c = (c&1) ? (0xEDB88320^(c>>>1)) : (c>>>1); t[n]=c>>>0; } return t; })();
function crc32(bytes){ let c=0xFFFFFFFF; for(let i=0;i<bytes.length;i++) c = CRC_TABLE[(c^bytes[i])&0xFF] ^ (c>>>8); return (c^0xFFFFFFFF)>>>0; }
function zipStore(files){
  const enc=new TextEncoder(), parts=[], central=[]; let offset=0;
  const now=new Date();
  const dosTime=(((now.getHours()<<11)|(now.getMinutes()<<5)|(Math.floor(now.getSeconds()/2)))&0xFFFF);
  const dosDate=((((now.getFullYear()-1980)<<9)|((now.getMonth()+1)<<5)|now.getDate())&0xFFFF);
  files.forEach(function(f){
    const nameB=enc.encode(f.name);
    const data = (typeof f.data==="string") ? enc.encode(f.data) : f.data;
    const crc=crc32(data);
    const lh=new Uint8Array(30+nameB.length), lv=new DataView(lh.buffer);
    lv.setUint32(0,0x04034b50,true); lv.setUint16(4,20,true); lv.setUint16(6,0,true); lv.setUint16(8,0,true);
    lv.setUint16(10,dosTime,true); lv.setUint16(12,dosDate,true);
    lv.setUint32(14,crc,true); lv.setUint32(18,data.length,true); lv.setUint32(22,data.length,true);
    lv.setUint16(26,nameB.length,true); lv.setUint16(28,0,true); lh.set(nameB,30);
    parts.push(lh,data);
    const ch=new Uint8Array(46+nameB.length), cv=new DataView(ch.buffer);
    cv.setUint32(0,0x02014b50,true); cv.setUint16(4,20,true); cv.setUint16(6,20,true);
    cv.setUint16(8,0,true); cv.setUint16(10,0,true);
    cv.setUint16(12,dosTime,true); cv.setUint16(14,dosDate,true);
    cv.setUint32(16,crc,true); cv.setUint32(20,data.length,true); cv.setUint32(24,data.length,true);
    cv.setUint16(28,nameB.length,true); cv.setUint16(30,0,true); cv.setUint16(32,0,true);
    cv.setUint16(34,0,true); cv.setUint16(36,0,true); cv.setUint32(38,0,true); cv.setUint32(42,offset,true);
    ch.set(nameB,46); central.push(ch);
    offset += lh.length + data.length;
  });
  const cdSize=central.reduce(function(a,c){ return a+c.length; },0);
  const eo=new Uint8Array(22), ev=new DataView(eo.buffer);
  ev.setUint32(0,0x06054b50,true); ev.setUint16(4,0,true); ev.setUint16(6,0,true);
  ev.setUint16(8,files.length,true); ev.setUint16(10,files.length,true);
  ev.setUint32(12,cdSize,true); ev.setUint32(16,offset,true); ev.setUint16(20,0,true);
  return new Blob(parts.concat(central,[eo]),
    {type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
}

/* ---------- spreadsheet XML ---------- */
function xmlEsc(s){
  return String(s==null?"":s)
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,"")
    .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
    .replace(/"/g,"&quot;").replace(/'/g,"&apos;");
}
function colName(i){ let s="", n=i+1; while(n>0){ const m=(n-1)%26; s=String.fromCharCode(65+m)+s; n=Math.floor((n-1)/26); } return s; }
function sheetXML(rows,widths){
  const body=rows.map(function(r,ri){
    const cells=r.map(function(c,ci){
      const ref=colName(ci)+(ri+1);
      const style = ri===0 ? ' s="1"' : "";
      if(typeof c==="number" && isFinite(c)) return '<c r="'+ref+'"'+style+'><v>'+c+'</v></c>';
      const t=xmlEsc(c);
      if(t==="") return '<c r="'+ref+'"'+style+'/>';
      return '<c r="'+ref+'"'+style+' t="inlineStr"><is><t xml:space="preserve">'+t+'</t></is></c>';
    }).join("");
    return '<row r="'+(ri+1)+'">'+cells+'</row>';
  }).join("");
  const cols = (widths&&widths.length)
    ? '<cols>'+widths.map(function(wd,i){ return '<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+wd+'" customWidth="1"/>'; }).join("")+'</cols>'
    : "";
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'+
   '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'+
   '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>'+
   cols+'<sheetData>'+body+'</sheetData></worksheet>';
}
function sheetName(n){ return String(n||"Sheet").replace(/[\[\]\:\*\?\/\\]/g," ").slice(0,31) || "Sheet"; }
function workbookBlob(sheets){
  const NS="http://schemas.openxmlformats.org";
  const files=[];
  files.push({name:"[Content_Types].xml", data:
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'+
    '<Types xmlns="'+NS+'/package/2006/content-types">'+
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'+
    '<Default Extension="xml" ContentType="application/xml"/>'+
    '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'+
    sheets.map(function(s,i){ return '<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'; }).join("")+
    '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+
    '</Types>'});
  files.push({name:"_rels/.rels", data:
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'+
    '<Relationships xmlns="'+NS+'/package/2006/relationships">'+
    '<Relationship Id="rId1" Type="'+NS+'/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>'+
    '</Relationships>'});
  files.push({name:"xl/workbook.xml", data:
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'+
    '<workbook xmlns="'+NS+'/spreadsheetml/2006/main" xmlns:r="'+NS+'/officeDocument/2006/relationships">'+
    '<sheets>'+sheets.map(function(s,i){
      return '<sheet name="'+xmlEsc(sheetName(s.name))+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>';
    }).join("")+'</sheets></workbook>'});
  files.push({name:"xl/_rels/workbook.xml.rels", data:
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'+
    '<Relationships xmlns="'+NS+'/package/2006/relationships">'+
    sheets.map(function(s,i){
      return '<Relationship Id="rId'+(i+1)+'" Type="'+NS+'/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>';
    }).join("")+
    '<Relationship Id="rId'+(sheets.length+1)+'" Type="'+NS+'/officeDocument/2006/relationships/styles" Target="styles.xml"/>'+
    '</Relationships>'});
  files.push({name:"xl/styles.xml", data:
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'+
    '<styleSheet xmlns="'+NS+'/spreadsheetml/2006/main">'+
    '<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font>'+
    '<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts>'+
    '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>'+
    '<fill><patternFill patternType="solid"><fgColor rgb="FF4F46E5"/><bgColor indexed="64"/></patternFill></fill></fills>'+
    '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>'+
    '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'+
    '<cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'+
    '<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/></cellXfs>'+
    '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'});
  sheets.forEach(function(s,i){ files.push({name:"xl/worksheets/sheet"+(i+1)+".xml", data:sheetXML(s.rows,s.widths)}); });
  return zipStore(files);
}

/* ---------- the workbook itself ---------- */
const ST_LABEL={lead:"Lead",demo:"Demo sent",advance:"Advance paid",building:"Building",launched:"Launched",amc:"On AMC",lost:"Lost"};
function priceOfClient(c){ const o=toNum(c.money.priceOverride); return o>0?o:toNum((db.packages.find(function(p){return p.id===c.pkgId;})||db.packages[0]).price); }
function paidOfClient(c){ return toNum(c.money.advancePaid)+toNum(c.money.balancePaid); }
function gstFor(c){
  const base=priceOfClient(c);
  const rate = has(db.settings.gstin) ? (toNum(db.settings.gstRate)||0) : 0;
  const tax=Math.round(base*rate)/100;
  return {base:base,rate:rate,tax:tax,half:Math.round(tax/2*100)/100,total:Math.round((base+tax)*100)/100};
}
function sheetClients(){
  const rows=[["Client name","Business","Type","City","Phone","Email","Status","Package","Price","Paid","Outstanding",
    "Advance terms","Delivery","Created","Demo sent","Launched","Domain expiry","AMC due","Next follow-up","Demo link","Goal","Notes"]];
  db.clients.forEach(function(c){
    const g=gstFor(c), paid=paidOfClient(c);
    const base=OR(c.tech.demoDomain,db.settings.demoDomain||"").replace(/^https?:\/\//,"").replace(/\/$/,"");
    const sl=slugify(c.tech.slug||c.client.biz||c.client.name||"site")||"site";
    rows.push([c.client.name,c.client.biz,c.client.bizType,c.client.city,c.client.phone,c.client.email,
      ST_LABEL[c.status]||c.status,(db.packages.find(function(p){return p.id===c.pkgId;})||{}).name||"",
      g.base,paid,Math.max(0,g.base-paid),c.terms.advance,c.terms.delivery,
      c.createdAt,c.dates.demoSent,c.dates.launched,c.dates.domainExpiry,c.dates.amcDue,c.dates.nextFollowUp,
      "https://"+(base.indexOf("/")>=0?base:base+"/"+sl),c.client.goal,c.client.notes]);
  });
  return {name:"Clients",rows:rows,widths:[16,22,18,14,15,24,14,18,11,11,12,20,14,11,11,11,12,11,12,44,26,40]};
}
function sheetMoney(){
  const rows=[["Client","Business","Status","Package","Invoice no","Invoice date","Taxable value","GST rate %","CGST","SGST","Total incl GST",
    "Advance received","Balance received","Total received","Outstanding","GSTIN on file","Payment note","Place of supply","Amount in words"]];
  db.clients.forEach(function(c){
    const g=gstFor(c), paid=paidOfClient(c);
    rows.push([c.client.name,c.client.biz,ST_LABEL[c.status]||c.status,
      (db.packages.find(function(p){return p.id===c.pkgId;})||{}).name||"",
      c.money.invoiceNo,c.money.invoiceDate,g.base,g.rate,g.half,g.half,g.total,
      toNum(c.money.advancePaid),toNum(c.money.balancePaid),paid,Math.max(0,g.total-paid),
      c.money.clientGstin,c.money.paidNote,c.money.placeOfSupply,inWords(g.total)+" Rupees only"]);
  });
  const active=db.clients.filter(function(c){ return c.status!=="lost"; });
  const tBase=active.reduce(function(s,c){ return s+gstFor(c).base; },0);
  const tTax=active.reduce(function(s,c){ return s+gstFor(c).tax; },0);
  const tTot=active.reduce(function(s,c){ return s+gstFor(c).total; },0);
  const tPaid=active.reduce(function(s,c){ return s+paidOfClient(c); },0);
  rows.push([]);
  rows.push(["TOTALS (excluding lost deals)","","","","","",tBase,"",Math.round(tTax/2*100)/100,Math.round(tTax/2*100)/100,tTot,"","",tPaid,Math.max(0,tTot-tPaid)]);
  return {name:"Money",rows:rows,widths:[16,22,14,18,14,12,13,10,11,11,14,14,14,14,13,18,20,14,34]};
}
function sheetRenewals(){
  const rows=[["Client","Business","Status","Item","Due date","Days left","Flag","Action"]];
  const items=[];
  db.clients.forEach(function(c){
    [["domainExpiry","Domain expiry","Renew the domain before this date or the site stops opening"],
     ["amcDue","AMC renewal","Send the renewal WhatsApp message and collect payment"],
     ["nextFollowUp","Follow-up","Call or message the client"]].forEach(function(spec){
      const d=daysUntil(c.dates[spec[0]]);
      if(d===null) return;
      items.push({c:c,label:spec[1],d:d,date:c.dates[spec[0]],act:spec[2]});
    });
  });
  items.sort(function(a,b){ return a.d-b.d; });
  items.forEach(function(i){
    rows.push([i.c.client.name,i.c.client.biz,ST_LABEL[i.c.status]||i.c.status,i.label,i.date,i.d,
      i.d<0?"OVERDUE":(i.d<=14?"URGENT":(i.d<=45?"Due soon":"Scheduled")), i.act]);
  });
  return {name:"Renewals",rows:rows,widths:[16,22,14,16,12,10,12,52]};
}
function sheetPackages(){
  const rows=[["Package","Price","Delivery","Pages","Item count","Everything included"]];
  db.packages.forEach(function(p){
    rows.push([p.name,p.price,p.time,p.pages,(p.features||"").split("\n").filter(Boolean).length,p.features]);
  });
  return {name:"Packages",rows:rows,widths:[20,14,14,20,12,90]};
}
function sheetQC(){
  const rows=[["Client","Business","Status","Checked","Total","Complete %","Still open"]];
  const allItems=[];
  QC_GROUPS.forEach(function(g){ g.items.forEach(function(it,i){ allItems.push([g.g+"::"+i, g.g+" — "+it]); }); });
  db.clients.forEach(function(c){
    const done=allItems.filter(function(x){ return c.qc && c.qc[x[0]]; }).length;
    const open=allItems.filter(function(x){ return !(c.qc && c.qc[x[0]]); }).map(function(x){ return x[1]; });
    rows.push([c.client.name,c.client.biz,ST_LABEL[c.status]||c.status,done,allItems.length,
      allItems.length?Math.round(done/allItems.length*100):0, open.slice(0,12).join(" | ")+(open.length>12?" | (+"+(open.length-12)+" more)":"")]);
  });
  return {name:"QC status",rows:rows,widths:[16,22,14,10,8,12,90]};
}
function buildWorkbook(){
  return workbookBlob([sheetClients(),sheetMoney(),sheetRenewals(),sheetPackages(),sheetQC()]);
}

/* ---------- downloads ---------- */
function downloadBlob(name,blob){
  const a=document.createElement("a");
  a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function(){ URL.revokeObjectURL(a.href); },2000);
}

/* ---------- PDF (browser print pipeline, works offline) ---------- */
function printNow(title,withClient){
  const s=db.settings;
  const when=new Date().toLocaleDateString("en-IN",{day:"2-digit",month:"long",year:"numeric"});
  const sub = withClient===false
    ? (OR(s.agencyName,"")+" · "+when)
    : ("Client: "+clientLabel(state)+"  ·  Package: "+pkg().name+"  ·  "+when+
       (has(s.agencyPhone)?"  ·  "+s.agencyPhone:"")+(has(s.agencyEmail)?"  ·  "+s.agencyEmail:""));
  $("#printHead").innerHTML = "<div class='pt'>"+esc(OR(s.agencyName,"WebForge"))+" — "+esc(title)+"</div>"+
                              "<div class='pm'>"+esc(sub)+"</div>";
  setTimeout(function(){ window.print(); },60);
}

/* ---------- template files ---------- */
function tplFile(t){
  return JSON.stringify({type:"webforge-template",version:1,name:t.name,pkgId:t.pkgId,
    design:t.design,terms:t.terms,tech:t.tech,bizServices:t.bizServices||"",bizUsp:t.bizUsp||""},null,2);
}
function applyTemplateObj(t){
  if(t.design) state.design=JSON.parse(JSON.stringify(t.design));
  if(t.terms)  state.terms =JSON.parse(JSON.stringify(t.terms));
  if(t.tech)   state.tech  =JSON.parse(JSON.stringify(t.tech));
  if(t.pkgId && db.packages.some(function(p){return p.id===t.pkgId;})) state.pkgId=t.pkgId;
  if(t.bizServices) state.biz.services=t.bizServices;
  if(t.bizUsp) state.biz.usp=t.bizUsp;
  syncInputs(); buildPackages(); render(); save();
}
function importTemplateFile(file){
  const r=new FileReader();
  r.onload=function(){
    try{
      const t=JSON.parse(r.result);
      if(t.type!=="webforge-template") throw new Error("not a template file");
      const exists=db.templates.findIndex(function(x){ return x.name===t.name; });
      if(exists>=0) db.templates[exists]=t; else db.templates.push(t);
      save(); renderExport(); toast("Template “"+t.name+"” imported");
    }catch(err){ toast("Not a valid template file"); }
  };
  r.readAsText(file);
}

/* ---------- export centre ---------- */
const X_CLIENT=[
 {i:"🧠",t:"Master prompt (.md)",d:"The Antigravity brief as a Markdown file — keep it in the client's project folder.",
  a:function(){ download(slug()+"-antigravity-prompt.md", buildPrompt()); }},
 {i:"📄",t:"Proposal / quote (PDF)",d:"Send this to close the deal. Opens the print dialog — choose “Save as PDF”.",
  a:function(){ currentOut="proposal"; go("output"); syncOutButtons(); printNow("Website Proposal"); }},
 {i:"📦",t:"Client handover sheet (PDF)",d:"Exactly what the client gets, what he must send, and the ownership terms in writing.",
  a:function(){ currentOut="handover"; go("output"); syncOutButtons(); printNow("Client Handover Sheet"); }},
 {i:"🧾",t:"Tax invoice (PDF)",d:"GST invoice or Bill of Supply, with amount in words. Fill the Invoice tab first.",
  a:function(){ currentDoc="invoice"; go("invoice"); renderInv(); printNow("Tax Invoice"); }},
 {i:"💰",t:"Advance receipt (PDF)",d:"One-page receipt for the advance payment. Give it the same day you take money.",
  a:function(){ currentDoc="receipt"; go("invoice"); renderInv(); printNow("Payment Receipt"); }},
 {i:"🔗",t:"Client portal page (.html)",d:"A shareable one-page portal for this client: status, links, payments and renewals. Opens on his phone, no login system needed.",
  a:function(){ download(slug()+"-portal.html", buildPortalHTML(), "text/html"); }},
 {i:"🚀",t:"Netlify deploy checklist",d:"Exact folder layout, drag-and-drop steps, DNS records and the domain-connect sequence.",
  a:function(){ download(slug()+"-netlify-checklist.txt", buildDeployChecklist()); }},
 {i:"✉️",t:"Renewal email pack (.txt)",d:"Three ready emails: AMC renewal, domain expiry, and a check-in follow-up.",
  a:function(){ var k=["amc","domain","followup"]; var t=k.map(function(x){var e=emailReminder(x); return "SUBJECT: "+e.subj+"\n\n"+e.body;}).join("\n\n"+"=".repeat(58)+"\n\n"); download(slug()+"-renewal-emails.txt", t); }},
 {i:"✅",t:"QC checklist (PDF)",d:"The pre-launch checklist with your ticks, to keep as a record of what was verified.",
  a:function(){ go("qc"); printNow("Pre-launch QC Checklist"); }},
 {i:"📷",t:"Content checklist (PDF)",d:"The list of photos and details to ask the client for, with industry-specific photo guidance.",
  a:function(){ currentOut="content"; go("output"); syncOutButtons(); printNow("Client Content Checklist"); }},
 {i:"🗂",t:"This client (.json)",d:"A full backup of just this client — move him to another device or share with a partner.",
  a:function(){ download(slug()+"-client.json", JSON.stringify({type:"webforge-client",version:1,client:state},null,2),"application/json"); }},
 {i:"💬",t:"All WhatsApp messages (.txt)",d:"Every stage message in the current language, ready to copy-paste.",
  a:function(){
    const set=WA[waLang]||WA.en;
    const txt=Object.keys(set).map(function(k){
      return "### "+set[k].t+"\n\n"+fillTokens(set[k].b)+"\n\n"+waLink(fillTokens(set[k].b))+"\n";
    }).join("\n--------------------------------------------------\n\n");
    download(slug()+"-whatsapp-messages.txt","WHATSAPP MESSAGES — "+clientLabel(state)+"\n\n"+txt);
  }}
];
const X_BIZ=[
 {i:"📊",t:"Excel workbook (.xlsx)",d:"5 sheets: Clients, Money (with GST split), Renewals, Packages, QC status. Opens in Excel, Google Sheets and LibreOffice.",
  a:function(){ downloadBlob("webforge-"+todayISO()+".xlsx", buildWorkbook()); toast("Excel workbook downloaded"); }},
 {i:"📑",t:"Clients (CSV)",d:"One flat table — the simplest import into Google Sheets or your accountant's software.",
  a:function(){ download("webforge-clients-"+todayISO()+".csv", toCSV(), "text/csv;charset=utf-8"); }},
 {i:"🌐",t:"Portfolio page (.html)",d:"A ready portfolio site listing your live client demos. Upload it as demo.yourdomain.com/index.html.",
  a:function(){ download("portfolio-index.html", buildPortfolioHTML(), "text/html;charset=utf-8"); }},
 {i:"📖",t:"Full playbook (PDF)",d:"The complete guide: demo hosting, closing scripts, domain rules, build workflow.",
  a:function(){ go("guide"); printNow("Complete Guide", false); }},
 {i:"🗄",t:"Full backup (.json)",d:"Every client, package, template and setting. Do this monthly — it is your renewal income.",
  a:function(){ download("webforge-backup-"+todayISO()+".json", JSON.stringify(db,null,2), "application/json"); }}
];
function xCard(item,cls){
  return "<div class='xcard'><h3>"+item.i+" "+esc(item.t)+"</h3><p>"+esc(item.d)+"</p>"+
    "<div class='row'><button class='btn sm "+(cls||"")+"' data-x='"+esc(item.t)+"'>"+(item.t.indexOf("PDF")>=0?"🖨 Export":"⬇ Export")+"</button></div></div>";
}
function syncOutButtons(){
  $$("[data-out]").forEach(function(b){ b.classList.toggle("primary", b.dataset.out===currentOut); });
}
function renderExport(){
  $("#xClient").textContent=clientLabel(state);
  $("#xClientGrid").innerHTML=X_CLIENT.map(function(x){ return xCard(x); }).join("");
  $("#xBizGrid").innerHTML=X_BIZ.map(function(x){ return xCard(x,"green"); }).join("");
  $("#xTplGrid").innerHTML=
    "<div class='xcard'><h3>💾 Save current settings as a template</h3><p>Stores design, colours, language, tech stack, terms and package choice — not the client's personal details.</p>"+
    "<div class='row'><button class='btn sm' id='xSaveTpl'>💾 Save template</button></div></div>"+
    "<div class='xcard'><h3>📂 Import a template file</h3><p>Load a .json template from another device or from a partner.</p>"+
    "<div class='row'><button class='btn sm' id='xImportTpl'>📂 Choose file</button></div></div>"+
    "<div class='xcard'><h3>▶ Apply a template</h3><p>Apply any saved template to the client you are working on right now.</p>"+
    "<div class='row'><button class='btn sm' id='xApplyTpl'>▶ Apply…</button></div></div>";
  $("#tplList").innerHTML = db.templates.length
    ? "<div class='tbl-wrap'><table><thead><tr><th>Template</th><th>Package</th><th>Colours</th><th>Language</th><th></th></tr></thead><tbody>"+
      db.templates.map(function(t,i){
        return "<tr><td>"+esc(t.name)+"</td><td>"+esc((db.packages.find(function(p){return p.id===t.pkgId;})||{}).name||"—")+"</td>"+
        "<td><span style='display:inline-block;width:12px;height:12px;border-radius:3px;background:"+esc((t.design||{}).primary||"#000")+";vertical-align:middle'></span> "+
        "<span style='display:inline-block;width:12px;height:12px;border-radius:3px;background:"+esc((t.design||{}).accent||"#000")+";vertical-align:middle;margin-left:3px'></span></td>"+
        "<td>"+esc((t.design||{}).lang||"—")+"</td>"+
        "<td><button class='btn xs' data-tpl-apply='"+i+"'>▶ Apply</button> "+
        "<button class='btn xs' data-tpl-exp='"+i+"'>⬇ File</button> "+
        "<button class='btn xs danger' data-tpl-del='"+i+"'>🗑</button></td></tr>";
      }).join("")+"</tbody></table></div>"
    : "<div class='empty'>No templates yet. Set up a client the way you like it, then click <b>Save template</b> — your next client of the same type will take minutes.</div>";
  const st=$("#xSaveTpl"); if(st) st.onclick=saveTemplate;
  const it=$("#xImportTpl"); if(it) it.onclick=function(){ $("#fileTpl").click(); };
  const at=$("#xApplyTpl"); if(at) at.onclick=applyTemplate;
}



/* ---------- device sync (offline, no server) ---------- */
function syncCopy(){
  try{
    const code=btoa(unescape(encodeURIComponent(JSON.stringify(db))));
    const done=function(){ toast("Sync code copied ("+code.length.toLocaleString("en-IN")+" chars) — paste it on your other device"); };
    if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(code).then(done,function(){ fallbackCopy(code);done(); }); }
    else { fallbackCopy(code); done(); }
  }catch(err){ toast("Could not build sync code"); }
}
function fallbackCopy(txt){ const ta=document.createElement("textarea"); ta.value=txt; document.body.appendChild(ta); ta.select(); try{document.execCommand("copy");}catch(e){} ta.remove(); }
function syncRestore(code){
  try{
    const json=decodeURIComponent(escape(atob(code.trim().replace(/\s+/g,""))));
    const d=JSON.parse(json);
    if(!Array.isArray(d.clients)||!d.clients.length) throw new Error("no clients");
    localStorage.setItem(DB_KEY, JSON.stringify(d));
    location.reload();
  }catch(err){ toast("Not a valid sync code"); }
}
function bindSync(){
  const mc=$("#mobCopy"); if(mc) mc.onclick=function(){ copyCurrentPrompt(); };
  const sc=$("#btnSyncCopy"); if(sc) sc.onclick=syncCopy;
  const sp=$("#btnSyncPaste"); if(sp) sp.onclick=function(){ $("#syncModal").style.display="flex"; };
  const sx=$("#syncClose"); if(sx) sx.onclick=function(){ $("#syncModal").style.display="none"; };
  const sr=$("#syncRestore"); if(sr) sr.onclick=function(){ syncRestore($("#syncInput").value); };
}
async function copyCurrentPrompt(){
  try{ await navigator.clipboard.writeText(buildPrompt()); toast("Master prompt copied ✓"); }
  catch(err){ fallbackCopy(buildPrompt()); toast("Master prompt copied ✓"); }
}

/* ==========================================================================
   EXTENDED FEATURES — Overview, Prompt Library, Code Snippets, Revision
   System, AI images (pollinations, no key), UPI payment links, reminders.
   All work offline except AI images / QR (which need the internet at use time).
========================================================================== */

/* ---------- Overview & Workflow ---------- */
const OV_STEPS=[
 ["🧭","1 · Overview","You are here. The whole flow on one screen.","overview"],
 ["👤","2 · Client info","Name, phone, business, goal, his own words.","client"],
 ["🧾","3 · Business","Services, prices, USP, proof. Insert smart suggestions.","business"],
 ["🎨","4 · Design","Pick the palette with him. AI images if he has none.","design"],
 ["💰","5 · Package","Show the three rates. Let him choose.","packages"],
 ["🛠️","6 · Build settings","Stack, form, hosting, demo domain.","tech"],
 ["📄","7 · Documents","Master prompt, proposal, handover, objection replies.","output"],
 ["🧾","8 · Invoice & payment","Raise invoice + receipt. Copy the UPI payment link.","invoice"],
 ["💬","9 · WhatsApp scripts","Send the right message at the right moment.","whatsapp"],
 ["✅","10 · QC","Tick all 40 on a real phone before launch.","qc"],
 ["📤","11 · Export","Excel, PDFs, templates, backup, portfolio.","export"],
 ["🔔","12 · Renewals","On the Clients tab. This is your recurring income.","clients"]
];
function renderOverview(){
  const ag=OR(db.settings.agencyName,"");
  const lm=$("#logoMain"); if(lm) lm.textContent=ag||"WebForge";
  const ls=$("#logoSub"); if(ls) ls.textContent=ag?"Agency OS":"Agency OS";
  const name=esc(ag||"WebForge Agency OS");
  $("#ovTop").innerHTML=
  "<div class='card'>"+
    "<h2>👋 What is "+name+"?</h2>"+
    "<div class='h-sub'>One file that runs your entire web-design business — capture the client, generate the build prompt, quote, invoice, WhatsApp scripts, QC and renewals. It works <b>offline</b>, keeps everything on your device, and never uploads your data anywhere.</div>"+
    "<div class='grid g2' style='margin-top:12px'>"+
      "<div style='border:1px solid var(--line);border-radius:12px;padding:12px'>"+
        "<h3 style='margin:0 0 8px'>💻 Laptop / Desktop</h3>"+
        "<ol style='margin:0;padding-left:18px;font-size:13px;line-height:1.7'>"+
        "<li>Keep the <b>webforge folder</b> together (index.html + the small icon files) — or open the hosted link you were given.</li>"+
        "<li>Double-click <b>index.html</b>. It opens in Chrome or Edge and works with <b>no internet</b>.</li>"+
        "<li>Everything you type is autosaved in that browser — clients, invoices, settings.</li>"+
        "<li>To move to another laptop: <b>Export → Copy sync code</b> (or Backup file), then paste/restore it there.</li>"+
        "</ol>"+
      "</div>"+
      "<div style='border:1px solid var(--line);border-radius:12px;padding:12px'>"+
        "<h3 style='margin:0 0 8px'>📱 Mobile phone</h3>"+
        "<ol style='margin:0;padding-left:18px;font-size:13px;line-height:1.7'>"+
        "<li>Get <b>index.html</b> onto the phone (WhatsApp / Drive / cable) or open the hosted link in Chrome.</li>"+
        "<li>Open it in Chrome — it works fully offline.</li>"+
        "<li>Chrome menu (⋮) → <b>Add to Home screen</b>. It now opens full-screen like a real app.</li>"+
        "<li>Your data stays on this phone. Use the <b>sync code</b> (Clients tab) to mirror it to your laptop.</li>"+
        "</ol>"+
      "</div>"+
    "</div>"+
    "<div class='hint' style='margin-top:10px'>Tip: install it on both your phone and laptop. Use the phone in meetings, the laptop for building — the sync code keeps them identical.</div>"+
  "</div>";
  $("#ovGrid").innerHTML=OV_STEPS.map(function(s){
    return "<div class='xcard'><h3>"+s[0]+" "+s[1]+"</h3><p>"+s[2]+"</p>"+
      "<div class='row'><button class='btn sm' data-goto='"+s[3]+"'>Open →</button></div></div>";
  }).join("");
}

/* ---------- AI Prompt Library ---------- */
function LIB(){
  const c=state.client,b=state.biz,city=(c.city||"[city]").split(",")[0],type=OR(c.bizType,"business");
  const svc=has(b.services)?b.services.split("\n").filter(Boolean):["[main service]"];
  return [
   {t:"Master build prompt (Antigravity)",d:"The full brief. Already the main output — included here so the library is complete.",f:buildPrompt},
   {t:"Round-2 refine prompt",d:"Change only what you list; everything else stays.",f:buildRefine},
   {t:"About-page story writer",d:"Turns the client's facts into a warm 300–400 word story.",f:function(){
      return "Write a warm, professional 300–400 word About page story for "+OR(c.biz,"the business")+" in "+city+".\n\nFacts to use:\n- Established: "+OR(b.years,"[year]")+"\n- What they do: "+svc.slice(0,4).join(", ")+"\n- Why they exist / USP: "+OR(b.usp,"[usp]")+"\n- Numbers: "+OR(b.numbers,"—")+"\n- Owner: "+OR(c.name,"—")+"\n\nRules: tell it as a story (origin, growth, today), second-person for the reader, no invented awards, no lorem ipsum, end with an invitation to visit or call. Language: "+state.design.lang+".";}},
   {t:"Meta title + description per page",d:"SEO titles and descriptions with character limits, per page.",f:function(){
      return "For the website of "+OR(c.biz,"[business]")+" ("+type+" in "+city+"), write a unique SEO <title> (55–60 chars) and meta description (150–160 chars) for each page: Home, About, Services, Gallery, Contact. Each must include the business name, the city '"+city+"' and the main service. Use Indian English. Output as a table.";}},
   {t:"Local SEO keyword list",d:"15–20 keywords to target, grouped by intent.",f:function(){
      return "Produce 15–20 local SEO keywords for a "+type+" in "+city+", grouped as: (a) 'near me' / maps intent, (b) 'best' / comparison intent, (c) price intent, (d) service-specific intent, (e) area-specific (use nearby areas: "+OR(b.area,"[areas]")+"). Include search intent and a suggested page for each. Plain text list.";}},
   {t:"Google Business Profile description",d:"The 750-char GBP description, keyword-rich but natural.",f:function(){
      return "Write a Google Business Profile description (max 750 characters) for "+OR(c.biz,"[business]")+", a "+type+" in "+city+". Mention: "+svc.slice(0,4).join(", ")+". Include "+OR(b.usp?b.usp.split("\n")[0]:"","[usp]")+". Naturally include the keywords '"+type+" in "+city+"' and 'near me'. Friendly, first-person plural, no emojis, no phone number, end with a call to visit or call.";}},
   {t:"Google Business Profile weekly post",d:"A short GBP post / offer to publish each week.",f:function(){
      return "Write one Google Business Profile post (150–300 characters) for "+OR(c.biz,"[business]")+" ("+type+", "+city+") for this week. Angle: pick one of "+svc[0]+" or a current festival/season offer. Include a clear call to action (Call / Visit / WhatsApp), one relevant hashtag, and a friendly local tone.";}},
   {t:"Instagram caption set (5 posts)",d:"Five captions with hooks and hashtags for his industry.",f:function(){
      return "Write 5 Instagram captions for "+OR(c.biz,"[business]")+", a "+type+" in "+city+". Each: a one-line hook, 2–3 body lines, a call to action, and 6–8 relevant hashtags including #"+city.replace(/\s/g,"")+". Vary the angle: behind-the-scenes, customer result, offer, team, tip. Tone: warm, local, not salesy.";}},
   {t:"Google Ads copy (headlines + descriptions)",d:"RSA ad copy for local search campaigns.",f:function(){
      return "Write Google Ads Responsive Search Ad copy for a "+type+" in "+city+": 10 headlines (max 30 chars each) and 4 descriptions (max 90 chars each). Include the city, the main service, a benefit, and a call to action. Add 2 with a price or offer angle. No all-caps, no exclamation overload.";}},
   {t:"Testimonial request message",d:"Ask past customers for a review without being awkward.",f:function(){
      return "Write a short WhatsApp message from "+OR(c.name,"the owner")+" of "+OR(c.biz,"[business]")+" to a happy past customer, asking for a Google review. Warm, one request, include a placeholder [REVIEW LINK], mention it takes 30 seconds, and offer thanks. Not pushy. Language: "+OR(c.prefLang,"English")+".";}},
   {t:"Reply to a 5-star Google review",d:"A grateful, keyword-aware public reply.",f:function(){
      return "Write a public reply from the owner of "+OR(c.biz,"[business]")+" to a 5-star Google review that says: \"[PASTE REVIEW]\". Thank them by name if given, mention one specific thing they liked, invite them back, and naturally include '"+type+" in "+city+"'. Keep it to 3–4 sentences, warm, no emojis.";}},
   {t:"FAQ generator from services",d:"Turns his services into the questions customers actually ask.",f:function(){
      return "Given these services of "+OR(c.biz,"[business]")+" ("+type+"):\n"+svc.map(function(x){return "- "+x;}).join("\n")+"\n\nwrite 10 FAQs customers would really ask, each with a clear 2–3 sentence answer. Include at least one about price, one about timing, one about warranty/guarantee and one about how to book. Honest; use \"call for today's price\" where price is unknown.";}},
   {t:"AI image prompts (hero / services / gallery)",d:"Image-generation prompts sized per section, ready for any AI tool.",f:function(){
      return "Write 10 text-to-image prompts for a "+type+" website for "+OR(c.biz,"[business]")+" in "+city+". Provide: 1 hero (1920x1080), 4 service images (800x600) matching ["+svc.slice(0,4).join(", ")+"] , and 5 gallery (600x400). Style: realistic professional photography, Indian context, warm natural light, no text overlays, no watermarks. Output each as 'WxH — prompt'.";}},
   {t:"Blog post outline + first post",d:"One full 500+ word local post and outlines for 5 more.",f:function(){
      return "For "+OR(c.biz,"[business]")+" ("+type+" in "+city+"): write (1) one complete 500–700 word blog post titled around '"+svc[0]+" in "+city+"' with H2 subheadings and a local example, and (2) five more post titles with 3-bullet outlines each. Useful, local, no fluff, include a soft CTA to call or WhatsApp.";}},
   {t:"Privacy policy + terms (Indian context)",d:"A clean legal page suitable for a small business site.",f:function(){
      return "Write a Privacy Policy and Terms of Service for the website of "+OR(c.biz,"[business]")+", "+OR(c.address,"[address]")+". Indian context; simple language; cover: information collected via the contact/booking form, use of information, cookies, third-party links, data security, user rights, governing law (India), and contact for queries. Use clear H2 headings. Not legal advice — add a one-line disclaimer.";}},
   {t:"AI placeholder images (free URLs)",d:"Working AI image URLs via pollinations.ai — no API key. Replace with real photos before launch.",f:function(){
      const kw=(state.design.lang||"").indexOf("Marathi")>=0?type:type;
      const mk=function(w,h,q){ return "https://image.pollinations.ai/prompt/"+encodeURIComponent(q)+"?width="+w+"&height="+h+"&nologo=true"; };
      const base=OR(kw,type)+" "+city;
      return "Hero (1920x1080):\n"+mk(1920,1080,base+" professional exterior, warm light")+"\n\n"+
        svc.slice(0,3).map(function(x,i){ return "Service "+(i+1)+" (800x600):\n"+mk(800,600,x+" "+type+" India realistic"); }).join("\n\n")+"\n\n"+
        "Gallery (600x400):\n"+mk(600,400,base+" interior detail")+"\n"+mk(600,400,base+" team at work")+"\n"+mk(600,400,base+" happy customer");}}
  ];
}
function renderLibrary(){
  $("#libList").innerHTML=LIB().map(function(item,i){
    return "<div class='msg'><div class='mhead'><span class='mtitle'>"+esc(item.t)+"</span><span style='flex:1'></span>"+
      "<button class='btn sm' data-lib='"+i+"'>📋 Copy prompt</button></div><p style='color:var(--mut);font-size:12.5px;margin:0 0 6px'>"+esc(item.d)+"</p></div>";
  }).join("");
}

/* ---------- Code Snippets ---------- */
function SNIP(){
  const num=OR(state.client.phone,"91XXXXXXXXXX");
  return [
   {t:"Floating WhatsApp button",d:"Always-visible bottom-right button that opens a chat.",c:
'<a href="https://wa.me/'+num+'?text=Hi!%20I%20found%20you%20on%20Google." target="_blank" rel="noopener" aria-label="Chat on WhatsApp"\n style="position:fixed;bottom:18px;right:18px;z-index:60;background:#25D366;color:#fff;border-radius:999px;padding:12px 18px;font-weight:700;text-decoration:none;box-shadow:0 8px 24px rgba(0,0,0,.25)">💬 WhatsApp</a>'},
   {t:"Click-to-call button",d:"Dials on mobile; shows the number on desktop.",c:
'<a href="tel:+91'+num.replace(/^91/,"")+'" style="display:inline-block;background:var(--color-accent,#C9A227);color:#111;padding:12px 22px;border-radius:10px;font-weight:700;text-decoration:none">📞 Call '+num+'</a>'},
   {t:"Google Map embed",d:"Drop-in iframe; swap the q= address.",c:
'<iframe src="https://www.google.com/maps?q='+encodeURIComponent(OR(state.client.address,"Kolhapur"))+'&output=embed" width="100%" height="320" style="border:0;border-radius:12px" loading="lazy" title="Our location"></iframe>'},
   {t:"LocalBusiness JSON-LD schema",d:"Structured data for Google rich results.",c:
'<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"LocalBusiness","name":"'+OR(state.client.biz,"Business")+'","telephone":"+91'+num.replace(/^91/,"")+'","address":{"@type":"PostalAddress","streetAddress":"'+OR(state.client.address,"")+'","addressLocality":"'+(state.client.city||"").split(",")[0]+'","addressCountry":"IN"},"openingHours":"'+OR(state.client.hours,"Mo-Sa 10:00-20:00")+'","priceRange":"'+OR(state.biz.price,"₹₹")+'"}\n<\/script>'},
   {t:"Open Graph + Twitter tags",d:"Makes the WhatsApp/Facebook link preview look right.",c:
'<meta property="og:title" content="'+OR(state.client.biz,"Business")+' — '+((state.client.bizType||"Service")+" in "+(state.client.city||"").split(",")[0])+'">\n<meta property="og:description" content="'+(has(state.biz.usp)?state.biz.usp.split("\n")[0]:"Trusted local business")+'">\n<meta property="og:image" content="https://'+demoUrl()+'/assets/og.jpg">\n<meta property="og:type" content="website">\n<meta name="twitter:card" content="summary_large_image">'},
   {t:"Contact form → WhatsApp (no backend)",d:"Builds a prefilled WhatsApp message from the form.",c:
'document.getElementById("cform").addEventListener("submit",function(e){e.preventDefault();\n var f=new FormData(this);\n var msg="New enquiry\\nName: "+(f.get("name")||"")+"\\nPhone: "+(f.get("phone")||"")+"\\nService: "+(f.get("service")||"")+"\\nMessage: "+(f.get("message")||"");\n window.open("https://wa.me/'+num+'?text="+encodeURIComponent(msg),"_blank");\n});'},
   {t:"robots.txt",d:"Allow everything, point to the sitemap.",c:
'User-agent: *\nAllow: /\n\nSitemap: https://'+demoUrl().replace(/\/[^\/]+$/,"")+'/sitemap.xml'},
   {t:"sitemap.xml skeleton",d:"One <url> per page; update lastmod monthly.",c:
'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://'+demoUrl()+'/</loc><priority>1.0</priority></url>\n  <url><loc>https://'+demoUrl()+'/about.html</loc><priority>0.8</priority></url>\n  <url><loc>https://'+demoUrl()+'/services.html</loc><priority>0.9</priority></url>\n  <url><loc>https://'+demoUrl()+'/gallery.html</loc><priority>0.7</priority></url>\n  <url><loc>https://'+demoUrl()+'/contact.html</loc><priority>0.8</priority></url>\n</urlset>'},
   {t:"Netlify _redirects",d:"Clean URLs + a catch-all to home for SPA-style sites.",c:
'/home  /index.html  200\n/*     /index.html  200'},
   {t:"Back-to-top button",d:"Appears after 500px, smooth scroll.",c:
'<button id="toTop" aria-label="Back to top" style="position:fixed;bottom:18px;left:18px;display:none;background:#111;color:#fff;border:0;border-radius:50%;width:44px;height:44px;font-size:18px;cursor:pointer">↑</button>\n<script>\nvar t=document.getElementById("toTop");\naddEventListener("scroll",function(){t.style.display=scrollY>500?"block":"none";},{passive:true});\nt.onclick=function(){scrollTo({top:0,behavior:"smooth"});};\n<\/script>'},
   {t:"Cookie consent banner",d:"Remembers the choice in localStorage.",c:
'<div id="cc" style="position:fixed;bottom:0;left:0;right:0;background:#111;color:#fff;padding:12px 16px;display:flex;gap:12px;align-items:center;z-index:70">We use cookies to improve your experience. <button id="ccOk" style="margin-left:auto;background:#25D366;border:0;color:#fff;border-radius:8px;padding:8px 14px;cursor:pointer">OK</button></div>\n<script>\nif(localStorage.getItem("cc")==="1")document.getElementById("cc").remove();\nelse document.getElementById("ccOk").onclick=function(){localStorage.setItem("cc","1");this.parentNode.remove();};\n<\/script>'},
   {t:"Before/after comparison slider",d:"For salon / renovation transformations. Vanilla JS.",c:
'<div style="position:relative;overflow:hidden;border-radius:12px" id="ba">\n <img src="after.jpg" alt="After" style="width:100%;display:block">\n <div id="baTop" style="position:absolute;inset:0;width:50%;overflow:hidden"><img src="before.jpg" alt="Before" style="width:100%;height:100%;object-fit:cover;display:block"></div>\n <input type="range" min="0" max="100" value="50" aria-label="Compare before and after" oninput="document.getElementById(\'baTop\').style.width=this.value+\'%\'" style="position:absolute;bottom:8px;left:8px;right:8px;width:calc(100% - 16px)">\n</div>'}
  ];
}
function renderSnippets(){
  $("#snipList").innerHTML=SNIP().map(function(item,i){
    return "<div class='msg'><div class='mhead'><span class='mtitle'>"+esc(item.t)+"</span><span style='flex:1'></span>"+
      "<button class='btn sm' data-snip='"+i+"'>📋 Copy</button></div><p style='color:var(--mut);font-size:12.5px;margin:0 0 8px'>"+esc(item.d)+"</p>"+
      "<pre style='max-height:140px;overflow:auto'>"+esc(item.c)+"</pre></div>";
  }).join("");
}

/* ---------- Revision System & Change Methods ---------- */
function freeRounds(){ const m=String(state.terms.revisions||"").match(/(\d+)/); return m?parseInt(m[1],10):2; }
function buildChangeMethods(){
  const free=freeRounds();
  return "HOW TO SEND CHANGE REQUESTS — "+OR(state.client.biz,"client")+"\n\n"+
  "To get your changes fast and exactly right, please send them like this:\n\n"+
  "1. One list, not ten messages. Write all changes in ONE numbered list and send it together.\n"+
  "2. Be specific. \"Change the hero headline to: …\" beats \"make it better.\"\n"+
  "3. Point at the place. Say the page and section (e.g. Home → Services, card 2).\n"+
  "4. Attach the asset. If a photo or price changes, send the new one in the same message.\n"+
  "5. One round at a time. I apply the list, send you the link, and you review it once.\n\n"+
  "You have "+free+" free revision round(s) with the "+pkg().name+" package.\n"+
  "Changes beyond that, or new pages/features, are quoted separately before I start them — so there are never surprise charges.\n\n"+
  "Fastest way: WhatsApp voice note is fine for ideas, but the final list must be in writing so nothing is missed.";
}
function renderRevisions(){
  $("#revClient").textContent=clientLabel(state);
  const used=(state.revisions||[]).length, free=freeRounds();
  $("#revCount").textContent=used+" used"; $("#revCount").className="pill"+(used>free?"":" ok");
  $("#revFree").textContent=free+" included";
  $("#revList").innerHTML=(state.revisions||[]).length
    ? "<div class='tbl-wrap'><table><thead><tr><th>#</th><th>Date</th><th>Change requested</th><th></th></tr></thead><tbody>"+
      state.revisions.map(function(r,i){
        return "<tr><td>"+(i+1)+"</td><td>"+esc(fmtDate(r.date))+"</td><td>"+esc(r.note)+"</td><td><button class='btn xs danger' data-rev-del='"+i+"'>🗑</button></td></tr>";
      }).join("")+"</tbody></table></div>"+
      (used>free?"<div class='warn'>He has used <b>"+used+"</b> rounds but only <b>"+free+"</b> are included. Quote the extra rounds <i>before</i> doing them.</div>":"")
    : "<div class='empty'>No change requests logged yet. When he asks for changes, log them here — it protects your free-rounds limit.</div>";
  $("#changeMethods").textContent=buildChangeMethods();
}
function addRevision(){
  const note=prompt("Describe the change the client requested:");
  if(!note) return;
  state.revisions=state.revisions||[]; state.revisions.push({date:todayISO(),note:note});
  renderRevisions(); save(); toast("Revision logged ("+state.revisions.length+" used)");
}
function revToPrompt(){
  const lines=(state.revisions||[]).map(function(r,i){ return (i+1)+". "+r.note; }).join("\n")||"(no logged revisions — write the changes above)";
  state.refine=lines;
  currentOut="refine"; syncOutButtons(); go("output"); $("#refineInput").value=lines; renderOutput(); save();
  toast("Refine prompt opened with your logged changes");
}

/* ---------- AI placeholder images (pollinations, no key) ---------- */
function aiUrl(q,w,h){ return "https://image.pollinations.ai/prompt/"+encodeURIComponent(q+" professional realistic photograph, natural light, India")+"?width="+w+"&height="+h+"&nologo=true"; }
function aiSet(kw){
  kw=kw||OR(state.client.bizType,"business");
  return [
    {label:"Hero",w:1600,h:900,u:aiUrl(kw+" exterior, welcoming",1600,900)},
    {label:"Service 1",w:800,h:600,u:aiUrl(kw+" at work",800,600)},
    {label:"Service 2",w:800,h:600,u:aiUrl(kw+" close-up detail",800,600)},
    {label:"Gallery 1",w:600,h:400,u:aiUrl(kw+" interior",600,400)},
    {label:"Gallery 2",w:600,h:400,u:aiUrl(kw+" team serving customer",600,400)},
    {label:"Gallery 3",w:600,h:400,u:aiUrl(kw+" finished result",600,400)}
  ];
}
function renderAi(set){
  $("#aiOut").innerHTML=set.map(function(x){
    return "<div style='flex:1;min-width:140px;border:1px solid var(--line);border-radius:10px;overflow:hidden'>"+
      "<img src='"+esc(x.u)+"' alt='"+esc(x.label)+"' loading='lazy' style='width:100%;height:90px;object-fit:cover;display:block;background:#0a0c11'>"+
      "<div style='padding:6px 8px;display:flex;gap:6px;align-items:center'><b style='font-size:11.5px'>"+esc(x.label)+"</b>"+
      "<button class='btn xs' style='margin-left:auto' data-aicopy='"+esc(x.u)+"'>⧉</button></div></div>";
  }).join("");
  window.__aiSet=set;
}

/* ---------- UPI payment links ---------- */
function balanceDue(){ return Math.max(0, gstFor(state).total - paidOfClient(state)); }
function upiPayLink(){
  const s=db.settings;
  const pa=OR(s.upiId,"");
  const pn=OR(s.agencyName,"Web Agency");
  const tn="Website balance — "+clientLabel(state);
  return "upi://pay?pa="+encodeURIComponent(pa)+"&pn="+encodeURIComponent(pn)+"&am="+balanceDue().toFixed(2)+"&cu=INR&tn="+encodeURIComponent(tn);
}
function upiQrLink(){ return "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data="+encodeURIComponent(upiPayLink()); }

/* ---------- reminders (renewals) ---------- */
function reminderText(kind){
  const set=WA[waLang]||WA.en;
  if(kind==="amc") return fillTokens(set.amc.b);
  if(kind==="domain") return fillTokens(set.amc.b).replace("AMC",("domain"));
  return fillTokens(set.followup1.b);
}

/* re-render renewals with per-row reminder links */
function renderRenewals(){
  const items=[];
  db.clients.forEach(function(c){
    [["domainExpiry","Domain expiry","domain","Renew the domain or the site stops opening"],
     ["amcDue","AMC renewal","amc","Send the renewal message and collect payment"],
     ["nextFollowUp","Follow-up","followup","Call or message the client"]].forEach(function(spec){
      const d=daysUntil(c.dates[spec[0]]); if(d===null || d>45) return;
      items.push({c:c,label:spec[1],kind:spec[2],d:d,date:c.dates[spec[0]],act:spec[3]});
    });
  });
  items.sort(function(a,b){ return a.d-b.d; });
  $("#renewalList").innerHTML = items.length
    ? "<div class='tbl-wrap'><table><thead><tr><th>Client</th><th>What</th><th>Date</th><th>Days left</th><th></th></tr></thead><tbody>"+
      items.map(function(i){
        const msg = i.kind==="followup" ? WA[waLang].followup1.b : (i.kind==="amc"?WA[waLang].amc.b:WA[waLang].amc.b);
        const phone=digits(i.c.client.phone);
        const cell = phone.length>=10
          ? "<a class='btn xs green' href='https://wa.me/"+phone+"?text="+encodeURIComponent(fillTokensFor(i.c,msg))+"' target='_blank' rel='noopener'>💬 Remind</a>"
          : "<span class='pill'>add phone</span>";
        return "<tr><td><span class='clickable' data-open='"+esc(i.c.id)+"'>"+esc(clientLabel(i.c))+"</span></td><td>"+esc(i.label)+"</td><td>"+esc(fmtDate(i.date))+"</td>"+
        "<td>"+(i.d<0?"<b style='color:#ff6b6b'>OVERDUE "+(-i.d)+"d</b>":i.d<=14?"<b style='color:#f5b642'>"+i.d+" days</b>":i.d+" days")+"</td>"+
        "<td>"+cell+"</td></tr>";
      }).join("")+"</tbody></table></div>"
    : "<div class='empty'>Nothing due in the next 45 days. Enter domain expiry and AMC dates for each client and they will show up here with a one-tap reminder.</div>";
}
function fillTokensFor(cl,txt){
  const p=db.packages.find(function(x){return x.id===cl.pkgId;})||db.packages[0];
  const price=(function(){const o=toNum(cl.money.priceOverride);return o>0?o:toNum(p.price);})();
  const map={first:(cl.client.name||"Sir").split(" ")[0],biz:OR(cl.client.biz,"your business"),
    demo:"https://"+demoUrlFor(cl),prod:"https://"+(slugify(cl.client.biz||"site")+".com"),price:inr(price),
    advance:inr(Math.round(price*0.5)),adv:inr(Math.round(price*0.5)),advPct:"50",pkg:p.name,
    rev:OR(cl.terms.revisions,"2 rounds"),amc:OR(cl.terms.amc,"your AMC amount"),pay:OR(cl.terms.pay,"UPI"),
    agency:OR(db.settings.agencyName,"my agency"),city:(cl.client.city||"your city").split(",")[0],
    due:fmtDate(cl.dates.amcDue),type:String(cl.client.bizType||"business").toLowerCase()};
  return txt.replace(/\{(\w+)\}/g,function(m,k){ return k in map?map[k]:m; });
}
function demoUrlFor(cl){
  const base=OR(cl.tech.demoDomain,db.settings.demoDomain||"").replace(/^https?:\/\//,"").replace(/\/$/,"")||"demo";
  const sl=slugify(cl.tech.slug||cl.client.biz||cl.client.name||"site")||"site";
  return base.indexOf("/")>=0?base:base+"/"+sl;
}

/* ---------- Email reminders (mailto, free, no account) ---------- */
function emailReminder(kind, cl){
  const c=cl||state, name=(c.client.name||"Sir").split(" ")[0];
  const agency=OR(db.settings.agencyName,"my agency");
  const subj = kind==="amc"
    ? "Your website maintenance renewal — "+OR(c.client.biz,"your website")
    : kind==="domain"
    ? "Action needed: your domain expires on "+fmtDate(c.dates.domainExpiry)
    : "Quick follow-up on your website";
  let body;
  if(kind==="amc"){
    body="Dear "+name+",\n\nYour annual website maintenance (AMC) for "+OR(c.client.biz,"your website")+" is due on "+fmtDate(c.dates.amcDue)+".\n\n"+
      "The AMC of "+OR(c.terms.amc,"your AMC amount")+" covers:\n"+
      "- Text, photo and price changes whenever you need them\n"+
      "- Security updates, SSL and daily backups\n"+
      "- Uptime monitoring and speed fixes\n"+
      "- Priority support on WhatsApp\n\n"+
      "Please pay by UPI to keep the site protected. If you would rather stop the AMC, just reply and I will let you know what changes.\n\n"+
      "Thank you,\n"+agency+"\n"+OR(db.settings.agencyPhone,"");
  } else if(kind==="domain"){
    body="Dear "+name+",\n\nThe domain name for your website expires on "+fmtDate(c.dates.domainExpiry)+".\n\n"+
      "If it is not renewed before that date, your website will stop opening and search results may drop. Renewal is quick — please reply and I will arrange it the same day.\n\n"+
      "Thank you,\n"+agency+"\n"+OR(db.settings.agencyPhone,"");
  } else {
    body="Dear "+name+",\n\nI hope you are doing well. I wanted to check in on your website — is everything working as you expected?\n\n"+
      "If you would like any small changes, or you have a new offer or photo to add, just reply to this email and I will take care of it.\n\n"+
      "Thank you,\n"+agency+"\n"+OR(db.settings.agencyPhone,"");
  }
  const to=OR(c.client.email,"");
  return {subj:subj, body:body,
    href:"mailto:"+encodeURIComponent(to)+"?subject="+encodeURIComponent(subj)+"&body="+encodeURIComponent(body)};
}

/* ---------- Netlify Drop deploy checklist ---------- */
function buildDeployChecklist(){
  const c=state, demo="https://"+demoUrl();
  const multi=String(c.tech.structure||"").toLowerCase().indexOf("separate")>=0;
  return "NETLIFY DEPLOY CHECKLIST — "+OR(c.client.biz,"client")+"\n"+"=".repeat(58)+"\n\n"+
"BEFORE YOU DEPLOY\n"+
" [ ] All "+(c.tech.pages||"")+" pages built and tested on a real phone\n"+
" [ ] QC checklist fully ticked (the QC tab)\n"+
" [ ] Favicon + og.jpg present\n"+
" [ ] Contact form tested — it should open WhatsApp or send mail\n"+
" [ ] Google Map loads and points at the right shop\n"+
" [ ] robots.txt and sitemap.xml present\n"+
" [ ] Client has APPROVED the demo in writing (WhatsApp is fine)\n\n"+
"FOLDER TO DRAG\n"+
"Create one folder called  "+(slug()||"site")+"-site  containing:\n"+
(multi
  ? "  index.html\n  about.html\n  services.html\n  gallery.html\n  contact.html\n  privacy.html\n  assets/  (all images, css, js)\n"
  : "  index.html\n  assets/  (all images, css, js)\n")+
"  _redirects          (only if you need clean URLs)\n\n"+
"DEPLOY (no account needed the first time — Netlify asks you to sign up after the upload)\n"+
" 1. Open  https://app.netlify.com/drop\n"+
" 2. Drag the whole folder onto the page. Wait for the progress bar.\n"+
" 3. Netlify gives you a URL like  https://random-name-12345.netlify.app\n"+
" 4. Site settings → Change site name → set it to  "+(slug()||"site")+"\n"+
"     Your demo becomes  https://"+(slug()||"site")+".netlify.app\n"+
" 5. Send that link to the client with the handover script.\n\n"+
"AFTER THE CLIENT PAYS — CONNECT THE REAL DOMAIN\n"+
" 1. Buy the domain from Cloudflare Registrar or Hostinger (client's own account, his card).\n"+
" 2. Netlify → Domain management → Add custom domain → enter "+(c.tech.domain||"www.theirdomain.com")+"\n"+
" 3. In the domain provider's DNS, add:\n"+
"      A     @     75.2.60.5\n"+
"      CNAME www   "+(slug()||"site")+".netlify.app\n"+
" 4. Netlify issues the free SSL automatically — wait up to 24 hours.\n"+
" 5. Force HTTPS: Site settings → Domain management → HTTPS → Force HTTPS redirect.\n\n"+
"UPDATING THE SITE LATER\n"+
" Netlify → Deploys → drag the updated folder again. The URL never changes.\n"+
" Tip: keep one master folder per client, named  "+(slug()||"site")+"-site, so an update is a 30-second drag.\n\n"+
"CURRENT DEMO URL: "+demo+"\n"+
"TIP: Netlify free tier = 100 GB bandwidth/month, unlimited deploys, free SSL. Enough for any local business site you will build.\n";
}

/* ---------- Client portal page (standalone, shareable) ---------- */
function buildPortalHTML(){
  const c=state, s=db.settings, p=pkg();
  const qcTotal=QC_GROUPS.reduce(function(s,g){return s+g.items.length;},0);
  const qcDone=QC_GROUPS.reduce(function(s,g){return s+g.items.filter(function(it,i){return !!c.qc[g.g+"::"+i];}).length;},0);
  const deliverables=(p.pages||c.tech.pages||"—")+" page website, "+p.name;
  const data={
    client:OR(c.client.name,"Client"), biz:OR(c.client.biz,"Business"),
    city:(c.client.city||"").split(",")[0], phone:OR(c.client.phone,""),
    pkg:p.name, price:inr(c.money.priceOverride&&toNum(c.money.priceOverride)>0?toNum(c.money.priceOverride):toNum(p.price)),
    paid:inr(paidOfClient(c)), due:inr(Math.max(0,gstFor(c).total-paidOfClient(c))),
    demo:"https://"+demoUrl(), live:c.tech.domain?("https://"+c.tech.domain):"(not connected yet)",
    amc:OR(c.terms.amc,"—"), amcDue:fmtDate(c.dates.amcDue), domExp:fmtDate(c.dates.domainExpiry),
    qc:qcDone+"/"+qcTotal, deliverables:deliverables,
    agency:OR(s.agencyName,"Your agency"), agencyPhone:OR(s.agencyPhone,""), agencyEmail:OR(s.agencyEmail,""),
    built:fmtDate(todayISO()),
    gate:digits(c.client.phone).slice(-4)
  };
  const json=JSON.stringify(data).replace(/</g,"\\u003c");
  return "<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\">\n"+
"<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n"+
"<title>"+esc(data.biz)+" — Client Portal</title>\n"+
"<meta name=\"theme-color\" content=\"#0b0d12\">\n"+
"<style>\n"+
"*{box-sizing:border-box}body{margin:0;font:15px/1.6 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;background:#0b0d12;color:#e8eaef}\n"+
".w{max-width:760px;margin:0 auto;padding:24px 16px 60px}\n"+
"h1{font-size:26px;margin:0 0 4px}h2{font-size:17px;margin:26px 0 10px;color:#f5b642}\n"+
".sub{color:#9aa3b2;margin:0 0 18px}\n"+
".card{background:#12151d;border:1px solid #232838;border-radius:14px;padding:16px;margin-bottom:12px}\n"+
".g{display:grid;grid-template-columns:1fr 1fr;gap:10px}.g>div{background:#0f1219;border-radius:10px;padding:10px 12px}\n"+
"small{color:#9aa3b2;display:block;font-size:11.5px}\nb{font-size:15px}\n"+
".bar{height:8px;background:#232838;border-radius:99px;overflow:hidden}.bar i{display:block;height:100%;background:linear-gradient(90deg,#7c5cff,#f5b642)}\n"+
"a.btn,button{display:inline-block;background:#f5b642;color:#111;border:0;border-radius:10px;padding:11px 16px;font-weight:700;text-decoration:none;cursor:pointer;margin:4px 6px 4px 0}\n"+
".ghost{background:#1c2130;color:#e8eaef}\n"+
".wa{background:#25D366;color:#062d13}\n"+
"input{width:100%;padding:12px;border-radius:10px;border:1px solid #2b3247;background:#0f1219;color:#fff;font-size:16px}\n"+
"#gate{position:fixed;inset:0;background:#0b0d12;display:flex;align-items:center;justify-content:center;padding:20px;z-index:9}\n"+
"ul{margin:6px 0 0;padding-left:18px}li{margin:3px 0}\n"+
"@media(max-width:520px){.g{grid-template-columns:1fr}}\n"+
"</style></head><body>\n"+
"<div id=\"gate\"><div class=\"card\" style=\"max-width:380px;width:100%\">\n"+
"<h1>Welcome</h1><p class=\"sub\">Enter the last 4 digits of your registered mobile number to open your project page.</p>\n"+
"<input id=\"pin\" inputmode=\"numeric\" maxlength=\"4\" placeholder=\"Last 4 digits\" />\n"+
"<div style=\"margin-top:12px\"><button onclick=\"tryOpen()\">Open my project</button></div>\n"+
"<p id=\"err\" style=\"color:#ff6b6b;font-size:13px;min-height:18px\"></p></div></div>\n"+
"<div class=\"w\" id=\"app\" style=\"display:none\">\n"+
"<h1 id=\"t\"></h1><p class=\"sub\" id=\"st\"></p>\n"+
"<div class=\"card\"><div class=\"bar\"><i id=\"pbar\"></i></div><small style=\"margin-top:6px\" id=\"ql\"></small></div>\n"+
"<h2>My website</h2><div class=\"card\"><div class=\"g\" id=\"site\"></div></div>\n"+
"<h2>Payments</h2><div class=\"card\"><div class=\"g\" id=\"pay\"></div></div>\n"+
"<h2>Maintenance &amp; renewals</h2><div class=\"card\"><div class=\"g\" id=\"ren\"></div></div>\n"+
"<h2>What you get</h2><div class=\"card\" id=\"del\"></div>\n"+
"<h2>Talk to me</h2><div class=\"card\" id=\"talk\"></div>\n"+
"<p class=\"sub\" style=\"margin-top:22px\">Generated by <span id=\"ag\"></span>. This page works offline once opened. It is a convenience page, not a secure system — do not put passwords on it.</p>\n"+
"</div>\n"+
"<script>\n"+
"var D="+json+";\n"+
"function tryOpen(){var v=document.getElementById('pin').value.trim();\n"+
" if(v===D.gate){document.getElementById('gate').style.display='none';document.getElementById('app').style.display='block';try{localStorage.setItem('portal','1')}catch(e){}}\n"+
" else{document.getElementById('err').textContent='That does not match. Check your mobile number.';}}\n"+
"document.getElementById('pin').addEventListener('keyup',function(e){if(e.key==='Enter')tryOpen();});\n"+
"try{if(localStorage.getItem('portal')==='1'){document.getElementById('gate').style.display='none';document.getElementById('app').style.display='block';}}catch(e){}\n"+
"if(!D.gate||D.gate.length<4){document.getElementById('gate').style.display='none';document.getElementById('app').style.display='block';}\n"+
"function row(l,v){return '<div><small>'+l+'</small><b>'+v+'</b></div>';}\n"+
"document.getElementById('t').textContent=D.biz;\n"+
"document.getElementById('st').textContent=D.client+' · '+D.city+' · '+D.pkg;\n"+
"document.getElementById('pbar').style.width=(parseInt(D.qc.split('/')[0],10)/parseInt(D.qc.split('/')[1],10)*100)+'%';\n"+
"document.getElementById('ql').textContent='Pre-launch checks completed: '+D.qc;\n"+
"document.getElementById('site').innerHTML=row('Demo link','<a href=\"'+D.demo+'\" target=\"_blank\" rel=\"noopener\">'+D.demo+'</a>')+row('Live website',D.live)+row('Package',D.pkg)+row('Pages',D.deliverables);\n"+
"document.getElementById('pay').innerHTML=row('Package value',D.price)+row('Paid so far',D.paid)+row('Balance due',D.due);\n"+
"document.getElementById('ren').innerHTML=row('Annual maintenance',D.amc)+row('Next renewal',D.amcDue)+row('Domain expires',D.domExp);\n"+
"document.getElementById('del').innerHTML='<ul><li>'+D.deliverables+'</li><li>Mobile-first, fast, Google-friendly</li><li>Contact form that messages you on WhatsApp</li><li>Google Maps and business details added</li><li>Full ownership of the site and the domain</li><li>Handover document and a short training note</li></ul>';\n"+
"var t='<a class=\"btn wa\" href=\"https://wa.me/'+(D.phone.replace(/\\D/g,''))+'?text=Hi!%20I%20am%20looking%20at%20my%20project%20page.\" target=\"_blank\" rel=\"noopener\">WhatsApp me</a>';\n"+
"if(D.agencyPhone)t+='<a class=\"btn ghost\" href=\"tel:'+D.agencyPhone+'\">Call '+D.agency+'</a>';\n"+
"if(D.agencyEmail)t+='<a class=\"btn ghost\" href=\"mailto:'+D.agencyEmail+'\">Email me</a>';\n"+
"document.getElementById('talk').innerHTML=t;\n"+
"document.getElementById('ag').textContent=D.agency;\n"+
"<\/script>\n</body></html>\n";
}

/* ==========================================================================
   AUTO-DESIGN ENGINE
   Reads the whole client + business record and the location, then chooses the
   palette, style, typeface, motion, radius, layout and website language —
   and always explains WHY, so you can defend the choice in the meeting.
========================================================================== */

/* ---------- 1. Location intelligence ---------- */
const STATE_RULES=[
 {st:"Maharashtra",        m:/maharashtra|\bmumbai\b|\bpune\b|kolhapur|nagpur|nashik|aurangabad|chh\.?\s*sambhajinagar|thane|solapur|sangli|satara|ahmednagar|akola|amravati|latur|jalgaon|raigad|palghar/, lang:"Marathi", fest:["Ganesh Chaturthi (Aug–Sep) — biggest buying season","Gudi Padwa / Marathi New Year (Mar–Apr)","Diwali + Diwali Padwa","Dussehra"]},
 {st:"Gujarat",            m:/gujarat|ahmedabad|surat|vadodara|rajkot|bhavnagar|jamnagar|junagadh/, lang:"Gujarati", fest:["Navratri / Garba (Sep–Oct) — peak season","Diwali + Gujarati New Year","Uttarayan / Kite Festival (14 Jan)"]},
 {st:"West Bengal",        m:/west bengal|kolkata|howrah|durgapur|siliguri|asansol/, lang:"Bengali", fest:["Durga Puja (Sep–Oct) — the year's biggest spend","Poila Boishakh (14 Apr)","Diwali / Kali Puja"]},
 {st:"Karnataka",          m:/karnataka|bengaluru|bangalore|mysuru|mysore|mangaluru|hubballi|belagavi/, lang:"Kannada", fest:["Ugadi (Mar–Apr)","Dasara (Sep–Oct)","Deepavali"]},
 {st:"Tamil Nadu",         m:/tamil nadu|chennai|coimbatore|madurai|tiruchirappalli|salem|tirunelveli/, lang:"Tamil", fest:["Pongal (mid-Jan) — biggest festival","Deepavali","Tamil New Year (14 Apr)"]},
 {st:"Kerala",             m:/kerala|kochi|thiruvananthapuram|trivandrum|kozhikode|thrissur|kollam/, lang:"Malayalam", fest:["Onam (Aug–Sep) — biggest buying season","Vishu (14 Apr)","Christmas"]},
 {st:"Telangana / AP",     m:/telangana|andhra|hyderabad|vijayawada|visakhapatnam|vizag|warangal|guntur|nellore/, lang:"Telugu", fest:["Sankranti (mid-Jan)","Ugadi (Mar–Apr)","Dasara / Diwali"]},
 {st:"Rajasthan",          m:/rajasthan|jaipur|jodhpur|udaipur|kota|bikaner|ajmer/, lang:"Hindi", fest:["Teej (Jul–Aug)","Gangaur (Mar–Apr)","Diwali"]},
 {st:"Punjab / Haryana",   m:/punjab|haryana|chandigarh|ludhiana|amritsar|jalandhar|gurugram|gurgaon|faridabad|panchkula/, lang:"Punjabi", fest:["Baisakhi (13 Apr)","Lohri (13 Jan)","Diwali"]},
 {st:"Hindi belt",         m:/uttar pradesh|\bup\b|madhya pradesh|bihar|jharkhand|chhattisgarh|uttarakhand|\bdelhi\b|noida|ghaziabad|lucknow|kanpur|patna|indore|bhopal|raipur|dehradun/, lang:"Hindi", fest:["Diwali (Oct–Nov)","Holi (Mar)","Navratri / Dussehra","Raksha Bandhan"]}
];
const METROS=/\bmumbai\b|\bdelhi\b|new delhi|bengaluru|bangalore|hyderabad|chennai|kolkata|\bpune\b|ahmedabad|surat|jaipur|lucknow|nagpur|indore|kochi|coimbatore|chandigarh/i;
const TIER2=/kolhapur|nashik|aurangabad|sangli|satara|solapur|akola|amravati|latur|jalgaon|thane|vadodara|rajkot|bhavnagar|mysuru|mysore|mangaluru|hubballi|belagavi|coimbatore|madurai|salem|trichy|vijayawada|vizag|visakhapatnam|warangal|guntur|jodhpur|udaipur|kota|ludhiana|amritsar|jalandhar|dehradun|raipur|bhopal|bhubaneswar|guwahati|jamshedpur|gorakhpur|kanpur|meerut|faridabad|panchkula/i;

function detectState(text){
  const t=" "+String(text||"").toLowerCase()+" ";
  for(let i=0;i<STATE_RULES.length;i++){ if(STATE_RULES[i].m.test(t)) return STATE_RULES[i]; }
  return null;
}
function cityTier(text){
  const t=" "+String(text||"").toLowerCase()+" ";
  if(METROS.test(t)) return 1;
  if(TIER2.test(t)) return 2;
  return 3;
}
function parseAreas(c){
  const stateNames=STATE_RULES.map(function(s){ return s.st.toLowerCase(); });
  const parts=String(c.biz.area||"").split(/[\n,;|]+/);
  const cityFirst=(c.client.city||"").split(",")[0].trim();
  if(cityFirst) parts.unshift(cityFirst);
  const seen={}, out=[];
  parts.forEach(function(x){
    let s=x.trim().replace(/^[-\u2022\d.)\s]+/,"").replace(/\s*[\u2013-]\s*\d+\s*km.*$/i,"").trim();
    s=s.replace(/[.\s]+$/,"");
    if(!s || s.length<3 || /^\d+$/.test(s)) return;
    if(/radius|around|within|\bkm\b|district|state/i.test(s)) return;
    const k=s.toLowerCase();
    if(stateNames.indexOf(k)>=0) return;
    if(k==="india") return;
    if(seen[k]) return; seen[k]=1; out.push(s);
  });
  return out.slice(0,12);
}
function localIntel(c){
  c=c||state;
  const hay=[c.client.city,c.client.address,c.biz.area].join(" ");
  const st=detectState(hay), tier=cityTier(hay||c.client.city);
  const pref=String(c.client.prefLang||"").toLowerCase();
  let lang, why;
  if(/marathi/.test(pref))      { lang="Marathi"; why="Client said Marathi."; }
  else if(/hindi/.test(pref))   { lang="Hindi";  why="Client said Hindi."; }
  else if(/english/.test(pref)) { lang="English"; why="Client said English."; }
  else if(st && st.lang==="Marathi" && tier>1) { lang="Bilingual: Marathi + English (language switcher)"; why="Maharashtra, outside the metros — customers search in both languages, and a switcher costs nothing once built."; }
  else if(st && st.lang==="Hindi" && tier>1)   { lang="Bilingual: Hindi + English (language switcher)";   why="Hindi-speaking region, outside the metros — bilingual covers both the local buyer and the outsider."; }
  else if(st && st.lang==="Marathi")           { lang="English"; why="Metro buyer — English-first converts better; add Marathi later if he asks."; }
  else if(st)                                  { lang="English"; why=st.st+" customers read "+st.lang+", but there is no "+st.lang+" option here yet — start in English and add it later."; }
  else                                         { lang="English"; why="No state detected — English is the safe default."; }
  return {state:st?st.st:"", stateLang:st?st.lang:"", festivals:st?st.fest:[],
          tier:tier, tierLabel:tier===1?"Metro":tier===2?"Tier-2 city":"Small city / town",
          areas:parseAreas(c), lang:lang, langWhy:why, raw:hay};
}

/* ---------- 2. Design profiles per industry ---------- */
const D_PROFILES={
 jewellery:{p:["#0E1116","#C9A227","#E8D9A0"],s:"Premium / luxury (dark, gold, elegant)",f:"Elegant serif (Playfair / Cormorant)",mo:"Subtle & professional (recommended)",r:"Sharp & crisp (0–4px)",l:"Multi-page (separate pages per topic)",
   why:"Jewellery sells on trust and shine. Dark + gold reads premium; a serif wordmark feels like an established house, and sharp corners look like a display counter."},
 food:{p:["#B03A2E","#F4B942","#2E2118"],s:"Bold & vibrant (festive, Indian, colourful)",f:"Friendly rounded (Nunito / Quicksand)",mo:"Rich & playful (scroll reveals, parallax)",r:"Pill / very rounded (20px+)",l:"Single page + a few sub-pages (hybrid)",
   why:"Food converts on appetite. Warm red + saffron triggers hunger, rounded corners feel friendly, and big photo sections beat long text."},
 sweet:{p:["#E23E57","#FFB627","#FFF3E0"],s:"Bold & vibrant (festive, Indian, colourful)",f:"Friendly rounded (Nunito / Quicksand)",mo:"Rich & playful (scroll reveals, parallax)",r:"Pill / very rounded (20px+)",l:"Single page + a few sub-pages (hybrid)",
   why:"Sweet shops peak at festivals. Bright pink + marigold matches the mithai counter and photographs of gift boxes."},
 beauty:{p:["#3B2A3F","#E2A0BF","#F7D6E0"],s:"Warm & friendly (local shop, trust-first)",f:"Elegant serif (Playfair / Cormorant)",mo:"Subtle & professional (recommended)",r:"Soft rounded (12–16px)",l:"Single page + a few sub-pages (hybrid)",
   why:"Salon bookings are personal. Plum + blush feels feminine and calm, and before/after photos need a soft frame, not hard edges."},
 health:{p:["#0E7490","#3DDC97","#F0FBFA"],s:"Minimal & professional (corporate)",f:"Modern sans-serif (Inter / Poppins)",mo:"Subtle & professional (recommended)",r:"Soft rounded (12–16px)",l:"Multi-page (separate pages per topic)",
   why:"Clinics are chosen on credibility. Teal reads clean and medical, generous white space reads hygienic, and no animation keeps it fast for patients on mobile data."},
 fitness:{p:["#111111","#FF5722","#F5F5F5"],s:"Bold & vibrant (festive, Indian, colourful)",f:"Strong geometric (Space Grotesk / Manrope)",mo:"Rich & playful (scroll reveals, parallax)",r:"Sharp & crisp (0–4px)",l:"Single page (long scroll, sections)",
   why:"Gyms sell energy. Black + orange and tight geometric type look athletic; sharp corners and scroll reveals keep it moving."},
 edu:{p:["#1E3A8A","#F59E0B","#F8FAFC"],s:"Minimal & professional (corporate)",f:"Modern sans-serif (Inter / Poppins)",mo:"Subtle & professional (recommended)",r:"Soft rounded (12–16px)",l:"Multi-page (separate pages per topic)",
   why:"Parents judge coaching on seriousness. Navy + amber reads academic and trustworthy, and batches/results need clear tables."},
 property:{p:["#1F2937","#C79A4B","#F5F1E8"],s:"Premium / luxury (dark, gold, elegant)",f:"Elegant serif (Playfair / Cormorant)",mo:"Subtle & professional (recommended)",r:"Soft rounded (12–16px)",l:"Multi-page (separate pages per topic)",
   why:"Property is the biggest purchase a family makes. Charcoal + champagne reads established, and each project deserves its own page with a gallery."},
 build:{p:["#16324F","#3F8EFC","#F2F5F9"],s:"Minimal & professional (corporate)",f:"Strong geometric (Space Grotesk / Manrope)",mo:"Subtle & professional (recommended)",r:"Sharp & crisp (0–4px)",l:"Multi-page (separate pages per topic)",
   why:"Contractors are hired on capability. Crisp blue-grey, straight edges and project photos with numbers look engineered, not decorative."},
 auto:{p:["#101418","#E63946","#F5F5F5"],s:"Modern & clean (lots of white space)",f:"Strong geometric (Space Grotesk / Manrope)",mo:"Subtle & professional (recommended)",r:"Sharp & crisp (0–4px)",l:"Single page + a few sub-pages (hybrid)",
   why:"Showrooms and garages need a price-list feel. Red on near-black reads automotive; services need a clean, scannable table."},
 travel:{p:["#0F5C6E","#F2A65A","#FFF8EE"],s:"Warm & friendly (local shop, trust-first)",f:"Modern sans-serif (Inter / Poppins)",mo:"Rich & playful (scroll reveals, parallax)",r:"Soft rounded (12–16px)",l:"Multi-page (separate pages per topic)",
   why:"Travel sells a feeling. Teal + sunset amber reads like a destination, and packages need room for itineraries and photos."},
 event:{p:["#7A1F3D","#F0A500","#FFF6E5"],s:"Editorial (big type, magazine feel)",f:"Elegant serif (Playfair / Cormorant)",mo:"Rich & playful (scroll reveals, parallax)",r:"Soft rounded (12–16px)",l:"Single page + a few sub-pages (hybrid)",
   why:"Weddings and events are judged on taste. Maroon + gold is the Indian wedding palette, and full-bleed photo stories sell the day."},
 finance:{p:["#16324F","#3F8EFC","#F2F5F9"],s:"Minimal & professional (corporate)",f:"Modern sans-serif (Inter / Poppins)",mo:"Subtle & professional (recommended)",r:"Sharp & crisp (0–4px)",l:"Multi-page (separate pages per topic)",
   why:"CA, law, insurance and loans run on compliance and calm. Navy, straight edges and no gimmicks — clients are checking credentials."},
 tech:{p:["#0B1020","#6D5EF6","#4CC2FF"],s:"Tech / startup (gradients, glass, dark)",f:"Strong geometric (Space Grotesk / Manrope)",mo:"Rich & playful (scroll reveals, parallax)",r:"Soft rounded (12–16px)",l:"Single page + a few sub-pages (hybrid)",
   why:"Software and agency clients expect a modern surface. Dark + violet gradients and glassmorphism signal capability to a technical buyer."},
 agri:{p:["#2F5D3A","#8BC34A","#F4F7EC"],s:"Warm & friendly (local shop, trust-first)",f:"Modern sans-serif (Inter / Poppins)",mo:"Subtle & professional (recommended)",r:"Soft rounded (12–16px)",l:"Single page + a few sub-pages (hybrid)",
   why:"Agri and dairy buyers are farmers and dealers. Green + earth tones feel local and honest; big phone numbers and WhatsApp beat forms."},
 fashion:{p:["#1A1A1A","#D4A5A5","#FAF6F2"],s:"Editorial (big type, magazine feel)",f:"Elegant serif (Playfair / Cormorant)",mo:"Subtle & professional (recommended)",r:"Soft rounded (12–16px)",l:"Single page + a few sub-pages (hybrid)",
   why:"Boutiques sell the look. Editorial type and lots of breathing room let the garment photos do the talking."},
 industrial:{p:["#16324F","#3F8EFC","#F2F5F9"],s:"Minimal & professional (corporate)",f:"Modern sans-serif (Inter / Poppins)",mo:"None — static, maximum speed",r:"Sharp & crisp (0–4px)",l:"Multi-page (separate pages per topic)",
   why:"Manufacturers, traders and logistics buyers want specs fast. Static pages load instantly on factory-floor connections, and tables beat prose."},
 trust:{p:["#7A1F3D","#F0A500","#FFF6E5"],s:"Warm & friendly (local shop, trust-first)",f:"Devanagari-friendly (Mukta / Tiro Devanagari + Inter)",mo:"Subtle & professional (recommended)",r:"Soft rounded (12–16px)",l:"Single page (long scroll, sections)",
   why:"Trusts and religious bodies need warmth and local language. Saffron/maroon + gold is instantly recognisable to devotees."},
 retail:{p:["#141821","#2DD4BF","#F5F7FA"],s:"Modern & clean (lots of white space)",f:"Modern sans-serif (Inter / Poppins)",mo:"Subtle & professional (recommended)",r:"Soft rounded (12–16px)",l:"Single page + a few sub-pages (hybrid)",
   why:"A retail showroom is judged on range and price. Clean white space lets product photos carry it, and a bright accent makes the offer and WhatsApp button pop."},
 home:{p:["#5B4636","#C8A97E","#FAF6EF"],s:"Editorial (big type, magazine feel)",f:"Elegant serif (Playfair / Cormorant)",mo:"Subtle & professional (recommended)",r:"Soft rounded (12–16px)",l:"Single page + a few sub-pages (hybrid)",
   why:"Furniture and home décor sell a room, not an object. Warm wood tones and editorial type make the photographs look like a magazine spread."},
 fallback:{p:["#0E1116","#C9A227","#E8D9A0"],s:"Modern & clean (lots of white space)",f:"Modern sans-serif (Inter / Poppins)",mo:"Subtle & professional (recommended)",r:"Soft rounded (12–16px)",l:"Single page (long scroll, sections)",
   why:"No specific industry matched, so a clean neutral palette that photographs of any business will look good against."}
};
const D_MATCH=[
 [/jewel|gold|silver|diamond|ornament/,"jewellery"],
 [/restaurant|cafe|café|bakery|food|tiffin|catering|\bbar\b|\bpub\b|ice ?cream/,"food"],
 [/sweet|mithai|faral|namkeen/,"sweet"],
 [/salon|spa|barber|beauty|cosmetic|parlour|parlor|makeup|nail/,"beauty"],
 [/clinic|doctor|hospital|dentist|dental|diagnostic|patholog|pharmac|medical|ayurved|homeopath|physio|nursing/,"health"],
 [/gym|fitness|yoga|crossfit|dance class|swimming/,"fitness"],
 [/coach|institute|school|academy|tutor|classes|education|college|university|play ?school|ias|upsc|neet|jee/,"edu"],
 [/real estate|builder|property|interior|architect|vastu|land/,"property"],
 [/construct|contract|civil|fabricat|steel|aluminium|modular|plumb|electric/,"build"],
 [/automobile|\bcar\b|\bbike\b|car showroom|two wheeler|garage|vehicle|tyre|tire|spare part/,"auto"],
 [/travel|tour|hotel|resort|rooms|lodge|homestay|visa|holiday/,"travel"],
 [/event|wedding|marriage|photograph|videograph|decorat|dj |sound/,"event"],
 [/\bca\b|tax|accountant|audit|advocate|law|legal|insurance|loan|finance|nbfc|investment|gst consultant/,"finance"],
 [/it company|software|web |app develop|digital marketing|seo|saas|startup|freelanc|personal brand|design studio/,"tech"],
 [/agri|dairy|seed|fertilis|pesticide|farm|poultry|krishi|milk/,"agri"],
 [/cloth|fashion|boutique|saree|tailor|stitch|garment|shoe|bag|jewellery store/,"fashion"],
 [/furniture|home ?d[e\u00e9]cor|sofa|mattress|curtain|kitchenware|crockery/,"home"],
 [/retail|showroom|mobile shop|electronics|computer|appliance|stationery|gift|general store|kirana|supermarket|optical|watch|toy|sports goods|hardware/,"retail"],
 [/manufactur|factory|industry|industrial|trading|wholesale|distributor|logistic|transport|courier|packaging|printing|press|security|cleaning|facility|solar|machine/,"industrial"],
 [/ngo|trust|religious|temple|mandir|foundation|charit/,"trust"]
];
function matchProfile(c){
  const pick=function(hay){
    for(let i=0;i<D_MATCH.length;i++){ if(D_MATCH[i][0].test(hay)) return {key:D_MATCH[i][1],p:D_PROFILES[D_MATCH[i][1]]}; }
    return null;
  };
  // 1. the business TYPE he selected is authoritative
  const type=String(c.client.bizType||"").toLowerCase();
  if(type && !/^other$/.test(type) && type.indexOf("\u2014")<0){
    const byType=pick(type);
    if(byType) return byType;
  }
  // 2. only if the type gave nothing, guess from the name and services
  const byName=pick([c.client.biz,c.biz.services].join(" ").toLowerCase());
  if(byName) return byName;
  return {key:"fallback",p:D_PROFILES.fallback};
}

/* ---------- 3. The decision ---------- */
function autoDesign(){
  const c=state, L=localIntel(c), mp=matchProfile(c), P=mp.p;
  const reasons=[];
  const out={
    primary:P.p[0], secondary:P.p[1], accent:P.p[2],
    style:P.s, font:P.f, motion:P.mo, radius:P.r, layout:P.l, lang:L.lang,
    notes:state.design.notes||""
  };
  reasons.push({h:"Industry — "+OR(c.client.bizType,c.client.biz||"not set"), b:P.why});

  // language + script
  reasons.push({h:"Language — "+L.lang, b:L.langWhy});
  if(/Marathi|Hindi/.test(L.lang) && !/Devanagari/.test(out.font)){
    out.font="Devanagari-friendly (Mukta / Tiro Devanagari + Inter)";
    reasons.push({h:"Typeface — Devanagari-friendly", b:"A bilingual site needs a font with real Devanagari glyphs, otherwise Marathi/Hindi renders in a mismatched fallback font."});
  }

  // tier of city
  const tierWhy = L.tier===1
    ? "Metro customers compare you with national brands, so the polish matters more than the price."
    : L.tier===2
    ? "Tier-2 buyers research online but decide locally — show the shop, the years in business and the phone number above the fold."
    : "In a small town the website is often the only competition online. Trust signals — owner's photo, shop photo, years, Google reviews — convert better than design flair.";
  reasons.push({h:"Location — "+L.tierLabel+(L.state?" ("+L.state+")":""), b:tierWhy});

  // areas served
  if(L.areas.length>1){
    reasons.push({h:"Service area — "+L.areas.length+" places", b:"Add a “We serve” section listing "+L.areas.slice(0,6).join(", ")+". Nearby-area pages are the cheapest way to rank, because nobody optimises for them."});
  }
  // festivals
  if(L.festivals.length){
    reasons.push({h:"Season — "+L.festivals[0], b:"Plan a festival banner and an offer post around this. "+(L.state||"Local")+" businesses make a large share of their year in this window."});
  }
  // price position
  const price=String(c.biz.price||"").toLowerCase();
  const premiumWords=/premium|luxury|bridal|imported|designer|import|high|₹\s?\d{2,},?\d{3}|bespoke/i.test(c.biz.usp+" "+price);
  if(premiumWords && out.style.indexOf("Premium")<0 && ["jewellery","fashion","property","beauty","travel"].indexOf(mp.key)>=0){
    out.style="Premium / luxury (dark, gold, elegant)"; out.font="Elegant serif (Playfair / Cormorant)";
    reasons.push({h:"Price position — premium", b:"His USP and price range point upmarket, so I moved the style from friendly to premium. Do not show prices on the hero — premium buyers ask."});
  } else if(/cheap|budget|affordable|low cost|wholesale|econom/i.test(price+" "+c.biz.usp)){
    if(/Premium|Editorial/.test(out.style)){
      out.style="Warm & friendly (local shop, trust-first)";
      reasons.push({h:"Price position — value", b:"He competes on price, so a luxury treatment would set the wrong expectation. I moved it to a warm, approachable style and put prices on screen instead of hiding them."});
    } else {
      reasons.push({h:"Price position — value", b:"He competes on price, so show the starting price and current offers above the fold instead of hiding them behind a quote request."});
    }
    if(out.layout.indexOf("Multi")===0) out.layout="Single page + a few sub-pages (hybrid)";
  }
  // package tier → motion + layout
  const p=pkg();
  if(String(p.id)==="starter" || toNum(p.price)<=6000){
    out.motion="None — static, maximum speed";
    if(out.layout.indexOf("Multi")===0) out.layout="Single page (long scroll, sections)";
    reasons.push({h:"Package — "+p.name, b:"At this package a single fast page is the honest deliverable. No animation keeps it quick to build and quick to load; you can upsell motion later."});
  }
  // audience age
  if(/young|student|youth|gen ?z|teen|kids|children|school|college|\b18\s?[-\u2013]\s?25|\b18\s?[-\u2013]\s?30|under 30/i.test(c.biz.audience||"")){
    if(out.motion.indexOf("None")<0) out.motion="Rich & playful (scroll reveals, parallax)";
    reasons.push({h:"Audience — young", b:"He named a young audience, so a little motion helps. Keep it under control on mid-range Android phones."});
  } else if(/senior|elder|retired|older|\b50\s?\+|\b55\s?\+|\b60\s?\+|pension/i.test(c.biz.audience||"")){
    out.motion="None — static, maximum speed";
    reasons.push({h:"Audience — older", b:"Older visitors dislike motion and small type. Static, high-contrast and large text wins."});
  }
  // his own taste beats everything
  if(has(c.biz.inspo)){
    reasons.push({h:"His own taste", b:"He liked "+String(c.biz.inspo).split(/[\n,]/)[0].trim()+" — I kept that as a constraint. Show him the palette next to it before you build."});
  }
  if(!has(c.client.city) && !has(c.biz.area)){
    reasons.push({h:"Missing — location", b:"Fill in City and Service area on the Client and Business tabs. Without it I cannot pick the language, the areas to target or the festival window."});
  }
  return {design:out, reasons:reasons, local:L, profile:mp.key};
}

function applyAutoDesign(silent){
  const a=autoDesign();
  const d=a.design;
  ["primary","secondary","accent","style","font","motion","radius","layout","lang"].forEach(function(k){ state.design[k]=d[k]; });
  state.design.auto=true;
  syncInputs(); render(); save();
  if(!silent) toast("Design auto-chosen from the client's business and location");
  return a;
}
function renderAutoDesign(){
  const box=$("#autoDesign"); if(!box) return;
  const on=state.design.auto!==false;
  const tg=$("#autoToggle"); if(tg){ tg.checked=on; tg.parentNode.classList.toggle("on",on); }
  if(!on){
    box.innerHTML="<div class='h-sub'>Manual control is on — the design will not change until you switch auto-design back on. Press <b>Apply</b> to take the suggestion once without switching it on.</div>";
    return;
  }
  const a=autoDesign(), d=a.design;
  const swatch="<span style='display:inline-block;width:16px;height:16px;border-radius:4px;vertical-align:-3px;border:1px solid rgba(255,255,255,.25)'></span>";
  box.innerHTML=
    "<div class='row' style='gap:8px;margin-bottom:10px'>"+
      swatch.replace("></span>"," style='background:"+d.primary+"'></span>")+" "+
      swatch.replace("></span>"," style='background:"+d.secondary+"'></span>")+" "+
      swatch.replace("></span>"," style='background:"+d.accent+"'></span>")+
      "<b style='font-size:12.5px'>"+esc(d.style.split(" (")[0])+"</b>"+
      "<span class='pill ok'>"+esc(d.lang.split(" (")[0])+"</span>"+
      "<span class='pill'>"+esc(a.local.tierLabel)+"</span>"+
    "</div>"+
    "<ul style='margin:0;padding-left:18px;font-size:13px;line-height:1.65'>"+
      a.reasons.map(function(r){ return "<li><b>"+esc(r.h)+"</b> — "+esc(r.b)+"</li>"; }).join("")+
    "</ul>";
}

/* ---------- 4. Location block for the master prompt ---------- */
function buildLocalSection(){
  const c=state, L=localIntel(c);
  const city=(c.client.city||"").split(",")[0]||"(city not given)";
  let s="- City: "+city+"\n";
  if(L.state) s+="- State / region: "+L.state+" (local language: "+L.stateLang+")\n";
  s+="- Market type: "+L.tierLabel+"\n";
  if(L.areas.length>1) s+="- Areas / towns served: "+L.areas.join(", ")+"\n";
  if(has(c.client.address)) s+="- Address: "+c.client.address+"\n";
  s+="\nHOW TO USE THE LOCATION (do all of these):\n";
  s+="1. Put \""+(String(c.client.bizType||"business").toLowerCase())+" in "+city+"\" in the H1 or hero sub-headline, and in the title tag.\n";
  if(L.areas.length>1){
    s+="2. Add a \"Areas we serve\" strip near the footer listing: "+L.areas.slice(0,8).join(", ")+". Add each as its own line so it can be linked later.\n";
    s+="3. Mention the nearest 2–3 of these areas naturally inside the service descriptions — not in one keyword-stuffed paragraph.\n";
  } else {
    s+="2. Ask the client which nearby areas he serves and add an \"Areas we serve\" strip near the footer.\n";
  }
  if(L.state){
    s+="4. Local trust signals for "+L.state+": use Indian names in any example content, Indian faces in photos, and prices in ₹.\n";
    s+="5. Festival readiness: leave an obvious, easy-to-swap promo banner slot in the hero. Peak seasons here are: "+L.festivals.join("; ")+".\n";
  }
  if(/Marathi|Hindi/.test(L.lang)){
    s+="6. Language: build every visible string through a single LANG object with en/mr or en/hi keys and a switcher in the header. Do not hard-code English sentences in the markup.\n";
    s+="7. Font: use a font with real Devanagari glyphs (Mukta or Tiro Devanagari) for the local language and pair it with Inter for English. Test that the switch does not break the layout.\n";
  }
  if(L.tier>1){
    s+="8. This is a "+L.tierLabel.toLowerCase()+" buyer: put the phone number and WhatsApp button above the fold, show years in business and the real shop photo, and keep the page light for mobile data.\n";
  } else {
    s+="8. This is a metro buyer: they compare with national brands, so the visual finish matters more than the price. Keep prices off the hero.\n";
  }
  s+="9. Add LocalBusiness JSON-LD with the exact address, phone, opening hours and priceRange, plus an embedded Google Map of the real address.\n";
  s+="10. Never invent nearby landmarks, pin codes or area names that are not listed above — wrong local detail destroys trust faster than missing detail.";
  return s;
}

/* ---------- 5. Wiring ---------- */
function bindAutoDesign(){
  const tg=$("#autoToggle");
  if(tg) tg.onchange=function(){ state.design.auto=tg.checked; render(); save(); toast(tg.checked?"Auto-design on — the design follows the client's business":"Manual control — design frozen"); };
  const b1=$("#btnAutoApply"); if(b1) b1.onclick=function(){ applyAutoDesign(); toast("Design applied from client + business + location"); };
  const b2=$("#btnAutoPreview"); if(b2) b2.onclick=function(){
    const a=autoDesign();
    $("#autoPreview").innerHTML="<div class='msg'><div class='mhead'><span class='mtitle'>Suggested, not yet applied</span></div><ul style='margin:0;padding-left:18px;font-size:13px'>"+
      a.reasons.map(function(r){return "<li><b>"+esc(r.h)+"</b> — "+esc(r.b)+"</li>";}).join("")+"</ul></div>";
  };
  const b3=$("#btnAutoOff"); if(b3) b3.onclick=function(){ state.design.auto=false; render(); save(); toast("Manual control on"); };
}

/* ==========================================================================
   SMART TERMS + AUTO BUILD + SUGGESTIONS
   - Commercial terms become selects, re-suggested per package.
   - Build tab auto-selects stack/structure/form/host/whatsapp/map/images
     from the earlier tabs and shows a one-line reason under each.
   - Extra/Avoid get client-specific and grouped suggestion chips.
========================================================================== */

/* ---------- 1. Commercial terms (smart selects) ---------- */
const TERM_ADV=["50% advance, 50% before launch","30% advance, 40% at design approval, 30% before launch","70% advance, 30% before launch","100% advance — 5% discount","Custom / see notes"];
const TERM_REV=["1 round included","2 rounds included","3 rounds included","Unlimited minor tweaks for 30 days"];
const TERM_DEL=["3 working days","5 working days","7 working days","10 working days","14 working days","21 working days"];
function pkgPages(){ const m=String((pkg()||{}).pages||"").match(/(\d+)/); return m?parseInt(m[1],10):3; }
let _termSig="";
function buildTermSelects(){
  const sig=JSON.stringify([state.terms.advance,state.terms.revisions,state.terms.delivery]);
  if(sig===_termSig) return; _termSig=sig;
  const fill=function(sel,opts,cur){
    if(!sel) return;
    const have=opts.indexOf(cur)>=0;
    const list=have?opts:([cur||opts[0]].concat(opts.filter(function(o){return o!==cur;})));
    sel.innerHTML=list.map(function(o){ return "<option"+(o===cur?" selected":"")+">"+esc(o)+"</option>"; }).join("");
  };
  fill($("#selAdvance"),TERM_ADV,state.terms.advance);
  fill($("#selRev"),TERM_REV,state.terms.revisions);
  fill($("#selDel"),TERM_DEL,state.terms.delivery);
}
function smartTerms(){
  const p=pkgPages();
  return {
    advance:"50% advance, 50% before launch",
    revisions: p>=8 ? "3 rounds included" : "2 rounds included",
    delivery: p>=8 ? "10 working days" : p>=5 ? "7 working days" : "5 working days"
  };
}
function applySmartTerms(silent){
  const t=smartTerms();
  state.terms.advance=t.advance; state.terms.revisions=t.revisions; state.terms.delivery=t.delivery;
  buildTermSelects(); render(); save();
  if(!silent) toast("Terms suggested for "+pkg().name+" — adjust as needed");
}

/* ---------- 2. Auto build settings ---------- */
const TECH_KEYS=["stack","structure","form","host","whatsapp","map","images"];
function autoTech(){
  const c=state, bt=String(c.client.bizType||"").toLowerCase();
  const pages=pkgPages();
  const notes=(c.client.notes+" "+c.client.goal).toLowerCase();
  const why={};
  const out={};

  const selfEdit=/edit himself|edit herself|edit it myself|edit myself|myself|self edit|update himself|himself edit|on my own|wordpress|cms|own control/.test(notes);
  const wantsBlog=pages>=10 && /blog|news|frequent|article|update often/.test((c.biz.services+" "+c.client.goal).toLowerCase());
  if(selfEdit){ out.stack="WordPress + Elementor (client can edit himself)"; why.stack="He wants to change text and photos himself, so WordPress + Elementor hands him the keys."; }
  else if(wantsBlog){ out.stack="Astro + Tailwind (very fast, content-focused)"; why.stack=pages+" pages with regular posts — a static-site generator keeps it fast and easy to extend."; }
  else { out.stack="Plain HTML + CSS + JS (single folder, easiest to host — RECOMMENDED for demos)"; why.stack="Plain HTML is the fastest to build, cheapest to host and impossible to break — the safest demo."; }

  if(pages>=8){ out.structure="Separate .html file per page, shared CSS and JS (better for large sites)"; why.structure=pages+" pages, so one file per page keeps each small and faster to update."; }
  else { out.structure="Single index.html, pages as sections (easiest to host — recommended)"; why.structure=pages+" pages fit cleanly in one file — the easiest to host and demo."; }

  const formal=/ca\b|tax|advocate|law|clinic|doctor|hospital|diagnostic|consultant|finance|insurance|loan|college|university/.test(bt);
  if(formal){ out.form="Both WhatsApp and email"; why.form="A formal business should capture email too for a paper trail, alongside WhatsApp."; }
  else { out.form="WhatsApp message to client (no backend needed — best for demos)"; why.form="Leads arrive straight in his WhatsApp with the customer's name — no backend, no spam."; }

  if(/cpanel|hostinger|godaddy|own server|existing hosting|already have hosting/.test(notes)){ out.host="cPanel / Hostinger / GoDaddy shared hosting"; why.host="He already pays for hosting, so we build to drop straight into it."; }
  else { out.host="Netlify (free, 100 GB, drag & drop, custom domain free)"; why.host="Free, drag-and-drop, and the custom domain is free — the lowest-friction host."; }

  const remote=/it company|software|digital marketing|freelancer|personal brand|design studio/.test(bt);
  out.whatsapp="Yes — always visible"; why.whatsapp="In this market the phone converts better than any form.";
  if(remote){ out.map="No"; why.map="No walk-in shop — a map would be dead weight on the page."; }
  else { out.map="Yes"; why.map="Local customers look for the shop on Maps; embed the exact pin."; }

  if(remote){ out.images="AI-generated / illustrated graphics only"; why.images="A services brand with no product photos looks sharper with consistent illustrated graphics."; }
  else if(/client will supply|have photos|photos ready|real photos/.test(notes)){ out.images="Client will supply real photos (grey placeholders sized correctly)"; why.images="He has real photos coming — sized grey boxes keep the layout from jumping."; }
  else { out.images="Free stock placeholders (Picsum / LoremFlickr) + notes naming the real photo to replace each"; why.images="He has no photos yet — placeholders keep the demo moving; the prompt names the real photo to swap."; }

  return {out:out, why:why, pages:pages};
}
function applyAutoTech(silent){
  if(state.tech.auto===undefined) state.tech.auto=true;
  const a=autoTech();
  TECH_KEYS.forEach(function(k){ state.tech[k]=a.out[k]; });
  state.tech.auto=true;
  syncInputs(); renderTechWhy(); render(); save();
  if(!silent) toast("Build settings chosen from the previous sections");
  return a;
}
function renderTechWhy(){
  const on=state.tech.auto!==false;
  const tg=$("#techAuto"); if(tg){ tg.checked=on; }
  const a=autoTech();
  const show=function(id,txt){ const el=$("#"+id); if(el) el.textContent=on?("↳ "+txt):""; };
  show("whyStack",a.why.stack); show("whyStructure",a.why.structure); show("whyForm",a.why.form);
  show("whyHost",a.why.host); show("whyWhatsapp",a.why.whatsapp); show("whyMap",a.why.map); show("whyImages",a.why.images);
}

/* ---------- 3. Suggestion chips ---------- */
const ADD_CHIPS=[
 "Keep all content in one CONFIG object at the top of the JS",
 "Add a floating WhatsApp button with a prefilled message",
 "Add click-to-call button in the header",
 "Add a sticky bottom bar on mobile with Call + WhatsApp",
 "Add an FAQ accordion section",
 "Add LocalBusiness JSON-LD schema",
 "Add Open Graph image so the WhatsApp preview looks right",
 "Add a rate-card / price table section"
];
const AVOID_CHIPS=[
 "No lorem ipsum or placeholder text anywhere",
 "No source.unsplash.com (it is dead) — use picsum/loremflickr or AI images",
 "No heavy animation libraries (no jQuery, no GSAP CDN)",
 "No autoplay video or sound",
 "No popup or cookie wall that blocks the first view",
 "No purple/blue AI-gradient look — use the chosen palette",
 "No foreign stock faces — Indian faces only",
 "No broken links or empty buttons"
];
function smartAddChips(){
  const intel=intelFor(state.client.bizType);
  const out=[];
  if(intel){
    (intel.s||[]).slice(0,3).forEach(function(x){ out.push("Add: "+x); });
    (intel.t||[]).slice(0,2).forEach(function(x){ out.push("Show as a badge: "+x); });
  }
  const pages=pkgPages();
  if(pages>=6) out.push("Add a Testimonials section with real names and area");
  if(pages>=8) out.push("Add a Booking / enquiry form with date picker");
  if(/Marathi|Hindi/.test(state.design.lang)) out.push("Add a language switcher (English + local)");
  return out.slice(0,7);
}
function renderSuggestions(){
  const put=function(sel,items,cls,target){
    const el=$(sel); if(!el) return;
    el.innerHTML=items.map(function(t){
      const cur=target==="extra"?state.tech.extra:state.tech.avoid;
      const on=(cur||"").indexOf(t)>=0;
      return "<button class='chip "+cls+(on?" on":"")+"' data-target='"+target+"' data-sugg='"+esc(t)+"'>"+esc(t)+"</button>";
    }).join("");
  };
  put("#suggSmart",smartAddChips(),"smart","extra");
  put("#chipsAdd",ADD_CHIPS,"","extra");
  put("#chipsAvoid",AVOID_CHIPS,"avoid","avoid");
}
function bindSuggestions(){
  document.addEventListener("click",function(e){
    const b=e.target.closest("[data-sugg]"); if(!b) return;
    const txt=b.dataset.sugg, target=b.dataset.target;
    const field=target==="avoid"?"avoid":"extra";
    let cur=state.tech[field]||"";
    if(cur.indexOf(txt)>=0){ // remove
      cur=cur.split("\n").filter(function(l){ return l.trim()!==txt; }).join("\n").trim();
    } else {
      cur=(cur?cur.replace(/\s+$/,"")+"\n":"")+txt;
    }
    state.tech[field]=cur; syncInputs(); renderSuggestions(); render(); save();
  });
}

/* ---------- wiring ---------- */
function bindTechAuto(){
  const tg=$("#techAuto");
  if(tg) tg.onchange=function(){ state.tech.auto=tg.checked; renderTechWhy(); render(); save(); toast(tg.checked?"Build auto-select on":"Manual build control"); };
  const b1=$("#btnTechApply"); if(b1) b1.onclick=function(){ applyAutoTech(); toast("Build settings re-run for this client"); };
  const b2=$("#btnTechOff"); if(b2) b2.onclick=function(){ state.tech.auto=false; renderTechWhy(); render(); save(); toast("Manual build control on"); };
}

/* ---------- wiring ---------- */
function bindExtra(){
  const ag=$("#btnAddRev"); if(ag) ag.onclick=addRevision;
  const rp=$("#btnRevPrompt"); if(rp) rp.onclick=revToPrompt;
  const cm=$("#btnCopyMethods"); if(cm) cm.onclick=async function(){ await navigator.clipboard.writeText(buildChangeMethods()).catch(function(){fallbackCopy(buildChangeMethods());}); toast("Change methods copied"); };
  const pm=$("#btnPdfMethods"); if(pm) pm.onclick=function(){ go("revision"); printNow("Change Methods", true); };
  const ai=$("#btnAiGen"); if(ai) ai.onclick=function(){ renderAi(aiSet($("#aiKeyword").value)); toast("AI image set generated (loads when online)"); };
  const ac=$("#btnAiCopy"); if(ac) ac.onclick=function(){ const set=window.__aiSet||aiSet($("#aiKeyword").value); fallbackCopy(set.map(function(x){return x.label+": "+x.u;}).join("\n")); toast("Image URLs copied"); };
  const ul=$("#btnUpiLink"); if(ul) ul.onclick=function(){ if(!has(db.settings.upiId)){ toast("Set your UPI ID in Agency settings first"); return; } fallbackCopy(upiPayLink()); toast("UPI payment link copied"); };
  const uq=$("#btnUpiQr"); if(uq) uq.onclick=function(){ if(!has(db.settings.upiId)){ toast("Set your UPI ID in Agency settings first"); return; } fallbackCopy(upiQrLink()); toast("QR image link copied — paste in the invoice or a message"); };
}

/* ---------------- init ---------------- */
buildNav(); buildBizTypes(); buildPalettes();
load();
state = db.clients.find(function(c){ return c.id===db.activeId; }) || db.clients[0];
buildPicker(); syncInputs(); buildPackages(); bindInputs(); bindSync(); bindExtra(); bindAutoDesign(); bindTechAuto(); bindSuggestions(); applySmartTerms(true); if(state.tech.auto!==false) applyAutoTech(true); render();
