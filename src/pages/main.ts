import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '../styles/main.css';

import {
  ArrowRight,
  ArrowUp,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  Globe,
  Layers,
  LayoutTemplate,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Moon,
  Phone,
  RotateCcw,
  Search,
  SearchCheck,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sun,
  Terminal,
  Workflow,
  X,
  Zap,
  createIcons
} from 'lucide';

import {
  ARCHITECTURE_TABS,
  BUILD_SPECTRUM,
  CASE_STUDIES,
  DELIVERY_PROCESS,
  FAQ_ITEMS,
  SERVICE_PILLARS,
  STUDIO_CONTACT,
  type CaseStudy,
  type CaseStudyCategory
} from '../data/studioData';
import type { BudgetRange, City, SolutionType } from '../shared/validation';
import {
  buildMailtoEnquiryUrl,
  buildWhatsAppEnquiryUrl,
  submitEnquiryLead
} from '../services/api';
import { escapeHtml, initThemeController, showToast, trapFocus } from '../utils/dom';
import { initGtm, trackEvent } from '../utils/gtm';

const LUCIDE_ICON_SET = {
  ArrowRight,
  ArrowUp,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  Globe,
  Layers,
  LayoutTemplate,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Moon,
  Phone,
  RotateCcw,
  Search,
  SearchCheck,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sun,
  Terminal,
  Workflow,
  X,
  Zap
};

function refreshIcons(): void {
  createIcons({ icons: LUCIDE_ICON_SET });
}

const CITY_FOCUS_NOTES: Record<'Kolhapur' | 'Pune' | 'Mumbai', string> = {
  Kolhapur: 'Foundry & Manufacturing ERP • SME Static/Dynamic Sites • Local Search Dominance',
  Pune: 'B2B SaaS Web Apps • IT Architecture Advisory • Interactive BI Dashboards',
  Mumbai: 'Headless E-Commerce & Razorpay • AI Invoice Pipelines • Enterprise Portals'
};

function preselectSolutionAndScroll(solution: SolutionType, city?: City): void {
  const selectEl = document.getElementById('enquirySolution') as HTMLSelectElement | null;
  if (selectEl) {
    selectEl.value = solution;
  }
  if (city) {
    const cityEl = document.getElementById('enquiryCity') as HTMLSelectElement | null;
    if (cityEl) cityEl.value = city;
  }
  const contactSection = document.getElementById('contact');
  contactSection?.scrollIntoView({ behavior: 'smooth' });
  window.setTimeout(() => {
    (document.getElementById('enquiryName') as HTMLInputElement | null)?.focus();
  }, 400);
}

function initMobileDrawer(): void {
  const openBtn = document.getElementById('mobileMenuBtn');
  const closeBtn = document.getElementById('drawerCloseBtn');
  const drawer = document.getElementById('mobileDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  if (!openBtn || !closeBtn || !drawer || !backdrop) return;

  let releaseTrap: (() => void) | null = null;

  const close = () => {
    drawer.classList.add('translate-x-full');
    backdrop.classList.add('hidden');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('overflow-hidden');
    releaseTrap?.();
    releaseTrap = null;
    openBtn.focus();
  };

  const open = () => {
    drawer.classList.remove('translate-x-full');
    backdrop.classList.remove('hidden');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('overflow-hidden');
    releaseTrap = trapFocus(drawer, close);
  };

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  drawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));
}

