import {
  buildMailtoEnquiryUrl,
  buildWhatsAppEnquiryUrl,
  submitEnquiryLead
} from '../services/api';
import {
  CITIES,
  EXPECTED_TIMELINES,
  INDUSTRIES,
  type City
} from '../shared/validation';
import { escapeHtml, showToast, trapFocus } from '../utils/dom';
import { trackEvent } from '../utils/gtm';
import type { PackageSelection } from './pricingSection';

function renderPackageEnquiryModalMarkup(root: HTMLElement): void {
  if (document.getElementById('packageEnquiryModal')) return;

  root.innerHTML = `
    <div id="packageEnquiryModal" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="pkgModalTitle"
      class="hidden fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm p-4 flex items-center justify-center overflow-y-auto">
      <div id="packageEnquiryModalCard" class="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 sm:p-8 shadow-2xl my-8">
        <div class="flex items-start justify-between gap-4 mb-5">
          <div>
            <span id="pkgModalCategoryBadge" class="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 border border-brand-200/70 dark:border-brand-700/50 mb-2">
              Website Development
            </span>
            <h3 id="pkgModalTitle" class="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">
              Business Website
            </h3>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Selected package details are pre-filled below. Complete your contact details and project goals to submit.
            </p>
          </div>
          <div class="flex items-center gap-3 shrink-0">
            <div class="text-right">
              <div class="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">Package Price</div>
              <div id="pkgModalPriceDisplay" class="text-lg sm:text-xl font-extrabold font-mono text-emerald-700 dark:text-emerald-400">₹9,999</div>
            </div>
            <button type="button" id="closePackageEnquiryModal" aria-label="Close package enquiry modal"
              class="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white">
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
          </div>
        </div>

        <form id="pkgEnquiryForm" novalidate class="space-y-4">
          <div class="hidden" aria-hidden="true">
            <label for="pkgEnquiryWebsiteTrap">Leave this field empty</label>
            <input type="text" id="pkgEnquiryWebsiteTrap" name="websiteUrl" tabindex="-1" autocomplete="off" />
          </div>

          <div class="grid sm:grid-cols-3 gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70">
            <div>
              <label for="pkgSelectedCategory" class="block text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400 mb-1">Category</label>
              <input type="text" id="pkgSelectedCategory" readonly
                class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-semibold text-slate-900 dark:text-white" />
              <p data-pkg-field-error="packageCategory" class="hidden mt-1 text-xs text-rose-500"></p>
            </div>
            <div>
              <label for="pkgSelectedName" class="block text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400 mb-1">Package</label>
              <input type="text" id="pkgSelectedName" readonly
                class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-semibold text-slate-900 dark:text-white" />
              <p data-pkg-field-error="packageName" class="hidden mt-1 text-xs text-rose-500"></p>
            </div>
            <div>
              <label for="pkgSelectedPrice" class="block text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400 mb-1">Price</label>
              <input type="text" id="pkgSelectedPrice" readonly
                class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400" />
              <p data-pkg-field-error="packagePrice" class="hidden mt-1 text-xs text-rose-500"></p>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <label for="pkgEnquiryName" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Full Name *</label>
              <input type="text" id="pkgEnquiryName" required placeholder="e.g. Rohan Kulkarni"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white" />
              <p data-pkg-field-error="fullName" class="hidden mt-1 text-xs text-rose-500"></p>
            </div>

            <div>
              <label for="pkgEnquiryEmail" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Work / Personal Email *</label>
              <input type="email" id="pkgEnquiryEmail" required placeholder="rohan@company.in"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white" />
              <p data-pkg-field-error="email" class="hidden mt-1 text-xs text-rose-500"></p>
            </div>

            <div>
              <label for="pkgEnquiryPhone" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Phone / WhatsApp *</label>
              <input type="tel" id="pkgEnquiryPhone" required placeholder="+91 98220 12345"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white" />
              <p data-pkg-field-error="phone" class="hidden mt-1 text-xs text-rose-500"></p>
            </div>

            <div>
              <label for="pkgEnquiryCompany" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Company / Organization</label>
              <input type="text" id="pkgEnquiryCompany" placeholder="e.g. Sahyadri Castings Pvt Ltd"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white" />
              <p data-pkg-field-error="companyName" class="hidden mt-1 text-xs text-rose-500"></p>
            </div>
          </div>

          <div class="grid sm:grid-cols-3 gap-4">
            <div>
              <label for="pkgEnquiryIndustry" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Industry</label>
              <select id="pkgEnquiryIndustry" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white">
                <option value="">Select industry (optional)</option>
                ${INDUSTRIES.map((ind) => `<option value="${escapeHtml(ind)}">${escapeHtml(ind)}</option>`).join('')}
              </select>
            </div>
            <div>
              <label for="pkgEnquiryTimeline" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Expected Timeline</label>
              <select id="pkgEnquiryTimeline" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white">
                <option value="">Flexible / To be discussed</option>
                ${EXPECTED_TIMELINES.map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join('')}
              </select>
            </div>
            <div>
              <label for="pkgEnquiryCity" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Location</label>
              <select id="pkgEnquiryCity" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white">
                ${CITIES.map((city) => `<option value="${escapeHtml(city)}">${escapeHtml(city)}</option>`).join('')}
              </select>
              <p data-pkg-field-error="city" class="hidden mt-1 text-xs text-rose-500"></p>
            </div>
          </div>

          <div>
            <label for="pkgEnquiryBrief" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Project Requirements *</label>
            <textarea id="pkgEnquiryBrief" rows="3" required placeholder="Describe your business, required pages/modules, integrations, and timeline..."
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white"></textarea>
            <p data-pkg-field-error="projectBrief" class="hidden mt-1 text-xs text-rose-500"></p>
          </div>

          <div>
            <label for="pkgEnquiryConsent" class="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
              <input type="checkbox" id="pkgEnquiryConsent" class="mt-0.5 rounded border-slate-300 text-brand-600 focus:ring-brand-500" />
              <span>I agree to Vebzio Studio's <a href="/privacy.html" class="text-brand-600 dark:text-brand-400 underline">Privacy Policy</a> and consent to being contacted regarding this package enquiry.</span>
            </label>
            <p data-pkg-field-error="consentAccepted" class="hidden mt-1 text-xs text-rose-500"></p>
          </div>

          <button type="submit" id="pkgEnquirySubmitBtn"
            class="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white font-semibold text-sm sm:text-base transition">
            <span id="pkgEnquirySubmitLabel">Submit Package Enquiry</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>

          <div id="pkgEnquiryStatusBanner" role="status" aria-live="polite" class="hidden"></div>

          <div id="pkgEnquiryStaticFallback" class="hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4 space-y-3">
            <p class="text-xs font-semibold text-slate-700 dark:text-slate-200">Instant Direct Channels (Pre-filled with your selected package &amp; brief):</p>
            <div class="flex flex-wrap gap-3">
              <a id="pkgFallbackWhatsAppLink" href="#" target="_blank" rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold">
                <i data-lucide="message-square" class="w-3.5 h-3.5"></i> Send Brief via WhatsApp
              </a>
              <a id="pkgFallbackEmailLink" href="#"
                class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold">
                <i data-lucide="mail" class="w-3.5 h-3.5"></i> Open Pre-filled Email
              </a>
            </div>
          </div>
        </form>
      </div>
    </div>
  `;
}

