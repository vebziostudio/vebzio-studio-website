import type { SolutionType } from '../shared/validation';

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
    startingBudget: '₹7,999 – ₹24,999'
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
    startingBudget: '₹25,000 – ₹75,000'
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
    startingBudget: '₹75,000 – ₹2,00,000'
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
    startingBudget: '₹2,00,000 – ₹5,00,000+'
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
    title: 'Consult & Audit',
    duration: 'Days 1–2',
    description:
      'We evaluate your business workflow, bottleneck costs, and regional goals—telling you honestly whether a Static Website, Dynamic Site, Web App, or Custom Software gives the highest ROI.',
    outputs: ['Scope & ROI Brief', 'Build vs. Buy Advisory', 'Transparent INR Estimate']
  },
  {
    step: '02',
    title: 'Architect & Design',
    duration: 'Days 3–6',
    description:
      'Before writing production code, we map database schemas, API contracts, security boundaries, and mobile-first UI/UX wireframes for your sign-off.',
    outputs: ['System & DB Blueprint', 'Clickable UI Wireframes', 'Milestone Schedule']
  },
  {
    step: '03',
    title: 'Engineer & Automate',
    duration: 'Sprint Execution',
    description:
      'Remote-first asynchronous sprints with weekly live staging previews, strict TypeScript/validation, automated tests, and zero-bloat performance tuning.',
    outputs: ['Weekly Staging Builds', 'Unit & E2E Test Suite', 'OWASP Security Checks']
  },
  {
    step: '04',
    title: 'Deploy, SEO & Growth',
    duration: 'Launch + AMC',
    description:
      'Production domain & SSL deployment, Core Web Vitals verification, Google Search Console & local Maharashtra SEO setup, and ongoing SLA maintenance.',
    outputs: ['Custom Domain & HTTPS Launch', 'Google Search & Schema Indexing', 'Lead Tracking & AMC Support']
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-static-vs-custom',
    category: 'Solutions',
    question: 'Do you build static websites, dynamic websites, web apps, and custom software?',
    answer:
      'Yes—that is our core strength. We build high-speed static websites (ideal for brand credibility and regional Google ranking), CMS-backed dynamic websites, full-stack interactive web applications (SaaS, booking, portals), and bespoke custom software (ERP, foundry/factory inventory, GST billing, and AI workflow automation).'
  },
  {
    id: 'faq-pricing-inr',
    category: 'Pricing & INR',
    question: 'What is the typical project investment in Indian Rupees (₹ INR)?',
    answer:
      'All quotes are billed transparently in Indian Rupees (₹ INR): Static Websites range from ₹7,999 – ₹24,999, Dynamic CMS Websites from ₹25,000 – ₹75,000, Full-Stack Web Applications from ₹75,000 – ₹2,00,000, and Custom Business Software / ERP from ₹2,00,000 – ₹5,00,000+ depending on integrations and scope.'
  },
  {
    id: 'faq-remote-mh',
    category: 'Collaboration',
    question: 'How does remote collaboration work for clients in Kolhapur, Pune, and Mumbai?',
    answer:
      'We operate remote-first in IST business hours (Mon–Sat, 10 AM–7 PM) with structured Google Meet/Zoom sprint reviews, direct WhatsApp architect access (+91-9322554318), shared staging preview links, and optional on-site discovery workshops across Kolhapur, Pune, and Mumbai for custom enterprise software.'
  },
  {
    id: 'faq-billing',
    category: 'Pricing & Billing',
    question: 'How do milestone billing and project timelines work?',
    answer:
      'Every project is broken into clear INR milestones—typically 30% kickoff after architecture sign-off, 40% upon staging delivery & UAT approval, and 30% at production launch. You receive clear invoices and never pay for opaque hourly guesswork.'
  },
  {
    id: 'faq-deploy-seo',
    category: 'Deployment & SEO',
    question: 'How do you handle website deployment and SEO to bring more client enquiries?',
    answer:
      'Every launch includes complete domain DNS setup, SSL/HTTPS encryption, sitemap & robots configuration, Google Search Console submission, and structured JSON-LD local SEO targeting Kolhapur, Pune, Mumbai, and your target buyer keywords—paired with instant WhatsApp and enquiry form routing.'
  },
  {
    id: 'faq-support',
    category: 'Support',
    question: 'What happens after launch—do you provide AMC and upgrades?',
    answer:
      'We provide a 30-day post-launch warranty for bug fixes on all builds, plus affordable INR monthly/annual maintenance (AMC) plans covering uptime monitoring, security patching, database backups, and iterative feature sprints.'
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
    "staticWebsites": "HTML5 + Tailwind + Edge CDN (From ₹7,999)",
    "dynamicWebsites": "Headless CMS + PostgreSQL (₹25,000 – ₹75,000)",
    "webApps": "Full-Stack TypeScript SaaS & Portals (₹75,000 – ₹2,00,000)",
    "customSoftware": "ERP, Inventory, GST Billing & AI (₹2,00,000+)"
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