function initArchitectureCard(): void {
  const codeEl = document.getElementById('archCodeDisplay');
  const filenameEl = document.getElementById('archFilename');
  const copyBtn = document.getElementById('archCopyBtn');
  const tabBtns = document.querySelectorAll<HTMLButtonElement>('[data-arch-tab]');
  const cityBtns = document.querySelectorAll<HTMLButtonElement>('[data-arch-city]');
  const cityNoteEl = document.getElementById('archCityNote');
  if (!codeEl || !filenameEl) return;

  let activeTab: 'config' | 'capabilities' | 'regional' = 'config';

  const renderTab = (tab: 'config' | 'capabilities' | 'regional') => {
    activeTab = tab;
    const data = ARCHITECTURE_TABS[tab];
    filenameEl.textContent = data.filename;
    codeEl.textContent = data.code;

    tabBtns.forEach((btn) => {
      const isSelected = btn.dataset.archTab === tab;
      btn.setAttribute('aria-selected', String(isSelected));
      btn.className = isSelected
        ? 'px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-brand-600 text-white transition'
        : 'px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-slate-400 hover:text-white hover:bg-slate-800/80 transition';
    });
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.archTab as 'config' | 'capabilities' | 'regional' | undefined;
      if (target) renderTab(target);
    });
  });

  cityBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const city = btn.dataset.archCity as 'Kolhapur' | 'Pune' | 'Mumbai' | undefined;
      if (!city || !cityNoteEl) return;
      cityNoteEl.textContent = `${city}: ${CITY_FOCUS_NOTES[city]}`;
      cityBtns.forEach((b) => {
        const active = b.dataset.archCity === city;
        b.setAttribute('aria-pressed', String(active));
        b.className = active
          ? 'px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
          : 'px-2.5 py-1 rounded-md text-xs font-medium text-slate-400 border border-slate-800 hover:text-slate-200';
      });
    });
  });

  copyBtn?.addEventListener('click', async () => {
    const code = ARCHITECTURE_TABS[activeTab].code;
    try {
      await navigator.clipboard.writeText(code);
      showToast(`Copied ${ARCHITECTURE_TABS[activeTab].filename} to clipboard.`, 'info');
    } catch {
      showToast('Clipboard permission unavailable in this browser context.', 'info');
    }
  });

  renderTab('config');
}

function renderBuildSpectrum(): void {
  const container = document.getElementById('buildSpectrumGrid');
  if (!container) return;

  container.innerHTML = BUILD_SPECTRUM.map(
    (item) => `
      <article class="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 shadow-card hover:border-brand-500/60 transition">
        <div>
          <div class="flex items-center justify-between gap-2 mb-4">
            <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-brand-50 text-brand-700 dark:bg-brand-900/50 dark:text-brand-200 border border-brand-200/70 dark:border-brand-700/50">
              ${escapeHtml(item.badge)}
            </span>
            <span class="text-xs font-mono text-slate-500 dark:text-slate-400">${escapeHtml(item.deliveryWindow)}</span>
          </div>
          <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-1">${escapeHtml(item.title)}</h3>
          <div class="text-sm font-mono font-bold text-emerald-700 dark:text-emerald-400 mb-2">${escapeHtml(item.startingBudget)}</div>
          <p class="text-xs font-semibold text-brand-600 dark:text-brand-400 mb-3">${escapeHtml(item.tagline)}</p>
          <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">${escapeHtml(item.description)}</p>
          <ul class="space-y-1.5 mb-5">
            ${item.bestFor
              .map(
                (useCase) => `
              <li class="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                <i data-lucide="check" class="w-3.5 h-3.5 text-emerald-500 shrink-0"></i>
                <span>${escapeHtml(useCase)}</span>
              </li>`
              )
              .join('')}
          </ul>
        </div>
        <div class="pt-4 border-t border-slate-100 dark:border-slate-800">
          <div class="flex flex-wrap gap-1.5 mb-4">
            ${item.stack
              .map(
                (tech) =>
                  `<span class="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[11px] font-mono text-slate-700 dark:text-slate-300">${escapeHtml(tech)}</span>`
              )
              .join('')}
          </div>
          <button type="button" data-select-solution="${escapeHtml(item.solutionType)}"
            class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 text-white hover:bg-brand-600 dark:bg-slate-800 dark:hover:bg-brand-600 transition">
            <span>Scope ${escapeHtml(item.title)}</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
        </div>
      </article>
    `
  ).join('');

  container.querySelectorAll<HTMLButtonElement>('[data-select-solution]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sol = btn.dataset.selectSolution as SolutionType;
      preselectSolutionAndScroll(sol);
    });
  });
}

