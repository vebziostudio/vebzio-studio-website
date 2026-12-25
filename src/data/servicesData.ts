import type { SolutionType } from '../shared/validation.js';

export interface CoreServiceOverview {
  id: string;
  slug: string;
  url: string;
  icon: string;
  number: string;
  title: string;
  shortDescription: string;
  problemsSolved: string[];
  keyFeatures: string[];
  businessBenefits: string[];
  startingPriceNote: string;
  solutionType: SolutionType;
  previewKind: 'website' | 'webapp' | 'software' | 'ai';
}

export interface ServiceLandingPage {
  slug: string;
  url: string;
  title: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  heroSummary: string;
  answerFirstSummary: string;
  painPoints: Array<{ title: string; detail: string }>;
  solutionsProvided: Array<{ title: string; detail: string }>;
  features: string[];
  businessBenefits: string[];
  useCases: string[];
  techStack: string[];
  pricingGuidance: {
    summary: string;
    packages: Array<{ name: string; price: string; bestFor: string }>;
    linkText: string;
  };
  relatedProjectSlugs: string[];
  relatedIndustryUrls: Array<{ label: string; url: string }>;
  faqs: Array<{ question: string; answer: string }>;
  solutionType: SolutionType;
  ctaLabel: string;
}

export const CORE_SERVICES: readonly CoreServiceOverview[] = [
  {
    id: 'website-development',
    slug: 'website-development',
    url: '/services/website-development/',
    icon: 'globe',
    number: '01',
    title: 'Website Development',
    shortDescription:
      'High-speed, search-ready websites engineered to establish credibility and convert Indian business visitors into qualified enquiries.',
    problemsSolved: [
      'Slow template sites losing mobile visitors on 4G connections',
      'Unclear messaging that fails to turn website traffic into enquiries',
      'Weak search visibility and missing local/business Schema.org markup'
    ],
    keyFeatures: [
      'Business websites',
      'Corporate websites',
      'Landing pages',
      'Portfolio websites',
      'E-commerce websites',
      'Website redesign',
      'Website maintenance'
    ],
    businessBenefits: [
      'Clean mobile-first browsing and fast load speeds',
      'Structured SEO and direct WhatsApp & form lead capture',
      'Easy scalability from static sites to CMS and stores'
    ],
    startingPriceNote: 'Packages from ₹4,999 – ₹19,999',
    solutionType: 'Website Development',
    previewKind: 'website'
  },
  {
    id: 'web-app-development',
    slug: 'web-app-development',
    url: '/services/web-app-development/',
    icon: 'layers',
    number: '02',
    title: 'Web Application Development',
    shortDescription:
      'Interactive browser-based portals, SaaS platforms, and operational web apps built with secure authentication and clean workflows.',
    problemsSolved: [
      'Disconnected spreadsheets causing staff delays and duplicate data entry',
      'Off-the-shelf tools that force awkward workarounds for your process',
      'Lack of role-scoped dashboards for managers, staff, and clients'
    ],
    keyFeatures: [
      'CRM systems',
      'ERP applications',
      'Admin dashboards',
      'Booking applications',
      'SaaS applications',
      'Customer portals',
      'Business management systems'
    ],
    businessBenefits: [
      'Centralized real-time data accessible from any desktop or phone browser',
      'Role-based access controls protecting sensitive client and revenue records',
      'Automated notifications, search filters, and exportable reporting'
    ],
    startingPriceNote: 'Packages from ₹14,999 – ₹49,999',
    solutionType: 'Web Application',
    previewKind: 'webapp'
  },
  {
    id: 'custom-software',
    slug: 'custom-software',
    url: '/services/custom-software/',
    icon: 'cpu',
    number: '03',
    title: 'Custom Software Development',
    shortDescription:
      'Bespoke business management software, inventory engines, billing tools, and enterprise systems tailored around your exact operations.',
    problemsSolved: [
      'Manual paper registers and fragmented Excel sheets across departments',
      'Billing, dispatch, and stock discrepancies across branches or warehouses',
      'Rigid subscription software charging per-seat fees without fitting your rules'
    ],
    keyFeatures: [
      'Business management software',
      'Inventory management',
      'Employee management',
      'Billing systems',
      'Reporting systems',
      'Workflow management',
      'Custom enterprise applications'
    ],
    businessBenefits: [
      'Full source-code ownership after final payment with zero per-user lock-in',
      'Audit trails, automated backups, and multi-department permissions',
      'Seamless API bridges to accounting, payment, and logistics partners'
    ],
    startingPriceNote: 'Packages from ₹99,999 – ₹1,99,999',
    solutionType: 'Custom Software',
    previewKind: 'software'
  },
  {
    id: 'ai-automation',
    slug: 'ai-automation',
    url: '/services/ai-automation/',
    icon: 'workflow',
    number: '04',
    title: 'AI & Business Automation',
    shortDescription:
      'Practical AI-assisted workflows, automated WhatsApp lead qualification, document extraction, and API orchestration that eliminate repetitive work.',
    problemsSolved: [
      'Slow manual responses to incoming WhatsApp and website leads',
      'Hours lost manually keying invoices, purchase orders, and forms',
      'Disconnected CRM, email, and spreadsheet tools requiring manual copy-paste'
    ],
    keyFeatures: [
      'AI-powered workflows',
      'Lead generation automation',
      'WhatsApp automation',
      'Business process automation',
      'Intelligent reporting',
      'AI integrations',
      'Document processing'
    ],
    businessBenefits: [
      'Faster response times to customer enquiries without extra admin headcount',
      'Schema-validated document extraction with human review checkpoints',
      'Measurable reduction in repetitive manual data-entry errors'
    ],
    startingPriceNote: 'Custom quote based on workflow scope',
    solutionType: 'AI Automation & BI',
    previewKind: 'ai'
  }
];

