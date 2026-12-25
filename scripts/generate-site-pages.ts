import fs from 'node:fs';
import path from 'node:path';
import { renderProductPreview } from '../src/components/visualPreviews.js';
import { INDUSTRY_LANDING_PAGES, type IndustryLandingPage } from '../src/data/industriesData.js';
import { INSIGHT_ARTICLES, type InsightArticle } from '../src/data/insightsData.js';
import { PROJECT_CASE_STUDIES, type ProjectCaseStudy } from '../src/data/projectsData.js';
import { CORE_SERVICES, SERVICE_LANDING_PAGES, type ServiceLandingPage } from '../src/data/servicesData.js';
import { DELIVERY_PROCESS, FAQ_ITEMS, STUDIO_CONTACT, WHY_CHOOSE_VEBZIO } from '../src/data/studioData.js';
import {
  VALID_CSP,
  escapeHtmlAttr,
  renderConsultationSectionHtml,
  renderFooterHtml,
  renderHeaderHtml
} from './siteLayout.js';

const ROOT = process.cwd();

function writeHtmlFile(relPath: string, content: string): void {
  const fullPath = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf8');
}

function renderBreadcrumbs(items: Array<{ name: string; url: string }>): { html: string; jsonLd: object } {
  const html = `
    <nav aria-label="Breadcrumb" class="mb-6 text-xs font-mono text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-2">
      ${items
        .map((item, idx) => {
          const isLast = idx === items.length - 1;
          return isLast
            ? `<span aria-current="page" class="text-slate-800 dark:text-slate-200 font-semibold">${escapeHtmlAttr(item.name)}</span>`
            : `<a href="${escapeHtmlAttr(item.url)}" class="hover:text-brand-600 dark:hover:text-brand-400 transition">${escapeHtmlAttr(item.name)}</a><span aria-hidden="true">/</span>`;
        })
        .join('')}
    </nav>`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${STUDIO_CONTACT.siteUrl}${item.url}`
    }))
  };

  return { html, jsonLd };
}

function renderDocumentShell(opts: {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl: string;
  currentPath: string;
  isHomepage?: boolean;
  entryScript: string;
  structuredData: object | object[];
  mainHtml: string;
}): string {
  const webPageNode = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: opts.title,
    description: opts.description,
    url: opts.canonicalUrl,
    datePublished: '2026-12-19',
    dateModified: '2026-12-25',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '.summary']
    }
  };
  let finalSchema: object | object[] = opts.structuredData;
  if (Array.isArray(opts.structuredData)) {
    const hasWebPage = opts.structuredData.some((n: Record<string, unknown>) => n['@type'] === 'WebPage');
    finalSchema = hasWebPage ? opts.structuredData : [...opts.structuredData, webPageNode];
  } else {
    const sd = opts.structuredData as Record<string, unknown>;
    if (Array.isArray(sd['@graph'])) {
      const hasWebPage = (sd['@graph'] as Array<Record<string, unknown>>).some((n) => n['@type'] === 'WebPage');
      if (!hasWebPage) {
        finalSchema = { ...sd, '@graph': [...(sd['@graph'] as object[]), webPageNode] };
      }
    } else if (sd['@type'] !== 'WebPage') {
      finalSchema = [opts.structuredData, webPageNode];
    }
  }
  const schemaJson = JSON.stringify(finalSchema, null, 2);
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="Content-Security-Policy" content="${VALID_CSP}" />
  <meta name="referrer" content="strict-origin-when-cross-origin" />
  <title>${escapeHtmlAttr(opts.title)}</title>
  <meta name="description" content="${escapeHtmlAttr(opts.description)}" />
  ${opts.keywords ? `<meta name="keywords" content="${escapeHtmlAttr(opts.keywords)}" />` : ''}
  <meta name="author" content="Vebzio Studio" />
  <meta name="theme-color" content="#4F46E5" />
  <link rel="canonical" href="${escapeHtmlAttr(opts.canonicalUrl)}" />
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg" />
  <link rel="manifest" href="/manifest.webmanifest" />
  <link rel="alternate" type="application/rss+xml" title="Vebzio Studio Insights RSS Feed" href="/feed.xml" />
  <link rel="stylesheet" href="/src/styles/main.css" />

  <!-- Open Graph & Twitter -->
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Vebzio Studio" />
  <meta property="og:title" content="${escapeHtmlAttr(opts.title)}" />
  <meta property="og:description" content="${escapeHtmlAttr(opts.description)}" />
  <meta property="og:url" content="${escapeHtmlAttr(opts.canonicalUrl)}" />
  <meta property="og:image" content="https://vebziostudio.me/assets/og-cover.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtmlAttr(opts.title)}" />
  <meta name="twitter:description" content="${escapeHtmlAttr(opts.description)}" />
  <meta name="twitter:image" content="https://vebziostudio.me/assets/og-cover.png" />

  <script type="application/ld+json">
  ${schemaJson}
  </script>
</head>
<body class="selection:bg-brand-500 selection:text-white">
  ${renderHeaderHtml(opts.currentPath, Boolean(opts.isHomepage))}

  <main id="main-content">
    ${opts.mainHtml}
  </main>

  ${renderFooterHtml()}

  <script type="module" src="${opts.entryScript}"></script>
</body>
</html>
`;
}

