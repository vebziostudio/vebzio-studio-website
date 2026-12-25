import type { SolutionType } from '../shared/validation.js';

export interface BuildSpectrumItem {
  id: string;
  solutionType: SolutionType;
  badge: string;
  title: string;
  tagline: string;
  description: string;
  bestFor: string[];
  stack: string[];
  deliveryWindow: string;
  startingBudget: string;
}

export interface ServicePillar {
  id: string;
  number: string;
  icon: string;
  title: string;
  summary: string;
  deliverables: string[];
  solutionType: SolutionType;
}

export type CaseStudyCategory =
  | 'All'
  | 'Web & Apps'
  | 'Custom Software & IT'
  | 'AI & BI Dashboards'
  | 'E-Commerce';

export interface CaseStudy {
  id: string;
  title: string;
  clientLabel: string;
  city: 'Kolhapur' | 'Pune' | 'Mumbai';
  category: Exclude<CaseStudyCategory, 'All'>;
  solutionType: SolutionType;
  engagementTag: string;
  summary: string;
  problem: string;
  architecture: string[];
  impactMetrics: Array<{ label: string; value: string }>;
  stack: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  outputs: string[];
}

export interface WhyChooseItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  evidence: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const STUDIO_CONTACT = {
  brandName: 'Vebzio Studio',
  domain: 'vebziostudio.me',
  siteUrl: 'https://vebziostudio.me',
  phoneDisplay: '+91-9322554318',
  whatsappNumber: '919322554318',
  email: 'vebziostudio@gmail.com',
  githubUrl: 'https://github.com/vebziostudio',
  instagramUrl: 'https://instagram.com/vebziostudio',
  hours: 'Mon – Sat • 10:00 AM – 7:00 PM IST'
} as const;