function renderServicePillars(): void {
  const container = document.getElementById('servicePillarsGrid');
  if (!container) return;

  container.innerHTML = SERVICE_PILLARS.map(
    (pillar) => `
      <article class="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 hover:shadow-glow hover:border-brand-500/60 transition flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-4">
            <div class="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400 flex items-center justify-center border border-brand-200/70 dark:border-brand-700/40">
              <i data-lucide="${escapeHtml(pillar.icon)}" class="w-5 h-5"></i>
            </div>
            <span class="font-mono text-xs font-bold text-slate-400 dark:text-slate-500">PILLAR ${escapeHtml(pillar.number)}</span>
          </div>
          <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-2">${escapeHtml(pillar.title)}</h3>
          <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">${escapeHtml(pillar.summary)}</p>
          <ul class="space-y-2 mb-5">
            ${pillar.deliverables
              .map(
                (item) => `
              <li class="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                <i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-emerald-500 shrink-0"></i>
                <span>${escapeHtml(item)}</span>
              </li>`
              )
              .join('')}
          </ul>
        </div>
        <button type="button" data-pillar-solution="${escapeHtml(pillar.solutionType)}"
          class="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300">
          <span>Consult on this pillar</span>
          <i data-lucide="arrow-right" class="w-4 h-4 transition-transform group-hover:translate-x-1"></i>
        </button>
      </article>
    `
  ).join('');

  container.querySelectorAll<HTMLButtonElement>('[data-pillar-solution]').forEach((btn) => {
    btn.addEventListener('click', () => {
      preselectSolutionAndScroll(btn.dataset.pillarSolution as SolutionType);
    });
  });
}

