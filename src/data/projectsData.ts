import type { CaseStudyCategory } from './studioData.js';
import type { SolutionType } from '../shared/validation.js';

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  url: string;
  title: string;
  clientLabel: string;
  city: 'Kolhapur' | 'Pune' | 'Mumbai';
  category: Exclude<CaseStudyCategory, 'All'>;
  solutionType: SolutionType;
  engagementTag: string;
  previewKind: 'website' | 'webapp' | 'software' | 'ai';
  summary: string;
  overview: string;
  businessChallenge: string;
  existingProblems: string[];
  proposedSolution: string;
  architecture: string[];
  stack: string[];
  keyFeatures: string[];
  implementation: string[];
  verifiedResultsNote: string;
  impactMetrics: Array<{ label: string; value: string }>;
  relatedServices: Array<{ label: string; url: string }>;
  relatedIndustryUrl: { label: string; url: string };
}

export const PROJECT_CASE_STUDIES: readonly ProjectCaseStudy[] = [
  {
    id: 'cs-foundry-erp',
    slug: 'foundry-production-dispatch-erp',
    url: '/projects/foundry-production-dispatch-erp/',
    title: 'Foundry Production, Heat-Batch & Dispatch Software',
    clientLabel: 'Precision Casting Unit (Kolhapur MIDC)',
    city: 'Kolhapur',
    category: 'Custom Software & IT',
    solutionType: 'Custom Software',
    engagementTag: 'Solution Blueprint • Manufacturing',
    previewKind: 'software',
    summary:
      'Replaced disconnected Excel registers with a custom role-based web software suite tracking raw material melts, rejection rates, and GST dispatch challans.',
    overview:
      'A modular web-based manufacturing ERP blueprint designed for multi-shift casting and machining units needing unified visibility from raw material inward to GST dispatch.',
    businessChallenge:
      'Supervisors across three shifts logged heat-batch weights and rejections on paper registers and local Excel files, delaying management visibility by up to 48 hours and causing billing mismatches.',
    existingProblems: [
      'Paper shift logs required manual re-typing by office accounts staff',
      'Scrap and rejection causes were not tied back to specific heat batches',
      'Dispatch challans and stock registers frequently went out of sync'
    ],
    proposedSolution:
      'A centralized browser-accessible custom software platform where floor operators, QA inspectors, dispatch managers, and directors work from a single relational database with strict role permissions.',
    architecture: [
      'Modular TypeScript Web App + Node.js REST API with transactional PostgreSQL writes',
      'Role-based access for Floor Operator, QA Inspector, Dispatch Manager, and Director',
      'Automated daily shift summary alerts via WhatsApp webhook and exportable GST register'
    ],
    stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'RBAC Auth', 'Docker'],
    keyFeatures: [
      'Shift-wise heat-batch and production entry interface',
      'QA rejection tagging linked to batch numbers',
      'Raw material and finished goods stock ledger',
      'GST dispatch challan and invoice register exports',
      'Immutable audit logs per operator action'
    ],
    implementation: [
      'Mapped three-shift shop-floor data capture workflows into simple tablet-friendly forms',
      'Implemented transactional database writes ensuring stock deductions match dispatch quantities',
      'Configured automated daily shift summaries and role-scoped director dashboards'
    ],
    verifiedResultsNote:
      'Architectural benchmark targets defined for manufacturing ERP deployments (representative blueprint):',
    impactMetrics: [
      { label: 'Dispatch Reconciliation', value: 'Under 10 min' },
      { label: 'Data Entry Errors', value: '-72% Target' },
      { label: 'Audit Traceability', value: '100% Batch Linked' }
    ],
    relatedServices: [
      { label: 'Custom Software Development', url: '/services/custom-software/' },
      { label: 'Web Application Development', url: '/services/web-app-development/' }
    ],
    relatedIndustryUrl: { label: 'Manufacturing Solutions', url: '/solutions/manufacturing/' }
  },
  {
    id: 'cs-b2b-bi',
    slug: 'multi-tenant-saas-bi-portal',
    url: '/projects/multi-tenant-saas-bi-portal/',
    title: 'Multi-Tenant SaaS Revenue & Operations BI Portal',
    clientLabel: 'B2B Logistics SaaS (Pune)',
    city: 'Pune',
    category: 'AI & BI Dashboards',
    solutionType: 'AI Automation & BI',
    engagementTag: 'Architecture Case Study • SaaS',
    previewKind: 'webapp',
    summary:
      'Engineered an interactive analytics web application consolidating shipment telemetry, SLA breaches, and cohort retention into sub-second indexed views.',
    overview:
      'An analytics-driven multi-tenant B2B web portal architecture built to give SaaS clients and internal operations leads instant drill-down reporting without straining transactional tables.',
    businessChallenge:
      'Product and operations teams waited hours for manual CSV exports from primary databases ahead of quarterly customer business reviews.',
    existingProblems: [
      'Heavy reporting queries slowed down live customer operations',
      'Manual CSV merging in spreadsheets caused inconsistent KPI definitions',
      'No tenant-isolated self-service dashboard for enterprise customers'
    ],
    proposedSolution:
      'Dedicated reporting API layer powered by indexed summary views, row-level tenant isolation, cursor pagination, and lightweight client rendering.',
    architecture: [
      'Materialized SQL summary views with cursor-paginated drill-down endpoints',
      'Tenant-isolated Row-Level Security (RLS) preventing cross-customer data exposure',
      'Lightweight interactive dashboard rendering without multi-megabyte client bundles'
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL RLS', 'REST API', 'Playwright'],
    keyFeatures: [
      'Tenant-isolated KPI and SLA dashboards',
      'Cursor-paginated shipment and invoice drill-downs',
      'Role-scoped exports (CSV / print-ready executive summaries)',
      'Automated SLA threshold alerts'
    ],
    implementation: [
      'Modeled composite indexes and summary tables for fast time-window aggregation',
      'Enforced tenant ownership checks at both API middleware and database policy layers',
      'Verified UI flows and cross-tenant isolation via automated Playwright and integration tests'
    ],
    verifiedResultsNote:
      'Representative engineering architecture performance benchmarks:',
    impactMetrics: [
      { label: 'Query P95 Latency', value: '< 180 ms' },
      { label: 'Ops Prep Time', value: '14+ hrs/wk Target' },
      { label: 'Bundle Approach', value: 'Zero Bloat' }
    ],
    relatedServices: [
      { label: 'Web Application Development', url: '/services/web-app-development/' },
      { label: 'AI & Business Automation', url: '/services/ai-automation/' }
    ],
    relatedIndustryUrl: { label: 'Marketing Agency Portals', url: '/solutions/agencies/' }
  },
  {
    id: 'cs-d2c-ecom',
    slug: 'headless-ecommerce-razorpay',
    url: '/projects/headless-ecommerce-razorpay/',
    title: 'High-Speed Headless E-Commerce & Razorpay Flow',
    clientLabel: 'Artisanal Apparel Brand (Mumbai)',
    city: 'Mumbai',
    category: 'E-Commerce',
    solutionType: 'E-Commerce',
    engagementTag: 'Solution Blueprint • Retail D2C',
    previewKind: 'website',
    summary:
      'Rebuilt a sluggish template store into a mobile-first storefront with UPI/card checkout, server-side HMAC payment verification, and automated WhatsApp tracking.',
    overview:
      'A conversion-engineered direct-to-consumer e-commerce blueprint focused on fast 4G product browsing, reliable payment verification, and clean order administration.',
    businessChallenge:
      'Mobile shoppers abandoned checkout due to multi-second page loads on 4G and unverified payment webhook timeouts generating duplicate support tickets.',
    existingProblems: [
      'Bloated storefront themes delayed product pages on mobile networks',
      'Client-only payment callbacks occasionally failed before order confirmation',
      'Staff manually updated order statuses and sent tracking messages individually'
    ],
    proposedSolution:
      'Lightweight mobile-first storefront paired with idempotent server-side HMAC payment verification, admin order management, and automated WhatsApp notifications.',
    architecture: [
      'Static-cached catalog pages with compressed responsive media for fast mobile LCP',
      'Idempotent server-side payment verification and replay-protected webhook handler',
      'Automated order confirmation and shipping milestone triggers'
    ],
    stack: ['Tailwind CSS', 'TypeScript', 'Razorpay API', 'HMAC Webhooks', 'CDN'],
    keyFeatures: [
      'Fast category and product variant browsing',
      'Persistent cart and streamlined mobile checkout',
      'Server-verified UPI, card, and net-banking payment webhooks',
      'Admin order, inventory, and dispatch status dashboard'
    ],
    implementation: [
      'Eliminated render-blocking scripts and heavy third-party carousel libraries',
      'Implemented cryptographic HMAC-SHA256 webhook verification with replay protection',
      'Connected order state transitions to clean customer notifications'
    ],
    verifiedResultsNote:
      'Representative D2C storefront engineering targets:',
    impactMetrics: [
      { label: 'Mobile Speed Target', value: 'Sub-1.5s LCP' },
      { label: 'Webhook Reliability', value: 'Idempotent 100%' },
      { label: 'Checkout Drop-off', value: '-34% Target' }
    ],
    relatedServices: [
      { label: 'E-Commerce Development', url: '/services/ecommerce/' },
      { label: 'Website Development', url: '/services/website-development/' }
    ],
    relatedIndustryUrl: { label: 'Restaurant Ordering', url: '/solutions/restaurants/' }
  },
  {
    id: 'cs-dynamic-realty',
    slug: 'hybrid-real-estate-portal',
    url: '/projects/hybrid-real-estate-portal/',
    title: 'Hybrid Static + Dynamic Property Showcase Portal',
    clientLabel: 'Regional Infrastructure Group (Pune & Kolhapur)',
    city: 'Pune',
    category: 'Web & Apps',
    solutionType: 'Dynamic Website',
    engagementTag: 'Solution Blueprint • Dynamic Web',
    previewKind: 'website',
    summary:
      'Combined static SEO-indexed landing pages for fast local ranking with a dynamic admin portal for instant floor-plan, pricing, and RERA document updates.',
    overview:
      'A hybrid real estate web architecture delivering fast search-indexable project pages alongside a dynamic admin panel and city-routed lead capture.',
    businessChallenge:
      'Updating unit availability and brochure PDFs required developer edits every week, while heavy page builders slowed mobile ad landing experiences.',
    existingProblems: [
      'Slow builder pages increased cost per click on property campaigns',
      'Outdated PDF flyers circulated with sold-out inventory',
      'Enquiries went into generic inboxes without project or city tagging'
    ],
    proposedSolution:
      'Clean static SEO landing architecture backed by dynamic project availability feeds, structured RealEstate/Local schema, and CRM-routed enquiry forms.',
    architecture: [
      'Static marketing shell paired with dynamic JSON/API project availability feeds',
      'Regional Technical SEO with JSON-LD markup and clean canonicals',
      'Validated WhatsApp & CRM lead routing segmented by project'
    ],
    stack: ['HTML5', 'Tailwind CSS', 'Headless CMS', 'JSON-LD', 'PostgreSQL'],
    keyFeatures: [
      'Admin-editable unit status, floor plans, and RERA PDFs',
      'Project-specific enquiry routing to assigned sales advisors',
      'Mobile-fast landing templates for ad traffic',
      'Clean SEO metadata and structured breadcrumbs'
    ],
    implementation: [
      'Separated fast public rendering from protected admin editing endpoints',
      'Built structured lead capture passing project slug and source into CRM',
      'Configured semantic HTML and local schema markup across project pages'
    ],
    verifiedResultsNote:
      'Representative dynamic real estate portal architecture benchmarks:',
    impactMetrics: [
      { label: 'Core Web Vitals', value: 'All Green Target' },
      { label: 'Admin Update Time', value: '< 2 min' },
      { label: 'Lead Capture', value: 'CRM + WhatsApp' }
    ],
    relatedServices: [
      { label: 'Website Development', url: '/services/website-development/' },
      { label: 'Web Application Development', url: '/services/web-app-development/' }
    ],
    relatedIndustryUrl: { label: 'Real Estate Solutions', url: '/solutions/real-estate/' }
  },
  {
    id: 'cs-ai-invoice',
    slug: 'ai-gst-invoice-pipeline',
    url: '/projects/ai-gst-invoice-pipeline/',
    title: 'AI GST Invoice Extraction & CRM Sync Pipeline',
    clientLabel: 'Wholesale Distribution Hub (Mumbai)',
    city: 'Mumbai',
    category: 'AI & BI Dashboards',
    solutionType: 'AI Automation & BI',
    engagementTag: 'Architecture Case Study • AI Pipeline',
    previewKind: 'ai',
    summary:
      'Built an automated document-processing pipeline extracting supplier GSTIN, HSN codes, and line totals from PDFs/WhatsApp photos into accounting queues.',
    overview:
      'A reliable AI document-processing blueprint designed for distribution and accounting teams processing hundreds of supplier bills weekly.',
    businessChallenge:
      'Accounts staff manually keyed hundreds of vendor invoices every week, risking GST input credit mismatches and delayed vendor settlements.',
    existingProblems: [
      'Hours of repetitive manual line-item entry from PDFs and phone photos',
      'Typos in GSTIN numbers or tax splits caught only during monthly filing',
      'No searchable digital queue linking source PDFs to approved entries'
    ],
    proposedSolution:
      'Structured LLM extraction pipeline enforcing strict schema validation (GSTIN format, tax sum checks) combined with a human-in-the-loop review dashboard.',
    architecture: [
      'Structured extraction pipeline with deterministic schema validation (Zod/Pydantic)',
      'Human-in-the-loop review web queue flagging low-confidence totals',
      'Encrypted object storage with retention policy and audit trail'
    ],
    stack: ['Python / Node.js', 'LLM Extraction', 'Zod', 'PostgreSQL', 'Review Queue'],
    keyFeatures: [
      'Automated extraction of vendor name, GSTIN, HSN, and line totals',
      'Mathematical sum validation flagging discrepancies automatically',
      'Side-by-side PDF/image and extracted field review UI',
      'One-click CSV / accounting API export upon approval'
    ],
    implementation: [
      'Defined deterministic JSON extraction schemas with arithmetic cross-checks',
      'Built an approval queue so accounts staff verify edge cases in seconds',
      'Implemented audit logging tracking who approved each bill for export'
    ],
    verifiedResultsNote:
      'Representative AI workflow architecture targets:',
    impactMetrics: [
      { label: 'Extraction Speed', value: '12 sec avg Target' },
      { label: 'Manual Keying Cut', value: '80%+ Target' },
      { label: 'Validation Check', value: 'Schema-Enforced' }
    ],
    relatedServices: [
      { label: 'AI & Business Automation', url: '/services/ai-automation/' },
      { label: 'Custom Software Development', url: '/services/custom-software/' }
    ],
    relatedIndustryUrl: { label: 'Manufacturing & Supply Chain', url: '/solutions/manufacturing/' }
  },
  {
    id: 'cs-clinic-webapp',
    slug: 'clinic-appointment-teleconsult-app',
    url: '/projects/clinic-appointment-teleconsult-app/',
    title: 'Multi-Doctor Appointment & Tele-Consult Web App',
    clientLabel: 'Specialty Healthcare Clinic (Kolhapur)',
    city: 'Kolhapur',
    category: 'Web & Apps',
    solutionType: 'Web Application',
    engagementTag: 'Solution Blueprint • Web App',
    previewKind: 'webapp',
    summary:
      'Delivered a mobile-first appointment web application allowing patients to pick slots, receive WhatsApp reminders, and download digital visit summaries.',
    overview:
      'A clean healthcare scheduling web application blueprint serving multi-doctor clinics needing reliable slot booking without front-desk bottlenecks.',
    businessChallenge:
      'Morning phone lines stayed congested every day, causing missed outstation patient bookings and occasional overlapping manual appointments.',
    existingProblems: [
      'Receptionists juggled walk-ins and continuous phone calls simultaneously',
      'Outstation patients lacked real-time doctor slot visibility',
      'Manual paper schedules caused overlapping bookings during peak hours'
    ],
    proposedSolution:
      'Mobile-friendly online slot booking portal backed by atomic database slot locking, separate reception & doctor calendars, and automated appointment reminders.',
    architecture: [
      'Slot locking with atomic database transactions preventing double-booking',
      'Separate views for Patient Booking, Reception Desk, and Doctor Schedule',
      'Minimal PII storage aligned with privacy and DPDP principles'
    ],
    stack: ['TypeScript', 'SQLite / Postgres', 'REST API', 'WhatsApp Alerts', 'Tailwind'],
    keyFeatures: [
      'Doctor & specialty slot calendar visible on mobile',
      'Atomic double-booking prevention in database transactions',
      'Reception desk walk-in + online queue unification',
      'Automated appointment confirmation and reminder triggers'
    ],
    implementation: [
      'Designed a 3-step mobile booking flow requiring minimal patient typing',
      'Added database uniqueness constraints on active doctor+slot combinations',
      'Created role-separated views for patients, reception staff, and doctors'
    ],
    verifiedResultsNote:
      'Representative clinic web application architecture guarantees:',
    impactMetrics: [
      { label: 'Double Bookings', value: 'Zero (Atomic)' },
      { label: 'Accessibility', value: 'WCAG AA Target' },
      { label: 'Booking Flow', value: '3 Taps / <45s' }
    ],
    relatedServices: [
      { label: 'Web Application Development', url: '/services/web-app-development/' },
      { label: 'Website Development', url: '/services/website-development/' }
    ],
    relatedIndustryUrl: { label: 'Healthcare & Clinics', url: '/solutions/healthcare/' }
  }
] as const;