export const BUILD_SPECTRUM: BuildSpectrumItem[] = [
  {
    id: 'static-websites',
    solutionType: 'Static Website',
    badge: 'Ultra-Fast Edge',
    title: 'Static Websites',
    tagline: 'Instant page loads, hardened security & 99+ Core Web Vitals',
    description:
      'Hand-crafted HTML5, Tailwind CSS, and modular JavaScript/TypeScript sites deployed on global edge CDNs with automated SSL. Ideal for high-trust brand presence and regional Google ranking.',
    bestFor: ['Corporate & industrial profiles', 'High-converting landing pages', 'Business & service brochures'],
    stack: ['HTML5', 'Tailwind CSS', 'TypeScript', 'JSON-LD SEO'],
    deliveryWindow: '5–10 Days',
    startingBudget: '₹4,999 – ₹14,999'
  },
  {
    id: 'dynamic-websites',
    solutionType: 'Dynamic Website',
    badge: 'CMS & Role-Driven',
    title: 'Dynamic Websites',
    tagline: 'Real-time databases, admin content publishing & multilingual reach',
    description:
      'Database-backed websites with headless CMS editors, live product/property catalogs, customer enquiry routing, and secure role-based administration.',
    bestFor: ['Real estate & dealer catalogs', 'Multi-branch service portals', 'Editorial & event platforms'],
    stack: ['Next.js / Vite', 'PostgreSQL', 'Headless CMS', 'REST APIs'],
    deliveryWindow: '2–4 Weeks',
    startingBudget: '₹9,999 – ₹19,999'
  },
  {
    id: 'web-apps',
    solutionType: 'Web Application',
    badge: 'Interactive SaaS',
    title: 'Web Applications (Web Apps)',
    tagline: 'Full-stack browser software with auth, workflows & live dashboards',
    description:
      'Interactive multi-tenant web applications with authentication, RBAC permissions, Razorpay/UPI payment gateways, real-time notifications, and automated reporting.',
    bestFor: ['B2B SaaS products', 'Appointment & booking portals', 'Dealer & vendor portals'],
    stack: ['TypeScript', 'Node.js / Next.js', 'Supabase / SQL', 'Playwright QA'],
    deliveryWindow: '4–8 Weeks',
    startingBudget: '₹14,999 – ₹49,999'
  },
  {
    id: 'custom-software',
    solutionType: 'Custom Software',
    badge: 'Tailored Systems',
    title: 'Custom Software & Automation',
    tagline: 'Purpose-built ERP, inventory, billing & API integration engines',
    description:
      'Bespoke business software engineered around your exact manufacturing, retail, or logistics operations—eliminating spreadsheet chaos and manual re-entry.',
    bestFor: ['Manufacturing & foundry ERP', 'GST billing & dispatch tools', 'Legacy API & WhatsApp pipelines'],
    stack: ['Node.js / Python', 'PostgreSQL', 'Docker / CI-CD', 'AI Workflows'],
    deliveryWindow: '6–12 Weeks',
    startingBudget: '₹99,999 – ₹1,99,999'
  }
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'pillar-dev',
    number: '01',
    icon: 'code-2',
    title: 'Websites (Static & Dynamic), Web Apps & Custom Software',
    summary:
      'From sub-second static websites and CMS-powered dynamic portals to full-stack web apps, mobile apps, and custom internal software.',
    deliverables: [
      'Static & Dynamic Websites',
      'Custom SaaS & B2B Web Apps',
      'Cross-Platform Mobile Apps',
      'Bespoke ERP / Inventory Software'
    ],
    solutionType: 'Custom Software'
  },
  {
    id: 'pillar-consulting',
    number: '02',
    icon: 'cpu',
    title: 'IT Consulting, System Architecture & Digital Strategy',
    summary:
      'Vendor-neutral technology audits, cloud cost reduction, database design, and scalable system blueprints before you commit capital.',
    deliverables: [
      'Architecture & Stack Audits',
      'Legacy Modernization Roadmaps',
      'Zero-Waste Infra & Cloud Sizing',
      'Security & DPDP Readiness'
    ],
    solutionType: 'IT Consulting'
  },
  {
    id: 'pillar-uiux',
    number: '03',
    icon: 'layout-template',
    title: 'Web Design & UI/UX Prototyping',
    summary:
      'Conversion-first wireframes, modular design systems, interactive prototypes, and WCAG 2.2 AA accessible interfaces built for Indian users.',
    deliverables: [
      'Interactive UI Prototypes',
      'Design Tokens & Component Kits',
      'Mobile-First UX Flows',
      'Accessibility & Contrast Audits'
    ],
    solutionType: 'Dynamic Website'
  },
  {
    id: 'pillar-ecom',
    number: '04',
    icon: 'shopping-bag',
    title: 'High-Converting E-Commerce & Payment Integrations',
    summary:
      'Fast storefronts with UPI/Razorpay/Stripe checkout, HMAC-verified webhooks, GST invoicing, and automated shipping updates.',
    deliverables: [
      'Custom & Headless Storefronts',
      'Razorpay / Stripe / UPI Flows',
      'Webhook Signature Verification',
      'Inventory & Order Sync'
    ],
    solutionType: 'E-Commerce'
  },
  {
    id: 'pillar-ai',
    number: '05',
    icon: 'workflow',
    title: 'Custom AI Automation & Workflow Pipelines',
    summary:
      'Eliminate repetitive operations with LLM document extraction, automated WhatsApp lead qualification, and CRM/ERP webhook bridges.',
    deliverables: [
      'AI Support & Lead Assistants',
      'Invoice & PO OCR Extraction',
      'WhatsApp & CRM Automation',
      'Reliable API Orchestration'
    ],
    solutionType: 'AI Automation & BI'
  },
  {
    id: 'pillar-bi',
    number: '06',
    icon: 'bar-chart-3',
    title: 'Data Analytics & Interactive BI Dashboards',
    summary:
      'Turn scattered spreadsheets and plant logs into clean, role-scoped executive KPI portals with drill-down filtering.',
    deliverables: [
      'Executive Revenue & Margin BI',
      'Plant & Production Telemetry',
      'Automated SQL ETL Pipelines',
      'CSV / PDF Scheduled Reports'
    ],
    solutionType: 'AI Automation & BI'
  },
  {
    id: 'pillar-seo',
    number: '07',
    icon: 'search-check',
    title: 'Technical & Regional SEO Growth',
    summary:
      'Structured JSON-LD schema, Core Web Vitals tuning, and hyper-local search authority targeting Kolhapur, Pune, Mumbai, and PAN India.',
    deliverables: [
      'LocalService & ITService Schema',
      'Core Web Vitals Engineering',
      'Regional Landing Architecture',
      'Sitemap, Canonical & Index Hygiene'
    ],
    solutionType: 'Technical SEO'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-foundry-erp',
    title: 'Foundry Production, Heat-Batch & Dispatch Software',
    clientLabel: 'Precision Casting Unit (Kolhapur MIDC)',
    city: 'Kolhapur',
    category: 'Custom Software & IT',
    solutionType: 'Custom Software',
    engagementTag: 'Solution Blueprint • Manufacturing',
    summary:
      'Replaced disconnected Excel registers with a custom role-based web software suite tracking raw material melts, rejection rates, and GST dispatch challans.',
    problem:
      'Foundry supervisors across 3 shifts logged heat-batch weights on paper and Excel, causing 48-hour delays in rejection visibility and frequent dispatch billing discrepancies.',
    architecture: [
      'Modular TypeScript Web App + Node.js REST API with transactional PostgreSQL writes',
      'Role-based access for Floor Operator, QA Inspector, Dispatch Manager, and Director',
      'Automated daily shift summary alerts via WhatsApp webhook and exportable GST register'
    ],
    impactMetrics: [
      { label: 'Dispatch Reconciliation', value: 'Under 10 min' },
      { label: 'Data Entry Errors', value: '-72% Target' },
      { label: 'Audit Traceability', value: '100% Batch Linked' }
    ],
    stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'RBAC Auth', 'Docker']
  },
  {
    id: 'cs-b2b-bi',
    title: 'Multi-Tenant SaaS Revenue & Operations BI Portal',
    clientLabel: 'B2B Logistics SaaS (Pune)',
    city: 'Pune',
    category: 'AI & BI Dashboards',
    solutionType: 'AI Automation & BI',
    engagementTag: 'Architecture Case Study • SaaS',
    summary:
      'Engineered an interactive analytics web application consolidating shipment telemetry, SLA breaches, and cohort retention into sub-second indexed views.',
    problem:
      'Product and operations teams waited up to 6 hours for manual CSV exports from primary transactional databases, slowing customer QBR preparation.',
    architecture: [
      'Materialized SQL summary views with cursor-paginated drill-down endpoints',
      'Tenant-isolated Row-Level Security (RLS) preventing cross-customer data exposure',
      'Lightweight interactive chart rendering without multi-megabyte client bundles'
    ],
    impactMetrics: [
      { label: 'Query P95 Latency', value: '< 180 ms' },
      { label: 'Weekly Ops Hours Saved', value: '14+ hrs/wk' },
      { label: 'Lighthouse Score', value: '98 / 100' }
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL RLS', 'REST API', 'Playwright']
  },
  {
    id: 'cs-d2c-ecom',
    title: 'High-Speed Headless E-Commerce & Razorpay Flow',
    clientLabel: 'Artisanal Apparel Brand (Mumbai)',
    city: 'Mumbai',
    category: 'E-Commerce',
    solutionType: 'E-Commerce',
    engagementTag: 'Solution Blueprint • Retail D2C',
    summary:
      'Rebuilt a sluggish template store into a mobile-first storefront with UPI/card checkout, server-side HMAC payment verification, and automated WhatsApp tracking.',
    problem:
      'Mobile shoppers abandoned checkout due to 5.4s page loads on 4G connections and unverified payment webhook timeouts causing duplicate order tickets.',
    architecture: [
      'Static-cached catalog pages with edge image compression (WebP/AVIF) for sub-1.3s LCP',
      'Idempotent server-side payment verification and replay-protected webhook handler',
      'Automated order confirmation and shipping milestone triggers'
    ],
    impactMetrics: [
      { label: 'Mobile LCP Speed', value: '1.1s on 4G' },
      { label: 'Webhook Reliability', value: 'Idempotent 100%' },
      { label: 'Checkout Drop-off', value: '-34% Target' }
    ],
    stack: ['Tailwind CSS', 'TypeScript', 'Razorpay API', 'HMAC Webhooks', 'CDN']
  },
  {
    id: 'cs-dynamic-realty',
    title: 'Hybrid Static + Dynamic Property Showcase Portal',
    clientLabel: 'Regional Infrastructure Group (Pune & Kolhapur)',
    city: 'Pune',
    category: 'Web & Apps',
    solutionType: 'Dynamic Website',
    engagementTag: 'Solution Blueprint • Dynamic Web',
    summary:
      'Combined static SEO-indexed landing pages for fast local ranking with a dynamic admin portal for instant floor-plan, pricing, and RERA document updates.',
    problem:
      'Updating brochure PDFs and unit availability required developer intervention every week, while existing heavy builder pages failed Google Core Web Vitals.',
    architecture: [
      'Static marketing shell paired with dynamic JSON/API project availability feeds',
      'Regional Technical SEO with JSON-LD RealEstate/LocalBusiness markup',
      'Validated WhatsApp & CRM lead routing segmented by project city'
    ],
    impactMetrics: [
      { label: 'Core Web Vitals', value: 'All Green' },
      { label: 'Admin Update Time', value: '< 2 min' },
      { label: 'Qualified Lead Capture', value: 'Multi-Channel' }
    ],
    stack: ['HTML5', 'Tailwind CSS', 'Headless CMS', 'JSON-LD', 'PostgreSQL']
  },
  {
    id: 'cs-ai-invoice',
    title: 'AI GST Invoice Extraction & CRM Sync Pipeline',
    clientLabel: 'Wholesale Distribution Hub (Mumbai)',
    city: 'Mumbai',
    category: 'AI & BI Dashboards',
    solutionType: 'AI Automation & BI',
    engagementTag: 'Architecture Case Study • AI Pipeline',
    summary:
      'Built an automated document-processing pipeline extracting supplier GSTIN, HSN codes, and line totals from PDFs/WhatsApp photos into accounting queues.',
    problem:
      'Accounts staff manually keyed 400+ vendor bills weekly, risking GST ITC mismatches and delayed vendor settlements.',
    architecture: [
      'Structured extraction pipeline with deterministic schema validation (Zod/Pydantic)',
      'Human-in-the-loop review web queue flagging low-confidence totals',
      'Encrypted object storage with 90-day retention and audit trail'
    ],
    impactMetrics: [
      { label: 'Processing Time/Bill', value: '12 sec avg' },
      { label: 'Manual Keying Cut', value: '80%+' },
      { label: 'Validation Accuracy', value: 'Schema-Checked' }
    ],
    stack: ['Python / Node.js', 'LLM Extraction', 'Zod', 'PostgreSQL', 'Web Queue']
  },
  {
    id: 'cs-clinic-webapp',
    title: 'Multi-Doctor Appointment & Tele-Consult Web App',
    clientLabel: 'Specialty Healthcare Clinic (Kolhapur)',
    city: 'Kolhapur',
    category: 'Web & Apps',
    solutionType: 'Web Application',
    engagementTag: 'Solution Blueprint • Web App',
    summary:
      'Delivered a mobile-first appointment web application allowing patients to pick slots, receive WhatsApp reminders, and download digital prescriptions.',
    problem:
      'Front-desk phone lines stayed congested every morning, causing missed outstation patient bookings from nearby Sangli, Satara, and Kolhapur.',
    architecture: [
      'Slot locking with atomic database transactions preventing double-booking',
      'Separate views for Patient Booking, Reception Desk, and Doctor Schedule',
      'DPDP-compliant minimal PII storage with strict access controls'
    ],
    impactMetrics: [
      { label: 'Double Bookings', value: 'Zero (Atomic)' },
      { label: 'Mobile Usability', value: 'WCAG AA' },
      { label: 'Booking Flow', value: '3 Taps / <45s' }
    ],
    stack: ['TypeScript', 'SQLite / Postgres', 'REST API', 'WhatsApp Alerts', 'Tailwind']
  }
];