function buildHomepage(): string {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://vebziostudio.me/#organization',
        name: 'Vebzio Studio',
        url: 'https://vebziostudio.me/',
        logo: 'https://vebziostudio.me/assets/logo-512.png',
        telephone: STUDIO_CONTACT.phoneDisplay,
        email: STUDIO_CONTACT.email,
        description:
          'Vebzio Studio is an Indian website, web application, custom software, and AI business automation agency serving SMBs, startups, and enterprises.',
        sameAs: [STUDIO_CONTACT.githubUrl, STUDIO_CONTACT.instagramUrl]
      },
      {
        '@type': 'WebSite',
        '@id': 'https://vebziostudio.me/#website',
        url: 'https://vebziostudio.me/',
        name: 'Vebzio Studio',
        publisher: { '@id': 'https://vebziostudio.me/#organization' }
      },
      {
        '@type': 'WebPage',
        '@id': 'https://vebziostudio.me/#webpage',
        url: 'https://vebziostudio.me/',
        name: 'Vebzio Studio | Custom Website & Web App Agency India',
        description:
          'Vebzio Studio helps Indian businesses scale through custom websites, web applications, custom ERP/CRM software, e-commerce, and AI business automation.',
        isPartOf: { '@id': 'https://vebziostudio.me/#website' },
        about: { '@id': 'https://vebziostudio.me/#organization' },
        datePublished: '2026-12-19',
        dateModified: '2026-12-25',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '.summary']
        }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://vebziostudio.me/#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://vebziostudio.me/'
          }
        ]
      },
      {
        '@type': ['ProfessionalService', 'LocalBusiness'],
        '@id': 'https://vebziostudio.me/#service',
        name: 'Vebzio Studio',
        url: 'https://vebziostudio.me/',
        telephone: STUDIO_CONTACT.phoneDisplay,
        email: STUDIO_CONTACT.email,
        priceRange: '₹4,999 - ₹1,99,999+',
        areaServed: [
          { '@type': 'Country', name: 'India' },
          { '@type': 'AdministrativeArea', name: 'Maharashtra' },
          { '@type': 'City', name: 'Kolhapur' },
          { '@type': 'City', name: 'Pune' },
          { '@type': 'City', name: 'Mumbai' }
        ],
        serviceType: [
          'Website Development',
          'Web Application Development',
          'Custom Software Development',
          'AI & Business Automation',
          'E-Commerce Development'
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer
          }
        }))
      }
    ]
  };

  const mainHtml = `
    <!-- SECTION 02: HERO -->
    <section id="top" class="relative overflow-hidden bg-blueprint-grid border-b border-slate-200 dark:border-slate-800/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24">
        <div class="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div class="lg:col-span-6 space-y-6 min-w-0">
            <div class="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-mono font-semibold">
              <span class="relative flex h-2.5 w-2.5 shrink-0">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Digital Development Agency • Serving Businesses Across India</span>
            </div>

            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.14]">
              Smart Websites, Web Apps &amp; Custom Software <span class="text-brand-600 dark:text-brand-400">Built to Scale.</span>
            </h1>

            <p class="summary text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Vebzio Studio is a custom website and software agency in Kolhapur, India. We build sites, web apps, and AI tools for firms across India. Our starter plan costs ₹4,999 for up to 3 pages with 0 hidden fees. Every build includes a written scope, 7-step plan, 2 design edits, and 100% code ownership. We bring [ADD: years of experience] years of work across 7 industries and 6 system blueprints.
            </p>

            <div class="flex flex-wrap items-center gap-3 pt-1">
              <a href="#contact" data-cta-track="hero_consultation"
                class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm sm:text-base shadow-glow transition">
                <span>Get a Free Consultation</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </a>
              <a href="#services" data-cta-track="hero_explore_services"
                class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-brand-500 text-slate-900 dark:text-white font-semibold text-sm sm:text-base transition">
                <span>Explore Our Services</span>
              </a>
            </div>

            <div class="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-slate-600 dark:text-slate-400">
              <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-emerald-500"></span> Transparent INR Packages</span>
              <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-emerald-500"></span> Source-Code Handover</span>
              <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-brand-500"></span> Security-Conscious Builds</span>
            </div>
          </div>

          <div class="lg:col-span-6 min-w-0 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2 px-1">
              <span class="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Interactive Product Preview</span>
              <div class="flex flex-wrap gap-1.5" role="tablist" aria-label="Digital Solution Previews">
                <button type="button" role="tab" aria-selected="true" data-hero-preview="website" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-brand-600 text-white">Website</button>
                <button type="button" role="tab" aria-selected="false" data-hero-preview="webapp" class="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300">Web App</button>
                <button type="button" role="tab" aria-selected="false" data-hero-preview="software" class="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300">Custom ERP</button>
                <button type="button" role="tab" aria-selected="false" data-hero-preview="ai" class="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300">AI Workflow</button>
              </div>
            </div>
            <div id="heroPreviewMount">${renderProductPreview('website')}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 03: TRUST AND CREDIBILITY -->
    <section id="credibility" class="bg-white dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800" aria-label="Capabilities, Technologies and Footprint">
      <h2 class="sr-only">Core Capabilities, Tech Stack &amp; Regional Footprint</h2>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
          <p class="text-xs sm:text-sm font-mono font-semibold text-brand-700 dark:text-brand-300">
            From Static Sites → Dynamic Sites → Web Apps → Custom Software → AI Business Automation.
          </p>
          <a href="/about/" class="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline shrink-0">About Vebzio Studio →</a>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div class="flex items-start gap-3">
            <i data-lucide="code-2" class="w-5 h-5 text-brand-600 dark:text-brand-400 shrink-0 mt-0.5"></i>
            <div>
              <div class="font-bold text-slate-900 dark:text-white">Modern Engineering Stack</div>
              <div class="text-xs text-slate-500 dark:text-slate-400">TypeScript, Node.js, PostgreSQL, SQLite, Tailwind CSS &amp; REST APIs</div>
            </div>
          </div>
          <div class="flex items-start gap-3">
            <i data-lucide="shield-check" class="w-5 h-5 text-emerald-500 shrink-0 mt-0.5"></i>
            <div>
              <div class="font-bold text-slate-900 dark:text-white">Built-In Security</div>
              <div class="text-xs text-slate-500 dark:text-slate-400">Checked forms, role-based access, safe database queries &amp; HTTPS</div>
            </div>
          </div>
          <div class="flex items-start gap-3">
            <i data-lucide="layers" class="w-5 h-5 text-brand-600 dark:text-brand-400 shrink-0 mt-0.5"></i>
            <div>
              <div class="font-bold text-slate-900 dark:text-white">6 Architecture Blueprints</div>
              <div class="text-xs text-slate-500 dark:text-slate-400">Ready designs for ERP, dashboards, online stores, clinics &amp; AI</div>
            </div>
          </div>
          <div class="flex items-start gap-3">
            <i data-lucide="map-pin" class="w-5 h-5 text-emerald-500 shrink-0 mt-0.5"></i>
            <div>
              <div class="font-bold text-slate-900 dark:text-white">India-Wide Delivery</div>
              <div class="text-xs text-slate-500 dark:text-slate-400">Serving Kolhapur, Pune, Mumbai, Maharashtra &amp; remote clients across India</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 04: CORE SERVICES -->
    <section id="services" class="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl mb-12 space-y-3">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 border border-brand-200/70 dark:border-brand-700/50">
          CORE SERVICES
        </span>
        <h2 class="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
          Four Core Capabilities Built Around Business Outcomes
        </h2>
        <p class="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
          Start at the exact tier your business needs. Build trust online or replace manual work with custom software and AI.
        </p>
      </div>

      <div id="coreServicesGrid" class="grid md:grid-cols-2 gap-6"></div>
    </section>

    <!-- SECTION 05: INDUSTRY-SPECIFIC SOLUTIONS -->
    <section id="solutions" class="py-16 sm:py-24 bg-slate-100/70 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl mb-12 space-y-3">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
            INDUSTRY SOLUTIONS
          </span>
          <h2 class="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
            Tailored Digital Systems for Indian Industries
          </h2>
          <p class="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Every sector runs on distinct workflows. See how we solve real daily bottlenecks across Indian industries.
          </p>
        </div>

        <div id="industriesGrid" class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"></div>
      </div>
    </section>

    <!-- SECTION 06: FEATURED PROJECTS -->
    <section id="projects" class="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div class="max-w-2xl space-y-3">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 border border-brand-200/70 dark:border-brand-700/50">
            FEATURED PROJECTS &amp; BLUEPRINTS
          </span>
          <h2 class="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
            System Architectures &amp; Solution Case Studies
          </h2>
          <p class="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            Filter 6 system blueprints across manufacturing, dashboards, e-commerce, real estate, clinics, and AI. Open any card for full specs.
          </p>
        </div>

        <div class="flex items-center gap-3">
          <div class="relative flex-1 sm:w-64">
            <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"></i>
            <input type="search" id="caseStudySearch" aria-label="Search case studies" placeholder="Search industry, city, or stack..."
              class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white placeholder:text-slate-400" />
          </div>
          <span id="caseStudyCount" class="text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0">Showing 6 of 6</span>
        </div>
      </div>

      <div class="flex flex-wrap gap-2.5 mb-8" role="group" aria-label="Project categories">
        <button type="button" data-cs-filter="All" aria-pressed="true" class="px-4 py-2 rounded-xl text-sm font-semibold bg-brand-600 text-white shadow-sm transition">All</button>
        <button type="button" data-cs-filter="Web & Apps" aria-pressed="false" class="px-4 py-2 rounded-xl text-sm font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 transition">Web &amp; Apps</button>
        <button type="button" data-cs-filter="Custom Software & IT" aria-pressed="false" class="px-4 py-2 rounded-xl text-sm font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 transition">Custom Software &amp; IT</button>
        <button type="button" data-cs-filter="AI & BI Dashboards" aria-pressed="false" class="px-4 py-2 rounded-xl text-sm font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 transition">AI &amp; BI Dashboards</button>
        <button type="button" data-cs-filter="E-Commerce" aria-pressed="false" class="px-4 py-2 rounded-xl text-sm font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 transition">E-Commerce</button>
      </div>

      <div id="caseStudiesGrid" class="grid md:grid-cols-2 lg:grid-cols-3 gap-6"></div>

      <div id="caseStudiesEmpty" class="hidden rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-10 text-center">
        <p class="text-base font-semibold text-slate-900 dark:text-white mb-2">No case studies match your current filter</p>
        <p class="text-sm text-slate-500 dark:text-slate-400 mb-5">Try clearing your search keyword or switching back to all solution categories.</p>
        <button type="button" id="resetCaseFiltersBtn"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 text-white text-sm font-semibold hover:bg-brand-700 transition">
          <i data-lucide="rotate-ccw" class="w-4 h-4"></i> Reset Filters
        </button>
      </div>
    </section>

    <!-- SECTION 07: 7-STAGE DEVELOPMENT PROCESS -->
    <section id="process" class="py-16 sm:py-24 bg-slate-100/70 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl mb-12 space-y-3">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 border border-brand-200/70 dark:border-brand-700/50">
            7-STAGE DELIVERY PROCESS
          </span>
          <h2 class="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
            Structured From Discovery to Production Support
          </h2>
          <p class="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Every project moves through 7 clear checkpoints. You always know what is built, what you receive, and what comes next.
          </p>
        </div>

        <div id="processGrid" class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"></div>
      </div>
    </section>

    <!-- SECTION 08: WHY CHOOSE VEBZIO STUDIO -->
    <section id="why-choose" class="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl mb-12 space-y-3">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
          WHY VEBZIO STUDIO
        </span>
        <h2 class="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
          Engineering Discipline Focused on Business Value
        </h2>
        <p class="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
          Practical architecture, honest scope advice, and secure code—without agency jargon.
        </p>
      </div>

      <div id="whyChooseGrid" class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"></div>
    </section>

    <!-- SECTION 09: PRICING & PACKAGES -->
    <section id="pricing" class="py-16 sm:py-24 bg-slate-100/70 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800/80" aria-label="Official Service Packages and Pricing">
      <div id="pricingSectionMount" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="sr-only">Transparent Pricing &amp; Packages</h2>
      </div>
    </section>

    <!-- SECTION 10: FAQ -->
    <section id="faq" class="py-16 sm:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-10">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 border border-brand-200/70 dark:border-brand-700/50 mb-4">
          FREQUENTLY ASKED QUESTIONS
        </span>
        <h2 class="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white mb-3">
          Clear Answers on Scope, Pricing, Security &amp; Delivery
        </h2>
        <div class="relative max-w-md mx-auto mt-6">
          <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"></i>
          <input type="search" id="faqSearchInput" aria-label="Search frequently asked questions" placeholder="Filter FAQs (pricing, AI, CRM, timelines...)"
            class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white placeholder:text-slate-400" />
        </div>
      </div>

      <div class="space-y-6 mb-10 text-left">
        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h2 class="text-lg font-bold text-slate-950 dark:text-white">What is Vebzio Studio and what services do we offer?</h2>
          <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Vebzio Studio is a digital agency in Kolhapur, India that builds custom sites, web apps, and business software. We help companies in Maharashtra and across India grow online with clean code. Our team delivers business sites, online stores, CRM portals, ERP systems, and AI workflows.
          </p>
          <ul class="list-disc pl-5 text-sm text-slate-600 dark:text-slate-300 space-y-1">
            <li>Business, corporate, landing, and portfolio sites</li>
            <li>Web apps, CRM portals, booking tools, and dashboards</li>
            <li>Custom ERP, inventory, billing, and reporting software</li>
            <li>WhatsApp automation, invoice OCR, and online stores</li>
          </ul>
        </article>

        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h2 class="text-lg font-bold text-slate-950 dark:text-white">How much does a custom website or web app cost in India?</h2>
          <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            A custom website at Vebzio Studio starts at ₹4,999 for 3 pages and ₹9,999 for 6 pages. A 10-page brand site costs ₹14,999, and online stores start at ₹19,999. Web apps range from ₹14,999 to ₹49,999, while custom business software starts at ₹99,999.
          </p>
          <ul class="list-disc pl-5 text-sm text-slate-600 dark:text-slate-300 space-y-1">
            <li>Starter Package (up to 3 pages): ₹4,999</li>
            <li>Business Package (up to 6 pages): ₹9,999</li>
            <li>Online Storefront: ₹19,999</li>
            <li>Web Apps &amp; Portals: ₹14,999 – ₹49,999</li>
            <li>Custom Business Software: ₹99,999 – ₹1,99,999</li>
          </ul>
        </article>

        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h2 class="text-lg font-bold text-slate-950 dark:text-white">Difference between a business site and a web app?</h2>
          <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            The difference between a business site and a web app is interactivity and user logins. A business site shares your brand, services, and contact details to win leads. A web app adds live databases and daily tools like booking engines, CRM portals, or team dashboards.
          </p>
          <ul class="list-disc pl-5 text-sm text-slate-600 dark:text-slate-300 space-y-1">
            <li>Business site: fast pages, SEO, forms, and WhatsApp links</li>
            <li>Web app: user logins, role access, dashboards, and live data</li>
          </ul>
        </article>

        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h2 class="text-lg font-bold text-slate-950 dark:text-white">When should you choose custom software over ready-made tools?</h2>
          <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            You should choose custom software when ready-made tools cannot match your billing, stock, or shift rules. It also helps when monthly per-user fees grow too fast as your team expands. You pay once for a system built around your workflow, with full ownership.
          </p>
          <ul class="list-disc pl-5 text-sm text-slate-600 dark:text-slate-300 space-y-1">
            <li>Off-the-shelf tools force manual spreadsheets or workarounds</li>
            <li>Per-seat monthly SaaS fees rise faster than team growth</li>
            <li>You need custom GST billing, approvals, or factory tracking</li>
          </ul>
        </article>

        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h2 class="text-lg font-bold text-slate-950 dark:text-white">How to start and launch a project with Vebzio Studio?</h2>
          <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            To start a project with Vebzio Studio, book a free call and confirm your written scope. Every project follows 7 clear stages from discovery to launch support. You get fixed milestones, two design revision rounds, and split payments such as 50% advance, 30% build, and 20% handover.
          </p>
          <ol class="list-decimal pl-5 text-sm text-slate-600 dark:text-slate-300 space-y-1">
            <li>Discovery call and written scope agreement</li>
            <li>UI/UX layout and two design revision rounds</li>
            <li>Development, testing, and security checks</li>
            <li>Launch, training, and full source-code handover</li>
          </ol>
        </article>

        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h2 class="text-lg font-bold text-slate-950 dark:text-white">How long does custom development take and who owns the code?</h2>
          <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Delivery takes [ADD: typical turnaround time] depending on your page count, modules, and review speed. Clients receive full custom source-code ownership after final payment is complete. Every build includes checked forms, safe database queries, HTTPS, and optional care plans from ₹999 per month.
          </p>
          <ul class="list-disc pl-5 text-sm text-slate-600 dark:text-slate-300 space-y-1">
            <li>Written delivery schedule shared before work begins</li>
            <li>Full source-code handover on final payment</li>
            <li>Checked input forms, safe database queries, and HTTPS</li>
            <li>Clear bug-fix warranty plus optional monthly care</li>
          </ul>
        </article>
      </div>

      <div id="faqList" class="space-y-3"></div>
      <div id="faqEmptyState" class="hidden rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-sm text-slate-500">
        No FAQ answers matched your search term. Use the consultation form below to ask us directly.
      </div>
    </section>

    <!-- SECTION 11: FINAL CTA & CONSULTATION FORM -->
    ${renderConsultationSectionHtml()}

    <!-- Case Study Quick-Inspect Modal -->
    <div id="caseStudyModal" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="modalCaseTitle"
      class="hidden fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm p-4 flex items-center justify-center overflow-y-auto">
      <div id="caseStudyModalCard" class="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 sm:p-8 shadow-2xl my-8">
        <div class="flex items-start justify-between gap-4 mb-4">
          <div>
            <p id="modalCaseMeta" class="text-xs font-mono text-brand-600 dark:text-brand-400 mb-1"></p>
            <h3 id="modalCaseTitle" class="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white"></h3>
          </div>
          <button type="button" id="closeCaseStudyModal" aria-label="Close case study modal"
            class="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white">
            <span class="sr-only">Close case study modal</span>
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
        </div>

        <div class="space-y-5">
          <div>
            <h4 class="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Business Challenge</h4>
            <p id="modalCaseProblem" class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed"></p>
          </div>

          <div>
            <h4 class="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">System Architecture Delivered</h4>
            <ul id="modalCaseArchitecture" class="space-y-2"></ul>
          </div>

          <div id="modalCaseMetrics" class="grid grid-cols-3 gap-3"></div>

          <div>
            <h4 class="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Technology Stack</h4>
            <div id="modalCaseStack" class="flex flex-wrap gap-2"></div>
          </div>

          <div class="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap justify-between gap-3">
            <a id="modalCaseFullLink" href="/projects/" class="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline">
              <span>Read Full Case Study Page</span>
              <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
            </a>
            <button type="button" id="modalCaseConsultBtn"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold">
              <span>Consult on Similar Build</span>
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  return renderDocumentShell({
    title: 'Vebzio Studio | Custom Website & Web App Agency India',
    description:
      'Vebzio Studio builds each custom website, web application, custom software, and AI workflow to help Indian businesses grow online.',
    keywords:
      'website development company in india, web development company in maharashtra, website development company in kolhapur, custom software development company in india, web application development services, ai automation services for businesses, vebzio studio',
    canonicalUrl: 'https://vebziostudio.me/',
    currentPath: '/',
    isHomepage: true,
    entryScript: '/src/pages/main.ts',
    structuredData,
    mainHtml
  });
}

function buildServicePage(srv: ServiceLandingPage): string {
  const { html: breadcrumbHtml, jsonLd: breadcrumbLd } = renderBreadcrumbs([
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/#services' },
    { name: srv.h1.split(' ')[0] === 'High-Speed' ? 'E-Commerce Development' : srv.eyebrow.replace('SERVICE • ', ''), url: srv.url }
  ]);

  const relatedProjects = PROJECT_CASE_STUDIES.filter((p) => srv.relatedProjectSlugs.includes(p.slug));

  const structuredData = [
    breadcrumbLd,
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Vebzio Studio',
      url: 'https://vebziostudio.me/',
      logo: 'https://vebziostudio.me/assets/logo-512.png',
      telephone: STUDIO_CONTACT.phoneDisplay,
      email: STUDIO_CONTACT.email
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: srv.title,
      description: srv.metaDescription,
      url: `${STUDIO_CONTACT.siteUrl}${srv.url}`,
      datePublished: '2026-12-19',
      dateModified: '2026-12-25',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.summary']
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: srv.h1,
      description: srv.metaDescription,
      url: `${STUDIO_CONTACT.siteUrl}${srv.url}`,
      datePublished: '2026-12-19',
      dateModified: '2026-12-25',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.summary']
      },
      provider: {
        '@type': 'Organization',
        name: 'Vebzio Studio',
        url: 'https://vebziostudio.me/'
      },
      areaServed: { '@type': 'Country', name: 'India' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: srv.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer }
      }))
    }
  ];

  const mainHtml = `
    <section class="bg-blueprint-grid border-b border-slate-200 dark:border-slate-800 py-14 sm:py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        ${breadcrumbHtml}
        <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-semibold bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 border border-brand-200/70 dark:border-brand-700/50 mb-4">
          ${escapeHtmlAttr(srv.eyebrow)}
        </span>
        <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-950 dark:text-white leading-tight mb-5 max-w-4xl">
          ${escapeHtmlAttr(srv.h1)}
        </h1>
        <p class="summary text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl mb-6">
          ${escapeHtmlAttr(srv.heroSummary)}
        </p>

        <div class="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 max-w-3xl mb-8">
          <div class="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-1">Quick Summary</div>
          <p class="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">${escapeHtmlAttr(srv.answerFirstSummary)}</p>
        </div>

        <div class="flex flex-wrap gap-3">
          <a href="#contact" class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-glow transition">
            <span>${escapeHtmlAttr(srv.ctaLabel)}</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </a>
          <a href="/pricing/" class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white hover:border-brand-500 transition">
            <span>View Official Packages</span>
          </a>
        </div>

        <figure class="mt-8 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-card max-w-3xl">
          <picture>
            <source srcset="/assets/og-cover.webp" type="image/webp" />
            <img src="/assets/og-cover.png" alt="Vebzio Studio custom website development preview showing responsive layout and lead capture" width="1200" height="630" class="w-full h-auto object-cover" />
          </picture>
        </figure>
      </div>
    </section>

    <section class="py-14 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      <div class="grid md:grid-cols-2 gap-8">
        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card space-y-4">
          <h2 class="text-xl font-extrabold text-slate-950 dark:text-white">Common Business Pain Points</h2>
          ${srv.painPoints
            .map(
              (p) => `
            <div>
              <h3 class="text-sm font-bold text-slate-900 dark:text-white">${escapeHtmlAttr(p.title)}</h3>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">${escapeHtmlAttr(p.detail)}</p>
            </div>`
            )
            .join('')}
        </article>

        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card space-y-4">
          <h2 class="text-xl font-extrabold text-slate-950 dark:text-white">Solutions Vebzio Studio Delivers</h2>
          ${srv.solutionsProvided
            .map(
              (s) => `
            <div>
              <h3 class="text-sm font-bold text-brand-600 dark:text-brand-400">${escapeHtmlAttr(s.title)}</h3>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">${escapeHtmlAttr(s.detail)}</p>
            </div>`
            )
            .join('')}
        </article>
      </div>

      <div class="grid md:grid-cols-3 gap-6">
        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card">
          <h2 class="text-lg font-extrabold text-slate-950 dark:text-white mb-4">Key Features Included</h2>
          <ul class="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            ${srv.features.map((f) => `<li class="flex items-start gap-2"><i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i><span>${escapeHtmlAttr(f)}</span></li>`).join('')}
          </ul>
        </article>
        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card">
          <h2 class="text-lg font-extrabold text-slate-950 dark:text-white mb-4">Business Benefits</h2>
          <ul class="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            ${srv.businessBenefits.map((b) => `<li class="flex items-start gap-2"><i data-lucide="check" class="w-4 h-4 text-brand-500 shrink-0 mt-0.5"></i><span>${escapeHtmlAttr(b)}</span></li>`).join('')}
          </ul>
          <h3 class="text-sm font-bold text-slate-900 dark:text-white mt-6 mb-2">Technology Stack.</h3>
          <div class="flex flex-wrap gap-1.5">
            ${srv.techStack.map((t) => `<span class="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs font-mono text-slate-700 dark:text-slate-200">${escapeHtmlAttr(t)}.</span>`).join('')}
          </div>
        </article>
        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card">
          <h2 class="text-lg font-extrabold text-slate-950 dark:text-white mb-4">Ideal Use Cases</h2>
          <ul class="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            ${srv.useCases.map((u) => `<li class="flex items-start gap-2"><i data-lucide="arrow-right" class="w-4 h-4 text-brand-500 shrink-0 mt-0.5"></i><span>${escapeHtmlAttr(u)}</span></li>`).join('')}
          </ul>
        </article>
      </div>

      <!-- Pricing Guidance -->
      <section class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 sm:p-8 shadow-card space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="space-y-2">
            <picture>
              <source srcset="/assets/logo-full.webp" type="image/webp" />
              <img src="/assets/logo-full.png" alt="Vebzio Studio brand mark for custom website development packages starting at ₹4,999" width="200" height="48" loading="lazy" class="h-8 w-auto object-contain" />
            </picture>
            <h2 class="text-2xl font-extrabold text-slate-950 dark:text-white">Pricing Guidance</h2>
            <p class="text-sm text-slate-600 dark:text-slate-300 mt-1">${escapeHtmlAttr(srv.pricingGuidance.summary)}</p>
          </div>
          <a href="/pricing/" class="text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline shrink-0">${escapeHtmlAttr(srv.pricingGuidance.linkText)} →</a>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-${srv.pricingGuidance.packages.length > 2 ? '3' : '2'} gap-4">
          ${srv.pricingGuidance.packages
            .map(
              (pkg) => `
            <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
              <div class="font-bold text-slate-950 dark:text-white">${escapeHtmlAttr(pkg.name)}.</div>
              <div class="text-xl font-extrabold font-mono text-brand-600 dark:text-brand-400 my-1">${escapeHtmlAttr(pkg.price)}.</div>
              <p class="text-xs text-slate-600 dark:text-slate-400">${escapeHtmlAttr(pkg.bestFor)}</p>
            </div>`
            )
            .join('')}
        </div>
      </section>

      <!-- 7-Stage Process Summary -->
      <section class="space-y-4">
        <h2 class="text-2xl font-extrabold text-slate-950 dark:text-white">Our 7-Stage Development Process</h2>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          ${DELIVERY_PROCESS.map(
            (st) => `
            <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4">
              <div class="text-xs font-mono font-bold text-brand-600 dark:text-brand-400">${escapeHtmlAttr(st.step)} • ${escapeHtmlAttr(st.title)}.</div>
              <p class="text-xs text-slate-600 dark:text-slate-300 mt-1.5">${escapeHtmlAttr(st.description)}</p>
            </div>`
          ).join('')}
        </div>
      </section>

      ${
        relatedProjects.length > 0
          ? `<section class="space-y-4">
              <h2 class="text-2xl font-extrabold text-slate-950 dark:text-white">Related Architecture Case Studies</h2>
              <div class="grid md:grid-cols-2 gap-6">
                ${relatedProjects
                  .map(
                    (rp) => `
                  <a href="${escapeHtmlAttr(rp.url)}" class="block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card hover:border-brand-500 transition">
                    <div class="text-xs font-mono text-brand-600 dark:text-brand-400 mb-1">${escapeHtmlAttr(rp.engagementTag)}.</div>
                    <h3 class="text-lg font-bold text-slate-950 dark:text-white mb-2">${escapeHtmlAttr(rp.title)}.</h3>
                    <p class="text-sm text-slate-600 dark:text-slate-300">${escapeHtmlAttr(rp.summary)}</p>
                  </a>`
                  )
                  .join('')}
              </div>
            </section>`
          : ''
      }

      <!-- Service FAQs & Internal Links -->
      <section class="grid lg:grid-cols-12 gap-8" aria-label="Service Frequently Asked Questions">
        <div class="lg:col-span-8 space-y-4">
          <h2 class="text-2xl font-extrabold text-slate-950 dark:text-white mb-4">Frequently Asked Questions</h2>
          ${srv.faqs
            .map(
              (f) => `
            <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 space-y-2.5">
              <h2 class="text-lg font-bold text-slate-950 dark:text-white">${escapeHtmlAttr(f.question)}</h2>
              <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtmlAttr(f.answer)}</p>
              <ul class="list-disc pl-5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-1">
                <li>Written scope and milestone plan agreed upfront.</li>
                <li>Mobile-first layout with clean SEO structure.</li>
                <li>Full source-code handover after final payment.</li>
              </ul>
            </article>`
            )
            .join('')}
        </div>
        <aside class="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card h-fit space-y-3">
          <h2 class="text-base font-extrabold text-slate-950 dark:text-white">Related Industry Solutions</h2>
          <ul class="space-y-2 text-sm">
            ${srv.relatedIndustryUrls.map((l) => `<li><a href="${escapeHtmlAttr(l.url)}" class="text-brand-600 dark:text-brand-400 hover:underline font-medium">${escapeHtmlAttr(l.label)}. →</a></li>`).join('')}
            <li><a href="/insights/" class="text-brand-600 dark:text-brand-400 hover:underline font-medium">Read Technical Guides. →</a></li>
          </ul>
        </aside>
      </section>
    </section>

    ${renderConsultationSectionHtml({ defaultService: srv.solutionType })}
  `;

  return renderDocumentShell({
    title: srv.title,
    description: srv.metaDescription,
    canonicalUrl: `${STUDIO_CONTACT.siteUrl}${srv.url}`,
    currentPath: srv.url,
    entryScript: '/src/pages/subpage.ts',
    structuredData,
    mainHtml
  });
}

function buildIndustryPage(ind: IndustryLandingPage): string {
  const shortLabel = ind.eyebrow.replace('INDUSTRY SOLUTION • ', '');
  const { html: breadcrumbHtml, jsonLd: breadcrumbLd } = renderBreadcrumbs([
    { name: 'Home', url: '/' },
    { name: 'Solutions', url: '/#solutions' },
    { name: shortLabel, url: ind.url }
  ]);
  const relatedProj = PROJECT_CASE_STUDIES.find((p) => p.slug === ind.relatedProjectSlug);

  const structuredData = [
    breadcrumbLd,
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: ind.h1,
      description: ind.metaDescription,
      url: `${STUDIO_CONTACT.siteUrl}${ind.url}`,
      provider: { '@type': 'Organization', name: 'Vebzio Studio', url: 'https://vebziostudio.me/' },
      areaServed: { '@type': 'Country', name: 'India' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: ind.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer }
      }))
    }
  ];

  const mainHtml = `
    <section class="bg-blueprint-grid border-b border-slate-200 dark:border-slate-800 py-14 sm:py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        ${breadcrumbHtml}
        <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 mb-4">
          ${escapeHtmlAttr(ind.eyebrow)}
        </span>
        <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-950 dark:text-white leading-tight mb-5 max-w-4xl">
          ${escapeHtmlAttr(ind.h1)}
        </h1>
        <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl mb-6">
          ${escapeHtmlAttr(ind.heroSummary)}
        </p>
        <div class="rounded-2xl border border-brand-200/70 dark:border-brand-700/40 bg-brand-50/70 dark:bg-brand-900/20 p-5 max-w-3xl mb-8">
          <p class="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">${escapeHtmlAttr(ind.answerFirstSummary)}</p>
        </div>
        <a href="#contact" class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-glow transition">
          <span>Get a Free Industry Consultation</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>
    </section>

    <section class="py-14 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
      <div class="grid md:grid-cols-2 gap-8">
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card space-y-4">
          <h2 class="text-xl font-extrabold text-slate-950 dark:text-white">Operational &amp; Digital Challenges</h2>
          <h3 class="text-xs font-mono uppercase tracking-wider text-slate-500">Common Business Challenges</h3>
          <ul class="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            ${ind.commonChallenges.map((c) => `<li class="flex items-start gap-2"><i data-lucide="arrow-right" class="w-4 h-4 text-brand-500 shrink-0 mt-0.5"></i><span>${escapeHtmlAttr(c)}</span></li>`).join('')}
          </ul>
          <h3 class="text-xs font-mono uppercase tracking-wider text-slate-500 pt-2">Digital Problems</h3>
          <ul class="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            ${ind.digitalProblems.map((p) => `<li class="flex items-start gap-2"><i data-lucide="arrow-right" class="w-4 h-4 text-rose-500 shrink-0 mt-0.5"></i><span>${escapeHtmlAttr(p)}</span></li>`).join('')}
          </ul>
        </div>

        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card space-y-4">
          <h2 class="text-xl font-extrabold text-slate-950 dark:text-white">Proposed Software Solutions</h2>
          <div class="space-y-4">
            ${ind.proposedSolutions
              .map(
                (sol) => `
              <div>
                <h3 class="text-sm font-bold text-brand-600 dark:text-brand-400">${escapeHtmlAttr(sol.title)}</h3>
                <p class="text-sm text-slate-600 dark:text-slate-300 mt-1">${escapeHtmlAttr(sol.detail)}</p>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>

      <div class="grid md:grid-cols-2 gap-8">
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card">
          <h2 class="text-xl font-extrabold text-slate-950 dark:text-white mb-4">Relevant Software Features</h2>
          <ul class="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
            ${ind.softwareFeatures.map((f) => `<li class="flex items-start gap-2"><i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i><span>${escapeHtmlAttr(f)}</span></li>`).join('')}
          </ul>
        </div>
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card">
          <h2 class="text-xl font-extrabold text-slate-950 dark:text-white mb-4">Expected Operational Benefits</h2>
          <ul class="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
            ${ind.operationalBenefits.map((b) => `<li class="flex items-start gap-2"><i data-lucide="check" class="w-4 h-4 text-brand-500 shrink-0 mt-0.5"></i><span>${escapeHtmlAttr(b)}</span></li>`).join('')}
          </ul>
          <div class="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-3 text-xs font-semibold">
            ${ind.recommendedServices.map((s) => `<a href="${escapeHtmlAttr(s.url)}" class="text-brand-600 dark:text-brand-400 hover:underline">${escapeHtmlAttr(s.label)} →</a>`).join('')}
          </div>
        </div>
      </div>

      ${
        relatedProj
          ? `<div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div class="text-xs font-mono text-brand-600 dark:text-brand-400 mb-1">RELATED ARCHITECTURE BLUEPRINT</div>
                <h2 class="text-lg font-bold text-slate-950 dark:text-white">${escapeHtmlAttr(relatedProj.title)}</h2>
                <p class="text-sm text-slate-600 dark:text-slate-300 mt-1">${escapeHtmlAttr(relatedProj.summary)}</p>
              </div>
              <a href="${escapeHtmlAttr(relatedProj.url)}" class="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold hover:bg-brand-600 transition">
                <span>View Case Study</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </a>
            </div>`
          : ''
      }

      <div class="space-y-3 max-w-4xl">
        <h2 class="text-2xl font-extrabold text-slate-950 dark:text-white mb-4">Frequently Asked Questions</h2>
        ${ind.faqs
          .map(
            (f, idx) => `
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 overflow-hidden">
            <h3>
              <button type="button" id="faq-btn-i-${idx}" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="faq-panel-i-${idx}" data-faq-toggle="i-${idx}"
                class="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                <span class="font-semibold text-sm text-slate-900 dark:text-white">${escapeHtmlAttr(f.question)}</span>
                <i data-lucide="chevron-down" class="w-4 h-4 text-slate-500 shrink-0 ${idx === 0 ? 'rotate-180' : ''}"></i>
              </button>
            </h3>
            <div id="faq-panel-i-${idx}" class="px-5 pb-4 text-sm text-slate-600 dark:text-slate-300 ${idx === 0 ? '' : 'hidden'}">${escapeHtmlAttr(f.answer)}</div>
          </div>`
          )
          .join('')}
      </div>
    </section>

    ${renderConsultationSectionHtml({ defaultService: ind.solutionType, defaultIndustry: ind.industryValue })}
  `;

  return renderDocumentShell({
    title: ind.title,
    description: ind.metaDescription,
    canonicalUrl: `${STUDIO_CONTACT.siteUrl}${ind.url}`,
    currentPath: ind.url,
    entryScript: '/src/pages/subpage.ts',
    structuredData,
    mainHtml
  });
}

function buildProjectCaseStudyPage(proj: ProjectCaseStudy): string {
  const { html: breadcrumbHtml, jsonLd: breadcrumbLd } = renderBreadcrumbs([
    { name: 'Home', url: '/' },
    { name: 'Projects', url: '/projects/' },
    { name: proj.title, url: proj.url }
  ]);

  const structuredData = [
    breadcrumbLd,
    {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: proj.title,
      description: proj.summary,
      url: `${STUDIO_CONTACT.siteUrl}${proj.url}`,
      author: { '@type': 'Organization', name: 'Vebzio Studio' }
    }
  ];

  const mainHtml = `
    <section class="bg-blueprint-grid border-b border-slate-200 dark:border-slate-800 py-14 sm:py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        ${breadcrumbHtml}
        <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-semibold bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 border border-brand-200/70 dark:border-brand-700/50 mb-4">
          ${escapeHtmlAttr(proj.engagementTag)} • ${escapeHtmlAttr(proj.city)}
        </span>
        <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-950 dark:text-white leading-tight mb-4 max-w-4xl">
          ${escapeHtmlAttr(proj.title)}
        </h1>
        <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl mb-6">${escapeHtmlAttr(proj.summary)}</p>
        <div class="flex flex-wrap gap-2">
          ${proj.stack.map((t) => `<span class="px-3 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-200">${escapeHtmlAttr(t)}</span>`).join('')}
        </div>
      </div>
    </section>

    <section class="py-14 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <!-- 1. Project Overview & 10. Visual UI Preview -->
      <div class="grid lg:grid-cols-12 gap-8 items-start">
        <div class="lg:col-span-6 space-y-4">
          <h2 class="text-2xl font-extrabold text-slate-950 dark:text-white">1. Project Overview</h2>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtmlAttr(proj.overview)}</p>
          <h2 class="text-2xl font-extrabold text-slate-950 dark:text-white pt-4">2. Business Challenge</h2>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtmlAttr(proj.businessChallenge)}</p>
          <h2 class="text-2xl font-extrabold text-slate-950 dark:text-white pt-4">3. Existing Problems</h2>
          <ul class="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            ${proj.existingProblems.map((ep) => `<li class="flex items-start gap-2"><i data-lucide="arrow-right" class="w-4 h-4 text-rose-500 shrink-0 mt-0.5"></i><span>${escapeHtmlAttr(ep)}</span></li>`).join('')}
          </ul>
        </div>
        <div class="lg:col-span-6 space-y-3">
          <div class="text-xs font-mono uppercase tracking-wider text-slate-500">10. Representative Interface Preview</div>
          ${renderProductPreview(proj.previewKind)}
        </div>
      </div>

      <!-- 4-9 -->
      <div class="grid md:grid-cols-2 gap-8">
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card space-y-4">
          <h2 class="text-xl font-extrabold text-slate-950 dark:text-white">4. Proposed Solution &amp; 5. System Architecture</h2>
          <p class="text-sm text-slate-600 dark:text-slate-300">${escapeHtmlAttr(proj.proposedSolution)}</p>
          <ul class="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            ${proj.architecture.map((a) => `<li class="flex items-start gap-2"><i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i><span>${escapeHtmlAttr(a)}</span></li>`).join('')}
          </ul>
          <h3 class="text-base font-bold text-slate-950 dark:text-white pt-2">6. Technology Stack</h3>
          <div class="flex flex-wrap gap-2">
            ${proj.stack.map((t) => `<span class="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-xs font-mono">${escapeHtmlAttr(t)}</span>`).join('')}
          </div>
        </div>

        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card space-y-4">
          <h2 class="text-xl font-extrabold text-slate-950 dark:text-white">7. Key Features &amp; 8. Implementation</h2>
          <ul class="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            ${proj.keyFeatures.map((k) => `<li class="flex items-start gap-2"><i data-lucide="check" class="w-4 h-4 text-brand-500 shrink-0 mt-0.5"></i><span>${escapeHtmlAttr(k)}</span></li>`).join('')}
          </ul>
          <h3 class="text-base font-bold text-slate-950 dark:text-white pt-2">Implementation Approach</h3>
          <ul class="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            ${proj.implementation.map((im) => `<li class="flex items-start gap-2"><i data-lucide="arrow-right" class="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i><span>${escapeHtmlAttr(im)}</span></li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card space-y-4">
        <h2 class="text-xl font-extrabold text-slate-950 dark:text-white">9. Verified Benchmarks &amp; Targets</h2>
        <p class="text-xs font-mono text-slate-500">${escapeHtmlAttr(proj.verifiedResultsNote)}</p>
        <div class="grid sm:grid-cols-3 gap-4">
          ${proj.impactMetrics
            .map(
              (m) => `
            <div class="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
              <div class="text-xs text-slate-500">${escapeHtmlAttr(m.label)}</div>
              <div class="text-lg font-mono font-extrabold text-slate-950 dark:text-white mt-1">${escapeHtmlAttr(m.value)}</div>
            </div>`
            )
            .join('')}
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6">
        <div class="space-y-1">
          <h2 class="text-lg font-bold text-slate-950 dark:text-white">11. Related Services &amp; Solutions</h2>
          <div class="flex flex-wrap gap-4 text-sm font-semibold">
            ${proj.relatedServices.map((rs) => `<a href="${escapeHtmlAttr(rs.url)}" class="text-brand-600 dark:text-brand-400 hover:underline">${escapeHtmlAttr(rs.label)} →</a>`).join('')}
            <a href="${escapeHtmlAttr(proj.relatedIndustryUrl.url)}" class="text-emerald-600 dark:text-emerald-400 hover:underline">${escapeHtmlAttr(proj.relatedIndustryUrl.label)} →</a>
          </div>
        </div>
        <a href="#contact" class="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold">12. Discuss Similar Solution</a>
      </div>
    </section>

    ${renderConsultationSectionHtml({ defaultService: proj.solutionType })}
  `;

  return renderDocumentShell({
    title: `${proj.title} — Case Study | Vebzio Studio`,
    description: proj.summary,
    canonicalUrl: `${STUDIO_CONTACT.siteUrl}${proj.url}`,
    currentPath: proj.url,
    entryScript: '/src/pages/subpage.ts',
    structuredData,
    mainHtml
  });
}

function buildProjectsIndexPage(): string {
  const { html: breadcrumbHtml, jsonLd: breadcrumbLd } = renderBreadcrumbs([
    { name: 'Home', url: '/' },
    { name: 'Projects', url: '/projects/' }
  ]);

  const categories = ['All', 'Web & Apps', 'Custom Software & IT', 'AI & BI Dashboards', 'E-Commerce'];

  const mainHtml = `
    <section class="bg-blueprint-grid border-b border-slate-200 dark:border-slate-800 py-14 sm:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        ${breadcrumbHtml}
        <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-semibold bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 border border-brand-200/70 dark:border-brand-700/50 mb-4">
          PORTFOLIO &amp; SYSTEM BLUEPRINTS
        </span>
        <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-950 dark:text-white mb-4">
          Engineered Solution Blueprints &amp; Case Studies
        </h1>
        <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl">
          Inspect how Vebzio Studio architects scalable websites, web applications, manufacturing ERPs, e-commerce stores, and AI automation pipelines.
        </p>
      </div>
    </section>

    <section class="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="flex flex-wrap gap-2">
          ${categories
            .map(
              (c, i) => `
            <button type="button" data-catalog-filter="${escapeHtmlAttr(c)}" aria-pressed="${i === 0}"
              class="${i === 0 ? 'px-4 py-2 rounded-xl text-sm font-semibold bg-brand-600 text-white shadow-sm transition' : 'px-4 py-2 rounded-xl text-sm font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 transition'}">
              ${escapeHtmlAttr(c)}
            </button>`
            )
            .join('')}
        </div>
        <div class="relative sm:w-64">
          <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"></i>
          <input type="search" id="catalogSearchInput" aria-label="Search projects" placeholder="Search projects or stack..."
            class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm" />
        </div>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${PROJECT_CASE_STUDIES.map(
          (cs) => `
          <article data-catalog-card data-catalog-category="${escapeHtmlAttr(cs.category)}"
            class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card flex flex-col justify-between hover:border-brand-500/60 transition">
            <div>
              <div class="flex items-center justify-between text-xs mb-3">
                <span class="px-2.5 py-1 rounded-full font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">${escapeHtmlAttr(cs.category)}</span>
                <span class="font-mono text-emerald-600 dark:text-emerald-400">${escapeHtmlAttr(cs.city)}</span>
              </div>
              <p class="text-[11px] font-mono uppercase text-brand-600 dark:text-brand-400 mb-1">${escapeHtmlAttr(cs.engagementTag)}</p>
              <h2 class="text-lg font-bold text-slate-950 dark:text-white mb-2">${escapeHtmlAttr(cs.title)}</h2>
              <p class="text-sm text-slate-600 dark:text-slate-300 mb-4">${escapeHtmlAttr(cs.summary)}</p>
            </div>
            <div class="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
              <span class="text-xs font-mono text-slate-500">${escapeHtmlAttr(cs.stack.slice(0, 3).join(' • '))}</span>
              <a href="${escapeHtmlAttr(cs.url)}" class="shrink-0 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline">
                <span>View Case Study</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </a>
            </div>
          </article>`
        ).join('')}
      </div>

      <div id="catalogEmptyState" class="hidden rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center">
        <p class="font-semibold text-slate-900 dark:text-white mb-2">No projects match your current filter</p>
        <button type="button" id="catalogResetBtn" class="px-4 py-2 rounded-xl bg-brand-600 text-white text-sm font-semibold">Reset Filters</button>
      </div>
    </section>

    ${renderConsultationSectionHtml()}
  `;

  return renderDocumentShell({
    title: 'Projects & Case Studies — Vebzio Studio',
    description: 'Explore Vebzio Studio architecture case studies across websites, SaaS web apps, manufacturing ERP, e-commerce, and AI automation.',
    canonicalUrl: 'https://vebziostudio.me/projects/',
    currentPath: '/projects/',
    entryScript: '/src/pages/subpage.ts',
    structuredData: [breadcrumbLd],
    mainHtml
  });
}

function buildInsightArticlePage(article: InsightArticle): string {
  const { html: breadcrumbHtml, jsonLd: breadcrumbLd } = renderBreadcrumbs([
    { name: 'Home', url: '/' },
    { name: 'Insights', url: '/insights/' },
    { name: article.title, url: article.url }
  ]);

  const structuredData = [
    breadcrumbLd,
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.metaDescription,
      datePublished: article.publishedDate,
      dateModified: article.updatedDate,
      author: {
        '@type': 'Organization',
        name: article.authorName,
        url: 'https://vebziostudio.me/about/'
      },
      publisher: {
        '@type': 'Organization',
        name: 'Vebzio Studio',
        logo: { '@type': 'ImageObject', url: 'https://vebziostudio.me/assets/logo-512.png' }
      },
      mainEntityOfPage: `${STUDIO_CONTACT.siteUrl}${article.url}`
    }
  ];

  const mainHtml = `
    <article class="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <header class="space-y-4 border-b border-slate-200 dark:border-slate-800 pb-8">
        ${breadcrumbHtml}
        <div class="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
          <span class="px-2.5 py-1 rounded-full bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 font-semibold">${escapeHtmlAttr(article.category)}</span>
          <span>Published: ${escapeHtmlAttr(article.publishedDate)}</span>
          <span>• Updated: ${escapeHtmlAttr(article.updatedDate)}</span>
          <span>• ${escapeHtmlAttr(article.readTime)}</span>
        </div>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white leading-tight">${escapeHtmlAttr(article.title)}</h1>
        <div class="text-xs text-slate-600 dark:text-slate-400">
          By <strong class="text-slate-900 dark:text-white">${escapeHtmlAttr(article.authorName)}</strong> — ${escapeHtmlAttr(article.authorRole)}
        </div>
      </header>

      <div class="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 sm:p-6">
        <div class="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-1.5">Direct Answer</div>
        <p class="text-sm sm:text-base text-slate-900 dark:text-slate-100 leading-relaxed font-medium">${escapeHtmlAttr(article.directAnswer)}</p>
      </div>

      <p class="text-base text-slate-700 dark:text-slate-300 leading-relaxed">${escapeHtmlAttr(article.intro)}</p>

      <div class="space-y-8">
        ${article.sections
          .map(
            (sec) => `
          <section class="space-y-3">
            <h2 class="text-2xl font-extrabold text-slate-950 dark:text-white">${escapeHtmlAttr(sec.heading)}</h2>
            ${sec.paragraphs.map((p) => `<p class="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">${escapeHtmlAttr(p)}</p>`).join('')}
            ${
              sec.bullets
                ? `<ul class="space-y-2 pt-1 text-sm text-slate-700 dark:text-slate-300">
                    ${sec.bullets.map((b) => `<li class="flex items-start gap-2.5"><i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i><span>${escapeHtmlAttr(b)}</span></li>`).join('')}
                  </ul>`
                : ''
            }
          </section>`
          )
          .join('')}
      </div>

      ${
        article.comparisonRows && article.comparisonHeaders
          ? `<div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 overflow-hidden shadow-card">
              <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr class="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-xs font-mono uppercase text-slate-500">
                      <th class="py-3 px-4">${escapeHtmlAttr(article.comparisonHeaders[0])}</th>
                      <th class="py-3 px-4">${escapeHtmlAttr(article.comparisonHeaders[1])}</th>
                      <th class="py-3 px-4">${escapeHtmlAttr(article.comparisonHeaders[2])}</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                    ${article.comparisonRows
                      .map(
                        (r) => `
                      <tr>
                        <td class="py-3 px-4 font-bold text-slate-900 dark:text-white">${escapeHtmlAttr(r.factor)}</td>
                        <td class="py-3 px-4 text-slate-700 dark:text-slate-300">${escapeHtmlAttr(r.optionA)}</td>
                        <td class="py-3 px-4 text-brand-600 dark:text-brand-400 font-medium">${escapeHtmlAttr(r.optionB)}</td>
                      </tr>`
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>
            </div>`
          : ''
      }

      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card space-y-3">
        <h2 class="text-lg font-extrabold text-slate-950 dark:text-white">Key Takeaways</h2>
        <ul class="space-y-2 text-sm text-slate-700 dark:text-slate-300">
          ${article.keyTakeaways.map((k) => `<li class="flex items-start gap-2"><i data-lucide="check" class="w-4 h-4 text-brand-500 shrink-0 mt-0.5"></i><span>${escapeHtmlAttr(k)}</span></li>`).join('')}
        </ul>
      </div>

      <div class="grid sm:grid-cols-2 gap-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-sm">
        <div>
          <h3 class="text-xs font-mono uppercase tracking-wider text-slate-500 mb-2">Explore Vebzio Studio</h3>
          <ul class="space-y-1.5">
            ${article.internalLinks.map((l) => `<li><a href="${escapeHtmlAttr(l.url)}" class="text-brand-600 dark:text-brand-400 hover:underline font-medium">${escapeHtmlAttr(l.label)} →</a></li>`).join('')}
          </ul>
        </div>
        <div>
          <h3 class="text-xs font-mono uppercase tracking-wider text-slate-500 mb-2">Authoritative References</h3>
          <ul class="space-y-1.5">
            ${article.externalReferences.map((r) => `<li><a href="${escapeHtmlAttr(r.url)}" target="_blank" rel="noopener noreferrer" class="text-slate-700 dark:text-slate-300 hover:underline inline-flex items-center gap-1">${escapeHtmlAttr(r.label)} <i data-lucide="external-link" class="w-3 h-3"></i></a></li>`).join('')}
          </ul>
        </div>
      </div>
    </article>

    ${renderConsultationSectionHtml()}
  `;

  return renderDocumentShell({
    title: `${article.title} — Vebzio Studio Insights`,
    description: article.metaDescription,
    canonicalUrl: `${STUDIO_CONTACT.siteUrl}${article.url}`,
    currentPath: article.url,
    entryScript: '/src/pages/subpage.ts',
    structuredData,
    mainHtml
  });
}

function buildInsightsIndexPage(): string {
  const { html: breadcrumbHtml, jsonLd: breadcrumbLd } = renderBreadcrumbs([
    { name: 'Home', url: '/' },
    { name: 'Insights', url: '/insights/' }
  ]);
  const categories = ['All', ...Array.from(new Set(INSIGHT_ARTICLES.map((a) => a.category)))];

  const mainHtml = `
    <section class="bg-blueprint-grid border-b border-slate-200 dark:border-slate-800 py-14 sm:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        ${breadcrumbHtml}
        <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-semibold bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 border border-brand-200/70 dark:border-brand-700/50 mb-4">
          RESOURCE CENTER &amp; GUIDES
        </span>
        <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-950 dark:text-white mb-4">
          Practical Guides on Websites, Web Apps, Software &amp; Automation
        </h1>
        <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl">
          Clear, honest answers for Indian business owners evaluating website pricing, custom software, CRM adoption, e-commerce, and AI workflows.
        </p>
      </div>
    </section>

    <section class="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="flex flex-wrap gap-2">
          ${categories
            .map(
              (c, i) => `
            <button type="button" data-catalog-filter="${escapeHtmlAttr(c)}" aria-pressed="${i === 0}"
              class="${i === 0 ? 'px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-brand-600 text-white shadow-sm transition' : 'px-4 py-2 rounded-xl text-xs sm:text-sm font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 transition'}">
              ${escapeHtmlAttr(c)}
            </button>`
            )
            .join('')}
        </div>
        <div class="relative sm:w-64">
          <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"></i>
          <input type="search" id="catalogSearchInput" aria-label="Search guides" placeholder="Search guides..."
            class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm" />
        </div>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${INSIGHT_ARTICLES.map(
          (art) => `
          <article data-catalog-card data-catalog-category="${escapeHtmlAttr(art.category)}"
            class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card flex flex-col justify-between hover:border-brand-500/60 transition">
            <div>
              <div class="flex items-center justify-between text-xs font-mono text-slate-500 mb-3">
                <span class="px-2.5 py-0.5 rounded-full bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 font-semibold">${escapeHtmlAttr(art.category)}</span>
                <span>${escapeHtmlAttr(art.readTime)}</span>
              </div>
              <h2 class="text-lg font-extrabold text-slate-950 dark:text-white mb-2">${escapeHtmlAttr(art.title)}</h2>
              <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">${escapeHtmlAttr(art.directAnswer)}</p>
            </div>
            <div class="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span class="text-slate-500">${escapeHtmlAttr(art.publishedDate)}</span>
              <a href="${escapeHtmlAttr(art.url)}" class="inline-flex items-center gap-1 font-semibold text-brand-600 dark:text-brand-400 hover:underline">
                <span>Read Guide</span>
                <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
              </a>
            </div>
          </article>`
        ).join('')}
      </div>

      <div id="catalogEmptyState" class="hidden rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center">
        <p class="font-semibold text-slate-900 dark:text-white mb-2">No articles matched your search</p>
        <button type="button" id="catalogResetBtn" class="px-4 py-2 rounded-xl bg-brand-600 text-white text-sm font-semibold">Reset Filters</button>
      </div>
    </section>

    ${renderConsultationSectionHtml()}
  `;

  return renderDocumentShell({
    title: 'Insights & Resource Center — Vebzio Studio',
    description:
      'Original guides on website development costs in India, websites vs web applications, CRM benefits, custom software, e-commerce, and AI automation.',
    canonicalUrl: 'https://vebziostudio.me/insights/',
    currentPath: '/insights/',
    entryScript: '/src/pages/subpage.ts',
    structuredData: [breadcrumbLd],
    mainHtml
  });
}

function buildAboutPage(): string {
  const { html: breadcrumbHtml, jsonLd: breadcrumbLd } = renderBreadcrumbs([
    { name: 'Home', url: '/' },
    { name: 'About', url: '/about/' }
  ]);

  const mainHtml = `
    <section class="bg-blueprint-grid border-b border-slate-200 dark:border-slate-800 py-14 sm:py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-8">
          ${breadcrumbHtml}
          <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-semibold bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 border border-brand-200/70 dark:border-brand-700/50 mb-4">
            ABOUT VEBZIO STUDIO
          </span>
          <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-950 dark:text-white mb-4 max-w-4xl">
            Helping Indian Businesses Build Scalable Websites, Web Apps &amp; Custom Software
          </h1>
          <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl">
            Our brand philosophy is simple: progress cleanly from Static Websites → Dynamic Websites → Web Applications → Custom Software → AI-Powered Business Automation—building only what drives real operational clarity and enquiries.
          </p>
        </div>
        <div class="lg:col-span-4 flex justify-center lg:justify-end">
          <div class="w-56 sm:w-64 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white p-6 shadow-card flex items-center justify-center">
            <img src="/assets/logo-full.png" alt="Vebzio Studio — Building Your Online Presence" width="220" height="210" class="w-full h-auto object-contain" />
          </div>
        </div>
      </div>
    </section>

    <section class="py-14 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        ${WHY_CHOOSE_VEBZIO.map(
          (w) => `
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-5 shadow-card">
            <div class="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-3">
              <i data-lucide="${escapeHtmlAttr(w.icon)}" class="w-5 h-5"></i>
            </div>
            <h2 class="text-base font-bold text-slate-950 dark:text-white mb-1">${escapeHtmlAttr(w.title)}</h2>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300">${escapeHtmlAttr(w.description)}</p>
          </div>`
        ).join('')}
      </div>

      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 sm:p-8 shadow-card grid md:grid-cols-2 gap-8 items-center">
        <div class="space-y-3">
          <h2 class="text-2xl font-extrabold text-slate-950 dark:text-white">Core Engineering Services</h2>
          <p class="text-sm text-slate-600 dark:text-slate-300">
            Serving businesses across Kolhapur, Pune, Mumbai, Maharashtra, and PAN India with structured remote sprints, transparent INR milestone billing, and direct engineering communication.
          </p>
          <div class="flex flex-wrap gap-3 pt-2">
            <a href="/pricing/" class="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold">Explore Pricing</a>
            <a href="/projects/" class="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold">View Blueprints</a>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3 text-xs">
          ${CORE_SERVICES.map(
            (s) => `
            <a href="${escapeHtmlAttr(s.url)}" class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-brand-500 transition">
              <div class="font-bold text-slate-900 dark:text-white">${escapeHtmlAttr(s.title)}</div>
              <div class="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 mt-1">${escapeHtmlAttr(s.startingPriceNote)}</div>
            </a>`
          ).join('')}
        </div>
      </div>
    </section>

    ${renderConsultationSectionHtml()}
  `;

  return renderDocumentShell({
    title: 'About Vebzio Studio — Website, Web App & Custom Software Agency in India',
    description:
      'Learn about Vebzio Studio’s engineering philosophy, transparent milestone approach, core services, and software delivery standards across India.',
    canonicalUrl: 'https://vebziostudio.me/about/',
    currentPath: '/about/',
    entryScript: '/src/pages/subpage.ts',
    structuredData: [breadcrumbLd],
    mainHtml
  });
}

function buildContactPage(): string {
  const { html: breadcrumbHtml, jsonLd: breadcrumbLd } = renderBreadcrumbs([
    { name: 'Home', url: '/' },
    { name: 'Contact', url: '/contact/' }
  ]);

  const mainHtml = `
    <section class="bg-blueprint-grid border-b border-slate-200 dark:border-slate-800 py-12 sm:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        ${breadcrumbHtml}
        <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-950 dark:text-white mb-3">
          Get a Free Project Consultation
        </h1>
        <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
          Share your requirements or reach us directly via WhatsApp, phone, or email during IST business hours (${STUDIO_CONTACT.hours}).
        </p>
      </div>
    </section>

    ${renderConsultationSectionHtml({ sectionId: 'contact' })}
  `;

  return renderDocumentShell({
    title: 'Contact Vebzio Studio — Request a Free Project Consultation',
    description:
      'Contact Vebzio Studio to discuss website development, web applications, custom software, or AI automation for your business.',
    canonicalUrl: 'https://vebziostudio.me/contact/',
    currentPath: '/contact/',
    entryScript: '/src/pages/subpage.ts',
    structuredData: [breadcrumbLd],
    mainHtml
  });
}

function buildPricingPage(canonicalPath: string): string {
  const { html: breadcrumbHtml, jsonLd: breadcrumbLd } = renderBreadcrumbs([
    { name: 'Home', url: '/' },
    { name: 'Pricing', url: '/pricing/' }
  ]);

  const structuredData = [
    breadcrumbLd,
    {
      '@context': 'https://schema.org',
      '@type': 'OfferCatalog',
      name: 'Vebzio Studio Official Service Packages',
      url: 'https://vebziostudio.me/pricing/',
      provider: {
        '@type': 'ProfessionalService',
        name: 'Vebzio Studio',
        url: 'https://vebziostudio.me/',
        telephone: STUDIO_CONTACT.phoneDisplay,
        email: STUDIO_CONTACT.email
      },
      itemListElement: [
        { '@type': 'Offer', name: 'Starter Website', price: '4999', priceCurrency: 'INR' },
        { '@type': 'Offer', name: 'Business Website', price: '9999', priceCurrency: 'INR' },
        { '@type': 'Offer', name: 'Premium Website', price: '14999', priceCurrency: 'INR' },
        { '@type': 'Offer', name: 'E-Commerce Website', price: '19999', priceCurrency: 'INR' },
        { '@type': 'Offer', name: 'Basic Application', price: '14999', priceCurrency: 'INR' },
        { '@type': 'Offer', name: 'Professional Application', price: '29999', priceCurrency: 'INR' },
        { '@type': 'Offer', name: 'Advanced Application', price: '49999', priceCurrency: 'INR' },
        { '@type': 'Offer', name: 'Business Software', price: '99999', priceCurrency: 'INR' },
        { '@type': 'Offer', name: 'Professional Enterprise Software', price: '149999', priceCurrency: 'INR' },
        { '@type': 'Offer', name: 'Enterprise Custom Software', price: '199999', priceCurrency: 'INR' }
      ]
    }
  ];

  const mainHtml = `
    <div class="bg-blueprint-grid py-10 sm:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        ${breadcrumbHtml}
        <section class="max-w-3xl space-y-3" aria-label="Pricing Summary">
          <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">Transparent INR Packages for Sites, Web Apps &amp; Software</h1>
          <p class="summary text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Vebzio Studio is a custom website and software agency in Kolhapur, India. Site plans start at ₹4,999, web apps at ₹14,999, and custom software at ₹99,999. Every project includes written scope, 2 design edits, and 100% code ownership.
          </p>
        </section>
      </div>
      <section id="pricing" aria-label="Vebzio Studio Service Packages and Pricing">
        <div id="pricingSectionMount"></div>
      </section>
    </div>
  `;

  return renderDocumentShell({
    title: 'Website, Web App & Software Pricing India | Vebzio Studio',
    description:
      'Vebzio Studio INR pricing: custom sites from ₹4,999, web apps from ₹14,999, and custom software from ₹99,999 with milestone billing.',
    canonicalUrl: `${STUDIO_CONTACT.siteUrl}${canonicalPath}`,
    currentPath: '/pricing/',
    entryScript: '/src/pages/pricing.ts',
    structuredData,
    mainHtml
  });
}

function buildSitemapXml(): string {
  const today = '2026-12-19';
  const urls: Array<{ loc: string; priority: string; freq: string }> = [
    { loc: 'https://vebziostudio.me/', priority: '1.0', freq: 'weekly' },
    { loc: 'https://vebziostudio.me/pricing/', priority: '0.9', freq: 'weekly' },
    { loc: 'https://vebziostudio.me/about/', priority: '0.7', freq: 'monthly' },
    { loc: 'https://vebziostudio.me/contact/', priority: '0.8', freq: 'monthly' },
    { loc: 'https://vebziostudio.me/projects/', priority: '0.8', freq: 'weekly' },
    { loc: 'https://vebziostudio.me/insights/', priority: '0.8', freq: 'weekly' },
    ...SERVICE_LANDING_PAGES.map((s) => ({
      loc: `${STUDIO_CONTACT.siteUrl}${s.url}`,
      priority: '0.9',
      freq: 'weekly'
    })),
    ...INDUSTRY_LANDING_PAGES.map((i) => ({
      loc: `${STUDIO_CONTACT.siteUrl}${i.url}`,
      priority: '0.8',
      freq: 'monthly'
    })),
    ...PROJECT_CASE_STUDIES.map((p) => ({
      loc: `${STUDIO_CONTACT.siteUrl}${p.url}`,
      priority: '0.7',
      freq: 'monthly'
    })),
    ...INSIGHT_ARTICLES.map((a) => ({
      loc: `${STUDIO_CONTACT.siteUrl}${a.url}`,
      priority: '0.7',
      freq: 'monthly'
    })),
    { loc: 'https://vebziostudio.me/privacy.html', priority: '0.3', freq: 'yearly' },
    { loc: 'https://vebziostudio.me/terms.html', priority: '0.3', freq: 'yearly' }
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.freq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
}

function main() {
  writeHtmlFile('index.html', buildHomepage());
  writeHtmlFile('pricing/index.html', buildPricingPage('/pricing/'));
  writeHtmlFile('pricing.html', buildPricingPage('/pricing/'));
  writeHtmlFile('about/index.html', buildAboutPage());
  writeHtmlFile('contact/index.html', buildContactPage());
  writeHtmlFile('projects/index.html', buildProjectsIndexPage());
  writeHtmlFile('insights/index.html', buildInsightsIndexPage());

  for (const srv of SERVICE_LANDING_PAGES) {
    writeHtmlFile(`services/${srv.slug}/index.html`, buildServicePage(srv));
  }
  for (const ind of INDUSTRY_LANDING_PAGES) {
    writeHtmlFile(`solutions/${ind.slug}/index.html`, buildIndustryPage(ind));
  }
  for (const proj of PROJECT_CASE_STUDIES) {
    writeHtmlFile(`projects/${proj.slug}/index.html`, buildProjectCaseStudyPage(proj));
  }
  for (const art of INSIGHT_ARTICLES) {
    writeHtmlFile(`insights/${art.slug}/index.html`, buildInsightArticlePage(art));
  }

  writeHtmlFile('public/sitemap.xml', buildSitemapXml());

  const totalPages =
    7 +
    SERVICE_LANDING_PAGES.length +
    INDUSTRY_LANDING_PAGES.length +
    PROJECT_CASE_STUDIES.length +
    INSIGHT_ARTICLES.length;
  console.log(`Generated ${totalPages} static HTML entrypoints and updated public/sitemap.xml.`);
}

main();

