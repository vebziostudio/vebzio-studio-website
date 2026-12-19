import type { IndustryType, SolutionType } from '../shared/validation.js';

export interface IndustryOverviewCard {
  id: string;
  slug: string;
  url: string;
  icon: string;
  name: string;
  industryValue: IndustryType;
  commonChallenges: string;
  digitalProblems: string;
  proposedSolution: string;
  softwareFeatures: string[];
  operationalBenefits: string;
  solutionType: SolutionType;
}

export interface IndustryLandingPage {
  slug: string;
  url: string;
  title: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  heroSummary: string;
  answerFirstSummary: string;
  commonChallenges: string[];
  digitalProblems: string[];
  proposedSolutions: Array<{ title: string; detail: string }>;
  softwareFeatures: string[];
  operationalBenefits: string[];
  recommendedServices: Array<{ label: string; url: string }>;
  relatedProjectSlug: string;
  faqs: Array<{ question: string; answer: string }>;
  industryValue: IndustryType;
  solutionType: SolutionType;
}

export const HOMEPAGE_INDUSTRIES: readonly IndustryOverviewCard[] = [
  {
    id: 'real-estate',
    slug: 'real-estate',
    url: '/solutions/real-estate/',
    icon: 'building-2',
    name: 'Real Estate',
    industryValue: 'Real Estate',
    commonChallenges: 'High ad spend wasted on slow follow-ups and lost broker enquiry logs.',
    digitalProblems: 'Static PDF brochures, outdated unit availability, and scattered WhatsApp leads.',
    proposedSolution: 'Interactive property portal + lead capture CRM with automated site-visit routing.',
    softwareFeatures: ['Property listing management', 'Lead management', 'Enquiry automation', 'Agent CRM'],
    operationalBenefits: 'Faster buyer response times, accurate unit availability, and organized broker pipelines.',
    solutionType: 'Web Application'
  },
  {
    id: 'healthcare',
    slug: 'healthcare',
    url: '/solutions/healthcare/',
    icon: 'heart-pulse',
    name: 'Healthcare & Clinics',
    industryValue: 'Healthcare & Clinics',
    commonChallenges: 'Congested front-desk phone lines and double-booked consultation slots.',
    digitalProblems: 'No online slot booking, manual appointment registers, and missed follow-ups.',
    proposedSolution: 'Mobile-friendly appointment portal + patient enquiry & clinic administration dashboard.',
    softwareFeatures: ['Appointment booking', 'Patient enquiry management', 'Clinic admin', 'Schedule reports'],
    operationalBenefits: 'Reduced phone congestion, clearer doctor schedules, and smoother patient check-ins.',
    solutionType: 'Web Application'
  },
  {
    id: 'restaurants',
    slug: 'restaurants',
    url: '/solutions/restaurants/',
    icon: 'utensils',
    name: 'Restaurants & Hospitality',
    industryValue: 'Restaurants & Hospitality',
    commonChallenges: 'Heavy aggregator commissions eating margins and unorganized table bookings.',
    digitalProblems: 'Outdated image menus on PDFs, no direct ordering flow, and weak local search presence.',
    proposedSolution: 'Direct ordering & table reservation website paired with live menu & order dashboard.',
    softwareFeatures: ['Online ordering', 'Table reservations', 'Menu management', 'Order management'],
    operationalBenefits: 'Direct margin-friendly customer orders, instant menu updates, and organized reservations.',
    solutionType: 'E-Commerce'
  },
  {
    id: 'manufacturing',
    slug: 'manufacturing',
    url: '/solutions/manufacturing/',
    icon: 'factory',
    name: 'Manufacturing',
    industryValue: 'Manufacturing',
    commonChallenges: 'Delayed visibility into shift production, rejections, and dispatch billing errors.',
    digitalProblems: 'Paper floor logs and disconnected Excel sheets across production, QA, and accounts.',
    proposedSolution: 'Custom production, inventory, and GST dispatch software with role-based dashboards.',
    softwareFeatures: ['Inventory management', 'Production tracking', 'Shift reporting', 'Business dashboards'],
    operationalBenefits: 'Accurate batch traceability, faster dispatch reconciliation, and fewer entry errors.',
    solutionType: 'Custom Software'
  },
  {
    id: 'education',
    slug: 'education',
    url: '/solutions/education/',
    icon: 'graduation-cap',
    name: 'Educational Institutes',
    industryValue: 'Educational Institutes',
    commonChallenges: 'Manual admission tracking, fee follow-ups, and scattered student records.',
    digitalProblems: 'Brochure-only websites with no student portal, admission workflow, or fee receipts.',
    proposedSolution: 'Admission & student management web app with fee tracking and resource portals.',
    softwareFeatures: ['Student management', 'Admission tracking', 'Fee tracking', 'Learning portals'],
    operationalBenefits: 'Transparent fee records, faster admission processing, and structured student access.',
    solutionType: 'Web Application'
  },
  {
    id: 'fitness',
    slug: 'fitness',
    url: '/solutions/fitness/',
    icon: 'dumbbell',
    name: 'Gyms & Fitness',
    industryValue: 'Gyms & Fitness',
    commonChallenges: 'Missed membership renewals and manual attendance or trainer scheduling.',
    digitalProblems: 'No member self-service portal, forgotten expiry reminders, and Excel subscription logs.',
    proposedSolution: 'Fitness website + membership, attendance, renewal, and workout management app.',
    softwareFeatures: ['Membership management', 'Attendance logs', 'Subscription tracking', 'Workout plans'],
    operationalBenefits: 'Predictable renewal reminders, organized trainer batches, and improved retention.',
    solutionType: 'Web Application'
  },
  {
    id: 'agencies',
    slug: 'agencies',
    url: '/solutions/agencies/',
    icon: 'megaphone',
    name: 'Marketing Agencies',
    industryValue: 'Marketing Agencies',
    commonChallenges: 'Manual weekly client reporting and inconsistent campaign landing page quality.',
    digitalProblems: 'Slow template pages hurting ad conversion rates and scattered client approval threads.',
    proposedSolution: 'Dedicated campaign landing systems, automated client KPI portals, and lead routing.',
    softwareFeatures: ['Campaign landing pages', 'Client reporting portals', 'Lead webhooks', 'White-label dev'],
    operationalBenefits: 'Higher ad-landing speeds, automated reporting hours saved, and reliable tech execution.',
    solutionType: 'AI Automation & BI'
  },
  {
    id: 'professional-services',
    slug: 'professional-services',
    url: '/services/website-development/',
    icon: 'briefcase',
    name: 'Professional Service Businesses',
    industryValue: 'Professional Services',
    commonChallenges: 'Prospects comparing advisors, CAs, legal firms, and consultants online before calling.',
    digitalProblems: 'Generic or missing websites without consultation booking, clear scope, or trust signals.',
    proposedSolution: 'Authority service website + consultation intake form and document/appointment portal.',
    softwareFeatures: ['Service architecture pages', 'Consultation booking', 'Client intake forms', 'Local SEO schema'],
    operationalBenefits: 'Better-qualified consultation enquiries and stronger professional credibility.',
    solutionType: 'Website Development'
  }
];