export const DELIVERY_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery',
    duration: 'Stage 01',
    description:
      'We learn your business goals and buyer needs. We then pick the right site, web app, or tool for your budget.',
    outputs: ['Business & Workflow Audit', 'Recommended Solution Tier', 'Clear Project Direction']
  },
  {
    step: '02',
    title: 'Scope & Plan',
    duration: 'Stage 02',
    description:
      'We list every page, form, user role, and rule in writing. You see the full scope and price before we start.',
    outputs: ['Written Project Scope', 'Feature & Module List', 'Transparent INR Quotation']
  },
  {
    step: '03',
    title: 'Site Map & Data',
    duration: 'Stage 03',
    description:
      'We plan clean page links, data tables, and user access. You also get a clear launch date and step list.',
    outputs: ['Database & API Blueprint', 'URL & SEO Architecture', 'Milestone Schedule']
  },
  {
    step: '04',
    title: 'UI/UX Design',
    duration: 'Stage 04',
    description:
      'We design clean phone and desktop pages that guide buyers to call. Each build includes up to 2 design edits.',
    outputs: ['Responsive Layout Design', 'Accessible Component System', '2 Design Revision Rounds']
  },
  {
    step: '05',
    title: 'Code Build',
    duration: 'Stage 05',
    description:
      'Our team writes clean, safe code for pages and forms. You can check progress on a live test link.',
    outputs: ['Modular Frontend & Backend', 'API & Payment Integrations', 'Staging Preview Access']
  },
  {
    step: '06',
    title: 'Speed & QA Tests',
    duration: 'Stage 06',
    description:
      'We test every form, button, and page on phones and PCs. Nothing goes live until you sign off.',
    outputs: ['Cross-Device Responsiveness Check', 'Security & Validation Testing', 'Client UAT Sign-Off']
  },
  {
    step: '07',
    title: 'Launch & Care',
    duration: 'Stage 07',
    description:
      'After final sign-off and payment, we launch on HTTPS. We hand over your code and offer optional monthly care.',
    outputs: ['Production HTTPS Launch', 'Source-Code Handover', 'Bug-Fix Warranty & AMC Options']
  }
];