export function initPackageEnquiryModal(options?: {
  onPackageSynced?: (selection: PackageSelection) => void;
  refreshIcons?: () => void;
}): (selection: PackageSelection, triggerEl?: HTMLElement) => void {
  const root = document.getElementById('packageEnquiryModalRoot');
  if (root) {
    renderPackageEnquiryModalMarkup(root);
    options?.refreshIcons?.();
  }

  const modal = document.getElementById('packageEnquiryModal');
  const card = document.getElementById('packageEnquiryModalCard');
  const closeBtn = document.getElementById('closePackageEnquiryModal');
  const form = document.getElementById('pkgEnquiryForm') as HTMLFormElement | null;
  const submitBtn = document.getElementById('pkgEnquirySubmitBtn') as HTMLButtonElement | null;
  const submitLabel = document.getElementById('pkgEnquirySubmitLabel');
  const statusBanner = document.getElementById('pkgEnquiryStatusBanner');
  const fallbackPanel = document.getElementById('pkgEnquiryStaticFallback');
  const waFallbackLink = document.getElementById('pkgFallbackWhatsAppLink') as HTMLAnchorElement | null;
  const emailFallbackLink = document.getElementById('pkgFallbackEmailLink') as HTMLAnchorElement | null;

  const categoryInput = document.getElementById('pkgSelectedCategory') as HTMLInputElement | null;
  const packageInput = document.getElementById('pkgSelectedName') as HTMLInputElement | null;
  const priceInput = document.getElementById('pkgSelectedPrice') as HTMLInputElement | null;
  const headerBadgeEl = document.getElementById('pkgModalCategoryBadge');
  const headerTitleEl = document.getElementById('pkgModalTitle');
  const headerPriceEl = document.getElementById('pkgModalPriceDisplay');

  let releaseTrap: (() => void) | null = null;
  let lastTrigger: HTMLElement | null = null;
  let activeSelection: PackageSelection = {
    category: 'Website Development',
    packageName: 'Business Website',
    packagePrice: '₹9,999',
    solutionType: 'Dynamic Website',
    budgetRange: 'Under ₹25,000'
  };
  let idempotencyKey = crypto.randomUUID();

  let validationModulePromise: Promise<typeof import('../shared/validation')> | null = null;
  const loadValidation = () => {
    if (!validationModulePromise) {
      validationModulePromise = import('../shared/validation');
    }
    return validationModulePromise;
  };

  const setFieldError = (fieldName: string, message: string) => {
    const errEl = modal?.querySelector<HTMLElement>(`[data-pkg-field-error="${fieldName}"]`);
    if (errEl) {
      errEl.textContent = message;
      errEl.classList.toggle('hidden', message === '');
    }
  };

  const clearErrors = () => {
    modal?.querySelectorAll<HTMLElement>('[data-pkg-field-error]').forEach((el) => {
      el.textContent = '';
      el.classList.add('hidden');
    });
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('overflow-hidden');
    releaseTrap?.();
    releaseTrap = null;
    lastTrigger?.focus();
  };

  const openWithSelection = (selection: PackageSelection, triggerEl?: HTMLElement) => {
    activeSelection = selection;
    options?.onPackageSynced?.(selection);

    if (!modal || !card) return;
    lastTrigger = triggerEl ?? null;
    clearErrors();
    statusBanner?.classList.add('hidden');
    fallbackPanel?.classList.add('hidden');

    if (categoryInput) categoryInput.value = selection.category;
    if (packageInput) packageInput.value = selection.packageName;
    if (priceInput) priceInput.value = selection.packagePrice;
    if (headerBadgeEl) headerBadgeEl.textContent = selection.category;
    if (headerTitleEl) headerTitleEl.textContent = selection.packageName;
    if (headerPriceEl) headerPriceEl.textContent = selection.packagePrice;

    trackEvent('package_cta_clicked', {
      package_category: selection.category,
      package_name: selection.packageName,
      package_price: selection.packagePrice
    });

    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('overflow-hidden');
    releaseTrap = trapFocus(card, closeModal);
    window.setTimeout(() => {
      (document.getElementById('pkgEnquiryName') as HTMLInputElement | null)?.focus();
    }, 30);
  };

  closeBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  form?.addEventListener('focusin', () => void loadValidation(), { once: true });

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!submitBtn || !submitLabel || !statusBanner) return;
    clearErrors();
    statusBanner.classList.add('hidden');
    fallbackPanel?.classList.add('hidden');

    const { enquiryInputSchema } = await loadValidation();

    const raw = {
      fullName: (document.getElementById('pkgEnquiryName') as HTMLInputElement).value,
      email: (document.getElementById('pkgEnquiryEmail') as HTMLInputElement).value,
      phone: (document.getElementById('pkgEnquiryPhone') as HTMLInputElement).value,
      companyName: (document.getElementById('pkgEnquiryCompany') as HTMLInputElement).value,
      industry: (document.getElementById('pkgEnquiryIndustry') as HTMLSelectElement | null)?.value || '',
      city: (document.getElementById('pkgEnquiryCity') as HTMLSelectElement).value as City,
      solutionType: activeSelection.solutionType,
      budgetRange: activeSelection.budgetRange,
      expectedTimeline: (document.getElementById('pkgEnquiryTimeline') as HTMLSelectElement | null)?.value || '',
      packageCategory: categoryInput?.value || activeSelection.category,
      packageName: packageInput?.value || activeSelection.packageName,
      packagePrice: priceInput?.value || activeSelection.packagePrice,
      projectBrief: (document.getElementById('pkgEnquiryBrief') as HTMLTextAreaElement).value,
      consentAccepted: (document.getElementById('pkgEnquiryConsent') as HTMLInputElement).checked,
      websiteUrl: (document.getElementById('pkgEnquiryWebsiteTrap') as HTMLInputElement).value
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
    submitLabel.textContent = 'Submitting Package Enquiry...';

    const result = await submitEnquiryLead(parsed.data, idempotencyKey);

    submitBtn.disabled = false;
    submitLabel.textContent = 'Submit Package Enquiry';

    if (result.ok) {
      trackEvent('enquiry_submitted', {
        city: parsed.data.city,
        solution_type: parsed.data.solutionType,
        budget_range: parsed.data.budgetRange,
        package_category: parsed.data.packageCategory,
        package_name: parsed.data.packageName,
        package_price: parsed.data.packagePrice,
        mode: result.mode
      });
      idempotencyKey = crypto.randomUUID();
      form.reset();
      if (categoryInput) categoryInput.value = activeSelection.category;
      if (packageInput) packageInput.value = activeSelection.packageName;
      if (priceInput) priceInput.value = activeSelection.packagePrice;

      statusBanner.className =
        'mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-200';
      statusBanner.textContent = result.enquiryId
        ? `${result.message} Reference ID: ${result.enquiryId.slice(0, 8).toUpperCase()}`
        : result.message;
      statusBanner.classList.remove('hidden');
      showToast('Package enquiry received! We reply within 2 business hours.', 'success');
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

  return openWithSelection;
}
