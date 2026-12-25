import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '../styles/main.css';

import {
  ArrowRight,
  ArrowUp,
  BarChart3,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Copy,
  Cpu,
  Dumbbell,
  ExternalLink,
  Factory,
  FileCheck,
  Globe,
  GraduationCap,
  HeartPulse,
  Layers,
  LayoutTemplate,
  LifeBuoy,
  Lock,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  MessageSquare,
  Moon,
  Phone,
  RotateCcw,
  Search,
  SearchCheck,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Sparkles,
  Sun,
  Target,
  Terminal,
  Utensils,
  Workflow,
  X,
  Zap,
  createIcons
} from 'lucide';

import { initPackageEnquiryModal } from '../components/packageEnquiryModal';
import { type PackageSelection } from '../components/pricingSection';
import {
  bindSharedSiteShell,
  initConsultationForm,
  syncEnquiryFormWithPackage
} from '../components/siteShell';
import { renderProductPreview, type PreviewKind } from '../components/visualPreviews';
import { HOMEPAGE_INDUSTRIES } from '../data/industriesData';
import { ADDITIONAL_SERVICES, PAYMENT_STRUCTURE, PRICING_CATEGORIES } from '../data/pricingData';
import { PROJECT_CASE_STUDIES, type ProjectCaseStudy } from '../data/projectsData';
import { CORE_SERVICES } from '../data/servicesData';
import {
  DELIVERY_PROCESS,
  FAQ_ITEMS,
  STUDIO_CONTACT,
  WHY_CHOOSE_VEBZIO,
  type CaseStudyCategory
} from '../data/studioData';
import type { BudgetRange, City, SolutionType } from '../shared/validation';
import { escapeHtml, trapFocus } from '../utils/dom';
import { trackEvent } from '../utils/gtm';

const LUCIDE_ICON_SET = {
  ArrowRight,
  ArrowUp,
  BarChart3,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Copy,
  Cpu,
  Dumbbell,
  ExternalLink,
  Factory,
  FileCheck,
  Globe,
  GraduationCap,
  HeartPulse,
  Layers,
  LayoutTemplate,
  LifeBuoy,
  Lock,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  MessageSquare,
  Moon,
  Phone,
  RotateCcw,
  Search,
  SearchCheck,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Sparkles,
  Sun,
  Target,
  Terminal,
  Utensils,
  Workflow,
  X,
  Zap
};

function refreshIcons(): void {
  createIcons({ icons: LUCIDE_ICON_SET });
}

function preselectSolutionAndScroll(solution: SolutionType, city?: City): void {
  const selectEl = document.getElementById('enquirySolution') as HTMLSelectElement | null;
  if (selectEl) selectEl.value = solution;
  if (city) {
    const cityEl = document.getElementById('enquiryCity') as HTMLSelectElement | null;
    if (cityEl) cityEl.value = city;
  }
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  window.setTimeout(() => {
    (document.getElementById('enquiryName') as HTMLInputElement | null)?.focus();
  }, 400);
}

function initHeroProductPreview(): void {
  const mount = document.getElementById('heroPreviewMount');
  const tabBtns = document.querySelectorAll<HTMLButtonElement>('[data-hero-preview]');
  if (!mount || tabBtns.length === 0) return;

  const setTab = (kind: PreviewKind) => {
    mount.innerHTML = renderProductPreview(kind);
    tabBtns.forEach((btn) => {
      const selected = btn.dataset.heroPreview === kind;
      btn.setAttribute('aria-selected', String(selected));
      btn.className = selected
        ? 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-brand-600 text-white shadow-sm transition'
        : 'px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition';
    });
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const kind = btn.dataset.heroPreview as PreviewKind | undefined;
      if (kind) setTab(kind);
    });
  });

  setTab('website');
}

