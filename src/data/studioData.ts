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
      'We understand your business model, target customers, operational bottlenecks, and commercial goals—identifying whether a website, web app, custom software, or automation brings the best return.',
    outputs: ['Business & Workflow Audit', 'Recommended Solution Tier', 'Clear Project Direction']
  },
  {
    step: '02',
    title: 'Requirement Analysis',
    duration: 'Stage 02',
    description:
      'We translate goals into exact functional requirements: pages or modules, user roles, integrations, security boundaries, and exclusions—so scope is crystal clear before building.',
    outputs: ['Written Project Scope', 'Feature & Module List', 'Transparent INR Quotation']
  },
  {
    step: '03',
    title: 'Planning and Architecture',
    duration: 'Stage 03',
    description:
      'We design database schemas, API contracts, permission models, SEO URL structure, and realistic milestone timelines aligned to your launch priorities.',
    outputs: ['Database & API Blueprint', 'URL & SEO Architecture', 'Milestone Schedule']
  },
  {
    step: '04',
    title: 'UI/UX Design',
    duration: 'Stage 04',
    description:
      'We craft clean, mobile-first layouts, intuitive navigation, and conversion-focused user journeys—incorporating up to two design revision rounds within agreed scope.',
    outputs: ['Responsive Layout Design', 'Accessible Component System', '2 Design Revision Rounds']
  },
  {
    step: '05',
    title: 'Development',
    duration: 'Stage 05',
    description:
      'Our engineers build modular, maintainable frontend and backend code with strict input validation, clean semantic markup, and staging checkpoints.',
    outputs: ['Modular Frontend & Backend', 'API & Payment Integrations', 'Staging Preview Access']
  },
  {
    step: '06',
    title: 'Testing and Quality Assurance',
    duration: 'Stage 06',
    description:
      'Every feature, enquiry form, role permission, and responsive breakpoint (desktop, tablet, mobile) is tested proportionally to project scope before client sign-off.',
    outputs: ['Cross-Device Responsiveness Check', 'Security & Validation Testing', 'Client UAT Sign-Off']
  },
  {
    step: '07',
    title: 'Deployment and Ongoing Support',
    duration: 'Stage 07',
    description:
      'After client approval and final payment, we launch on production HTTPS, verify analytics/SEO indexing, hand over custom source code, and support post-launch warranty or maintenance.',
    outputs: ['Production HTTPS Launch', 'Source-Code Handover', 'Bug-Fix Warranty & AMC Options']
  }
];

