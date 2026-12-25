import{e as t,c as k,S as y,M as w}from"./dom-Bo5dSXPN.js";import{b as $,i as S,X as E,S as I,M as T,c as C,d as A,L as P,E as L,C as j,e as N,A as M}from"./siteShell-Du9jnZ87.js";import{B as p,P as v,A as g,D as m,a as x}from"./pricingData-CyE3Becf.js";import{S as D}from"./gtm-BScZuogJ.js";import{L as R,C as B}from"./validation-AHSSxvGn.js";function f(s){const a=s.toLowerCase();return a==="included"||a==="advanced"||a==="comprehensive"||a.includes("planned and verified")||a.includes("recovery plan and testing")?"bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25":a.includes("unit + integration")||a.includes("configured")||a.includes("basic recovery")?"bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200 border-brand-200/70 dark:border-brand-700/40":"bg-slate-100 text-slate-700 dark:bg-slate-800/80 dark:text-slate-300 border-slate-200 dark:border-slate-700"}function O(s,a,b){const l=a.badge==="POPULAR",n=l?"relative rounded-2xl border-2 border-brand-500/80 dark:border-brand-400/80 bg-white dark:bg-slate-900 shadow-glow overflow-hidden flex flex-col justify-between pricing-card pricing-reveal":"relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 shadow-card hover:border-brand-500/60 overflow-hidden flex flex-col justify-between pricing-card pricing-reveal",o=l?"w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-brand-600 hover:bg-brand-700 text-white shadow-glow transition cursor-pointer":"w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-slate-900 hover:bg-brand-600 dark:bg-slate-800 dark:hover:bg-brand-600 text-white transition cursor-pointer";return`
    <article class="${n}" data-package-card="${t(a.id)}">
      ${l?'<div class="h-1.5 w-full pricing-popular-accent" aria-hidden="true"></div>':""}
      <div class="p-6 flex-1 flex flex-col">
        <div class="flex items-start justify-between gap-2 mb-3">
          <div>
            <p class="text-[11px] font-mono uppercase tracking-wider text-brand-600 dark:text-brand-400 font-semibold mb-1">
              ${t(s.heading)}
            </p>
            <${b} class="text-xl font-extrabold text-slate-950 dark:text-white leading-snug">
              ${t(a.name)}
            </${b}>
          </div>
          ${l?`<span class="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-brand-600 text-white shadow-sm">
                  <i data-lucide="sparkles" class="w-3 h-3"></i>
                  ${t(a.badge)}
                </span>`:""}
        </div>

        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-5 min-h-[2.5rem]">
          ${t(a.description)}
        </p>

        <div class="pb-5 mb-5 border-b border-slate-100 dark:border-slate-800">
          <div class="text-3xl font-extrabold font-mono tabular-nums tracking-tight text-slate-950 dark:text-white">
            ${t(a.price)}
          </div>
        </div>

        <ul class="space-y-2.5 mb-6 flex-1" aria-label="${t(a.name)} features">
          ${a.features.map(e=>`
            <li class="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 pricing-feature-item">
              <i data-lucide="check-circle-2" class="w-4 h-4 ${l?"text-brand-600 dark:text-brand-400":"text-emerald-500"} shrink-0 mt-0.5"></i>
              <span>${t(e)}</span>
            </li>`).join("")}
        </ul>
      </div>

      <div class="px-6 pb-6 pt-2">
        <button type="button"
          data-package-cta="true"
          data-pkg-category="${t(s.heading)}"
          data-pkg-name="${t(a.name)}"
          data-pkg-price="${t(a.price)}"
          data-pkg-solution="${t(a.solutionType)}"
          data-pkg-budget="${t(a.budgetRange)}"
          class="${o}">
          <span>${t(a.ctaLabel)}</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </button>
      </div>
    </article>
  `}function q(s,a){const n=s.packages.length===4?"grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6":"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6";return`
    <div id="cat-${t(s.id)}" data-pricing-category-block="${t(s.id)}" class="scroll-mt-24 space-y-6">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div class="max-w-2xl space-y-2">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
            <span>${t(s.budgetLabel)}</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
            ${t(s.heading)}
          </h2>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            ${t(s.description)}
          </p>
        </div>
        <div class="text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0">
          ${s.packages.length} Transparent Packages
        </div>
      </div>

      ${s.importantNote?`<div class="rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
              <i data-lucide="shield-check" class="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"></i>
              <span>${t(s.importantNote)}</span>
            </div>`:""}

      <div class="${n}">
        ${s.packages.map(o=>O(s,o,"h3")).join("")}
      </div>
    </div>
  `}function G(s,a){s.innerHTML=`
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
      <!-- 1. Official Business Positioning & Overview -->
      <div class="space-y-8 pricing-reveal">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div class="max-w-3xl space-y-4">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 border border-brand-200/70 dark:border-brand-700/50">
              <i data-lucide="layers" class="w-3.5 h-3.5"></i> ${t(p.brandName)} • OFFICIAL PRICING &amp; PACKAGES
            </span>
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              ${t(p.positioning)}
            </h1>
            <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Clear, fixed-scope packages engineered for websites, web applications, custom software, and AI automation—backed by transparent milestone billing.
            </p>
          </div>
          <a href="/#contact" class="self-start lg:self-end inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:border-brand-500 transition">
                  <span>Book Free IT Consultation</span>
                  <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </a>
        </div>

        <!-- 4 Official Service Categories Positioning Grid -->
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          ${p.categories.map(e=>{const r=e.id==="ai-automation";return`
                <button type="button"
                  ${r?`data-package-cta="true"
                         data-pkg-category="AI & Automation"
                         data-pkg-name="AI & Automation"
                         data-pkg-price="Custom quote"
                         data-pkg-solution="${t(e.solutionType)}"
                         data-pkg-budget="${t(e.budgetRange)}"`:`data-scroll-pricing-cat="${t(e.targetSectionId)}"`}
                  class="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-5 shadow-card hover:border-brand-500/70 hover:shadow-glow transition group flex flex-col justify-between">
                  <div>
                    <div class="text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-brand-400 font-semibold mb-1.5">
                      ${t(e.title)}
                    </div>
                    <div class="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white">
                      ${t(e.display)}
                    </div>
                  </div>
                  <div class="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400">
                    <span>${r?"Request a Quote":"View Packages"}</span>
                    <i data-lucide="arrow-right" class="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"></i>
                  </div>
                </button>
              `}).join("")}
        </div>

        <p class="text-xs font-mono text-slate-500 dark:text-slate-400">
          ${t(p.note)}
        </p>
      </div>

      <!-- 2. Pricing Category Filter & Quick Navigation -->
      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 p-3 sm:p-4 shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div class="flex flex-wrap gap-2" role="group" aria-label="Filter pricing categories">
          <button type="button" data-pricing-filter="all" aria-pressed="true"
            class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-brand-600 text-white shadow-sm transition">
            All Categories (10)
          </button>
          ${v.map(e=>`
            <button type="button" data-pricing-filter="${t(e.id)}" aria-pressed="false"
              class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 transition">
              ${t(e.heading)} (${e.packages.length})
            </button>`).join("")}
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
        ${v.map(e=>q(e)).join("")}
      </div>

      <!-- 4. Additional Services -->
      <div id="pricing-additional-services" class="scroll-mt-24 space-y-6 pricing-reveal">
        <div class="max-w-3xl space-y-2">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 border border-brand-200/70 dark:border-brand-700/50">
            EXTEND YOUR BUILD
          </span>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
            ${t(g.heading)}
          </h2>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            ${t(g.subtitle)}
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
                ${g.items.map(e=>`
                  <tr class="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition">
                    <td class="py-3.5 px-5 font-semibold text-slate-900 dark:text-white">
                      ${t(e.service)}
                    </td>
                    <td class="py-3.5 px-5 font-mono font-bold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                      ${t(e.price)}
                    </td>
                    <td class="py-3.5 px-5 text-right whitespace-nowrap">
                      <button type="button"
                        data-package-cta="true"
                        data-pkg-category="Additional Services"
                        data-pkg-name="${t(e.service)}"
                        data-pkg-price="${t(e.price)}"
                        data-pkg-solution="${t(e.solutionType)}"
                        data-pkg-budget="${t(e.budgetRange)}"
                        class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/30 hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 dark:hover:text-white transition">
                        <span>Request a Quote</span>
                        <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                      </button>
                    </td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
          <div class="px-5 py-4 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
            ${t(g.note)}
          </div>
        </div>
      </div>

      <!-- 5. Our Development & Delivery Standards -->
      <div id="pricing-standards" class="scroll-mt-24 space-y-6 pricing-reveal">
        <div class="max-w-3xl space-y-2">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
            <i data-lucide="shield-check" class="w-3.5 h-3.5"></i> ENGINEERING MATRIX
          </span>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
            ${t(m.heading)}
          </h2>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            ${t(m.description)}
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
                ${m.rows.map(e=>`
                  <tr class="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition">
                    <td class="py-3.5 px-5 font-bold text-slate-900 dark:text-white">
                      ${t(e.area)}
                    </td>
                    <td class="py-3.5 px-5">
                      <span class="inline-flex items-center px-2.5 py-1 rounded-lg border text-xs font-medium ${f(e.websites)}">
                        ${t(e.websites)}
                      </span>
                    </td>
                    <td class="py-3.5 px-5">
                      <span class="inline-flex items-center px-2.5 py-1 rounded-lg border text-xs font-medium ${f(e.applications)}">
                        ${t(e.applications)}
                      </span>
                    </td>
                    <td class="py-3.5 px-5">
                      <span class="inline-flex items-center px-2.5 py-1 rounded-lg border text-xs font-medium ${f(e.software)}">
                        ${t(e.software)}
                      </span>
                    </td>
                  </tr>`).join("")}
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
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
            ${t(x.heading)}
          </h2>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            ${t(x.subtitle)}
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
                  ${x.rows.map(e=>`
                    <tr class="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition">
                      <td class="py-4 px-5 font-bold text-slate-900 dark:text-white">${t(e.category)}</td>
                      <td class="py-4 px-5 font-mono font-bold text-brand-600 dark:text-brand-400">${t(e.advance)}</td>
                      <td class="py-4 px-5 font-mono font-bold text-slate-800 dark:text-slate-200">${t(e.developmentMilestone)}</td>
                      <td class="py-4 px-5 font-mono font-bold text-emerald-700 dark:text-emerald-400">${t(e.finalDelivery)}</td>
                    </tr>`).join("")}
                </tbody>
              </table>
            </div>

            <!-- Visual Milestone Split Bars -->
            <div class="p-5 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800 space-y-3">
              ${x.rows.map(e=>`
                <div class="space-y-1">
                  <div class="flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-400">
                    <span class="font-semibold text-slate-800 dark:text-slate-200">${t(e.category)}</span>
                    <span>${t(e.advance)} / ${t(e.developmentMilestone)} / ${t(e.finalDelivery)}</span>
                  </div>
                  <div class="h-2.5 w-full rounded-full overflow-hidden flex bg-slate-200 dark:bg-slate-800" aria-hidden="true">
                    <div class="bg-brand-600 h-full ${e.advancePct===50?"w-1/2":e.advancePct===40?"w-[40%]":"w-[30%]"}"></div>
                    <div class="bg-brand-400 h-full ${e.milestonePct===40?"w-[40%]":"w-[30%]"}"></div>
                    <div class="bg-emerald-500 h-full ${e.finalPct===30?"w-[30%]":"w-1/5"}"></div>
                  </div>
                </div>`).join("")}
            </div>
          </div>

          <!-- Engagement & Delivery Terms -->
          <div class="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 p-6 shadow-card flex flex-col justify-between">
            <div>
              <div class="text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-brand-400 font-semibold mb-2">
                ENGAGEMENT TERMS
              </div>
              <ul class="space-y-3">
                ${x.terms.map(e=>`
                  <li class="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                    <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"></i>
                    <span>${t(e)}</span>
                  </li>`).join("")}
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
  `;const n=s.querySelectorAll("[data-pricing-filter]"),o=s.querySelectorAll("[data-pricing-category-block]");if(n.forEach(e=>{e.addEventListener("click",()=>{const r=e.dataset.pricingFilter||"all";n.forEach(d=>{const i=d===e;d.setAttribute("aria-pressed",String(i)),d.className=i?"px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-brand-600 text-white shadow-sm transition":"px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 transition"}),o.forEach(d=>{const i=r==="all"||d.dataset.pricingCategoryBlock===r;d.classList.toggle("hidden",!i),i&&d.querySelectorAll(".pricing-reveal").forEach(c=>{c.classList.remove("pricing-animate-in"),c.offsetWidth,c.classList.add("pricing-animate-in")})})})}),s.querySelectorAll("[data-scroll-pricing-cat]").forEach(e=>{e.addEventListener("click",()=>{const r=e.dataset.scrollPricingCat;if(!r)return;s.querySelector('[data-pricing-filter="all"]')?.click(),document.getElementById(r)?.scrollIntoView({behavior:"smooth"})})}),s.querySelectorAll('[data-package-cta="true"]').forEach(e=>{e.addEventListener("click",()=>{const r=e.dataset.pkgCategory||"",d=e.dataset.pkgName||"",i=e.dataset.pkgPrice||"",c=e.dataset.pkgSolution||"Dynamic Website",h=e.dataset.pkgBudget||"Under ₹25,000";a.onSelectPackage({category:r,packageName:d,packagePrice:i,solutionType:c,budgetRange:h},e)})}),typeof IntersectionObserver<"u"){const e=new IntersectionObserver(r=>{for(const d of r)d.isIntersecting&&(d.target.classList.add("pricing-animate-in"),e.unobserve(d.target))},{threshold:.08,rootMargin:"0px 0px -30px 0px"});s.querySelectorAll(".pricing-reveal").forEach(r=>e.observe(r))}a.refreshIcons()}const H={ArrowRight:M,Check:N,CheckCircle2:B,ChevronDown:j,ExternalLink:L,Layers:P,Lock:R,Mail:A,Menu:C,MessageSquare:T,Moon:w,ShieldCheck:D,Sparkles:I,Sun:y,X:E};function u(){k({icons:H})}document.addEventListener("DOMContentLoaded",()=>{$();const s=S({refreshIcons:u}),a=document.getElementById("pricingSectionMount");a&&G(a,{headingLevel:"h1",onSelectPackage:s,refreshIcons:u}),u()});