export const WHY_CHOOSE_VEBZIO: WhyChooseItem[] = [
  {
    id: 'business-focused',
    icon: 'target',
    title: 'Built for Real Leads',
    description: 'Every page and tool is built to win calls, save time, and cut manual work.',
    evidence: 'Lead forms and clear flow set up first.'
  },
  {
    id: 'custom-solutions',
    icon: 'sliders',
    title: 'Right-Sized Plans',
    description: 'We never sell a ₹1,00,000 build when a ₹9,999 site fits your goal.',
    evidence: 'Grow from static sites to custom apps.'
  },
  {
    id: 'transparent-communication',
    icon: 'message-square',
    title: 'Direct Team Access',
    description: 'Talk straight to the lead team by call, email, or WhatsApp at every step.',
    evidence: 'Written scope and clear step checks.'
  },
  {
    id: 'scalable-architecture',
    icon: 'layers',
    title: 'Ready to Scale',
    description: 'Clean TypeScript and SQL code let your site grow into portals and apps.',
    evidence: 'SQLite and PostgreSQL ready setup.'
  },
  {
    id: 'modern-technology',
    icon: 'cpu',
    title: 'Fast Clean Code',
    description: 'No slow page builders. We write clean HTML5 and CSS that load fast on 4G.',
    evidence: 'HTML5, Tailwind CSS, and TypeScript.'
  },
  {
    id: 'security-conscious',
    icon: 'shield-check',
    title: 'Safe by Design',
    description: 'Safe forms, clean SQL queries, password locks, and role rules are built in.',
    evidence: 'Checked against OWASP safety rules.'
  },
  {
    id: 'clear-scope',
    icon: 'file-check',
    title: 'Clear INR Pricing',
    description: 'Fixed prices, 3-step billing, 2 design edits, and full code handover at launch.',
    evidence: 'Zero hidden hourly fees.'
  },
  {
    id: 'post-launch-support',
    icon: 'life-buoy',
    title: 'Launch Care Plans',
    description: 'Every build has a bug-fix window plus low-cost monthly care as you grow.',
    evidence: 'Monthly care and SEO add-ons ready.'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-website-dev',
    category: 'Website Development',
    question: 'What types of websites does Vebzio Studio build and what do they cost?',
    answer:
      'We build business sites, corporate sites, landing pages, portfolios, and online stores. Starter sites (up to 3 pages) cost ₹4,999, and Business sites (up to 6 pages) cost ₹9,999. Premium sites (up to 10 pages) are ₹14,999, and E-Commerce stores are ₹19,999.'
  },
  {
    id: 'faq-web-apps',
    category: 'Web Applications',
    question: 'What is the difference between a website and a web application?',
    answer:
      'A site shares info and collects leads, while a web app lets users log in and run tasks. Examples include CRM tools, booking portals, and admin dashboards. Packages cost ₹14,999 (Basic), ₹29,999 (Pro), and ₹49,999 (Advanced).'
  },
  {
    id: 'faq-custom-software',
    category: 'Custom Software',
    question: 'When should our business choose custom software instead of ready-made tools?',
    answer:
      'Pick custom software when off-the-shelf tools do not fit your billing, stock, or team rules. It also saves money when per-user fees grow too high. Packages cost ₹99,999 (Business), ₹1,49,999 (Pro), and ₹1,99,999 (Enterprise).'
  },
  {
    id: 'faq-ai-automation',
    category: 'AI Automation',
    question: 'How can AI and automation help small and medium businesses in India?',
    answer:
      'AI tools cut manual office work like sorting WhatsApp leads and reading GST bills from PDFs. They also send booking alerts and daily sales reports. Basic AI add-ons start from ₹5,000–₹20,000, and full flows get a custom quote.'
  },
  {
    id: 'faq-pricing-billing',
    category: 'Pricing & Payment',
    question: 'How are payments and revisions structured across packages?',
    answer:
      'Payments run in three clear steps: Websites use 50% / 30% / 20%, Web Apps use 40% / 30% / 30%, and Software uses 30% / 40% / 30%. Each project includes a written scope and two design review rounds. You get the full source code after final pay.'
  },
  {
    id: 'faq-timelines',
    category: 'Timelines',
    question: 'How long does website, web application, or custom software development take?',
    answer:
      'Delivery time depends on your project scope, page count, API links, and how fast you share feedback. We give you a clear delivery schedule in your written scope before work starts.'
  },
  {
    id: 'faq-maintenance',
    category: 'Maintenance & Support',
    question: 'Do you provide website maintenance, hosting setup, and post-launch support?',
    answer:
      'Yes, all builds include clear bug-fix terms after launch. We also offer domain setup (₹499+), hosting setup (₹999+), monthly care (₹999–₹4,999), and priority help (₹2,999/month+). Third-party renewals and API fees are billed at cost.'
  },
  {
    id: 'faq-seo',
    category: 'SEO & Growth',
    question: 'Are your websites built for Google Search, technical SEO, and AI search engines?',
    answer:
      'Yes. We use clean HTML5 tags, clear headings, fast mobile layouts, XML sitemaps, and Schema.org data. We also write clear answers so Google and AI tools can read your pages. Standalone SEO plans start from ₹2,999.'
  },
  {
    id: 'faq-security',
    category: 'Security & Ownership',
    question: 'How do you handle application security and source-code ownership?',
    answer:
      'We build safe apps with input checks, safe database queries, hashed logins, role rules, and HTTPS. Once you complete the final payment, we hand over the full custom source code to you.'
  },
  {
    id: 'faq-consultation',
    category: 'Consultation',
    question: 'How do we get started or request a custom quotation?',
    answer:
      'Click "Get a Free Consultation" on any page or pick a plan on the Pricing page. You can also message us on WhatsApp (+91-9322554318) or email vebziostudio@gmail.com. Share your goals and we will suggest the best plan.'
  }
];