export const INDUSTRY_LANDING_PAGES: readonly IndustryLandingPage[] = [
  {
    slug: 'real-estate',
    url: '/solutions/real-estate/',
    title: 'Real Estate Website, Property Portal & CRM Development — Vebzio Studio',
    metaDescription:
      'Custom real estate websites, property listing portals, lead automation, and broker CRM software in India by Vebzio Studio.',
    h1: 'Real Estate Websites, Property Portals & Lead Management CRM',
    eyebrow: 'INDUSTRY SOLUTION • REAL ESTATE',
    heroSummary:
      'Help homebuyers and commercial investors browse live unit availability cleanly on mobile while routing every enquiry straight into your sales pipeline.',
    answerFirstSummary:
      'Real estate solutions from Vebzio Studio combine fast SEO-indexed project showcase websites with property listing management, automated WhatsApp enquiry capture, and broker CRM pipelines.',
    commonChallenges: [
      'Property enquiries arrive across portals, WhatsApp, and phone calls without centralized tracking',
      'Outdated PDF brochures circulate with sold units still shown as available',
      'Site visits and broker follow-ups slip through the cracks during peak launches'
    ],
    digitalProblems: [
      'Heavy builder websites fail mobile speed checks on 4G networks',
      'Project details and RERA documents require developer help for simple edits',
      'No automated tagging between project interest, budget, and assigned sales agent'
    ],
    proposedSolutions: [
      {
        title: 'Dynamic Property Showcase Portal',
        detail:
          'Fast project pages with floor plans, location highlights, RERA specs, and admin-editable unit status.'
      },
      {
        title: 'Property Lead Management & CRM',
        detail:
          'Track enquiries from initial click through site visit, negotiation, and booking inside one structured dashboard.'
      },
      {
        title: 'Instant WhatsApp & Agent Notification Flow',
        detail:
          'Automatically send project brochures and notify the assigned sales representative within seconds of enquiry submission.'
      }
    ],
    softwareFeatures: [
      'Property listing management (projects, configurations, pricing, status)',
      'Lead management and stage tracking',
      'Property enquiry & brochure automation',
      'Agent assignment and follow-up reminders',
      'Regional Technical SEO with RealEstate/Local schema'
    ],
    operationalBenefits: [
      'Eliminates outdated availability confusion for buyers and channel partners',
      'Reduces lead leakage across ad campaigns and portal referrals',
      'Gives directors clear visibility into project-wise conversion pipelines'
    ],
    recommendedServices: [
      { label: 'Website Development', url: '/services/website-development/' },
      { label: 'Web Application Development', url: '/services/web-app-development/' },
      { label: 'AI & Lead Automation', url: '/services/ai-automation/' }
    ],
    relatedProjectSlug: 'hybrid-real-estate-portal',
    faqs: [
      {
        question: 'Can our staff update unit availability and brochure PDFs without a developer?',
        answer:
          'Yes. Dynamic portals and web applications include an admin panel where authorized staff can update availability, pricing notes, and project PDFs in minutes.'
      },
      {
        question: 'Can enquiries from Meta or Google Ads route into the same CRM?',
        answer:
          'Yes. Landing pages and webhook endpoints can capture campaign UTM parameters and route leads directly into your CRM dashboard and WhatsApp alerts.'
      }
    ],
    industryValue: 'Real Estate',
    solutionType: 'Web Application'
  },
  {
    slug: 'healthcare',
    url: '/solutions/healthcare/',
    title: 'Healthcare & Clinic Website, Booking & Patient Portal Development — Vebzio Studio',
    metaDescription:
      'Clinic websites, multi-doctor appointment booking apps, patient enquiry management, and clinic administration software by Vebzio Studio.',
    h1: 'Healthcare & Clinic Appointment Portals & Patient Management Systems',
    eyebrow: 'INDUSTRY SOLUTION • HEALTHCARE & CLINICS',
    heroSummary:
      'Make it effortless for patients to find specialist timings, book confirmed appointment slots online, and receive reminders without overloading your front desk.',
    answerFirstSummary:
      'Vebzio Studio builds mobile-first clinic websites, atomic slot-locking appointment booking web apps, patient enquiry portals, and clinic administration dashboards.',
    commonChallenges: [
      'Morning phone queues delay urgent appointments and frustrate outstation patients',
      'Manual paper or spreadsheet booking causes overlapping doctor slots',
      'No centralized daily schedule view across multiple specialists or branches'
    ],
    digitalProblems: [
      'Outdated clinic listings without clear doctor specializations or timings',
      'Contact forms that lack slot selection or automated appointment confirmations',
      'Excessive personal health details exposed in unsecured chat threads'
    ],
    proposedSolutions: [
      {
        title: 'Multi-Doctor Appointment Booking App',
        detail:
          'Patients select doctor, date, and available time slot online with atomic slot locking preventing double bookings.'
      },
      {
        title: 'Reception & Doctor Schedule Views',
        detail:
          'Separate role-scoped views for reception check-ins, walk-ins, cancellations, and doctor daily calendars.'
      },
      {
        title: 'Patient Enquiry & Follow-Up Alerts',
        detail:
          'Automated confirmation messages and reminder workflows minimizing no-shows.'
      }
    ],
    softwareFeatures: [
      'Appointment booking with slot conflict prevention',
      'Patient enquiry management and intake routing',
      'Clinic administration & multi-doctor schedules',
      'Minimal PII storage aligned with privacy best practices',
      'Daily visit & department summary reporting'
    ],
    operationalBenefits: [
      'Reduces front-desk phone load during peak clinic hours',
      'Prevents double-booked consultation slots',
      'Improves patient experience from initial search to visit completion'
    ],
    recommendedServices: [
      { label: 'Web Application Development', url: '/services/web-app-development/' },
      { label: 'Website Development', url: '/services/website-development/' }
    ],
    relatedProjectSlug: 'clinic-appointment-teleconsult-app',
    faqs: [
      {
        question: 'How do you prevent two patients from booking the same slot simultaneously?',
        answer:
          'Our booking backend uses transactional slot-locking checks in the database so a slot can only be confirmed once.'
      },
      {
        question: 'Can walk-in patients still be added by reception staff?',
        answer:
          'Yes. Reception staff have a dedicated admin view to add walk-in bookings alongside online patient reservations.'
      }
    ],
    industryValue: 'Healthcare & Clinics',
    solutionType: 'Web Application'
  },
  {
    slug: 'restaurants',
    url: '/solutions/restaurants/',
    title: 'Restaurant Website, Direct Online Ordering & Table Booking Systems — Vebzio Studio',
    metaDescription:
      'Custom restaurant websites, online food ordering systems, table reservation portals, and menu management dashboards by Vebzio Studio.',
    h1: 'Restaurant Websites, Direct Ordering & Table Reservation Systems',
    eyebrow: 'INDUSTRY SOLUTION • RESTAURANTS & HOSPITALITY',
    heroSummary:
      'Drive commission-free direct takeout orders, let guests reserve tables in seconds, and keep menus and seasonal specials up to date from your phone.',
    answerFirstSummary:
      'Vebzio Studio delivers mobile-fast restaurant websites, online ordering storefronts with payment integration, table reservation workflows, and live menu management dashboards.',
    commonChallenges: [
      'Third-party delivery aggregators take steep per-order commissions on repeat customers',
      'Weekend table reservations managed over scattered calls result in wait-list confusion',
      'Printing or re-uploading static PDF menus every time prices or dishes change'
    ],
    digitalProblems: [
      'Unreadable zoomed PDF menus on mobile browsers',
      'Zero direct online checkout or reservation form on the restaurant website',
      'Weak local visibility for dine-in, catering, and takeaway searches'
    ],
    proposedSolutions: [
      {
        title: 'Direct Online Ordering Storefront',
        detail:
          'Clean categorized menu, cart, delivery/pickup selection, and integrated UPI/card payment gateway.'
      },
      {
        title: 'Table Reservation & Catering Enquiry Flow',
        detail:
          'Instant booking request forms for dine-in groups, private dining, and bulk event catering.'
      },
      {
        title: 'Live Menu & Order Management Panel',
        detail:
          'Toggle out-of-stock dishes, adjust prices, and manage incoming orders from one staff dashboard.'
      }
    ],
    softwareFeatures: [
      'Online ordering cart and verified checkout',
      'Table reservation requests and slot tracking',
      'Dynamic menu and category management',
      'Order status tracking dashboard',
      'Local schema markup and Google Maps / WhatsApp integration'
    ],
    operationalBenefits: [
      'Retains direct customer relationships and saves aggregator commission on repeat orders',
      'Makes mobile menu browsing effortless',
      'Streamlines weekend dining and catering enquiries'
    ],
    recommendedServices: [
      { label: 'E-Commerce Development', url: '/services/ecommerce/' },
      { label: 'Website Development', url: '/services/website-development/' }
    ],
    relatedProjectSlug: 'headless-ecommerce-razorpay',
    faqs: [
      {
        question: 'Can we mark an item out of stock during busy service hours?',
        answer:
          'Yes. Authorized staff can toggle menu item availability immediately from the admin dashboard.'
      },
      {
        question: 'Can customers pay online via UPI or cards for direct orders?',
        answer:
          'Yes. We integrate verified payment gateways supporting UPI, cards, and net banking.'
      }
    ],
    industryValue: 'Restaurants & Hospitality',
    solutionType: 'E-Commerce'
  },
  {
    slug: 'manufacturing',
    url: '/solutions/manufacturing/',
    title: 'Manufacturing ERP, Inventory, Production & Dispatch Software — Vebzio Studio',
    metaDescription:
      'Custom software for manufacturing units in India: inventory management, shift production tracking, QA logs, GST billing, and dispatch dashboards by Vebzio Studio.',
    h1: 'Custom Manufacturing Software for Inventory, Production & Dispatch Control',
    eyebrow: 'INDUSTRY SOLUTION • MANUFACTURING',
    heroSummary:
      'Replace fragmented shift registers and error-prone Excel sheets with a custom software system linking raw material stock, production batches, QA checks, and GST dispatch.',
    answerFirstSummary:
      'Manufacturing software from Vebzio Studio unifies raw material inventory, shift production tracking, rejection logs, GST billing, and management KPI dashboards in one role-scoped web platform.',
    commonChallenges: [
      'Shift supervisors log heat batches, counts, and rejections on paper registers',
      'Inventory discrepancies stall production or cause over-ordering of raw materials',
      'Dispatch billing and reconciliation take hours of manual cross-checking'
    ],
    digitalProblems: [
      'Generic accounting tools cannot track shop-floor batch yields or stage rejections',
      'Multiple Excel versions create conflicting stock figures across shifts',
      'Zero real-time management dashboard for plant output and pending orders'
    ],
    proposedSolutions: [
      {
        title: 'Production & Batch Traceability Module',
        detail:
          'Shift operators and QA inspectors record production counts, scrap/rejection reasons, and batch weights in structured forms.'
      },
      {
        title: 'Raw Material & Finished Goods Inventory',
        detail:
          'Automatic stock updates from purchase inward through production consumption and customer dispatch.'
      },
      {
        title: 'GST Billing, Dispatch & Executive Dashboards',
        detail:
          'Generate dispatch challans/invoices and view plant output, rejection percentages, and pending orders in real time.'
      }
    ],
    softwareFeatures: [
      'Inventory management (raw materials, WIP, finished goods)',
      'Shift production and rejection tracking',
      'Role-based access (Operator, QA, Dispatch, Director)',
      'Billing, dispatch registers, and audit trails',
      'Automated daily shift summary alerts and BI dashboards'
    ],
    operationalBenefits: [
      'Real-time visibility into plant output and rejection trends',
      'Faster dispatch billing and reconciliation',
      'Zero duplicate data entry across production and accounts'
    ],
    recommendedServices: [
      { label: 'Custom Software Development', url: '/services/custom-software/' },
      { label: 'Web Application Development', url: '/services/web-app-development/' }
    ],
    relatedProjectSlug: 'foundry-production-dispatch-erp',
    faqs: [
      {
        question: 'Can floor supervisors use the system on tablets or shop-floor PCs?',
        answer:
          'Yes. Because it runs as a responsive browser-based web software platform, authorized staff can enter shift logs from tablets, laptops, or shop-floor terminals.'
      },
      {
        question: 'Can it export registers to Excel/CSV or integrate with billing?',
        answer:
          'Yes. Custom software includes clean CSV/PDF exports and optional API hooks for external accounting systems.'
      }
    ],
    industryValue: 'Manufacturing',
    solutionType: 'Custom Software'
  },
  {
    slug: 'education',
    url: '/solutions/education/',
    title: 'Educational Institute Website, Admission & Student Management Systems — Vebzio Studio',
    metaDescription:
      'Websites and management portals for schools, colleges, and coaching institutes: admission tracking, student records, fee management, and learning portals by Vebzio Studio.',
    h1: 'Digital Platforms for Educational Institutes, Admissions & Student Management',
    eyebrow: 'INDUSTRY SOLUTION • EDUCATIONAL INSTITUTES',
    heroSummary:
      'Simplify student enquiries, online admissions, fee tracking, and course communication while giving parents and students a trustworthy digital portal.',
    answerFirstSummary:
      'Educational solutions from Vebzio Studio combine high-trust institute websites with admission tracking, student record management, fee/receipt logs, and role-scoped learning or notice portals.',
    commonChallenges: [
      'Admission seasons overwhelm administrative staff with unorganized enquiry calls and paper forms',
      'Fee installment tracking and receipt follow-ups require tedious manual register checks',
      'Students and parents lack a central place for schedules, notices, and study resources'
    ],
    digitalProblems: [
      'Static brochure sites without online admission enquiry routing',
      'Scattered spreadsheets for batch enrollments and fee due dates',
      'No student/parent login portal for announcements or materials'
    ],
    proposedSolutions: [
      {
        title: 'Admission Enquiry & Enrollment Workflow',
        detail:
          'Capture prospective student leads by course/batch, track counselling status, and convert accepted applicants into enrolled student records.'
      },
      {
        title: 'Student & Fee Tracking Dashboard',
        detail:
          'Structured batch rosters, payment installment schedules, receipt generation, and pending-dues visibility.'
      },
      {
        title: 'Student & Faculty Resource Portal',
        detail:
          'Role-scoped login portal for timetables, downloadable notes/assignments, and official announcements.'
      }
    ],
    softwareFeatures: [
      'Student profile and batch management',
      'Online admission enquiry and status pipeline',
      'Fee tracking, receipts, and installment alerts',
      'Role-scoped learning & notice portal',
      'Admin analytics across admissions and collections'
    ],
    operationalBenefits: [
      'Saves administrative hours during peak admission cycles',
      'Improves transparency on fee collections and pending installments',
      'Modernizes communication with students and parents'
    ],
    recommendedServices: [
      { label: 'Web Application Development', url: '/services/web-app-development/' },
      { label: 'Custom Software Development', url: '/services/custom-software/' },
      { label: 'Website Development', url: '/services/website-development/' }
    ],
    relatedProjectSlug: 'multi-tenant-saas-bi-portal',
    faqs: [
      {
        question: 'Can different staff members have separate permissions for admissions and fees?',
        answer:
          'Yes. Role-based access control lets counsellors manage admission enquiries while finance staff handle fee tracking and receipts.'
      },
      {
        question: 'Can we start with an institute website and add the student portal later?',
        answer:
          'Yes. Our phased approach lets you launch your website first and layer in admission and student portal modules as needed.'
      }
    ],
    industryValue: 'Educational Institutes',
    solutionType: 'Web Application'
  },
  {
    slug: 'fitness',
    url: '/solutions/fitness/',
    title: 'Gym & Fitness Studio Website, Membership & Attendance Software — Vebzio Studio',
    metaDescription:
      'Custom websites and management web apps for gyms and fitness studios: membership plans, attendance logs, subscription renewals, and workout tracking by Vebzio Studio.',
    h1: 'Gym & Fitness Platforms for Memberships, Attendance & Renewal Automation',
    eyebrow: 'INDUSTRY SOLUTION • GYMS & FITNESS',
    heroSummary:
      'Convert local fitness searches into trial bookings and eliminate missed membership renewals with structured attendance, subscription, and workout management.',
    answerFirstSummary:
      'Vebzio Studio builds conversion-focused gym websites alongside web applications for membership management, daily attendance logging, subscription expiry alerts, and trainer workout plans.',
    commonChallenges: [
      'Expired memberships go unnoticed when tracked in paper registers',
      'Trial walk-in leads from local ads are not systematically followed up',
      'Trainers lack a clean digital space to assign member workout or diet schedules'
    ],
    digitalProblems: [
      'Social-media-only presence without clear plan pricing or trial booking forms',
      'Manual spreadsheets failing to flag upcoming monthly/quarterly renewals',
      'Zero member login portal for plan status or attendance history'
    ],
    proposedSolutions: [
      {
        title: 'Local Lead & Trial Booking Website',
        detail:
          'Showcase equipment, trainer profiles, transformation programs, and instant WhatsApp trial booking.'
      },
      {
        title: 'Membership & Subscription Dashboard',
        detail:
          'Track active, expiring, and paused plans with automated renewal reminders.'
      },
      {
        title: 'Attendance & Workout Management Portal',
        detail:
          'Fast check-in attendance logs and trainer-assigned workout routines accessible on member smartphones.'
      }
    ],
    softwareFeatures: [
      'Membership plan and renewal management',
      'Daily attendance logging and check-in history',
      'Automated subscription expiry notifications',
      'Workout and trainer schedule assignment',
      'Trial lead pipeline and conversion reports'
    ],
    operationalBenefits: [
      'Captures more trial bookings from local search and social campaigns',
      'Prevents revenue leakage from overdue renewals',
      'Delivers a professional digital member experience'
    ],
    recommendedServices: [
      { label: 'Web Application Development', url: '/services/web-app-development/' },
      { label: 'Website Development', url: '/services/website-development/' }
    ],
    relatedProjectSlug: 'clinic-appointment-teleconsult-app',
    faqs: [
      {
        question: 'Can we manage multiple branches or trainer roles inside one dashboard?',
        answer:
          'Yes. Multi-role access supports owner overview, front-desk check-ins, trainer schedules, and member views.'
      },
      {
        question: 'Can automated WhatsApp/email reminders alert members before plan expiry?',
        answer:
          'Yes. Automated notifications can trigger ahead of subscription renewal dates.'
      }
    ],
    industryValue: 'Gyms & Fitness',
    solutionType: 'Web Application'
  },
  {
    slug: 'agencies',
    url: '/solutions/agencies/',
    title: 'Technical Engineering Partner for Marketing Agencies — Vebzio Studio',
    metaDescription:
      'Reliable web development, landing page engineering, client analytics portals, and workflow automation for marketing agencies in India by Vebzio Studio.',
    h1: 'Dedicated Web, App & Automation Engineering for Marketing Agencies',
    eyebrow: 'INDUSTRY SOLUTION • MARKETING AGENCIES',
    heroSummary:
      'Scale your agency’s delivery capacity without hiring full-time engineering overhead. We build high-speed campaign landing pages, client portals, CRM webhooks, and automated reporting dashboards.',
    answerFirstSummary:
      'Vebzio Studio partners with marketing agencies to deliver fast-loading campaign websites, lead-capture webhook pipelines, custom client reporting portals, and AI workflow automation on reliable milestone timelines.',
    commonChallenges: [
      'Slow freelance developers delay campaign launches and miss ad go-live dates',
      'Heavy page builders hurt ad Quality Scores and mobile conversion rates',
      'Account managers spend Fridays manually assembling client KPI spreadsheets'
    ],
    digitalProblems: [
      'Broken UTM tracking and unvalidated enquiry forms losing paid campaign attribution',
      'Disconnected ad leads sitting in spreadsheets instead of syncing to client CRMs',
      'No centralized client portal for approvals and campaign performance'
    ],
    proposedSolutions: [
      {
        title: 'High-Speed Campaign Landing Pages & Websites',
        detail:
          'Clean, conversion-focused landing builds with GTM/GA4 conversion events and fast mobile rendering.'
      },
      {
        title: 'Lead Capture & CRM Webhook Automation',
        detail:
          'Automatically pass form submissions with UTM source tracking into client CRMs, sheets, and WhatsApp alerts.'
      },
      {
        title: 'Client Reporting & Portal Systems',
        detail:
          'Consolidate campaign metrics, deliverables, and lead logs into branded client-facing dashboards.'
      }
    ],
    softwareFeatures: [
      'Clean responsive landing pages and corporate builds',
      'GTM / GA4 event tracking and UTM attribution capture',
      'REST webhook bridges to CRMs and messaging tools',
      'Interactive analytics & reporting dashboards',
      'Reliable code quality, security, and technical SEO hygiene'
    ],
    operationalBenefits: [
      'Protects agency margins with predictable fixed-scope milestone pricing',
      'Improves client campaign ROI through faster landing pages and clean lead routing',
      'Frees account teams from repetitive weekly reporting tasks'
    ],
    recommendedServices: [
      { label: 'Website Development', url: '/services/website-development/' },
      { label: 'AI & Business Automation', url: '/services/ai-automation/' },
      { label: 'Web Application Development', url: '/services/web-app-development/' }
    ],
    relatedProjectSlug: 'multi-tenant-saas-bi-portal',
    faqs: [
      {
        question: 'Do you work under NDA as a technical development partner for agencies?',
        answer:
          'Yes. Confidentiality and mutual NDA protection are available before sharing client project documentation.'
      },
      {
        question: 'Can you deliver clean landing pages quickly for paid ad campaigns?',
        answer:
          'Yes. Our Starter and Business Website scopes are structured for rapid, clean delivery with analytics and form tracking pre-wired.'
      }
    ],
    industryValue: 'Marketing Agencies',
    solutionType: 'AI Automation & BI'
  }
] as const;

