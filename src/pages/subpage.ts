import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '../styles/main.css';

import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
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
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Sparkles,
  Sun,
  Target,
  Utensils,
  Workflow,
  X,
  Zap,
  createIcons
} from 'lucide';

import { initPackageEnquiryModal } from '../components/packageEnquiryModal';
import {
  bindSharedSiteShell,
  initConsultationForm,
  syncEnquiryFormWithPackage
} from '../components/siteShell';
import type { BudgetRange, SolutionType } from '../shared/validation';

const SUBPAGE_ICONS = {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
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
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Sparkles,
  Sun,
  Target,
  Utensils,
  Workflow,
  X,
  Zap
};

function refreshIcons(): void {
  createIcons({ icons: SUBPAGE_ICONS });
}

function initStaticAccordions(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-faq-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.faqToggle;
      if (!targetId) return;
      const panel = document.getElementById(`faq-panel-${targetId}`);
      const icon = btn.querySelector('svg');
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      panel?.classList.toggle('hidden', expanded);
      icon?.classList.toggle('rotate-180', !expanded);
    });
  });
}

function initCatalogFilters(): void {
  const filterBtns = document.querySelectorAll<HTMLButtonElement>('[data-catalog-filter]');
  const cards = document.querySelectorAll<HTMLElement>('[data-catalog-card]');
  const searchInput = document.getElementById('catalogSearchInput') as HTMLInputElement | null;
  const emptyState = document.getElementById('catalogEmptyState');
  const resetBtn = document.getElementById('catalogResetBtn');
  if (cards.length === 0) return;

  let activeCat = 'All';
  let query = '';

  const apply = () => {
    const q = query.trim().toLowerCase();
    let visible = 0;

    cards.forEach((card) => {
      const cat = card.dataset.catalogCategory || '';
      const text = (card.textContent || '').toLowerCase();
      const ok = (activeCat === 'All' || cat === activeCat) && (!q || text.includes(q));
      card.classList.toggle('hidden', !ok);
      if (ok) visible += 1;
    });

    emptyState?.classList.toggle('hidden', visible > 0);
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.catalogFilter || 'All';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.setAttribute('aria-pressed', String(active));
        b.className = active
          ? 'px-4 py-2 rounded-xl text-sm font-semibold bg-brand-600 text-white shadow-sm transition'
          : 'px-4 py-2 rounded-xl text-sm font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 transition';
      });
      apply();
    });
  });

  searchInput?.addEventListener('input', () => {
    query = searchInput.value;
    apply();
  });

  resetBtn?.addEventListener('click', () => {
    activeCat = 'All';
    query = '';
    if (searchInput) searchInput.value = '';
    filterBtns.forEach((b) => {
      const isAll = b.dataset.catalogFilter === 'All';
      b.setAttribute('aria-pressed', String(isAll));
      b.className = isAll
        ? 'px-4 py-2 rounded-xl text-sm font-semibold bg-brand-600 text-white shadow-sm transition'
        : 'px-4 py-2 rounded-xl text-sm font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 transition';
    });
    apply();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  bindSharedSiteShell();
  initConsultationForm();
  initStaticAccordions();
  initCatalogFilters();

  const openPackageModal = initPackageEnquiryModal({
    onPackageSynced: syncEnquiryFormWithPackage,
    refreshIcons
  });

  document.querySelectorAll<HTMLButtonElement>('[data-package-cta="true"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openPackageModal(
        {
          category: btn.dataset.pkgCategory || 'Website Development',
          packageName: btn.dataset.pkgName || 'Business Website',
          packagePrice: btn.dataset.pkgPrice || '₹9,999',
          solutionType: (btn.dataset.pkgSolution as SolutionType) || 'Dynamic Website',
          budgetRange: (btn.dataset.pkgBudget as BudgetRange) || 'Under ₹25,000'
        },
        btn
      );
    });
  });

  refreshIcons();
});