export const WHY_CHOOSE_VEBZIO: WhyChooseItem[] = [
  {
    id: 'business-focused',
    icon: 'target',
    title: 'Business-Focused Development',
    description: 'Every page, dashboard, and workflow is designed around measurable business outcomes—qualified leads, faster operations, and fewer manual errors.',
    evidence: 'Structured lead capture + workflow mapping before coding'
  },
  {
    id: 'custom-solutions',
    icon: 'sliders',
    title: 'Right-Sized Custom Solutions',
    description: 'We never force a ₹1,00,000 stack when a ₹9,999 website solves the need—and we build custom software when ready-made tools break down.',
    evidence: 'Clear progression from Static Websites to Custom ERP & AI'
  },
  {
    id: 'transparent-communication',
    icon: 'message-square',
    title: 'Transparent Communication',
    description: 'Direct access to engineering leads via scheduled calls, email, and WhatsApp with clear milestone progress—never hidden behind vague agency layers.',
    evidence: 'Written project scope & milestone checkpoints'
  },
  {
    id: 'scalable-architecture',
    icon: 'layers',
    title: 'Scalable Architecture',
    description: 'Clean modular TypeScript, normalized relational databases, and REST APIs allow your website to evolve smoothly into portals and enterprise software.',
    evidence: 'SQLite & PostgreSQL ready schema design'
  },
  {
    id: 'modern-technology',
    icon: 'cpu',
    title: 'Modern, Maintainable Tech',
    description: 'Zero bloated page-builder lock-in. We use modern web standards that load quickly on Indian 4G networks and remain maintainable long term.',
    evidence: 'Clean HTML5, Tailwind CSS, TypeScript & Node.js'
  },
  {
    id: 'security-conscious',
    icon: 'shield-check',
    title: 'Security-Conscious Implementation',
    description: 'Input validation, parameterized queries, Argon2id credential hashing, CSRF protection, and RBAC permissions are built into applications by design.',
    evidence: 'Verified against OWASP security boundaries'
  },
  {
    id: 'clear-scope',
    icon: 'file-check',
    title: 'Clear Scope & INR Pricing',
    description: 'Published package pricing, milestone percentages (50/30/20, 40/30/30, 30/40/30), defined revision rounds, and source-code handover after final payment.',
    evidence: 'Zero hidden hourly surprises'
  },
  {
    id: 'post-launch-support',
    icon: 'life-buoy',
    title: 'Post-Launch Support & Maintenance',
    description: 'Defined bug-fix warranty after launch plus flexible monthly maintenance, SEO growth, and priority support packages as your business expands.',
    evidence: 'Ongoing maintenance & add-on modules available'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-website-dev',
    category: 'Website Development',
    question: 'What types of websites does Vebzio Studio build and what do they cost?',
    answer:
      'We build business websites, corporate websites, landing pages, portfolio sites, and e-commerce stores. Approved Website Development packages start at ₹4,999 (Starter Website, up to 3 pages), ₹9,999 (Business Website, up to 6 pages), ₹14,999 (Premium Website, up to 10 pages), and ₹19,999 (E-Commerce Website).'
  },
  {
    id: 'faq-web-apps',
    category: 'Web Applications',
    question: 'What is the difference between a website and a web application?',
    answer:
      'A website informs visitors and captures leads, while a web application provides interactive, authenticated functionality—such as CRM portals, booking engines, admin dashboards, customer portals, and SaaS workflows. Web application packages are ₹14,999 (Basic), ₹29,999 (Professional), and ₹49,999 (Advanced).'
  },
  {
    id: 'faq-custom-software',
    category: 'Custom Software',
    question: 'When should our business choose custom software instead of ready-made tools?',
    answer:
      'Custom software is ideal when ready-made SaaS tools do not fit your exact billing, inventory, shift production, or multi-role approval workflows—or when per-user subscription fees grow rapidly. Custom Software packages are ₹99,999 (Business Software), ₹1,49,999 (Professional Enterprise), and ₹1,99,999 (Enterprise Custom Software).'
  },
  {
    id: 'faq-ai-automation',
    category: 'AI Automation',
    question: 'How can AI and automation help small and medium businesses in India?',
    answer:
      'AI and workflow automation reduce repetitive manual work—such as instant WhatsApp and CRM lead capture, extracting GST invoice details from PDFs into accounting queues, automated booking reminders, and scheduled management reporting. AI integrations start from ₹5,000–₹20,000 and full workflows are custom-quoted.'
  },
  {
    id: 'faq-pricing-billing',
    category: 'Pricing & Payment',
    question: 'How are payments and revisions structured across packages?',
    answer:
      'Payments follow transparent milestone stages: Websites (50% advance, 30% development milestone, 20% final delivery), Applications (40% / 30% / 30%), and Custom Software (30% / 40% / 30%). Every project includes a written scope, two design revision rounds within scope, and source-code handover after final payment.'
  },
  {
    id: 'faq-timelines',
    category: 'Timelines',
    question: 'How long does website, web application, or custom software development take?',
    answer:
      'Exact delivery timelines depend on the confirmed project scope, number of pages or modules, integrations, and timely content/review feedback. We provide an estimated delivery schedule inside your written project scope before development begins.'
  },
  {
    id: 'faq-maintenance',
    category: 'Maintenance & Support',
    question: 'Do you provide website maintenance, hosting setup, and post-launch support?',
    answer:
      'Yes. All projects include clearly defined bug-fix warranty terms, and we offer additional services including domain setup (₹499 onwards), hosting setup (₹999 onwards), monthly maintenance (₹999–₹4,999), and priority support (₹2,999/month onwards). Third-party renewals and API fees are billed separately.'
  },
  {
    id: 'faq-seo',
    category: 'SEO & Growth',
    question: 'Are your websites built for Google Search, technical SEO, and AI search engines?',
    answer:
      'Yes. We use semantic HTML5, clean heading hierarchy, fast mobile layouts, canonical URLs, XML sitemaps, structured Schema.org data, and clear answer-first content structures. Standalone SEO services are also available starting from ₹2,999 onwards.'
  },
  {
    id: 'faq-security',
    category: 'Security & Ownership',
    question: 'How do you handle application security and source-code ownership?',
    answer:
      'We implement scope-proportional security including input validation, parameterized database queries, hashed authentication, role-based access control, and HTTPS deployment. Custom source code is handed over to the client after final payment.'
  },
  {
    id: 'faq-consultation',
    category: 'Consultation',
    question: 'How do we get started or request a custom quotation?',
    answer:
      'Click "Get a Free Consultation" on any page, choose a package on the Pricing page, or message us directly on WhatsApp (+91-9322554318) or email (vebziostudio@gmail.com). Tell us your goals and we will recommend the right solution scope.'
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

