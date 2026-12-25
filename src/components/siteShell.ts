import {
  buildMailtoEnquiryUrl,
  buildWhatsAppEnquiryUrl,
  submitEnquiryLead
} from '../services/api';
import { OFFICIAL_PACKAGE_LOOKUP } from '../shared/packageCatalog';
import type { BudgetRange, City, SolutionType } from '../shared/validation';
import { initThemeController, showToast, trapFocus } from '../utils/dom';
import { initGtm, trackEvent } from '../utils/gtm';
import type { PackageSelection } from './pricingSection';

export function initNavigationDropdowns(): void {
  const dropdownGroups = document.querySelectorAll<HTMLElement>('[data-nav-dropdown]');
  if (dropdownGroups.length === 0) return;

  const closeAll = () => {
    dropdownGroups.forEach((group) => {
      const btn = group.querySelector<HTMLButtonElement>('[data-nav-dropdown-btn]');
      const menu = group.querySelector<HTMLElement>('[data-nav-dropdown-menu]');
      btn?.setAttribute('aria-expanded', 'false');
      menu?.classList.add('hidden');
      group.dataset.hoverOpened = 'false';
    });
  };

  dropdownGroups.forEach((group) => {
    const btn = group.querySelector<HTMLButtonElement>('[data-nav-dropdown-btn]');
    const menu = group.querySelector<HTMLElement>('[data-nav-dropdown-menu]');
    if (!btn || !menu) return;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const wasOpen = btn.getAttribute('aria-expanded') === 'true';
      const hoverOpened = group.dataset.hoverOpened === 'true';
      if (wasOpen && hoverOpened) {
        group.dataset.hoverOpened = 'false';
        btn.setAttribute('aria-expanded', 'true');
        menu.classList.remove('hidden');
        return;
      }
      closeAll();
      if (!wasOpen) {
        btn.setAttribute('aria-expanded', 'true');
        menu.classList.remove('hidden');
      }
    });

    group.addEventListener('mouseenter', () => {
      const alreadyOpen = btn.getAttribute('aria-expanded') === 'true';
      closeAll();
      group.dataset.hoverOpened = String(!alreadyOpen);
      btn.setAttribute('aria-expanded', 'true');
      menu.classList.remove('hidden');
    });

    group.addEventListener('mouseleave', () => {
      group.dataset.hoverOpened = 'false';
      btn.setAttribute('aria-expanded', 'false');
      menu.classList.add('hidden');
    });
  });

  document.addEventListener('click', closeAll);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}

