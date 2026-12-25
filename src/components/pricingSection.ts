import {
  ADDITIONAL_SERVICES,
  BUSINESS_POSITIONING,
  DELIVERY_STANDARDS,
  PAYMENT_STRUCTURE,
  PRICING_CATEGORIES,
  type PackageCategory,
  type ServicePackage
} from '../data/pricingData';
import type { BudgetRange, SolutionType } from '../shared/validation';
import { escapeHtml } from '../utils/dom';

export interface PackageSelection {
  category: string;
  packageName: string;
  packagePrice: string;
  solutionType: SolutionType;
  budgetRange: BudgetRange;
}

export interface PricingRenderOptions {
  headingLevel?: 'h1' | 'h2';
  onSelectPackage: (selection: PackageSelection, triggerEl?: HTMLElement) => void;
  refreshIcons: () => void;
}

function getStandardBadgeClass(value: string): string {
  const normalized = value.toLowerCase();
  if (
    normalized === 'included' ||
    normalized === 'advanced' ||
    normalized === 'comprehensive' ||
    normalized.includes('planned and verified') ||
    normalized.includes('recovery plan and testing')
  ) {
    return 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25';
  }
  if (normalized.includes('unit + integration') || normalized.includes('configured') || normalized.includes('basic recovery')) {
    return 'bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200 border-brand-200/70 dark:border-brand-700/40';
  }
  return 'bg-slate-100 text-slate-700 dark:bg-slate-800/80 dark:text-slate-300 border-slate-200 dark:border-slate-700';
}

function renderPackageCard(
  category: PackageCategory,
  pkg: ServicePackage,
  cardHeadingTag: 'h3' | 'h4'
): string {
  const isPopular = pkg.badge === 'POPULAR';
  const cardSurface = isPopular
    ? 'relative rounded-2xl border-2 border-brand-500/80 dark:border-brand-400/80 bg-white dark:bg-slate-900 shadow-glow overflow-hidden flex flex-col justify-between pricing-card pricing-reveal'
    : 'relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 shadow-card hover:border-brand-500/60 overflow-hidden flex flex-col justify-between pricing-card pricing-reveal';

  const ctaButtonClass = isPopular
    ? 'w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-brand-600 hover:bg-brand-700 text-white shadow-glow transition cursor-pointer'
    : 'w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-slate-900 hover:bg-brand-600 dark:bg-slate-800 dark:hover:bg-brand-600 text-white transition cursor-pointer';

  return `
    <article class="${cardSurface}" data-package-card="${escapeHtml(pkg.id)}">
      ${isPopular ? '<div class="h-1.5 w-full pricing-popular-accent" aria-hidden="true"></div>' : ''}
      <div class="p-6 flex-1 flex flex-col">
        <div class="flex items-start justify-between gap-2 mb-3">
          <div>
            <p class="text-[11px] font-mono uppercase tracking-wider text-brand-600 dark:text-brand-400 font-semibold mb-1">
              ${escapeHtml(category.heading)}
            </p>
            <${cardHeadingTag} class="text-xl font-extrabold text-slate-950 dark:text-white leading-snug">
              ${escapeHtml(pkg.name)}
            </${cardHeadingTag}>
          </div>
          ${
            isPopular
              ? `<span class="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-brand-600 text-white shadow-sm">
                  <i data-lucide="sparkles" class="w-3 h-3"></i>
                  ${escapeHtml(pkg.badge!)}
                </span>`
              : ''
          }
        </div>

        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-5 min-h-[2.5rem]">
          ${escapeHtml(pkg.description)}
        </p>

        <div class="pb-5 mb-5 border-b border-slate-100 dark:border-slate-800">
          <div class="text-3xl font-extrabold font-mono tabular-nums tracking-tight text-slate-950 dark:text-white">
            ${escapeHtml(pkg.price)}
          </div>
        </div>

        <ul class="space-y-2.5 mb-6 flex-1" aria-label="${escapeHtml(pkg.name)} features">
          ${pkg.features
            .map(
              (feature) => `
            <li class="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 pricing-feature-item">
              <i data-lucide="check-circle-2" class="w-4 h-4 ${isPopular ? 'text-brand-600 dark:text-brand-400' : 'text-emerald-500'} shrink-0 mt-0.5"></i>
              <span>${escapeHtml(feature)}</span>
            </li>`
            )
            .join('')}
        </ul>
      </div>

      <div class="px-6 pb-6 pt-2">
        <button type="button"
          data-package-cta="true"
          data-pkg-category="${escapeHtml(category.heading)}"
          data-pkg-name="${escapeHtml(pkg.name)}"
          data-pkg-price="${escapeHtml(pkg.price)}"
          data-pkg-solution="${escapeHtml(pkg.solutionType)}"
          data-pkg-budget="${escapeHtml(pkg.budgetRange)}"
          class="${ctaButtonClass}">
          <span>${escapeHtml(pkg.ctaLabel)}</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </button>
      </div>
    </article>
  `;
}