export const ARCHITECTURE_TABS: Record<
  'config' | 'capabilities' | 'regional',
  { filename: string; language: string; code: string }
> = {
  config: {
    filename: 'vebzio.architecture.json',
    language: 'json',
    code: `{
  "studio": "Vebzio Studio",
  "mode": "remote-first",
  "currency": "INR (₹)",
  "regions": ["Kolhapur", "Pune", "Mumbai", "PAN India"],
  "weBuild": {
    "staticWebsites": "HTML5 + Tailwind + Edge CDN (₹4,999 – ₹14,999)",
    "dynamicWebsites": "Business & E-Commerce Websites (₹9,999 – ₹19,999)",
    "webApps": "Full-Stack Web & Business Apps (₹14,999 – ₹49,999)",
    "customSoftware": "ERP, CRM & Custom Software (₹99,999 – ₹1,99,999)"
  },
  "corePillars": [
    "Software & Web Engineering",
    "IT Consulting & Architecture",
    "UI/UX Prototyping",
    "E-Commerce & Verified Payments",
    "AI Automation & BI Dashboards",
    "Technical & Regional SEO"
  ],
  "engineeringStandards": {
    "accessibility": "WCAG 2.2 AA",
    "security": "OWASP Top 10 + Argon2id + RBAC",
    "seo": "JSON-LD LocalBusiness + Core Web Vitals"
  }
}`
  },
  capabilities: {
    filename: 'solutionRouter.ts',
    language: 'typescript',
    code: `export type BuildCategory =
  | "STATIC_WEBSITE"
  | "DYNAMIC_WEBSITE"
  | "WEB_APP"
  | "CUSTOM_SOFTWARE";

export function recommendArchitecture(needs: {
  realtimeWorkflows: boolean;
  cmsEditing: boolean;
  customBusinessLogic: boolean;
}): BuildCategory {
  if (needs.customBusinessLogic) return "CUSTOM_SOFTWARE";
  if (needs.realtimeWorkflows) return "WEB_APP";
  if (needs.cmsEditing) return "DYNAMIC_WEBSITE";
  return "STATIC_WEBSITE";
}`
  },
  regional: {
    filename: 'maharashtra-delivery.yaml',
    language: 'yaml',
    code: `service_hubs:
  kolhapur:
    focus: ["Manufacturing ERP", "SME Static & Dynamic Sites", "Local SEO"]
    collaboration: "Remote sprints + On-site MIDC workflow audits"
  pune:
    focus: ["SaaS Web Apps", "IT Architecture Advisory", "BI Dashboards"]
    collaboration: "Agile GitHub PRs + Weekly product demos"
  mumbai:
    focus: ["Headless E-Commerce", "AI Invoice Pipelines", "Enterprise Portals"]
    collaboration: "High-SLA remote engineering + Payment webhook security"
sla:
  response_time: "< 2 business hours (IST)"
  ip_ownership: "100% transferred to client"`
  }
};