function initCaseStudies(): void {
  const grid = document.getElementById('caseStudiesGrid');
  const emptyState = document.getElementById('caseStudiesEmpty');
  const filterBtns = document.querySelectorAll<HTMLButtonElement>('[data-cs-filter]');
  const searchInput = document.getElementById('caseStudySearch') as HTMLInputElement | null;
  const resetBtn = document.getElementById('resetCaseFiltersBtn');
  const countBadge = document.getElementById('caseStudyCount');

  const modal = document.getElementById('caseStudyModal');
  const modalCard = document.getElementById('caseStudyModalCard');
  const modalCloseBtn = document.getElementById('closeCaseStudyModal');
  const modalTitle = document.getElementById('modalCaseTitle');
  const modalMeta = document.getElementById('modalCaseMeta');
  const modalProblem = document.getElementById('modalCaseProblem');
  const modalArchList = document.getElementById('modalCaseArchitecture');
  const modalMetrics = document.getElementById('modalCaseMetrics');
  const modalStack = document.getElementById('modalCaseStack');
  const modalConsultBtn = document.getElementById('modalCaseConsultBtn');

  if (!grid || !emptyState) return;

  let activeCategory: CaseStudyCategory = 'All';
  let searchQuery = '';
  let releaseModalTrap: (() => void) | null = null;
  let lastFocusedTrigger: HTMLElement | null = null;
  let activeModalCase: CaseStudy | null = null;

  const closeModal = () => {
    if (!modal) return;
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('overflow-hidden');
    releaseModalTrap?.();
    releaseModalTrap = null;
    lastFocusedTrigger?.focus();
  };

  const openModal = (cs: CaseStudy, trigger: HTMLElement) => {
    if (!modal || !modalCard || !modalTitle || !modalMeta || !modalProblem || !modalArchList || !modalMetrics || !modalStack) {
      return;
    }
    activeModalCase = cs;
    lastFocusedTrigger = trigger;
    modalTitle.textContent = cs.title;
    modalMeta.textContent = `${cs.clientLabel} • ${cs.city} • ${cs.engagementTag}`;
    modalProblem.textContent = cs.problem;

    modalArchList.innerHTML = cs.architecture
      .map(
        (line) => `
        <li class="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
          <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500 mt-0.5 shrink-0"></i>
          <span>${escapeHtml(line)}</span>
        </li>`
      )
      .join('');

    modalMetrics.innerHTML = cs.impactMetrics
      .map(
        (m) => `
        <div class="rounded-xl bg-slate-100 dark:bg-slate-800/80 p-3 border border-slate-200 dark:border-slate-700">
          <div class="text-xs text-slate-500 dark:text-slate-400">${escapeHtml(m.label)}</div>
          <div class="text-base font-mono font-bold text-slate-900 dark:text-white mt-0.5">${escapeHtml(m.value)}</div>
        </div>`
      )
      .join('');

    modalStack.innerHTML = cs.stack
      .map(
        (tech) =>
          `<span class="px-2.5 py-1 rounded-md text-xs font-mono bg-brand-50 dark:bg-brand-900/50 text-brand-700 dark:text-brand-200 border border-brand-200/70 dark:border-brand-700/40">${escapeHtml(tech)}</span>`
      )
      .join('');

    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('overflow-hidden');
    // Track WhatsApp CTA clicks in GTM dataLayer
  document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me/"]').forEach((link) => {
    link.addEventListener('click', () => {
      trackEvent('whatsapp_click', { location: link.closest('section')?.id || 'floating' });
    });
  });

  refreshIcons();
    releaseModalTrap = trapFocus(modalCard, closeModal);
  };

  modalCloseBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  modalConsultBtn?.addEventListener('click', () => {
    const target = activeModalCase;
    closeModal();
    if (target) {
      preselectSolutionAndScroll(target.solutionType, target.city);
    }
  });

  const render = () => {
    const q = searchQuery.toLowerCase().trim();
    const filtered = CASE_STUDIES.filter((cs) => {
      const catMatch = activeCategory === 'All' || cs.category === activeCategory;
      const textMatch =
        q === '' ||
        `${cs.title} ${cs.clientLabel} ${cs.city} ${cs.summary} ${cs.stack.join(' ')}`
          .toLowerCase()
          .includes(q);
      return catMatch && textMatch;
    });

    if (countBadge) {
      countBadge.textContent = `Showing ${filtered.length} of ${CASE_STUDIES.length}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = '';
      grid.classList.add('hidden');
      emptyState.classList.remove('hidden');
      // Track WhatsApp CTA clicks in GTM dataLayer
  document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me/"]').forEach((link) => {
    link.addEventListener('click', () => {
      trackEvent('whatsapp_click', { location: link.closest('section')?.id || 'floating' });
    });
  });

  refreshIcons();
      return;
    }

    emptyState.classList.add('hidden');
    grid.classList.remove('hidden');

    grid.innerHTML = filtered
      .map(
        (cs) => `
        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 flex flex-col justify-between shadow-card hover:border-brand-500/60 transition">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                ${escapeHtml(cs.category)}
              </span>
              <span class="inline-flex items-center gap-1 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                <i data-lucide="map-pin" class="w-3.5 h-3.5"></i> ${escapeHtml(cs.city)}
              </span>
            </div>
            <p class="text-[11px] font-mono uppercase tracking-wider text-brand-600 dark:text-brand-400 mb-1">${escapeHtml(cs.engagementTag)}</p>
            <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-2">${escapeHtml(cs.title)}</h3>
            <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">${escapeHtml(cs.summary)}</p>
            <div class="grid grid-cols-3 gap-2 mb-4">
              ${cs.impactMetrics
                .map(
                  (m) => `
                <div class="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2 border border-slate-200/70 dark:border-slate-800">
                  <div class="text-[10px] text-slate-500 dark:text-slate-400 truncate">${escapeHtml(m.label)}</div>
                  <div class="text-xs font-mono font-bold text-slate-900 dark:text-white truncate">${escapeHtml(m.value)}</div>
                </div>`
                )
                .join('')}
            </div>
          </div>
          <div class="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
            <div class="flex flex-wrap gap-1.5">
              ${cs.stack
                .slice(0, 3)
                .map(
                  (tech) =>
                    `<span class="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[11px] font-mono text-slate-700 dark:text-slate-300">${escapeHtml(tech)}</span>`
                )
                .join('')}
            </div>
            <button type="button" data-open-case="${escapeHtml(cs.id)}"
              class="shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300">
              <span>Inspect</span>
              <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </article>
      `
      )
      .join('');

    grid.querySelectorAll<HTMLButtonElement>('[data-open-case]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = CASE_STUDIES.find((c) => c.id === btn.dataset.openCase);
        if (found) openModal(found, btn);
      });
    });

    // Track WhatsApp CTA clicks in GTM dataLayer
  document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me/"]').forEach((link) => {
    link.addEventListener('click', () => {
      trackEvent('whatsapp_click', { location: link.closest('section')?.id || 'floating' });
    });
  });

  refreshIcons();
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = (btn.dataset.csFilter as CaseStudyCategory) || 'All';
      filterBtns.forEach((b) => {
        const selected = b === btn;
        b.setAttribute('aria-pressed', String(selected));
        b.className = selected
          ? 'px-4 py-2 rounded-xl text-sm font-semibold bg-brand-600 text-white shadow-sm transition'
          : 'px-4 py-2 rounded-xl text-sm font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 transition';
      });
      render();
    });
  });

  searchInput?.addEventListener('input', () => {
    searchQuery = searchInput.value;
    render();
  });

  resetBtn?.addEventListener('click', () => {
    activeCategory = 'All';
    searchQuery = '';
    if (searchInput) searchInput.value = '';
    filterBtns.forEach((b) => {
      const isAll = b.dataset.csFilter === 'All';
      b.setAttribute('aria-pressed', String(isAll));
      b.className = isAll
        ? 'px-4 py-2 rounded-xl text-sm font-semibold bg-brand-600 text-white shadow-sm transition'
        : 'px-4 py-2 rounded-xl text-sm font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 transition';
    });
    render();
  });

  render();
}

function renderProcessSteps(): void {
  const container = document.getElementById('processGrid');
  if (!container) return;

  container.innerHTML = DELIVERY_PROCESS.map(
    (step) => `
      <div class="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 shadow-card">
        <div class="flex items-center justify-between mb-4">
          <span class="inline-flex items-center justify-center w-10 h-10 rounded-xl font-mono font-bold text-sm bg-brand-600 text-white">${escapeHtml(step.step)}</span>
          <span class="px-2.5 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">${escapeHtml(step.duration)}</span>
        </div>
        <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-2">${escapeHtml(step.title)}</h3>
        <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">${escapeHtml(step.description)}</p>
        <ul class="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800">
          ${step.outputs
            .map(
              (o) => `
            <li class="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
              <i data-lucide="check" class="w-3.5 h-3.5 text-brand-500 shrink-0"></i>
              <span>${escapeHtml(o)}</span>
            </li>`
            )
            .join('')}
        </ul>
      </div>
    `
  ).join('');
}

function initFaqAccordion(): void {
  const list = document.getElementById('faqList');
  const searchInput = document.getElementById('faqSearchInput') as HTMLInputElement | null;
  const emptyState = document.getElementById('faqEmptyState');
  if (!list) return;

  const render = (query = '') => {
    const q = query.toLowerCase().trim();
    const matches = FAQ_ITEMS.filter(
      (item) =>
        q === '' ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );

    if (matches.length === 0) {
      list.innerHTML = '';
      emptyState?.classList.remove('hidden');
      return;
    }

    emptyState?.classList.add('hidden');
    list.innerHTML = matches
      .map(
        (item, idx) => `
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 overflow-hidden">
          <h3>
            <button type="button"
              id="faq-btn-${escapeHtml(item.id)}"
              aria-expanded="${idx === 0 ? 'true' : 'false'}"
              aria-controls="faq-panel-${escapeHtml(item.id)}"
              data-faq-toggle="${escapeHtml(item.id)}"
              class="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
              <span class="font-semibold text-sm sm:text-base text-slate-900 dark:text-white">${escapeHtml(item.question)}</span>
              <i data-lucide="chevron-down" class="w-4 h-4 text-slate-500 shrink-0 transition-transform ${idx === 0 ? 'rotate-180' : ''}"></i>
            </button>
          </h3>
          <div id="faq-panel-${escapeHtml(item.id)}"
               role="region"
               aria-labelledby="faq-btn-${escapeHtml(item.id)}"
               class="px-6 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed ${idx === 0 ? '' : 'hidden'}">
            ${escapeHtml(item.answer)}
          </div>
        </div>
      `
      )
      .join('');

    list.querySelectorAll<HTMLButtonElement>('[data-faq-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.faqToggle!;
        const panel = document.getElementById(`faq-panel-${targetId}`);
        const icon = btn.querySelector('svg');
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        panel?.classList.toggle('hidden', expanded);
        icon?.classList.toggle('rotate-180', !expanded);
      });
    });

    // Track WhatsApp CTA clicks in GTM dataLayer
  document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me/"]').forEach((link) => {
    link.addEventListener('click', () => {
      trackEvent('whatsapp_click', { location: link.closest('section')?.id || 'floating' });
    });
  });

  refreshIcons();
  };

  searchInput?.addEventListener('input', () => render(searchInput.value));
  render();
}

function initEnquiryForm(): void {
  const form = document.getElementById('enquiryForm') as HTMLFormElement | null;
  const submitBtn = document.getElementById('enquirySubmitBtn') as HTMLButtonElement | null;
  const submitLabel = document.getElementById('enquirySubmitLabel');
  const statusBanner = document.getElementById('enquiryStatusBanner');
  const fallbackPanel = document.getElementById('enquiryStaticFallback');
  const waFallbackLink = document.getElementById('fallbackWhatsAppLink') as HTMLAnchorElement | null;
  const emailFallbackLink = document.getElementById('fallbackEmailLink') as HTMLAnchorElement | null;
  if (!form || !submitBtn || !submitLabel || !statusBanner) return;

  const setFieldError = (fieldName: string, message: string) => {
    const errEl = document.querySelector<HTMLElement>(`[data-field-error="${fieldName}"]`);
    if (errEl) {
      errEl.textContent = message;
      errEl.classList.toggle('hidden', message === '');
    }
  };

  const clearErrors = () => {
    document.querySelectorAll<HTMLElement>('[data-field-error]').forEach((el) => {
      el.textContent = '';
      el.classList.add('hidden');
    });
  };

  let idempotencyKey = crypto.randomUUID();
  let validationModulePromise: Promise<typeof import('../shared/validation')> | null = null;
  const loadValidation = () => {
    if (!validationModulePromise) {
      validationModulePromise = import('../shared/validation');
    }
    return validationModulePromise;
  };

  // Preload validation schema chunk lazily when user starts interacting with the form
  form.addEventListener('focusin', () => void loadValidation(), { once: true });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();
    statusBanner.classList.add('hidden');
    fallbackPanel?.classList.add('hidden');

    const { enquiryInputSchema } = await loadValidation();

    const raw = {
      fullName: (document.getElementById('enquiryName') as HTMLInputElement).value,
      email: (document.getElementById('enquiryEmail') as HTMLInputElement).value,
      phone: (document.getElementById('enquiryPhone') as HTMLInputElement).value,
      companyName: (document.getElementById('enquiryCompany') as HTMLInputElement).value,
      city: (document.getElementById('enquiryCity') as HTMLSelectElement).value as City,
      solutionType: (document.getElementById('enquirySolution') as HTMLSelectElement).value as SolutionType,
      budgetRange: (document.getElementById('enquiryBudget') as HTMLSelectElement).value as BudgetRange,
      projectBrief: (document.getElementById('enquiryBrief') as HTMLTextAreaElement).value,
      consentAccepted: (document.getElementById('enquiryConsent') as HTMLInputElement).checked,
      websiteUrl: (document.getElementById('enquiryWebsiteTrap') as HTMLInputElement).value
    };

    const parsed = enquiryInputSchema.safeParse(raw);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = String(issue.path[0] || '');
        if (field) setFieldError(field, issue.message);
      }
      showToast('Please review the highlighted fields before submitting.', 'error');
      return;
    }

    submitBtn.disabled = true;
    submitLabel.textContent = 'Submitting Brief...';

    const result = await submitEnquiryLead(parsed.data, idempotencyKey);

    submitBtn.disabled = false;
    submitLabel.textContent = 'Request Free IT Consultation';

    if (result.ok) {
      trackEvent('enquiry_submitted', {
        city: parsed.data.city,
        solution_type: parsed.data.solutionType,
        budget_range: parsed.data.budgetRange,
        mode: result.mode
      });
      idempotencyKey = crypto.randomUUID();
      form.reset();
      statusBanner.className =
        'mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-200';
      statusBanner.textContent = result.enquiryId
        ? `${result.message} Reference ID: ${result.enquiryId.slice(0, 8).toUpperCase()}`
        : result.message;
      statusBanner.classList.remove('hidden');
      showToast('Consultation request received! We reply within 2 business hours.', 'success');
      return;
    }

    if (result.details) {
      for (const detail of result.details) {
        if (detail.field) setFieldError(detail.field, detail.reason);
      }
    }

    statusBanner.className =
      result.mode === 'static-handoff'
        ? 'mt-4 rounded-xl border border-brand-500/40 bg-brand-500/10 p-4 text-sm text-slate-800 dark:text-slate-200'
        : 'mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-200';
    statusBanner.textContent = result.message;
    statusBanner.classList.remove('hidden');

    if (result.mode === 'static-handoff' && fallbackPanel) {
      if (waFallbackLink) waFallbackLink.href = buildWhatsAppEnquiryUrl(parsed.data);
      if (emailFallbackLink) emailFallbackLink.href = buildMailtoEnquiryUrl(parsed.data);
      fallbackPanel.classList.remove('hidden');
    }
  });
}

function initScrollWidgets(): void {
  const backTop = document.getElementById('backToTopBtn');
  if (!backTop) return;

  window.addEventListener(
    'scroll',
    () => {
      const visible = window.scrollY > 420;
      backTop.classList.toggle('opacity-0', !visible);
      backTop.classList.toggle('pointer-events-none', !visible);
    },
    { passive: true }
  );

  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initGtm();
  initThemeController();
  initMobileDrawer();
  initArchitectureCard();
  renderBuildSpectrum();
  renderServicePillars();
  initCaseStudies();
  renderProcessSteps();
  initFaqAccordion();
  initEnquiryForm();
  initScrollWidgets();

  document.querySelectorAll<HTMLElement>('[data-current-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  document.querySelectorAll<HTMLElement>('[data-city-cta]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const city = btn.dataset.cityCta as City;
      preselectSolutionAndScroll('Custom Software', city);
    });
  });

  // Update footer contact details safely
  const phoneEl = document.getElementById('contactPhoneDisplay');
  if (phoneEl) phoneEl.textContent = STUDIO_CONTACT.phoneDisplay;

  // Track WhatsApp CTA clicks in GTM dataLayer
  document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me/"]').forEach((link) => {
    link.addEventListener('click', () => {
      trackEvent('whatsapp_click', { location: link.closest('section')?.id || 'floating' });
    });
  });

  refreshIcons();
});