function renderCategoryBlock(category: PackageCategory, isStandalonePage: boolean): string {
  const headingTag = isStandalonePage ? 'h2' : 'h3';
  const cardHeadingTag = isStandalonePage ? 'h3' : 'h4';
  const gridColsClass =
    category.packages.length === 4
      ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6'
      : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6';

  return `
    <div id="cat-${escapeHtml(category.id)}" data-pricing-category-block="${escapeHtml(category.id)}" class="scroll-mt-24 space-y-6">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div class="max-w-2xl space-y-2">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
            <span>${escapeHtml(category.budgetLabel)}</span>
          </div>
          <${headingTag} class="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
            ${escapeHtml(category.heading)}
          </${headingTag}>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            ${escapeHtml(category.description)}
          </p>
        </div>
        <div class="text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0">
          ${category.packages.length} Transparent Packages
        </div>
      </div>

      ${
        category.importantNote
          ? `<div class="rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
              <i data-lucide="shield-check" class="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"></i>
              <span>${escapeHtml(category.importantNote)}</span>
            </div>`
          : ''
      }

      <div class="${gridColsClass}">
        ${category.packages.map((pkg) => renderPackageCard(category, pkg, cardHeadingTag)).join('')}
      </div>
    </div>
  `;
}

export function renderPricingExperience(
  container: HTMLElement,
  options: PricingRenderOptions
): void {
  const isStandalonePage = options.headingLevel === 'h1';
  const mainTitleTag = isStandalonePage ? 'h1' : 'h2';
  const subSectionHeadingTag = isStandalonePage ? 'h2' : 'h3';

  container.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
      <!-- 1. Official Business Positioning & Overview -->
      <div class="space-y-8 pricing-reveal">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div class="max-w-3xl space-y-4">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 border border-brand-200/70 dark:border-brand-700/50">
              <i data-lucide="layers" class="w-3.5 h-3.5"></i> ${escapeHtml(BUSINESS_POSITIONING.brandName)} • OFFICIAL PRICING &amp; PACKAGES
            </span>
            <${mainTitleTag} class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              ${escapeHtml(BUSINESS_POSITIONING.positioning)}
            </${mainTitleTag}>
            <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Clear, fixed-scope packages engineered for websites, web applications, custom software, and AI automation—backed by transparent milestone billing.
            </p>
          </div>
          ${
            isStandalonePage
              ? `<a href="/#contact" class="self-start lg:self-end inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:border-brand-500 transition">
                  <span>Book Free IT Consultation</span>
                  <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </a>`
              : `<a href="/pricing.html" class="self-start lg:self-end inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 hover:border-brand-500 transition">
                  <span>Dedicated Pricing Guide</span>
                  <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                </a>`
          }
        </div>

        <!-- 4 Official Service Categories Positioning Grid -->
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          ${BUSINESS_POSITIONING.categories
            .map((cat) => {
              const isAi = cat.id === 'ai-automation';
              return `
                <button type="button"
                  ${
                    isAi
                      ? `data-package-cta="true"
                         data-pkg-category="AI & Automation"
                         data-pkg-name="AI & Automation"
                         data-pkg-price="Custom quote"
                         data-pkg-solution="${escapeHtml(cat.solutionType)}"
                         data-pkg-budget="${escapeHtml(cat.budgetRange)}"`
                      : `data-scroll-pricing-cat="${escapeHtml(cat.targetSectionId)}"`
                  }
                  class="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-5 shadow-card hover:border-brand-500/70 hover:shadow-glow transition group flex flex-col justify-between">
                  <div>
                    <div class="text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-brand-400 font-semibold mb-1.5">
                      ${escapeHtml(cat.title)}
                    </div>
                    <div class="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white">
                      ${escapeHtml(cat.display)}
                    </div>
                  </div>
                  <div class="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400">
                    <span>${isAi ? 'Request a Quote' : 'View Packages'}</span>
                    <i data-lucide="arrow-right" class="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"></i>
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>

        <p class="text-xs font-mono text-slate-500 dark:text-slate-400">
          ${escapeHtml(BUSINESS_POSITIONING.note)}
        </p>
      </div>

      <!-- 2. Pricing Category Filter & Quick Navigation -->
      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 p-3 sm:p-4 shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div class="flex flex-wrap gap-2" role="group" aria-label="Filter pricing categories">
          <button type="button" data-pricing-filter="all" aria-pressed="true"
            class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-brand-600 text-white shadow-sm transition">
            All Categories (10)
          </button>
          ${PRICING_CATEGORIES.map(
            (cat) => `
            <button type="button" data-pricing-filter="${escapeHtml(cat.id)}" aria-pressed="false"
              class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 transition">
              ${escapeHtml(cat.heading)} (${cat.packages.length})
            </button>`
          ).join('')}
        </div>

        <div class="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-600 dark:text-slate-300 px-1">
          <a href="#pricing-additional-services" class="hover:text-brand-600 dark:hover:text-brand-400 transition">Additional Services</a>
          <span class="text-slate-300 dark:text-slate-700">•</span>
          <a href="#pricing-standards" class="hover:text-brand-600 dark:hover:text-brand-400 transition">Delivery Standards</a>
          <span class="text-slate-300 dark:text-slate-700">•</span>
          <a href="#pricing-payments" class="hover:text-brand-600 dark:hover:text-brand-400 transition">Payment Milestones</a>
        </div>
      </div>

      <!-- 3. All 3 Categories & 10 Service Packages -->
      <div class="space-y-16" id="pricingCategoriesWrapper">
        ${PRICING_CATEGORIES.map((category) => renderCategoryBlock(category, isStandalonePage)).join('')}
      </div>

      <!-- 4. Additional Services -->
      <div id="pricing-additional-services" class="scroll-mt-24 space-y-6 pricing-reveal">
        <div class="max-w-3xl space-y-2">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 border border-brand-200/70 dark:border-brand-700/50">
            EXTEND YOUR BUILD
          </span>
          <${subSectionHeadingTag} class="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
            ${escapeHtml(ADDITIONAL_SERVICES.heading)}
          </${subSectionHeadingTag}>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            ${escapeHtml(ADDITIONAL_SERVICES.subtitle)}
          </p>
        </div>

        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 shadow-card overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th class="py-3.5 px-5 font-semibold">Service</th>
                  <th class="py-3.5 px-5 font-semibold">Price</th>
                  <th class="py-3.5 px-5 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                ${ADDITIONAL_SERVICES.items
                  .map(
                    (item) => `
                  <tr class="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition">
                    <td class="py-3.5 px-5 font-semibold text-slate-900 dark:text-white">
                      ${escapeHtml(item.service)}
                    </td>
                    <td class="py-3.5 px-5 font-mono font-bold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                      ${escapeHtml(item.price)}
                    </td>
                    <td class="py-3.5 px-5 text-right whitespace-nowrap">
                      <button type="button"
                        data-package-cta="true"
                        data-pkg-category="Additional Services"
                        data-pkg-name="${escapeHtml(item.service)}"
                        data-pkg-price="${escapeHtml(item.price)}"
                        data-pkg-solution="${escapeHtml(item.solutionType)}"
                        data-pkg-budget="${escapeHtml(item.budgetRange)}"
                        class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/30 hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 dark:hover:text-white transition">
                        <span>Request a Quote</span>
                        <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                      </button>
                    </td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
          <div class="px-5 py-4 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
            ${escapeHtml(ADDITIONAL_SERVICES.note)}
          </div>
        </div>
      </div>

      <!-- 5. Our Development & Delivery Standards -->
      <div id="pricing-standards" class="scroll-mt-24 space-y-6 pricing-reveal">
        <div class="max-w-3xl space-y-2">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
            <i data-lucide="shield-check" class="w-3.5 h-3.5"></i> ENGINEERING MATRIX
          </span>
          <${subSectionHeadingTag} class="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
            ${escapeHtml(DELIVERY_STANDARDS.heading)}
          </${subSectionHeadingTag}>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            ${escapeHtml(DELIVERY_STANDARDS.description)}
          </p>
        </div>

        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 shadow-card overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr class="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th class="py-3.5 px-5 font-semibold">Engineering Area</th>
                  <th class="py-3.5 px-5 font-semibold">Websites</th>
                  <th class="py-3.5 px-5 font-semibold">Applications</th>
                  <th class="py-3.5 px-5 font-semibold">Software</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm">
                ${DELIVERY_STANDARDS.rows
                  .map(
                    (row) => `
                  <tr class="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition">
                    <td class="py-3.5 px-5 font-bold text-slate-900 dark:text-white">
                      ${escapeHtml(row.area)}
                    </td>
                    <td class="py-3.5 px-5">
                      <span class="inline-flex items-center px-2.5 py-1 rounded-lg border text-xs font-medium ${getStandardBadgeClass(row.websites)}">
                        ${escapeHtml(row.websites)}
                      </span>
                    </td>
                    <td class="py-3.5 px-5">
                      <span class="inline-flex items-center px-2.5 py-1 rounded-lg border text-xs font-medium ${getStandardBadgeClass(row.applications)}">
                        ${escapeHtml(row.applications)}
                      </span>
                    </td>
                    <td class="py-3.5 px-5">
                      <span class="inline-flex items-center px-2.5 py-1 rounded-lg border text-xs font-medium ${getStandardBadgeClass(row.software)}">
                        ${escapeHtml(row.software)}
                      </span>
                    </td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- 6. Transparent Payment Structure -->
      <div id="pricing-payments" class="scroll-mt-24 space-y-6 pricing-reveal">
        <div class="max-w-3xl space-y-2">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 border border-brand-200/70 dark:border-brand-700/50">
            MILESTONE BILLING
          </span>
          <${subSectionHeadingTag} class="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
            ${escapeHtml(PAYMENT_STRUCTURE.heading)}
          </${subSectionHeadingTag}>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            ${escapeHtml(PAYMENT_STRUCTURE.subtitle)}
          </p>
        </div>

        <div class="grid lg:grid-cols-12 gap-6 items-stretch">
          <!-- Payment Percentages Table & Visual Split -->
          <div class="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 shadow-card overflow-hidden flex flex-col justify-between">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <th class="py-3.5 px-5 font-semibold">Project Category</th>
                    <th class="py-3.5 px-5 font-semibold">Advance</th>
                    <th class="py-3.5 px-5 font-semibold">Development Milestone</th>
                    <th class="py-3.5 px-5 font-semibold">Final Delivery</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  ${PAYMENT_STRUCTURE.rows
                    .map(
                      (row) => `
                    <tr class="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition">
                      <td class="py-4 px-5 font-bold text-slate-900 dark:text-white">${escapeHtml(row.category)}</td>
                      <td class="py-4 px-5 font-mono font-bold text-brand-600 dark:text-brand-400">${escapeHtml(row.advance)}</td>
                      <td class="py-4 px-5 font-mono font-bold text-slate-800 dark:text-slate-200">${escapeHtml(row.developmentMilestone)}</td>
                      <td class="py-4 px-5 font-mono font-bold text-emerald-700 dark:text-emerald-400">${escapeHtml(row.finalDelivery)}</td>
                    </tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>

            <!-- Visual Milestone Split Bars -->
            <div class="p-5 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800 space-y-3">
              ${PAYMENT_STRUCTURE.rows
                .map(
                  (row) => `
                <div class="space-y-1">
                  <div class="flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-400">
                    <span class="font-semibold text-slate-800 dark:text-slate-200">${escapeHtml(row.category)}</span>
                    <span>${escapeHtml(row.advance)} / ${escapeHtml(row.developmentMilestone)} / ${escapeHtml(row.finalDelivery)}</span>
                  </div>
                  <div class="h-2.5 w-full rounded-full overflow-hidden flex bg-slate-200 dark:bg-slate-800" aria-hidden="true">
                    <div class="bg-brand-600 h-full ${row.advancePct === 50 ? 'w-1/2' : row.advancePct === 40 ? 'w-[40%]' : 'w-[30%]'}"></div>
                    <div class="bg-brand-400 h-full ${row.milestonePct === 40 ? 'w-[40%]' : 'w-[30%]'}"></div>
                    <div class="bg-emerald-500 h-full ${row.finalPct === 30 ? 'w-[30%]' : 'w-1/5'}"></div>
                  </div>
                </div>`
                )
                .join('')}
            </div>
          </div>

          <!-- Engagement & Delivery Terms -->
          <div class="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card flex flex-col justify-between">
            <div>
              <div class="text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-brand-400 font-semibold mb-2">
                ENGAGEMENT TERMS
              </div>
              <ul class="space-y-3">
                ${PAYMENT_STRUCTURE.terms
                  .map(
                    (term) => `
                  <li class="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                    <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i>
                    <span>${escapeHtml(term)}</span>
                  </li>`
                  )
                  .join('')}
              </ul>
            </div>
            <div class="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button type="button"
                data-package-cta="true"
                data-pkg-category="Website Development"
                data-pkg-name="Business Website"
                data-pkg-price="₹9,999"
                data-pkg-solution="Dynamic Website"
                data-pkg-budget="Under ₹25,000"
                class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-brand-600 dark:bg-slate-800 dark:hover:bg-brand-600 text-white text-sm font-semibold transition">
                <span>Discuss Your Project</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Wire category filtering
  const filterBtns = container.querySelectorAll<HTMLButtonElement>('[data-pricing-filter]');
  const catBlocks = container.querySelectorAll<HTMLElement>('[data-pricing-category-block]');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.pricingFilter || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.setAttribute('aria-pressed', String(active));
        b.className = active
          ? 'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-brand-600 text-white shadow-sm transition'
          : 'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 transition';
      });

      catBlocks.forEach((block) => {
        const matches = selected === 'all' || block.dataset.pricingCategoryBlock === selected;
        block.classList.toggle('hidden', !matches);
        if (matches) {
          block.querySelectorAll<HTMLElement>('.pricing-reveal').forEach((el) => {
            el.classList.remove('pricing-animate-in');
            void el.offsetWidth;
            el.classList.add('pricing-animate-in');
          });
        }
      });
    });
  });

  // Wire positioning card smooth scroll to categories
  container.querySelectorAll<HTMLButtonElement>('[data-scroll-pricing-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.scrollPricingCat;
      if (!targetId) return;
      // Ensure "All Categories" filter is active so target category is visible
      const allBtn = container.querySelector<HTMLButtonElement>('[data-pricing-filter="all"]');
      allBtn?.click();
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Wire all package & additional-service CTAs
  container.querySelectorAll<HTMLButtonElement>('[data-package-cta="true"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.pkgCategory || '';
      const packageName = btn.dataset.pkgName || '';
      const packagePrice = btn.dataset.pkgPrice || '';
      const solutionType = (btn.dataset.pkgSolution as SolutionType) || 'Dynamic Website';
      const budgetRange = (btn.dataset.pkgBudget as BudgetRange) || 'Under ₹25,000';

      options.onSelectPackage(
        {
          category,
          packageName,
          packagePrice,
          solutionType,
          budgetRange
        },
        btn
      );
    });
  });

  // Scroll-triggered reveal animations
  if (typeof IntersectionObserver !== 'undefined') {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('pricing-animate-in');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    container.querySelectorAll('.pricing-reveal').forEach((el) => observer.observe(el));
  }

  options.refreshIcons();
}

