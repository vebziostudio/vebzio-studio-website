import { EXPECTED_TIMELINES, INDUSTRIES, SOLUTION_TYPES, CITIES, BUDGET_RANGES } from '../src/shared/validation.js';
import { STUDIO_CONTACT } from '../src/data/studioData.js';

export const VALID_CSP =
  "default-src 'self'; img-src 'self' data: https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://stats.g.doubleclick.net https://www.google.com https://www.google.co.in; style-src 'self' 'unsafe-inline'; script-src 'self' https://www.googletagmanager.com https://tagmanager.google.com; font-src 'self' data:; connect-src 'self' http://localhost:3001 http://127.0.0.1:3001 https://api.web3forms.com https://*.supabase.co https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://stats.g.doubleclick.net https://www.google.com; frame-src https://www.googletagmanager.com; base-uri 'self'; form-action 'self';";

export function escapeHtmlAttr(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export const NAV_SERVICES = [
  { label: 'Website Development', href: '/services/website-development/', desc: 'Business, corporate, landing & portfolio sites' },
  { label: 'Web Application Development', href: '/services/web-app-development/', desc: 'CRM portals, booking apps, SaaS & dashboards' },
  { label: 'Custom Software Development', href: '/services/custom-software/', desc: 'Tailored ERP, inventory, billing & reporting' },
  { label: 'AI & Business Automation', href: '/services/ai-automation/', desc: 'WhatsApp automation, document OCR & workflows' },
  { label: 'E-Commerce Development', href: '/services/ecommerce/', desc: 'Online storefronts, cart & verified checkout' }
] as const;

export const NAV_SOLUTIONS = [
  { label: 'Real Estate', href: '/solutions/real-estate/' },
  { label: 'Healthcare & Clinics', href: '/solutions/healthcare/' },
  { label: 'Restaurants & Hospitality', href: '/solutions/restaurants/' },
  { label: 'Manufacturing', href: '/solutions/manufacturing/' },
  { label: 'Educational Institutes', href: '/solutions/education/' },
  { label: 'Gyms & Fitness', href: '/solutions/fitness/' },
  { label: 'Marketing Agencies', href: '/solutions/agencies/' }
] as const;

export function renderHeaderHtml(currentPath: string, isHomepage = false): string {
  const isActive = (prefix: string) =>
    prefix === '/'
      ? currentPath === '/'
      : currentPath === prefix || currentPath.startsWith(prefix);

  const linkClass = (active: boolean) =>
    active
      ? 'text-brand-600 dark:text-brand-400 font-semibold transition'
      : 'hover:text-brand-600 dark:hover:text-white transition';

  const ctaHref = isHomepage ? '#contact' : '/contact/';

  return `
  <a href="#main-content" class="sr-skip-link">Skip to main content</a>

  <!-- Sticky Navigation Header -->
  <header class="sticky top-0 z-40 glass-header">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
      <a href="/" class="flex items-center gap-2.5 group shrink-0" aria-label="Vebzio Studio Home">
        <span class="w-9 h-9 rounded-xl bg-slate-900 dark:bg-slate-800 border border-slate-700/80 flex items-center justify-center shadow-sm shrink-0">
          <svg class="w-6 h-6" width="24" height="24" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="nav-v-grad" x1="14" y1="14" x2="48" y2="50" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#818CF8"/>
                <stop offset="55%" stop-color="#4F46E5"/>
                <stop offset="100%" stop-color="#10B981"/>
              </linearGradient>
            </defs>
            <path d="M15 17H24.2L32 35.5L39.8 17H49L35.4 48.5H28.6L15 17Z" fill="url(#nav-v-grad)"/>
            <circle cx="49" cy="45" r="5" fill="#10B981"/>
            <circle cx="49" cy="45" r="2.2" fill="#ECFDF5"/>
          </svg>
        </span>
        <span class="font-display font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
          Vebzio<span class="text-brand-600 dark:text-brand-400">Studio</span>
        </span>
      </a>

      <nav class="hidden xl:flex items-center gap-5 text-sm font-medium text-slate-600 dark:text-slate-300" aria-label="Primary Navigation">
        <a href="/" ${isActive('/') ? 'aria-current="page"' : ''} class="${linkClass(isActive('/'))}">Home</a>

        <div class="relative" data-nav-dropdown>
          <button type="button" data-nav-dropdown-btn aria-expanded="false"
            class="inline-flex items-center gap-1 py-2 ${linkClass(isActive('/services/'))}">
            <span>Services</span>
            <i data-lucide="chevron-down" class="w-3.5 h-3.5"></i>
          </button>
          <div data-nav-dropdown-menu class="hidden absolute left-0 top-full pt-2 w-72 z-50">
            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-2xl p-2 space-y-1">
              ${NAV_SERVICES.map(
                (item) => `
              <a href="${item.href}" class="block px-3 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition">
                <div class="text-xs font-bold text-slate-900 dark:text-white">${escapeHtmlAttr(item.label)}</div>
                <div class="text-[11px] text-slate-500 dark:text-slate-400">${escapeHtmlAttr(item.desc)}</div>
              </a>`
              ).join('')}
            </div>
          </div>
        </div>

        <div class="relative" data-nav-dropdown>
          <button type="button" data-nav-dropdown-btn aria-expanded="false"
            class="inline-flex items-center gap-1 py-2 ${linkClass(isActive('/solutions/'))}">
            <span>Solutions</span>
            <i data-lucide="chevron-down" class="w-3.5 h-3.5"></i>
          </button>
          <div data-nav-dropdown-menu class="hidden absolute left-0 top-full pt-2 w-60 z-50">
            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-2xl p-2 space-y-0.5">
              ${NAV_SOLUTIONS.map(
                (item) => `
              <a href="${item.href}" class="block px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-brand-600 dark:hover:text-brand-400 transition">
                ${escapeHtmlAttr(item.label)}
              </a>`
              ).join('')}
            </div>
          </div>
        </div>

        <a href="/projects/" ${isActive('/projects/') ? 'aria-current="page"' : ''} class="${linkClass(isActive('/projects/'))}">Projects</a>
        <a href="/pricing/" ${isActive('/pricing') ? 'aria-current="page"' : ''} class="${linkClass(isActive('/pricing'))}">Pricing</a>
        <a href="/insights/" ${isActive('/insights/') ? 'aria-current="page"' : ''} class="${linkClass(isActive('/insights/'))}">Insights</a>
        <a href="/about/" ${isActive('/about/') ? 'aria-current="page"' : ''} class="${linkClass(isActive('/about/'))}">About</a>
        <a href="/contact/" ${isActive('/contact/') ? 'aria-current="page"' : ''} class="${linkClass(isActive('/contact/'))}">Contact</a>
      </nav>

      <div class="flex items-center gap-2.5 shrink-0">
        <button type="button" data-theme-toggle aria-pressed="false" aria-label="Switch to dark theme"
          class="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
          <svg data-icon="sun" class="w-4 h-4 hidden" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
          <svg data-icon="moon" class="w-4 h-4" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
        </button>

        <a href="${ctaHref}" data-cta-track="header_consultation"
          class="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition">
          <span>Get a Free Consultation</span>
          <svg class="w-4 h-4" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>

        <button type="button" id="mobileMenuBtn" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobileDrawer"
          class="xl:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200">
          <svg class="w-5 h-5" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
        </button>
      </div>
    </div>
  </header>

  <!-- Mobile Drawer -->
  <div id="drawerBackdrop" class="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-40 hidden" aria-hidden="true"></div>
  <aside id="mobileDrawer" role="dialog" aria-modal="true" aria-label="Mobile Navigation"
    class="fixed top-0 right-0 h-full w-80 max-w-full bg-white dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800 z-50 p-6 transform translate-x-full transition-transform duration-200 flex flex-col justify-between overflow-y-auto">
    <div>
      <div class="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
        <span class="font-display font-bold text-slate-900 dark:text-white">Vebzio Studio</span>
        <button type="button" id="drawerCloseBtn" aria-label="Close navigation menu"
          class="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
          <svg class="w-5 h-5" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <nav class="mt-5 flex flex-col gap-2 text-sm font-medium text-slate-700 dark:text-slate-200" aria-label="Mobile Primary Navigation">
        <a href="/" class="py-2 hover:text-brand-600 dark:hover:text-brand-400">Home</a>
        <div class="pt-1 pb-2 border-y border-slate-100 dark:border-slate-800/80">
          <div class="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Services</div>
          ${NAV_SERVICES.map(
            (s) => `<a href="${s.href}" class="block py-1.5 pl-2 text-xs hover:text-brand-600 dark:hover:text-brand-400">${escapeHtmlAttr(s.label)}</a>`
          ).join('')}
        </div>
        <div class="pt-1 pb-2 border-b border-slate-100 dark:border-slate-800/80">
          <div class="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Industry Solutions</div>
          ${NAV_SOLUTIONS.map(
            (s) => `<a href="${s.href}" class="block py-1.5 pl-2 text-xs hover:text-brand-600 dark:hover:text-brand-400">${escapeHtmlAttr(s.label)}</a>`
          ).join('')}
        </div>
        <a href="/projects/" class="py-2 hover:text-brand-600 dark:hover:text-brand-400">Projects</a>
        <a href="/pricing/" class="py-2 hover:text-brand-600 dark:hover:text-brand-400">Pricing</a>
        <a href="/insights/" class="py-2 hover:text-brand-600 dark:hover:text-brand-400">Insights &amp; Guides</a>
        <a href="/about/" class="py-2 hover:text-brand-600 dark:hover:text-brand-400">About</a>
        <a href="/contact/" class="py-2 hover:text-brand-600 dark:hover:text-brand-400">Contact</a>
        <a href="/admin.html" class="py-2 text-brand-600 dark:text-brand-400">Client &amp; Admin Portal</a>
      </nav>
    </div>
    <div class="pt-4 mt-6 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 space-y-2.5">
      <a href="${ctaHref}" class="block w-full text-center py-2.5 rounded-xl bg-brand-600 text-white font-semibold">
        Get a Free Consultation
      </a>
      <a href="https://wa.me/${STUDIO_CONTACT.whatsappNumber}" target="_blank" rel="noopener noreferrer"
        class="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
        <i data-lucide="message-square" class="w-3.5 h-3.5"></i> WhatsApp ${STUDIO_CONTACT.phoneDisplay}
      </a>
    </div>
  </aside>`;
}

export function renderFooterHtml(): string {
  return `
  <!-- Footer -->
  <footer class="bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-t border-slate-200 dark:border-slate-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-8 text-sm">
      <div class="lg:col-span-2 space-y-3">
        <div class="flex items-center gap-2.5">
          <span class="w-8 h-8 rounded-lg bg-slate-900 dark:bg-slate-800 border border-slate-700/80 flex items-center justify-center shrink-0">
            <svg class="w-5 h-5" width="20" height="20" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <path d="M15 17H24.2L32 35.5L39.8 17H49L35.4 48.5H28.6L15 17Z" fill="#6366F1"/>
              <circle cx="49" cy="45" r="5" fill="#10B981"/>
            </svg>
          </span>
          <div class="font-display font-extrabold text-lg text-slate-950 dark:text-white">Vebzio<span class="text-brand-600 dark:text-brand-400">Studio</span></div>
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-md">
          Vebzio Studio helps Indian businesses transform their ideas and operations into scalable digital solutions—progressing cleanly from Static Websites and Dynamic Websites to Web Applications, Custom Software, and AI-Powered Business Automation.
        </p>
        <div class="text-xs text-slate-500 dark:text-slate-400">
          Serving Kolhapur, Pune, Mumbai, Maharashtra &amp; PAN India.
        </div>
      </div>

      <div>
        <h3 class="font-bold text-slate-950 dark:text-white text-xs uppercase tracking-wider mb-3">Services</h3>
        <ul class="space-y-2 text-xs text-slate-600 dark:text-slate-400">
          ${NAV_SERVICES.map(
            (s) => `<li><a href="${s.href}" class="hover:text-brand-600 dark:hover:text-white">${escapeHtmlAttr(s.label)}</a></li>`
          ).join('')}
        </ul>
      </div>

      <div>
        <h3 class="font-bold text-slate-950 dark:text-white text-xs uppercase tracking-wider mb-3">Industry Solutions</h3>
        <ul class="space-y-2 text-xs text-slate-600 dark:text-slate-400">
          ${NAV_SOLUTIONS.map(
            (s) => `<li><a href="${s.href}" class="hover:text-brand-600 dark:hover:text-white">${escapeHtmlAttr(s.label)}</a></li>`
          ).join('')}
        </ul>
      </div>

      <div>
        <h3 class="font-bold text-slate-950 dark:text-white text-xs uppercase tracking-wider mb-3">Company &amp; Contact</h3>
        <ul class="space-y-2 text-xs text-slate-600 dark:text-slate-400">
          <li><a href="/projects/" class="hover:text-brand-600 dark:hover:text-white">Projects &amp; Case Studies</a></li>
          <li><a href="/pricing/" class="hover:text-brand-600 dark:hover:text-white">Pricing &amp; Packages</a></li>
          <li><a href="/insights/" class="hover:text-brand-600 dark:hover:text-white">Insights &amp; Guides</a></li>
          <li><a href="/about/" class="hover:text-brand-600 dark:hover:text-white">About Vebzio Studio</a></li>
          <li><a href="/contact/" class="hover:text-brand-600 dark:hover:text-white">Contact &amp; Consultation</a></li>
          <li><a href="/privacy.html" class="hover:text-brand-600 dark:hover:text-white">Privacy Policy</a></li>
          <li><a href="/terms.html" class="hover:text-brand-600 dark:hover:text-white">Terms &amp; Conditions</a></li>
          <li><a href="/admin.html" class="hover:text-brand-600 dark:hover:text-white">Client &amp; Admin Portal</a></li>
          <li class="pt-1">
            <a href="tel:+${STUDIO_CONTACT.whatsappNumber}" class="text-slate-950 dark:text-white font-semibold hover:underline">${STUDIO_CONTACT.phoneDisplay}</a>
          </li>
          <li>
            <a href="mailto:${STUDIO_CONTACT.email}" class="text-slate-950 dark:text-white font-semibold hover:underline">${STUDIO_CONTACT.email}</a>
          </li>
          <li class="pt-1 flex gap-3">
            <a href="${STUDIO_CONTACT.githubUrl}" target="_blank" rel="noopener noreferrer" class="hover:text-brand-600 dark:hover:text-white">GitHub</a>
            <a href="${STUDIO_CONTACT.instagramUrl}" target="_blank" rel="noopener noreferrer" class="hover:text-brand-600 dark:hover:text-white">Instagram</a>
          </li>
        </ul>
      </div>
    </div>
    <div class="border-t border-slate-200 dark:border-slate-900 py-5 text-center text-xs text-slate-500">
      © <span data-current-year>2026</span> Vebzio Studio (<span class="font-mono">vebziostudio.me</span>). All rights reserved.
    </div>
  </footer>

  <!-- Package Enquiry Modal Mount -->
  <div id="packageEnquiryModalRoot"></div>

  <!-- Floating Utilities & Live Toast -->
  <a href="https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=Hello%20Vebzio%20Studio,%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer"
    aria-label="Chat with Vebzio Studio on WhatsApp"
    class="fixed bottom-5 right-5 z-30 w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg flex items-center justify-center transition hover:scale-105">
    <svg class="w-5 h-5" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
  </a>

  <button type="button" id="backToTopBtn" aria-label="Scroll back to top"
    class="fixed bottom-20 right-5 z-30 w-11 h-11 rounded-full bg-slate-900 dark:bg-slate-800 border border-slate-700 text-white shadow-lg flex items-center justify-center opacity-0 pointer-events-none transition">
    <svg class="w-4 h-4" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
  </button>

  <div id="toastNotification" role="status" aria-live="polite"
    class="fixed bottom-5 left-5 z-50 max-w-sm rounded-xl bg-slate-900 text-white border border-slate-700 px-4 py-3 shadow-2xl flex items-center gap-3 text-xs font-medium translate-y-6 opacity-0 pointer-events-none transition duration-200">
    <span id="toastIndicator" class="h-2.5 w-2.5 rounded-full bg-emerald-400 shrink-0"></span>
    <span id="toastMessage">Notification</span>
  </div>`;
}

export function renderConsultationSectionHtml(options?: {
  defaultService?: string;
  defaultIndustry?: string;
  sectionId?: string;
}): string {
  const sectionId = options?.sectionId || 'contact';
  const defaultService = options?.defaultService || 'Website Development';
  const defaultIndustry = options?.defaultIndustry || '';

  return `
    <section id="${sectionId}" class="py-16 sm:py-24 bg-slate-100/70 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-12 gap-10 items-start">
          <div class="lg:col-span-5 space-y-6 min-w-0">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
              START YOUR PROJECT
            </span>
            <h2 class="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
              Have a Business Idea? Let's Build It.
            </h2>
            <p class="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              Tell us what your business needs. We'll help you identify the right digital solution—whether a fast business website, web application, custom software, or AI workflow automation.
            </p>

            <div class="flex flex-wrap gap-3">
              <a href="#enquiryName" data-cta-track="final_start_project"
                class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition">
                <span>Start Your Project</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </a>
              <a href="https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=Hello%20Vebzio%20Studio,%20I%20would%20like%20to%20discuss%20a%20digital%20project." target="_blank" rel="noopener noreferrer"
                data-cta-track="final_whatsapp"
                class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition">
                <i data-lucide="message-square" class="w-4 h-4"></i>
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div class="space-y-3 pt-2">
              <a href="tel:+${STUDIO_CONTACT.whatsappNumber}"
                class="flex items-center justify-between p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-brand-500/50 transition">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center">
                    <i data-lucide="phone" class="w-5 h-5"></i>
                  </div>
                  <div>
                    <div class="font-bold text-sm text-slate-900 dark:text-white">Call Engineering Lead</div>
                    <div id="contactPhoneDisplay" class="text-xs text-slate-600 dark:text-slate-400">${STUDIO_CONTACT.phoneDisplay}</div>
                  </div>
                </div>
                <i data-lucide="arrow-right" class="w-4 h-4 text-slate-400"></i>
              </a>

              <a href="mailto:${STUDIO_CONTACT.email}"
                class="flex items-center justify-between p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-brand-500/50 transition">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-slate-800 text-white flex items-center justify-center">
                    <i data-lucide="mail" class="w-5 h-5"></i>
                  </div>
                  <div>
                    <div class="font-bold text-sm text-slate-900 dark:text-white">Email Project Brief</div>
                    <div class="text-xs text-slate-600 dark:text-slate-400">${STUDIO_CONTACT.email}</div>
                  </div>
                </div>
                <i data-lucide="arrow-right" class="w-4 h-4 text-slate-400"></i>
              </a>
            </div>
          </div>

          <div class="lg:col-span-7 min-w-0 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 sm:p-8 shadow-card">
            <h3 class="text-xl font-bold text-slate-950 dark:text-white mb-1">Project Enquiry &amp; Consultation Form</h3>
            <p class="text-xs text-slate-500 dark:text-slate-400 mb-6">Only essential contact fields are mandatory. Optional details help us prepare a sharper scope.</p>

            <form id="enquiryForm" novalidate class="space-y-4">
              <div class="hidden" aria-hidden="true">
                <label for="enquiryWebsiteTrap">Leave this field empty</label>
                <input type="text" id="enquiryWebsiteTrap" name="websiteUrl" tabindex="-1" autocomplete="off" />
              </div>

              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label for="enquiryName" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Full Name *</label>
                  <input type="text" id="enquiryName" required placeholder="e.g. Rohan Kulkarni"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white" />
                  <p data-field-error="fullName" class="hidden mt-1 text-xs text-rose-500"></p>
                </div>

                <div>
                  <label for="enquiryCompany" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Business Name (Optional)</label>
                  <input type="text" id="enquiryCompany" placeholder="e.g. Sahyadri Enterprises"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white" />
                  <p data-field-error="companyName" class="hidden mt-1 text-xs text-rose-500"></p>
                </div>

                <div>
                  <label for="enquiryEmail" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Email Address *</label>
                  <input type="email" id="enquiryEmail" required placeholder="name@business.in"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white" />
                  <p data-field-error="email" class="hidden mt-1 text-xs text-rose-500"></p>
                </div>

                <div>
                  <label for="enquiryPhone" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Phone / WhatsApp *</label>
                  <input type="tel" id="enquiryPhone" required placeholder="+91 98220 12345"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white" />
                  <p data-field-error="phone" class="hidden mt-1 text-xs text-rose-500"></p>
                </div>

                <div>
                  <label for="enquiryIndustry" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Industry (Optional)</label>
                  <select id="enquiryIndustry" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white">
                    <option value="">Select industry (optional)</option>
                    ${INDUSTRIES.map(
                      (ind) =>
                        `<option value="${escapeHtmlAttr(ind)}" ${ind === defaultIndustry ? 'selected' : ''}>${escapeHtmlAttr(ind)}</option>`
                    ).join('')}
                  </select>
                </div>

                <div>
                  <label for="enquirySolution" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Required Service *</label>
                  <select id="enquirySolution" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white">
                    ${SOLUTION_TYPES.map(
                      (sol) =>
                        `<option value="${escapeHtmlAttr(sol)}" ${sol === defaultService ? 'selected' : ''}>${escapeHtmlAttr(sol)}</option>`
                    ).join('')}
                  </select>
                  <p data-field-error="solutionType" class="hidden mt-1 text-xs text-rose-500"></p>
                </div>

                <div>
                  <label for="enquiryBudget" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Estimated Budget (Optional)</label>
                  <select id="enquiryBudget" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white">
                    ${BUDGET_RANGES.map(
                      (b) =>
                        `<option value="${escapeHtmlAttr(b)}" ${b === 'To be discussed' ? 'selected' : ''}>${escapeHtmlAttr(b)}</option>`
                    ).join('')}
                  </select>
                  <p data-field-error="budgetRange" class="hidden mt-1 text-xs text-rose-500"></p>
                </div>

                <div>
                  <label for="enquiryTimeline" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Expected Timeline (Optional)</label>
                  <select id="enquiryTimeline" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white">
                    <option value="">Flexible / Not decided yet</option>
                    ${EXPECTED_TIMELINES.map(
                      (t) => `<option value="${escapeHtmlAttr(t)}">${escapeHtmlAttr(t)}</option>`
                    ).join('')}
                  </select>
                </div>
              </div>

              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label for="enquiryCity" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Location (Optional)</label>
                  <select id="enquiryCity" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white">
                    ${CITIES.map(
                      (c) =>
                        `<option value="${escapeHtmlAttr(c)}" ${c === 'PAN India / Global' ? 'selected' : ''}>${escapeHtmlAttr(c)}</option>`
                    ).join('')}
                  </select>
                  <p data-field-error="city" class="hidden mt-1 text-xs text-rose-500"></p>
                </div>

                <div>
                  <label for="enquiryPackageSelect" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Service Package (Optional)</label>
                  <select id="enquiryPackageSelect" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white">
                    <option value="">Custom consultation / Not decided</option>
                    <optgroup label="Website Development">
                      <option value="Starter Website">Starter Website — ₹4,999</option>
                      <option value="Business Website">Business Website — ₹9,999 (POPULAR)</option>
                      <option value="Premium Website">Premium Website — ₹14,999</option>
                      <option value="E-Commerce Website">E-Commerce Website — ₹19,999</option>
                    </optgroup>
                    <optgroup label="Application Development">
                      <option value="Basic Application">Basic Application — ₹14,999</option>
                      <option value="Professional Application">Professional Application — ₹29,999 (POPULAR)</option>
                      <option value="Advanced Application">Advanced Application — ₹49,999</option>
                    </optgroup>
                    <optgroup label="Custom Software Development">
                      <option value="Business Software">Business Software — ₹99,999</option>
                      <option value="Professional Enterprise Software">Professional Enterprise Software — ₹1,49,999 (POPULAR)</option>
                      <option value="Enterprise Custom Software">Enterprise Custom Software — ₹1,99,999</option>
                    </optgroup>
                    <optgroup label="AI &amp; Automation">
                      <option value="AI & Automation">AI &amp; Automation — Custom quote</option>
                    </optgroup>
                  </select>
                </div>
              </div>

              <div id="enquirySelectedPackageBar" data-pkg-category="" data-pkg-name="" data-pkg-price="" class="hidden flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-brand-50 dark:bg-brand-900/30 border border-brand-200/70 dark:border-brand-700/40 text-xs">
                <span id="enquirySelectedPackageText" class="font-mono font-semibold text-brand-700 dark:text-brand-300"></span>
                <button type="button" id="clearEnquiryPackageBtn" class="text-slate-500 hover:text-slate-900 dark:hover:text-white font-semibold">Clear</button>
              </div>

              <div>
                <label for="enquiryBrief" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Project Description *</label>
                <textarea id="enquiryBrief" rows="4" required placeholder="Describe what your business needs (website, web application, custom software, or automation) and your main goals..."
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white"></textarea>
                <p data-field-error="projectBrief" class="hidden mt-1 text-xs text-rose-500"></p>
              </div>

              <div>
                <label for="enquiryConsent" class="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
                  <input type="checkbox" id="enquiryConsent" class="mt-0.5 rounded border-slate-300 text-brand-600 focus:ring-brand-500" />
                  <span>I agree to Vebzio Studio's <a href="/privacy.html" class="text-brand-600 dark:text-brand-400 underline">Privacy Policy</a> and consent to being contacted regarding this enquiry.</span>
                </label>
                <p data-field-error="consentAccepted" class="hidden mt-1 text-xs text-rose-500"></p>
              </div>

              <button type="submit" id="enquirySubmitBtn"
                class="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white font-semibold text-sm sm:text-base transition">
                <span id="enquirySubmitLabel">Get a Free Consultation</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>

              <div id="enquiryStatusBanner" role="status" aria-live="polite" class="hidden"></div>

              <div id="enquiryStaticFallback" class="hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4 space-y-3">
                <p class="text-xs font-semibold text-slate-700 dark:text-slate-200">Instant Direct Channels (Pre-filled with your brief):</p>
                <div class="flex flex-wrap gap-3">
                  <a id="fallbackWhatsAppLink" href="#" target="_blank" rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold">
                    <i data-lucide="message-square" class="w-3.5 h-3.5"></i> Send Brief via WhatsApp
                  </a>
                  <a id="fallbackEmailLink" href="#"
                    class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold">
                    <i data-lucide="mail" class="w-3.5 h-3.5"></i> Open Pre-filled Email
                  </a>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>`;
}