function renderCoreServices(): void {
  const container = document.getElementById('coreServicesGrid');
  if (!container) return;
  const dot = (s: string) => (/[.!?]$/.test(s.trim()) ? s : `${s.trim()}.`);

  container.innerHTML = CORE_SERVICES.map(
    (srv) => `
      <article class="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card hover:border-brand-500/60 hover:shadow-glow transition flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-3 mb-4">
            <span class="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400 flex items-center justify-center border border-brand-200/70 dark:border-brand-700/40 font-mono font-bold text-sm">
              ${escapeHtml(srv.number)}
            </span>
            <span class="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
              ${escapeHtml(dot(srv.startingPriceNote))}
            </span>
          </div>

          <h3 class="text-xl font-extrabold text-slate-950 dark:text-white mb-2">${escapeHtml(dot(srv.title))}</h3>
          <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">${escapeHtml(srv.shortDescription)}</p>

          <div class="mb-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/70 dark:border-slate-800 p-3.5">
            <div class="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Problems Solved.
            </div>
            <ul class="space-y-1.5">
              ${srv.problemsSolved
                .map(
                  (prob) =>
                    `<li class="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"><span class="text-brand-500 font-bold">✓</span> ${escapeHtml(dot(prob))}</li>`
                )
                .join('')}
            </ul>
          </div>

          <div class="mb-5">
            <div class="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Includes.
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${srv.keyFeatures
                .map(
                  (feat) =>
                    `<span class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200">${escapeHtml(dot(feat))}</span>`
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <a href="${escapeHtml(srv.url)}"
            class="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300">
            <span>Explore ${escapeHtml(srv.title)}</span>
            <i data-lucide="arrow-right" class="w-4 h-4 transition-transform group-hover:translate-x-1"></i>
          </a>
          <button type="button" data-service-consult="${escapeHtml(srv.solutionType)}"
            class="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-brand-600 dark:bg-slate-800 dark:hover:bg-brand-600 text-white transition">
            Book a Free Call
          </button>
        </div>
      </article>
    `
  ).join('');

  container.querySelectorAll<HTMLButtonElement>('[data-service-consult]').forEach((btn) => {
    btn.addEventListener('click', () => {
      preselectSolutionAndScroll(btn.dataset.serviceConsult as SolutionType);
    });
  });
}

function renderIndustrySolutions(): void {
  const container = document.getElementById('industriesGrid');
  if (!container) return;

  const dot = (s: string) => (/[.!?]$/.test(s.trim()) ? s : `${s.trim()}.`);
  container.innerHTML = HOMEPAGE_INDUSTRIES.map(
    (ind, idx) => `
      <article class="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-5 shadow-card hover:border-brand-500/60 transition flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-3 mb-3">
            <span class="w-9 h-9 rounded-xl bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400 flex items-center justify-center border border-brand-200/70 dark:border-brand-700/40 shrink-0 font-mono font-bold text-xs">
              0${idx + 1}
            </span>
            <h3 class="text-base font-extrabold text-slate-950 dark:text-white leading-snug">${escapeHtml(dot(ind.name))}</h3>
          </div>

          <div class="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            <p><strong class="text-slate-900 dark:text-white">Issue:</strong> ${escapeHtml(ind.commonChallenges)}</p>
            <p><strong class="text-slate-900 dark:text-white">Fix:</strong> ${escapeHtml(ind.proposedSolution)}</p>
            <p><strong class="text-emerald-700 dark:text-emerald-400">Gain:</strong> ${escapeHtml(ind.operationalBenefits)}</p>
          </div>

          <div class="flex flex-wrap gap-1.5 mb-4">
            ${ind.softwareFeatures
              .map(
                (f) =>
                  `<span class="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[11px] font-mono text-slate-700 dark:text-slate-300">${escapeHtml(dot(f))}</span>`
              )
              .join('')}
          </div>
        </div>

        <a href="${escapeHtml(ind.url)}"
          class="pt-3 border-t border-slate-100 dark:border-slate-800 inline-flex items-center justify-between text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300">
          View ${escapeHtml(ind.name)} Plan →
        </a>
      </article>
    `
  ).join('');
}

function initCaseStudies(): void {
  const grid = document.getElementById('caseStudiesGrid');
  const emptyState = document.getElementById('caseStudiesEmpty');
  const filterBtns = document.querySelectorAll<HTMLButtonElement>('[data-cs-filter]');
  const searchInput = document.getElementById('caseStudySearch') as HTMLInputElement | null;
  const resetBtn = document.getElementById('resetCaseFiltersBtn');
  const countBadge = document.getElementById('caseStudyCount');

  const ensureCaseStudyModal = (): HTMLElement => {
    let existing = document.getElementById('caseStudyModal');
    if (existing) return existing;
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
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
              <span aria-hidden="true">✕</span>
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
                <span aria-hidden="true">→</span>
              </a>
              <button type="button" id="modalCaseConsultBtn"
                class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold">
                <span>Consult on Similar Build</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>`;
    existing = wrapper.firstElementChild as HTMLElement;
    document.body.appendChild(existing);
    existing.querySelector('#closeCaseStudyModal')?.addEventListener('click', closeModal);
    existing.addEventListener('click', (e) => {
      if (e.target === existing) closeModal();
    });
    existing.querySelector('#modalCaseConsultBtn')?.addEventListener('click', () => {
      const target = activeModalCase;
      closeModal();
      if (target) preselectSolutionAndScroll(target.solutionType, target.city);
    });
    return existing;
  };

  if (!grid || !emptyState) return;

  let activeCategory: CaseStudyCategory = 'All';
  let searchQuery = '';
  let releaseModalTrap: (() => void) | null = null;
  let lastFocusedTrigger: HTMLElement | null = null;
  let activeModalCase: ProjectCaseStudy | null = null;

  const closeModal = () => {
    const modal = document.getElementById('caseStudyModal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('overflow-hidden');
    releaseModalTrap?.();
    releaseModalTrap = null;
    lastFocusedTrigger?.focus();
  };

  const openModal = (cs: ProjectCaseStudy, trigger: HTMLElement) => {
    const modal = ensureCaseStudyModal();
    const modalCard = document.getElementById('caseStudyModalCard');
    const modalTitle = document.getElementById('modalCaseTitle');
    const modalMeta = document.getElementById('modalCaseMeta');
    const modalProblem = document.getElementById('modalCaseProblem');
    const modalArchList = document.getElementById('modalCaseArchitecture');
    const modalMetrics = document.getElementById('modalCaseMetrics');
    const modalStack = document.getElementById('modalCaseStack');
    const modalFullLink = document.getElementById('modalCaseFullLink') as HTMLAnchorElement | null;
    if (!modalCard || !modalTitle || !modalMeta || !modalProblem || !modalArchList || !modalMetrics || !modalStack) {
      return;
    }
    activeModalCase = cs;
    lastFocusedTrigger = trigger;
    modalTitle.textContent = cs.title;
    modalMeta.textContent = `${cs.clientLabel} • ${cs.city} • ${cs.engagementTag}`;
    modalProblem.textContent = cs.businessChallenge;
    if (modalFullLink) modalFullLink.href = cs.url;

    modalArchList.innerHTML = cs.architecture
      .map(
        (line) => `
        <li class="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
          <span class="text-emerald-500 mt-0.5 shrink-0" aria-hidden="true">✓</span>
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
    releaseModalTrap = trapFocus(modalCard, closeModal);
  };

  const render = () => {
    const q = searchQuery.toLowerCase().trim();
    const filtered = PROJECT_CASE_STUDIES.filter((cs) => {
      const catMatch = activeCategory === 'All' || cs.category === activeCategory;
      const textMatch =
        q === '' ||
        `${cs.title} ${cs.clientLabel} ${cs.city} ${cs.summary} ${cs.stack.join(' ')}`
          .toLowerCase()
          .includes(q);
      return catMatch && textMatch;
    });

    if (countBadge) {
      countBadge.textContent = `Showing ${filtered.length} of ${PROJECT_CASE_STUDIES.length}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = '';
      grid.classList.add('hidden');
      emptyState.classList.remove('hidden');
      refreshIcons();
      return;
    }

    emptyState.classList.add('hidden');
    grid.classList.remove('hidden');

    grid.innerHTML = filtered
      .map(
        (cs) => `
        <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 flex flex-col justify-between shadow-card hover:border-brand-500/60 transition">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                ${escapeHtml(cs.category)}.
              </span>
              <span class="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                • ${escapeHtml(cs.city)}.
              </span>
            </div>
            <p class="text-[11px] font-mono uppercase tracking-wider text-brand-600 dark:text-brand-400 mb-1">${escapeHtml(cs.engagementTag)}.</p>
            <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-2">${escapeHtml(cs.title)}.</h3>
            <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">${escapeHtml(cs.summary)}</p>
            <ul class="space-y-1 mb-4">
              ${cs.keyFeatures
                .slice(0, 3)
                .map(
                  (feat) =>
                    `<li class="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"><span class="text-emerald-500 font-bold">✓</span> ${escapeHtml(/[.!?]$/.test(feat.trim()) ? feat : `${feat.trim()}.`)}</li>`
                )
                .join('')}
            </ul>
          </div>
          <div class="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <div class="flex flex-wrap gap-1.5">
              ${cs.stack
                .slice(0, 4)
                .map(
                  (tech) =>
                    `<span class="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[11px] font-mono text-slate-700 dark:text-slate-300">${escapeHtml(tech)}.</span>`
                )
                .join('')}
            </div>
            <div class="flex items-center justify-between gap-3">
              <a href="${escapeHtml(cs.url)}"
                class="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300">
                View Case Study →
              </a>
              <button type="button" data-open-case="${escapeHtml(cs.id)}"
                class="text-xs font-mono font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
                Quick Inspect
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join('');

    grid.querySelectorAll<HTMLButtonElement>('[data-open-case]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = PROJECT_CASE_STUDIES.find((c) => c.id === btn.dataset.openCase);
        if (found) openModal(found, btn);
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
  const dot = (s: string) => (/[.!?]$/.test(s.trim()) ? s : `${s.trim()}.`);

  container.innerHTML = DELIVERY_PROCESS.map(
    (step) => `
      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-5 shadow-card flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-3">
            <span class="inline-flex items-center justify-center w-9 h-9 rounded-xl font-mono font-bold text-xs bg-brand-600 text-white">${escapeHtml(step.step)}</span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">${escapeHtml(dot(step.duration))}</span>
          </div>
          <h3 class="text-base font-bold text-slate-900 dark:text-white mb-2">${escapeHtml(dot(step.title))}</h3>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">${escapeHtml(step.description)}</p>
        </div>
        <ul class="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800">
          ${step.outputs
            .map(
              (o) =>
                `<li class="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"><span class="text-brand-500 font-bold">✓</span> ${escapeHtml(dot(o))}</li>`
            )
            .join('')}
        </ul>
      </div>
    `
  ).join('');
}

function renderWhyChooseSection(): void {
  const container = document.getElementById('whyChooseGrid');
  if (!container) return;
  const dot = (s: string) => (/[.!?]$/.test(s.trim()) ? s : `${s.trim()}.`);

  container.innerHTML = WHY_CHOOSE_VEBZIO.map(
    (item, idx) => `
      <article class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-5 shadow-card flex flex-col justify-between">
        <div>
          <span class="w-9 h-9 rounded-xl bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400 flex items-center justify-center border border-brand-200/70 dark:border-brand-700/40 mb-3 font-mono font-bold text-xs">
            0${idx + 1}
          </span>
          <h3 class="text-base font-bold text-slate-950 dark:text-white mb-1.5">${escapeHtml(dot(item.title))}</h3>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">${escapeHtml(item.description)}</p>
        </div>
        <div class="pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-mono font-semibold text-emerald-700 dark:text-emerald-400">
          ${escapeHtml(dot(item.evidence))}
        </div>
      </article>
    `
  ).join('');
}

function renderHomepagePricingTabbed(
  container: HTMLElement,
  onSelectPackage: (selection: PackageSelection, triggerEl?: HTMLElement) => void
): void {
  let activeTab: string = 'website-development';

  const render = () => {
    const activeCat = PRICING_CATEGORIES.find((c) => c.id === activeTab);
    const isDetailsTab = activeTab === 'details-terms';

    container.innerHTML = `
      <div class="space-y-8">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div class="max-w-3xl space-y-3">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 border border-brand-200/70 dark:border-brand-700/50">
              TRANSPARENT INR PRICING
            </span>
            <h2 class="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
              Approved Service Packages &amp; Milestone Billing
            </h2>
            <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Select a category below to compare exact packages, deliverables, support terms, and payment splits—or view the full <a href="/pricing/" class="text-brand-600 dark:text-brand-400 font-semibold underline">Pricing Guide</a>.
            </p>
          </div>
          <a href="/pricing/" class="self-start lg:self-end inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 hover:border-brand-500 transition">
            <span>View Full Pricing &amp; Standards</span>
            <i data-lucide="external-link" class="w-4 h-4"></i>
          </a>
        </div>

        <!-- Category Tabs -->
        <div class="flex flex-wrap gap-2" role="tablist" aria-label="Homepage Pricing Categories">
          ${PRICING_CATEGORIES.map(
            (cat) => `
            <button type="button" role="tab" aria-selected="${activeTab === cat.id}" data-home-pricing-tab="${escapeHtml(cat.id)}"
              class="${
                activeTab === cat.id
                  ? 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-brand-600 text-white shadow-sm transition'
                  : 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 transition'
              }">
              ${escapeHtml(cat.heading)} (${cat.packages.length})
            </button>`
          ).join('')}
          <button type="button" role="tab" aria-selected="${isDetailsTab}" data-home-pricing-tab="details-terms"
            class="${
              isDetailsTab
                ? 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-brand-600 text-white shadow-sm transition'
                : 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 transition'
            }">
            Additional Services &amp; Payment Terms
          </button>
        </div>

        ${
          activeCat
            ? `
          <div class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
              <span>${escapeHtml(activeCat.description)}</span>
              <span class="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold">${escapeHtml(activeCat.budgetLabel)}</span>
            </div>
            ${
              activeCat.importantNote
                ? `<div class="rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-900 dark:text-amber-200">${escapeHtml(activeCat.importantNote)}</div>`
                : ''
            }
            <div class="grid grid-cols-1 md:grid-cols-2 ${activeCat.packages.length === 4 ? 'xl:grid-cols-4' : 'lg:grid-cols-3'} gap-6">
              ${activeCat.packages
                .map((pkg) => {
                  const isPopular = pkg.badge === 'POPULAR';
                  return `
                  <article data-package-card="${escapeHtml(pkg.id)}"
                    class="rounded-2xl ${isPopular ? 'border-2 border-brand-500/80 shadow-glow' : 'border border-slate-200 dark:border-slate-800 shadow-card'} bg-white dark:bg-slate-900/80 overflow-hidden flex flex-col justify-between pricing-card">
                    ${isPopular ? '<div class="h-1.5 w-full pricing-popular-accent" aria-hidden="true"></div>' : ''}
                    <div class="p-6 flex-1 flex flex-col">
                      <div class="flex items-start justify-between gap-2 mb-2">
                        <h3 class="text-lg font-extrabold text-slate-950 dark:text-white">${escapeHtml(pkg.name)}</h3>
                        ${isPopular ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-brand-600 text-white">POPULAR</span>' : ''}
                      </div>
                      <p class="text-xs text-slate-600 dark:text-slate-300 mb-4">${escapeHtml(pkg.description)}</p>
                      <div class="text-2xl sm:text-3xl font-extrabold font-mono text-slate-950 dark:text-white pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">${escapeHtml(pkg.price)}</div>
                      <ul class="space-y-2 mb-6 flex-1">
                        ${pkg.features
                          .map(
                            (f) =>
                              `<li class="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200"><span class="${isPopular ? 'text-brand-600 dark:text-brand-400' : 'text-emerald-500'} font-bold">✓</span> ${escapeHtml(/[.!?]$/.test(f.trim()) ? f : `${f.trim()}.`)}</li>`
                          )
                          .join('')}
                      </ul>
                    </div>
                    <div class="px-6 pb-6">
                      <button type="button"
                        data-package-cta="true"
                        data-pkg-category="${escapeHtml(activeCat.heading)}"
                        data-pkg-name="${escapeHtml(pkg.name)}"
                        data-pkg-price="${escapeHtml(pkg.price)}"
                        data-pkg-solution="${escapeHtml(pkg.solutionType)}"
                        data-pkg-budget="${escapeHtml(pkg.budgetRange)}"
                        class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold ${isPopular ? 'bg-brand-600 hover:bg-brand-700 text-white' : 'bg-slate-900 hover:bg-brand-600 dark:bg-slate-800 text-white'} transition">
                        <span>${escapeHtml(pkg.ctaLabel)}</span>
                        <i data-lucide="arrow-right" class="w-4 h-4"></i>
                      </button>
                    </div>
                  </article>
                `;
                })
                .join('')}
            </div>
          </div>
        `
            : `
          <div class="grid lg:grid-cols-12 gap-6">
            <div class="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-6 shadow-card">
              <h3 class="text-lg font-bold text-slate-950 dark:text-white mb-3">Additional Services &amp; Support</h3>
              <div class="grid sm:grid-cols-2 gap-2.5 text-xs">
                ${ADDITIONAL_SERVICES.items
                  .map(
                    (item) => `
                  <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
                    <span class="font-medium text-slate-800 dark:text-slate-200">${escapeHtml(item.service)}</span>
                    <span class="font-mono font-bold text-emerald-700 dark:text-emerald-400 shrink-0">${escapeHtml(item.price)}</span>
                  </div>`
                  )
                  .join('')}
              </div>
              <p class="mt-4 text-xs text-slate-500 dark:text-slate-400">${escapeHtml(ADDITIONAL_SERVICES.note)}</p>
            </div>
            <div class="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-6 shadow-card space-y-4">
              <h3 class="text-lg font-bold text-slate-950 dark:text-white">Payment Milestones &amp; Scope Terms</h3>
              <div class="space-y-2 text-xs">
                ${PAYMENT_STRUCTURE.rows
                  .map(
                    (r) => `
                  <div class="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800">
                    <span class="font-bold text-slate-900 dark:text-white">${escapeHtml(r.category)}</span>
                    <span class="font-mono text-brand-600 dark:text-brand-400 font-semibold">${escapeHtml(r.advance)} / ${escapeHtml(r.developmentMilestone)} / ${escapeHtml(r.finalDelivery)}</span>
                  </div>`
                  )
                  .join('')}
              </div>
              <ul class="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                ${PAYMENT_STRUCTURE.terms
                  .map((t) => `<li class="flex items-start gap-2"><i data-lucide="check" class="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5"></i><span>${escapeHtml(t)}</span></li>`)
                  .join('')}
              </ul>
            </div>
          </div>
        `
        }

        <div class="rounded-2xl border border-brand-200/70 dark:border-brand-700/40 bg-brand-50/70 dark:bg-brand-900/20 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="text-sm font-semibold text-slate-900 dark:text-white">
            Not sure which solution you need? Request a custom consultation.
          </div>
          <div class="flex flex-wrap gap-3">
            <a href="#contact" class="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold transition">
              Request Custom Consultation
            </a>
            <a href="/pricing/" class="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-brand-500 transition">
              Open Full Pricing Page
            </a>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll<HTMLButtonElement>('[data-home-pricing-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.homePricingTab || 'website-development';
        render();
      });
    });

    container.querySelectorAll<HTMLButtonElement>('[data-package-cta="true"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onSelectPackage(
          {
            category: btn.dataset.pkgCategory || '',
            packageName: btn.dataset.pkgName || '',
            packagePrice: btn.dataset.pkgPrice || '',
            solutionType: (btn.dataset.pkgSolution as SolutionType) || 'Dynamic Website',
            budgetRange: (btn.dataset.pkgBudget as BudgetRange) || 'Under ₹25,000'
          },
          btn
        );
      });
    });

    refreshIcons();
  };

  render();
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
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 overflow-hidden">
          <h3>
            <button type="button"
              id="faq-btn-${escapeHtml(item.id)}"
              aria-expanded="${idx === 0 ? 'true' : 'false'}"
              aria-controls="faq-panel-${escapeHtml(item.id)}"
              data-faq-toggle="${escapeHtml(item.id)}"
              class="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
              <span class="font-semibold text-sm sm:text-base text-slate-900 dark:text-white">${escapeHtml(item.question)}</span>
              <span class="text-slate-500 shrink-0 text-xs transition-transform ${idx === 0 ? 'rotate-180' : ''}">▾</span>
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

    refreshIcons();
  };

  searchInput?.addEventListener('input', () => render(searchInput.value));
  render();
}

document.addEventListener('DOMContentLoaded', () => {
  bindSharedSiteShell();
  initHeroProductPreview();
  renderCoreServices();
  renderIndustrySolutions();
  initCaseStudies();
  renderProcessSteps();
  renderWhyChooseSection();

  const openPackageModal = initPackageEnquiryModal({
    onPackageSynced: syncEnquiryFormWithPackage,
    refreshIcons
  });

  const pricingMount = document.getElementById('pricingSectionMount');
  if (pricingMount) {
    renderHomepagePricingTabbed(pricingMount, openPackageModal);
  }

  initFaqAccordion();
  initConsultationForm();

  const phoneEl = document.getElementById('contactPhoneDisplay');
  if (phoneEl) phoneEl.textContent = STUDIO_CONTACT.phoneDisplay;

  document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me/"]').forEach((link) => {
    if (link.dataset.waBound === 'true') return;
    link.dataset.waBound = 'true';
    link.addEventListener('click', () => {
      trackEvent('whatsapp_click', { location: link.closest('section')?.id || 'floating' });
    });
  });

  refreshIcons();
});