export function initSiteMobileDrawer(): void {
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

export function initBackToTop(): void {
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

export function syncEnquiryFormWithPackage(selection: PackageSelection | null): void {
  const bar = document.getElementById('enquirySelectedPackageBar');
  const labelEl = document.getElementById('enquirySelectedPackageText');
  const pkgSelect = document.getElementById('enquiryPackageSelect') as HTMLSelectElement | null;
  const solutionEl = document.getElementById('enquirySolution') as HTMLSelectElement | null;
  const budgetEl = document.getElementById('enquiryBudget') as HTMLSelectElement | null;

  if (!selection) {
    if (bar) {
      bar.dataset.pkgCategory = '';
      bar.dataset.pkgName = '';
      bar.dataset.pkgPrice = '';
      bar.classList.add('hidden');
    }
    if (pkgSelect) pkgSelect.value = '';
    return;
  }

  if (bar) {
    bar.dataset.pkgCategory = selection.category;
    bar.dataset.pkgName = selection.packageName;
    bar.dataset.pkgPrice = selection.packagePrice;
    bar.classList.remove('hidden');
  }
  if (pkgSelect) {
    const hasOpt = Array.from(pkgSelect.options).some((o) => o.value === selection.packageName);
    pkgSelect.value = hasOpt ? selection.packageName : '';
  }
  if (solutionEl) {
    const hasSol = Array.from(solutionEl.options).some((o) => o.value === selection.solutionType);
    if (hasSol) solutionEl.value = selection.solutionType;
  }
  if (budgetEl) budgetEl.value = selection.budgetRange;
  if (labelEl) {
    labelEl.textContent = `${selection.category} • ${selection.packageName} (${selection.packagePrice})`;
  }
}

export function initConsultationForm(): void {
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

  const pkgSelect = document.getElementById('enquiryPackageSelect') as HTMLSelectElement | null;
  const clearPkgBtn = document.getElementById('clearEnquiryPackageBtn');

  pkgSelect?.addEventListener('change', () => {
    const val = pkgSelect.value;
    if (!val) {
      syncEnquiryFormWithPackage(null);
      return;
    }
    if (val === 'AI & Automation') {
      syncEnquiryFormWithPackage({
        category: 'AI & Automation',
        packageName: 'AI & Automation',
        packagePrice: 'Custom quote',
        solutionType: 'AI Automation & BI',
        budgetRange: '₹25,000 – ₹75,000'
      });
      return;
    }
    const found = OFFICIAL_PACKAGE_LOOKUP.find((p) => p.name === val);
    if (found) {
      syncEnquiryFormWithPackage({
        category: found.category,
        packageName: found.name,
        packagePrice: found.price,
        solutionType: found.solutionType,
        budgetRange: found.budgetRange
      });
    }
  });

  clearPkgBtn?.addEventListener('click', () => {
    syncEnquiryFormWithPackage(null);
  });

  let idempotencyKey = crypto.randomUUID();
  let validationModulePromise: Promise<typeof import('../shared/validation')> | null = null;
  const loadValidation = () => {
    if (!validationModulePromise) {
      validationModulePromise = import('../shared/validation');
    }
    return validationModulePromise;
  };

  form.addEventListener('focusin', () => void loadValidation(), { once: true });

  const defaultButtonText = submitLabel.textContent || 'Request Free Consultation';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();
    statusBanner.classList.add('hidden');
    fallbackPanel?.classList.add('hidden');

    const { enquiryInputSchema } = await loadValidation();

    const citySelect = document.getElementById('enquiryCity') as HTMLSelectElement | null;
    const budgetSelect = document.getElementById('enquiryBudget') as HTMLSelectElement | null;
    const industrySelect = document.getElementById('enquiryIndustry') as HTMLSelectElement | null;
    const timelineSelect = document.getElementById('enquiryTimeline') as HTMLSelectElement | null;

    const raw = {
      fullName: (document.getElementById('enquiryName') as HTMLInputElement).value,
      email: (document.getElementById('enquiryEmail') as HTMLInputElement).value,
      phone: (document.getElementById('enquiryPhone') as HTMLInputElement).value,
      companyName: (document.getElementById('enquiryCompany') as HTMLInputElement | null)?.value || '',
      industry: industrySelect?.value || '',
      city: (citySelect?.value || 'PAN India / Global') as City,
      solutionType: ((document.getElementById('enquirySolution') as HTMLSelectElement | null)?.value ||
        form.dataset.defaultService ||
        'Website Development') as SolutionType,
      budgetRange: (budgetSelect?.value || 'To be discussed') as BudgetRange,
      expectedTimeline: timelineSelect?.value || '',
      packageCategory: document.getElementById('enquirySelectedPackageBar')?.dataset.pkgCategory || '',
      packageName: document.getElementById('enquirySelectedPackageBar')?.dataset.pkgName || '',
      packagePrice: document.getElementById('enquirySelectedPackageBar')?.dataset.pkgPrice || '',
      projectBrief: (document.getElementById('enquiryBrief') as HTMLTextAreaElement).value,
      consentAccepted: (document.getElementById('enquiryConsent') as HTMLInputElement).checked,
      websiteUrl: (document.getElementById('enquiryWebsiteTrap') as HTMLInputElement | null)?.value || ''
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
    submitLabel.textContent = defaultButtonText;

    if (result.ok) {
      trackEvent('enquiry_submitted', {
        city: parsed.data.city,
        industry: parsed.data.industry,
        solution_type: parsed.data.solutionType,
        budget_range: parsed.data.budgetRange,
        expected_timeline: parsed.data.expectedTimeline,
        package_category: parsed.data.packageCategory,
        package_name: parsed.data.packageName,
        package_price: parsed.data.packagePrice,
        mode: result.mode
      });
      idempotencyKey = crypto.randomUUID();
      form.reset();
      syncEnquiryFormWithPackage(null);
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

export function bindSharedSiteShell(): void {
  initGtm();
  initThemeController();
  initNavigationDropdowns();
  initSiteMobileDrawer();
  initBackToTop();

  document.querySelectorAll<HTMLElement>('[data-current-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me/"]').forEach((link) => {
    if (link.dataset.waBound === 'true') return;
    link.dataset.waBound = 'true';
    link.addEventListener('click', () => {
      trackEvent('whatsapp_click', { location: link.closest('section')?.id || 'floating' });
    });
  });

  document.querySelectorAll<HTMLAnchorElement>('a[href^="mailto:"]').forEach((link) => {
    if (link.dataset.mailBound === 'true') return;
    link.dataset.mailBound = 'true';
    link.addEventListener('click', () => {
      trackEvent('email_click', { location: link.closest('section')?.id || 'footer' });
    });
  });

  document.querySelectorAll<HTMLElement>('[data-cta-track]').forEach((el) => {
    if (el.dataset.ctaBound === 'true') return;
    el.dataset.ctaBound = 'true';
    el.addEventListener('click', () => {
      trackEvent('cta_click', { label: el.dataset.ctaTrack || el.textContent?.trim() || 'cta' });
    });
  });
}