export const SERVICE_LANDING_PAGES: readonly ServiceLandingPage[] = [
  {
    slug: 'website-development',
    url: '/services/website-development/',
    title: 'Custom Website Development Services India | Vebzio Studio',
    metaDescription:
      'Vebzio Studio offers custom website development in India starting at ₹4,999. Get fast, mobile-ready sites built for trust, SEO, and leads.',
    h1: 'Custom Website Development Services Built for Trust & Enquiries',
    eyebrow: 'SERVICE • WEBSITE DEVELOPMENT',
    heroSummary:
      'Vebzio Studio is a custom website agency in Kolhapur, India that builds fast sites for small and medium businesses. Our starter package costs ₹4,999 for up to 3 pages. Every build includes mobile design, contact forms, and [ADD: typical turnaround time] delivery.',
    answerFirstSummary:
      'Custom website development at Vebzio Studio starts at ₹4,999 for 3 pages and goes up to ₹19,999 for an online store. Every site includes mobile design, WhatsApp links, contact forms, basic SEO, and security setup.',
    painPoints: [
      {
        title: 'Outdated design hurts first impressions.',
        detail:
          'Buyers check your online presence before they call. Cluttered templates make capable firms look unreliable.'
      },
      {
        title: 'Slow mobile pages lose visitors.',
        detail:
          'Heavy builders lag on mobile networks. Visitors leave before they even read your offer.'
      },
      {
        title: 'No clear path to enquiries.',
        detail:
          'Sites without clear buttons, WhatsApp links, and tracking leave you guessing where leads come from.'
      }
    ],
    solutionsProvided: [
      {
        title: 'Business & Corporate Sites.',
        detail:
          'We write clear service pages and build clean HTML layouts. Each site guides buyers straight to an enquiry.'
      },
      {
        title: 'Fast Landing Pages & Portfolios.',
        detail:
          'We build focused campaign pages and project showcases. Every layout works smoothly on phones and desktops.'
      },
      {
        title: 'Site Redesign & Ongoing Care.',
        detail:
          'We upgrade slow legacy sites without losing search rankings. Optional monthly care plans keep everything patched.'
      }
    ],
    features: [
      'Up to 3, 6, or 10 structured pages, or a custom scope.',
      'Mobile-first layout tested across phones, tablets, and desktops.',
      'Checked contact and enquiry forms with spam protection.',
      'Direct WhatsApp chat buttons and pre-filled enquiry links.',
      'Clean heading order, canonical URLs, and Schema.org data.',
      'Google Analytics and Tag Manager event tracking setup.',
      'HTTPS encryption, security headers, and clean hosting setup.'
    ],
    businessBenefits: [
      'Builds immediate trust with buyers across Maharashtra and India.',
      'Captures leads directly through WhatsApp, email, or your CRM.',
      'Creates a clean base that can grow into a web app later.'
    ],
    useCases: [
      'Startups launching their first credible service site.',
      'Clinics, consultants, and firms replacing outdated pages.',
      'Factories and B2B suppliers showing product catalogs online.',
      'Agencies running focused ad and lead-generation pages.'
    ],
    techStack: ['HTML5', 'Tailwind CSS', 'TypeScript', 'Vite', 'JSON-LD Schema', 'CDN Hosting'],
    pricingGuidance: {
      summary: 'Approved site packages range from ₹4,999 to ₹19,999.',
      packages: [
        { name: 'Starter Site', price: '₹4,999', bestFor: 'Individuals and small firms with up to 3 pages.' },
        { name: 'Business Site (POPULAR)', price: '₹9,999', bestFor: 'Startups and growing firms with up to 6 pages.' },
        { name: 'Premium Site', price: '₹14,999', bestFor: 'Established brands needing up to 10 pages.' },
        { name: 'Online Store', price: '₹19,999', bestFor: 'Stores needing cart, checkout, and order tools.' }
      ],
      linkText: 'Compare all packages, add-ons, and payment terms'
    },
    relatedProjectSlugs: ['hybrid-real-estate-portal', 'headless-ecommerce-razorpay'],
    relatedIndustryUrls: [
      { label: 'Real Estate Sites', url: '/solutions/real-estate/' },
      { label: 'Healthcare & Clinic Sites', url: '/solutions/healthcare/' },
      { label: 'Marketing Agency Sites', url: '/solutions/agencies/' }
    ],
    faqs: [
      {
        question: 'What is included in a typical business website build?',
        answer:
          'A typical business site build includes custom design, mobile layout, contact forms, WhatsApp links, and basic SEO setup. Most projects also include analytics tracking, HTTPS security, and hosting setup. Packages start at ₹4,999 for up to 3 pages. Ask for a written scope before work starts.'
      },
      {
        question: 'How much does a custom site cost in India?',
        answer:
          'A custom site at Vebzio Studio costs between ₹4,999 and ₹19,999 depending on page count and features. Our Starter package is ₹4,999 for 3 pages. The Business package is ₹9,999 for 6 pages, Premium is ₹14,999 for 10 pages, and online stores start at ₹19,999.'
      },
      {
        question: 'How long does it take to build and launch a site?',
        answer:
          'Delivery takes [ADD: typical turnaround time] depending on your page count, content readiness, and review speed. Every project follows our 7-stage process from discovery to launch. You receive a written delivery schedule inside your scope document before any coding begins.'
      },
      {
        question: 'Difference between a static site and a web app?',
        answer:
          'The difference between a static site and a web app is user logins and live data workflows. A static site shares your brand, services, and contact forms to win leads. A web app adds accounts, dashboards, and booking tools starting at ₹14,999.'
      },
      {
        question: 'When should you redesign a slow legacy site?',
        answer:
          'You should redesign a slow site when mobile pages lag, layouts break, or visitor enquiries drop. We preserve your existing URLs or map clean redirects so you keep your Google search rankings. We also upgrade your HTML structure, speed, and Schema.org data.'
      },
      {
        question: 'How to start a project and keep source-code ownership?',
        answer:
          'To start a project, book a free call and confirm your written scope. Payments split into 50% advance, 30% build milestone, and 20% final delivery. You retain full ownership of your domain, hosting account, and custom source code after final payment.'
      }
    ],
    solutionType: 'Website Development',
    ctaLabel: 'Request Free Consultation'
  },
  {
    slug: 'web-app-development',
    url: '/services/web-app-development/',
    title: 'Web Application Development Services — CRM, Dashboards & Portals | Vebzio Studio',
    metaDescription:
      'Custom web application development services in India: SaaS apps, CRM portals, booking applications, admin dashboards, and REST API backends by Vebzio Studio. Packages ₹14,999–₹49,999.',
    h1: 'Scalable Web Application Development for Modern Business Workflows',
    eyebrow: 'SERVICE • WEB APPLICATION DEVELOPMENT',
    heroSummary:
      'Turn manual spreadsheets, booking chaos, and disconnected client updates into secure browser applications accessible anywhere—with role-based logins, clean admin dashboards, and reliable databases.',
    answerFirstSummary:
      'Web application development covers browser-accessible interactive systems such as CRM dashboards, customer portals, booking engines, and SaaS tools. Vebzio Studio offers Basic (₹14,999), Professional (₹29,999), and Advanced (₹49,999) web application packages.',
    painPoints: [
      {
        title: 'Teams working across fragmented spreadsheets',
        detail:
          'Shared Excel files break formulas, overwrite edits, and provide zero audit visibility into who changed what.'
      },
      {
        title: 'Manual appointment, order, or request coordination',
        detail:
          'Handling client requests solely over phone calls and chat creates missed bookings, double entries, and slow follow-ups.'
      },
      {
        title: 'No role separation for staff and customers',
        detail:
          'Without RBAC permissions, staff either see sensitive financial records or cannot self-serve operational updates.'
      }
    ],
    solutionsProvided: [
      {
        title: 'Admin Dashboards & Customer Portals',
        detail:
          'Clean multi-role portals where clients submit or track requests and managers oversee live KPIs and approvals.'
      },
      {
        title: 'CRM Systems, Booking Engines & SaaS Platforms',
        detail:
          'Database-backed applications with search, filters, pagination, email/WhatsApp alerts, and automated validation.'
      },
      {
        title: 'REST APIs & Third-Party Integrations',
        detail:
          'Secure server endpoints connecting payment gateways, CRMs, cloud storage, and reporting tools.'
      }
    ],
    features: [
      'Secure authentication (registration, login, password recovery, session handling)',
      'Role-based access control (RBAC) for Admin, Manager, Staff, and Customer views',
      'Normalized relational database integration with search, filtering, and pagination',
      'Interactive analytics dashboards and exportable reports',
      'REST API integrations, file uploads, and transactional notifications',
      'Automated unit/integration testing, CI/CD setup, and production deployment'
    ],
    businessBenefits: [
      'Replaces manual administrative bottlenecks with structured workflows',
      'Accessible on any modern browser across desktop, tablet, and smartphone',
      'Scales smoothly as user volume, modules, and permissions grow'
    ],
    useCases: [
      'Clinics managing doctor slots, patient intake, and appointment reminders',
      'Real estate teams managing property listings, leads, and agent follow-ups',
      'Agencies providing live project & campaign reporting portals to clients',
      'Founders launching B2B SaaS MVPs with verified payment & subscription flows'
    ],
    techStack: ['TypeScript', 'Node.js', 'React / Modular TS', 'PostgreSQL / SQLite', 'REST APIs', 'Playwright'],
    pricingGuidance: {
      summary: 'Approved Web & Business Application packages (native Android/iOS mobile apps quoted separately):',
      packages: [
        { name: 'Basic Application', price: '₹14,999', bestFor: 'Small businesses & simple CRUD workflows' },
        { name: 'Professional Application (POPULAR)', price: '₹29,999', bestFor: 'Startups & growing teams needing RBAC & APIs' },
        { name: 'Advanced Application', price: '₹49,999', bestFor: 'Multi-module apps, CI/CD & advanced integrations' }
      ],
      linkText: 'View complete Application Development specifications'
    },
    relatedProjectSlugs: ['clinic-appointment-teleconsult-app', 'multi-tenant-saas-bi-portal'],
    relatedIndustryUrls: [
      { label: 'Healthcare & Clinic Portals', url: '/solutions/healthcare/' },
      { label: 'Educational Portals', url: '/solutions/education/' },
      { label: 'Gym & Fitness Portals', url: '/solutions/fitness/' }
    ],
    faqs: [
      {
        question: 'What is the difference between a dynamic website and a web application?',
        answer:
          'A website primarily presents company information and captures leads, whereas a web application lets authenticated users perform operational tasks—such as managing bookings, records, approvals, billing, or dashboards.'
      },
      {
        question: 'Do these web app packages cover native Android or iOS mobile apps?',
        answer:
          'These packages cover responsive browser-based web applications and business applications. Native Android or iOS apps require separate scoping and pricing.'
      },
      {
        question: 'How are web applications tested and secured?',
        answer:
          'We enforce input validation, parameterized database queries, hashed credentials, role-based authorization checks, and automated test coverage proportional to your package scope.'
      }
    ],
    solutionType: 'Web Application',
    ctaLabel: 'Discuss Your Web App'
  },
  {
    slug: 'custom-software',
    url: '/services/custom-software/',
    title: 'Custom Software Development Company in India — ERP, CRM & Inventory | Vebzio Studio',
    metaDescription:
      'Tailored custom software development in India: ERP, CRM, inventory management, employee portals, GST billing, and reporting systems built around your business. Packages ₹99,999–₹1,99,999.',
    h1: 'Custom Business Software Engineered Around Your Exact Operations',
    eyebrow: 'SERVICE • CUSTOM SOFTWARE DEVELOPMENT',
    heroSummary:
      'When off-the-shelf SaaS forces your staff to adapt to rigid workflows or charges unpredictable per-user fees, Vebzio Studio engineers bespoke ERP, CRM, inventory, billing, and operational software you own outright.',
    answerFirstSummary:
      'Custom software development delivers tailored ERP, CRM, inventory, HR, billing, and BI reporting systems built specifically for your business workflows. Packages span Business Software (₹99,999), Professional Enterprise Software (₹1,49,999), and Enterprise Custom Software (₹1,99,999).',
    painPoints: [
      {
        title: 'SaaS tools that miss 30% of your actual operational rules',
        detail:
          'Generic tools force teams back into Excel workarounds for custom pricing tiers, batch tracking, approvals, or GST challans.'
      },
      {
        title: 'Escalating per-seat subscription costs as your team grows',
        detail:
          'Adding floor operators, branch managers, and sales staff to third-party platforms compounds recurring monthly software bills.'
      },
      {
        title: 'Zero unified visibility across inventory, billing, and staff',
        detail:
          'Leadership waits days for manual reconciliation across sales, stock registers, and finance sheets.'
      }
    ],
    solutionsProvided: [
      {
        title: 'Custom ERP & CRM Modules',
        detail:
          'Unified systems connecting customer enquiries, quotations, job orders, inventory stock, dispatch, and billing.'
      },
      {
        title: 'Inventory, Billing & Employee Management',
        detail:
          'Track raw materials, finished goods, invoices, staff attendance/roles, and branch approvals in one database.'
      },
      {
        title: 'Enterprise BI Reporting & Audit Systems',
        detail:
          'Executive dashboards, financial summaries, comprehensive audit trails, automated backups, and disaster recovery planning.'
      }
    ],
    features: [
      'Fully customized architecture and multi-module business workflows',
      'Multi-role permission matrices (Admin, Manager, Floor/Branch Staff, Finance)',
      'Inventory, supplier, purchase, sales, and automated invoice generation',
      'Financial reports, executive BI analytics, and exportable CSV/PDF outputs',
      'Third-party accounting, payment, and logistics API integrations',
      'Audit logs, automated backups, security/load testing, CI/CD, and technical documentation'
    ],
    businessBenefits: [
      '100% alignment with your existing business rules and approval hierarchy',
      'Full source-code handover after final milestone payment',
      'Single source of truth eliminating duplicate manual entry across departments'
    ],
    useCases: [
      'Manufacturing plants & foundries tracking production batches, rejections, and dispatch',
      'Wholesale distributors managing multi-warehouse stock and GST invoicing',
      'Growing service companies unifying CRM, task tracking, and invoicing',
      'Multi-branch clinics, institutes, or franchises needing centralized reporting'
    ],
    techStack: ['TypeScript', 'Node.js / Python', 'PostgreSQL', 'RBAC & Audit Logs', 'Docker / CI-CD', 'Automated QA'],
    pricingGuidance: {
      summary: 'Approved Custom Software Development packages (₹1,00,000–₹2,00,000 range):',
      packages: [
        { name: 'Business Software', price: '₹99,999', bestFor: 'Small & medium businesses needing ERP/billing basics' },
        { name: 'Professional Enterprise Software (POPULAR)', price: '₹1,49,999', bestFor: 'Growing companies needing ERP/CRM, RBAC & automation' },
        { name: 'Enterprise Custom Software', price: '₹1,99,999', bestFor: 'Complex multi-module operations, BI & disaster recovery' }
      ],
      linkText: 'Inspect Custom Software packages & 50-point standards'
    },
    relatedProjectSlugs: ['foundry-production-dispatch-erp', 'multi-tenant-saas-bi-portal'],
    relatedIndustryUrls: [
      { label: 'Manufacturing Software', url: '/solutions/manufacturing/' },
      { label: 'Real Estate CRM & ERP', url: '/solutions/real-estate/' },
      { label: 'Educational ERP', url: '/solutions/education/' }
    ],
    faqs: [
      {
        question: 'When should a business choose custom software over ready-made SaaS?',
        answer:
          'Choose custom software when your core workflows (such as batch manufacturing, multi-tier billing, or specialized compliance) do not fit standard tools cleanly, or when recurring per-user fees exceed the cost of owning your own platform.'
      },
      {
        question: 'Do we receive the source code and documentation?',
        answer:
          'Yes. Source-code handover happens after final payment, and Enterprise Custom Software includes full technical documentation and recovery planning.'
      },
      {
        question: 'How are payments structured for custom software projects?',
        answer:
          'Custom Software follows a 30% advance, 40% development milestone, and 30% final delivery schedule backed by a written scope document.'
      }
    ],
    solutionType: 'Custom Software',
    ctaLabel: 'Scope Custom Software'
  },
  {
    slug: 'ai-automation',
    url: '/services/ai-automation/',
    title: 'AI & Business Process Automation Services in India — Vebzio Studio',
    metaDescription:
      'Practical AI integration and business automation services in India: WhatsApp lead automation, AI invoice/document extraction, CRM sync, and intelligent reporting by Vebzio Studio.',
    h1: 'AI Integration & Business Process Automation That Saves Operational Hours',
    eyebrow: 'SERVICE • AI & BUSINESS AUTOMATION',
    heroSummary:
      'Stop paying skilled team members to copy data between WhatsApp, PDFs, emails, and spreadsheets. Vebzio Studio builds dependable AI-assisted workflows and API automations with deterministic schema validation and human oversight.',
    answerFirstSummary:
      'AI and business automation integrates structured LLM extraction, WhatsApp lead routing, CRM syncing, and automated notifications into your existing systems. Add-on AI integrations start from ₹5,000–₹20,000 and full automation suites are quoted by workflow complexity.',
    painPoints: [
      {
        title: 'Leads cooling down due to delayed replies',
        detail:
          'Prospective customers message after hours or expect immediate acknowledgement while sales teams manually check forms.'
      },
      {
        title: 'Error-prone manual invoice and form keying',
        detail:
          'Re-typing supplier bills, purchase orders, and KYC forms into accounting or CRM spreadsheets wastes hours every week.'
      },
      {
        title: 'Disconnected tools that never talk to each other',
        detail:
          'Website forms, WhatsApp chats, Google Sheets, CRM tools, and billing databases operate in isolated silos.'
      }
    ],
    solutionsProvided: [
      {
        title: 'WhatsApp & Lead Qualification Automation',
        detail:
          'Capture enquiries from website forms, auto-qualify key fields, notify your team immediately, and log leads directly into your CRM.'
      },
      {
        title: 'AI Document & Invoice Processing',
        detail:
          'Extract structured line items, GSTINs, dates, and totals from uploaded PDFs or images with strict schema checks and review queues.'
      },
      {
        title: 'Cross-System API & Intelligent Reporting Pipelines',
        detail:
          'Scheduled ETL summaries, daily executive KPI digests, and automated webhook triggers across billing, support, and inventory.'
      }
    ],
    features: [
      'Structured AI extraction validated against strict schemas before DB entry',
      'Human-in-the-loop review queues for low-confidence fields',
      'Automated WhatsApp, email, and webhook lead notifications',
      'Bi-directional CRM, ERP, spreadsheet, and payment gateway sync',
      'Scheduled daily/weekly operational reports and anomaly alerts',
      'Token-usage guardrails, error retries, and full audit logging'
    ],
    businessBenefits: [
      'Accelerates lead response times and eliminates missed enquiries',
      'Cuts manual administrative data entry across accounts and operations',
      'Keeps human approval over critical financial and customer actions'
    ],
    useCases: [
      'Distributors automating vendor GST bill extraction into accounting queues',
      'Real estate and healthcare desks automating initial WhatsApp enquiry triage',
      'Agencies automating weekly client KPI reporting across analytics sources',
      'E-commerce brands automating order status, invoice PDFs, and support routing'
    ],
    techStack: ['Node.js / Python', 'Structured LLM APIs', 'Zod / Schema Validation', 'REST Webhooks', 'PostgreSQL'],
    pricingGuidance: {
      summary: 'AI & Automation pricing scales proportionally to workflow complexity and external API requirements:',
      packages: [
        { name: 'Custom Automation Add-On', price: '₹5,000 onwards', bestFor: 'Webhook routing, notifications & workflow triggers' },
        { name: 'AI Integration Module', price: '₹5,000–₹20,000', bestFor: 'Adding AI assistants or document extraction to an app' },
        { name: 'End-to-End AI & Automation System', price: 'Custom quote', bestFor: 'Multi-step document pipelines, CRM sync & BI reporting' }
      ],
      linkText: 'See Additional Services & Custom Automation rates'
    },
    relatedProjectSlugs: ['ai-gst-invoice-pipeline', 'multi-tenant-saas-bi-portal'],
    relatedIndustryUrls: [
      { label: 'Marketing Agency Automation', url: '/solutions/agencies/' },
      { label: 'Real Estate Lead Automation', url: '/solutions/real-estate/' },
      { label: 'Manufacturing Workflows', url: '/solutions/manufacturing/' }
    ],
    faqs: [
      {
        question: 'Can AI automation connect to our existing website, CRM, or spreadsheets?',
        answer:
          'Yes. We connect via REST APIs, webhooks, and database bridges so automation enhances your current tools without forcing a full rip-and-replace.'
      },
      {
        question: 'How do you prevent AI mistakes in financial or customer workflows?',
        answer:
          'We validate every AI output against strict data schemas (types, totals, required fields) and route ambiguous records to a human approval queue.'
      },
      {
        question: 'Are third-party AI API token fees included in the development quote?',
        answer:
          'No. As noted in our Additional Services terms, third-party API usage, hosting, and external subscriptions are billed separately at provider rates directly to your account.'
      }
    ],
    solutionType: 'AI Automation & BI',
    ctaLabel: 'Request AI Automation Quote'
  },
  {
    slug: 'ecommerce',
    url: '/services/ecommerce/',
    title: 'E-Commerce Website Development Services in India — Vebzio Studio',
    metaDescription:
      'Conversion-focused e-commerce website development in India with product catalogues, shopping carts, Razorpay/UPI checkout, order management, and admin dashboards from ₹19,999.',
    h1: 'High-Speed E-Commerce Storefronts Built for Mobile Buyers & Verified Checkout',
    eyebrow: 'SERVICE • E-COMMERCE DEVELOPMENT',
    heroSummary:
      'Launch a fast, reliable online store where customers browse products effortlessly on mobile, pay securely via Indian payment gateways, and receive clear order updates—managed from your own admin dashboard.',
    answerFirstSummary:
      'Vebzio Studio builds custom e-commerce websites starting at ₹19,999 (E-Commerce Website package), including product catalogues, shopping cart, customer registration, order management, payment gateway integration, responsive checkout, and an admin dashboard.',
    painPoints: [
      {
        title: 'Cart abandonment on sluggish mobile store templates',
        detail:
          'Bloated scripts and heavy unoptimized product images frustrate 4G mobile shoppers right at checkout.'
      },
      {
        title: 'Unverified payment timeouts causing duplicate or lost orders',
        detail:
          'Poorly wired payment callbacks leave store owners guessing whether UPI/card payments succeeded.'
      },
      {
        title: 'Manual inventory & order status updates',
        detail:
          'Updating stock counts, customer order tracking, and invoices manually slows down fulfillment as orders grow.'
      }
    ],
    solutionsProvided: [
      {
        title: 'Structured Product Catalogue & Filtering',
        detail:
          'Clean category browsing, variants, pricing, and responsive product views designed for quick purchase decisions.'
      },
      {
        title: 'Verified Payment Gateway & Checkout Flows',
        detail:
          'Responsive checkout integrated with payment gateways (such as Razorpay/Stripe/UPI) and server-side verification.'
      },
      {
        title: 'Order Management & Admin Store Dashboard',
        detail:
          'Manage products, customer accounts, order statuses, and stock updates from one secure admin dashboard.'
      }
    ],
    features: [
      'Product catalogue management with categories and clean product details',
      'Persistent shopping cart and responsive mobile-first checkout',
      'Customer registration and order history views',
      'Order management lifecycle inside an admin dashboard',
      'Payment gateway integration with signature verification',
      'SEO-friendly product/store markup and basic security & testing'
    ],
    businessBenefits: [
      'Improves mobile checkout completion with fast page loads',
      'Gives you direct store ownership without losing margin to marketplace commissions',
      'Simplifies daily order fulfillment and stock tracking'
    ],
    useCases: [
      'D2C retail brands launching direct online sales channels',
      'Local shops and wholesalers expanding to PAN-India online orders',
      'Restaurants or specialty food brands offering direct online ordering',
      'Manufacturers selling standardized B2B/B2C spare parts and kits'
    ],
    techStack: ['HTML5 / TypeScript', 'Tailwind CSS', 'Payment Gateway APIs', 'HMAC Verification', 'Database Backend'],
    pricingGuidance: {
      summary: 'Approved E-Commerce Website package & payment integration add-on:',
      packages: [
        { name: 'E-Commerce Website', price: '₹19,999', bestFor: 'Complete online store with cart, payments & admin panel' },
        { name: 'Payment Gateway Integration Add-On', price: '₹3,000–₹7,000', bestFor: 'Adding verified payments to an existing site or app' }
      ],
      linkText: 'See full E-Commerce package details & terms'
    },
    relatedProjectSlugs: ['headless-ecommerce-razorpay'],
    relatedIndustryUrls: [
      { label: 'Restaurant Ordering Solutions', url: '/solutions/restaurants/' },
      { label: 'Manufacturing B2B Portals', url: '/solutions/manufacturing/' }
    ],
    faqs: [
      {
        question: 'Which Indian payment methods can be integrated?',
        answer:
          'We integrate payment gateways supporting UPI, debit/credit cards, net banking, and wallets (subject to your merchant account approval with the gateway provider).'
      },
      {
        question: 'Does the ₹19,999 E-Commerce package include an admin dashboard?',
        answer:
          'Yes. It includes an admin dashboard alongside product catalogue, shopping cart, customer registration, order management, payment gateway integration, and responsive checkout.'
      },
      {
        question: 'Are payment gateway transaction fees included?',
        answer:
          'No. Gateway processing fees, domain renewals, and hosting subscriptions are settled directly with the respective providers.'
      }
    ],
    solutionType: 'E-Commerce',
    ctaLabel: 'Launch Your Online Store'
  }
] as const;
