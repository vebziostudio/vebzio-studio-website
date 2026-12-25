import{s as W,b as U,c as $,I as z,d as H,e as K,O as G}from"./validation-AHSSxvGn.js";import{s as _,e as L,t as O,i as X}from"./dom-Bo5dSXPN.js";import{t as S,i as Y}from"./gtm-BScZuogJ.js";/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const le=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const se=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oe=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ie=[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ce=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ue=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const me=[["path",{d:"M4 12h16"}],["path",{d:"M4 18h16"}],["path",{d:"M4 6h16"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pe=[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ge=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"}],["path",{d:"M20 3v4"}],["path",{d:"M22 5h-4"}],["path",{d:"M4 17v2"}],["path",{d:"M5 18H3"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const be=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],J="modulepreload",Q=function(e){return"/"+e},R={},j=function(a,t,r){let d=Promise.resolve();if(t&&t.length>0){let o=function(i){return Promise.all(i.map(y=>Promise.resolve(y).then(k=>({status:"fulfilled",value:k}),k=>({status:"rejected",reason:k}))))};document.getElementsByTagName("link");const n=document.querySelector("meta[property=csp-nonce]"),p=n?.nonce||n?.getAttribute("nonce");d=o(t.map(i=>{if(i=Q(i),i in R)return;R[i]=!0;const y=i.endsWith(".css"),k=y?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${i}"]${k}`))return;const c=document.createElement("link");if(c.rel=y?"stylesheet":J,y||(c.as="script"),c.crossOrigin="",c.href=i,p&&c.setAttribute("nonce",p),document.head.appendChild(c),y)return new Promise((v,q)=>{c.addEventListener("load",v),c.addEventListener("error",()=>q(new Error(`Unable to preload CSS for ${i}`)))})}))}function s(o){const n=new Event("vite:preloadError",{cancelable:!0});if(n.payload=o,window.dispatchEvent(n),!n.defaultPrevented)throw o}return d.then(o=>{for(const n of o||[])n.status==="rejected"&&s(n.reason);return a().catch(s)})};function Z(e){document.getElementById("packageEnquiryModal")||(e.innerHTML=`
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
                ${z.map(a=>`<option value="${L(a)}">${L(a)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label for="pkgEnquiryTimeline" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Expected Timeline</label>
              <select id="pkgEnquiryTimeline" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white">
                <option value="">Flexible / To be discussed</option>
                ${H.map(a=>`<option value="${L(a)}">${L(a)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label for="pkgEnquiryCity" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Location</label>
              <select id="pkgEnquiryCity" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white">
                ${K.map(a=>`<option value="${L(a)}">${L(a)}</option>`).join("")}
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
  `)}function ye(e){const a=document.getElementById("packageEnquiryModalRoot");a&&(Z(a),e?.refreshIcons?.());const t=document.getElementById("packageEnquiryModal"),r=document.getElementById("packageEnquiryModalCard"),d=document.getElementById("closePackageEnquiryModal"),s=document.getElementById("pkgEnquiryForm"),o=document.getElementById("pkgEnquirySubmitBtn"),n=document.getElementById("pkgEnquirySubmitLabel"),p=document.getElementById("pkgEnquiryStatusBanner"),i=document.getElementById("pkgEnquiryStaticFallback"),y=document.getElementById("pkgFallbackWhatsAppLink"),k=document.getElementById("pkgFallbackEmailLink"),c=document.getElementById("pkgSelectedCategory"),v=document.getElementById("pkgSelectedName"),q=document.getElementById("pkgSelectedPrice"),m=document.getElementById("pkgModalCategoryBadge"),g=document.getElementById("pkgModalTitle"),E=document.getElementById("pkgModalPriceDisplay");let P=null,M=null,f={category:"Website Development",packageName:"Business Website",packagePrice:"₹9,999",solutionType:"Dynamic Website",budgetRange:"Under ₹25,000"},N=crypto.randomUUID(),u=null;const b=()=>(u||(u=j(()=>import("./validation-AHSSxvGn.js").then(l=>l.v),[])),u),B=(l,I)=>{const A=t?.querySelector(`[data-pkg-field-error="${l}"]`);A&&(A.textContent=I,A.classList.toggle("hidden",I===""))},C=()=>{t?.querySelectorAll("[data-pkg-field-error]").forEach(l=>{l.textContent="",l.classList.add("hidden")})},D=()=>{t&&(t.classList.add("hidden"),t.setAttribute("aria-hidden","true"),document.body.classList.remove("overflow-hidden"),P?.(),P=null,M?.focus())},V=(l,I)=>{f=l,e?.onPackageSynced?.(l),!(!t||!r)&&(M=I??null,C(),p?.classList.add("hidden"),i?.classList.add("hidden"),c&&(c.value=l.category),v&&(v.value=l.packageName),q&&(q.value=l.packagePrice),m&&(m.textContent=l.category),g&&(g.textContent=l.packageName),E&&(E.textContent=l.packagePrice),S("package_cta_clicked",{package_category:l.category,package_name:l.packageName,package_price:l.packagePrice}),t.classList.remove("hidden"),t.setAttribute("aria-hidden","false"),document.body.classList.add("overflow-hidden"),P=O(r,D),window.setTimeout(()=>{document.getElementById("pkgEnquiryName")?.focus()},30))};return d?.addEventListener("click",D),t?.addEventListener("click",l=>{l.target===t&&D()}),s?.addEventListener("focusin",()=>void b(),{once:!0}),s?.addEventListener("submit",async l=>{if(l.preventDefault(),!o||!n||!p)return;C(),p.classList.add("hidden"),i?.classList.add("hidden");const{enquiryInputSchema:I}=await b(),A={fullName:document.getElementById("pkgEnquiryName").value,email:document.getElementById("pkgEnquiryEmail").value,phone:document.getElementById("pkgEnquiryPhone").value,companyName:document.getElementById("pkgEnquiryCompany").value,industry:document.getElementById("pkgEnquiryIndustry")?.value||"",city:document.getElementById("pkgEnquiryCity").value,solutionType:f.solutionType,budgetRange:f.budgetRange,expectedTimeline:document.getElementById("pkgEnquiryTimeline")?.value||"",packageCategory:c?.value||f.category,packageName:v?.value||f.packageName,packagePrice:q?.value||f.packagePrice,projectBrief:document.getElementById("pkgEnquiryBrief").value,consentAccepted:document.getElementById("pkgEnquiryConsent").checked,websiteUrl:document.getElementById("pkgEnquiryWebsiteTrap").value},x=I.safeParse(A);if(!x.success){for(const w of x.error.issues){const F=String(w.path[0]||"");F&&B(F,w.message)}_("Please review the highlighted fields before submitting.","error");return}o.disabled=!0,n.textContent="Submitting Package Enquiry...";const h=await W(x.data,N);if(o.disabled=!1,n.textContent="Submit Package Enquiry",h.ok){S("enquiry_submitted",{city:x.data.city,solution_type:x.data.solutionType,budget_range:x.data.budgetRange,package_category:x.data.packageCategory,package_name:x.data.packageName,package_price:x.data.packagePrice,mode:h.mode}),N=crypto.randomUUID(),s.reset(),c&&(c.value=f.category),v&&(v.value=f.packageName),q&&(q.value=f.packagePrice),p.className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-200",p.textContent=h.enquiryId?`${h.message} Reference ID: ${h.enquiryId.slice(0,8).toUpperCase()}`:h.message,p.classList.remove("hidden"),_("Package enquiry received! We reply within 2 business hours.","success");return}if(h.details)for(const w of h.details)w.field&&B(w.field,w.reason);p.className=h.mode==="static-handoff"?"mt-4 rounded-xl border border-brand-500/40 bg-brand-500/10 p-4 text-sm text-slate-800 dark:text-slate-200":"mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-200",p.textContent=h.message,p.classList.remove("hidden"),h.mode==="static-handoff"&&i&&(y&&(y.href=U(x.data)),k&&(k.href=$(x.data)),i.classList.remove("hidden"))}),V}function ee(){const e=document.querySelectorAll("[data-nav-dropdown]");if(e.length===0)return;const a=()=>{e.forEach(t=>{const r=t.querySelector("[data-nav-dropdown-btn]"),d=t.querySelector("[data-nav-dropdown-menu]");r?.setAttribute("aria-expanded","false"),d?.classList.add("hidden"),t.dataset.hoverOpened="false"})};e.forEach(t=>{const r=t.querySelector("[data-nav-dropdown-btn]"),d=t.querySelector("[data-nav-dropdown-menu]");!r||!d||(r.addEventListener("click",s=>{s.stopPropagation();const o=r.getAttribute("aria-expanded")==="true",n=t.dataset.hoverOpened==="true";if(o&&n){t.dataset.hoverOpened="false",r.setAttribute("aria-expanded","true"),d.classList.remove("hidden");return}a(),o||(r.setAttribute("aria-expanded","true"),d.classList.remove("hidden"))}),t.addEventListener("mouseenter",()=>{const s=r.getAttribute("aria-expanded")==="true";a(),t.dataset.hoverOpened=String(!s),r.setAttribute("aria-expanded","true"),d.classList.remove("hidden")}),t.addEventListener("mouseleave",()=>{t.dataset.hoverOpened="false",r.setAttribute("aria-expanded","false"),d.classList.add("hidden")}))}),document.addEventListener("click",a),document.addEventListener("keydown",t=>{t.key==="Escape"&&a()})}function te(){const e=document.getElementById("mobileMenuBtn"),a=document.getElementById("drawerCloseBtn"),t=document.getElementById("mobileDrawer"),r=document.getElementById("drawerBackdrop");if(!e||!a||!t||!r)return;let d=null;const s=()=>{t.classList.add("translate-x-full"),r.classList.add("hidden"),e.setAttribute("aria-expanded","false"),document.body.classList.remove("overflow-hidden"),d?.(),d=null,e.focus()},o=()=>{t.classList.remove("translate-x-full"),r.classList.remove("hidden"),e.setAttribute("aria-expanded","true"),document.body.classList.add("overflow-hidden"),d=O(t,s)};e.addEventListener("click",o),a.addEventListener("click",s),r.addEventListener("click",s),t.querySelectorAll("a").forEach(n=>n.addEventListener("click",s))}function ae(){const e=document.getElementById("backToTopBtn");e&&(window.addEventListener("scroll",()=>{const a=window.scrollY>420;e.classList.toggle("opacity-0",!a),e.classList.toggle("pointer-events-none",!a)},{passive:!0}),e.addEventListener("click",()=>{window.scrollTo({top:0,behavior:"smooth"})}))}function T(e){const a=document.getElementById("enquirySelectedPackageBar"),t=document.getElementById("enquirySelectedPackageText"),r=document.getElementById("enquiryPackageSelect"),d=document.getElementById("enquirySolution"),s=document.getElementById("enquiryBudget");if(!e){a&&(a.dataset.pkgCategory="",a.dataset.pkgName="",a.dataset.pkgPrice="",a.classList.add("hidden")),r&&(r.value="");return}if(a&&(a.dataset.pkgCategory=e.category,a.dataset.pkgName=e.packageName,a.dataset.pkgPrice=e.packagePrice,a.classList.remove("hidden")),r){const o=Array.from(r.options).some(n=>n.value===e.packageName);r.value=o?e.packageName:""}d&&Array.from(d.options).some(n=>n.value===e.solutionType)&&(d.value=e.solutionType),s&&(s.value=e.budgetRange),t&&(t.textContent=`${e.category} • ${e.packageName} (${e.packagePrice})`)}function ke(){const e=document.getElementById("enquiryForm"),a=document.getElementById("enquirySubmitBtn"),t=document.getElementById("enquirySubmitLabel"),r=document.getElementById("enquiryStatusBanner"),d=document.getElementById("enquiryStaticFallback"),s=document.getElementById("fallbackWhatsAppLink"),o=document.getElementById("fallbackEmailLink");if(!e||!a||!t||!r)return;const n=(m,g)=>{const E=document.querySelector(`[data-field-error="${m}"]`);E&&(E.textContent=g,E.classList.toggle("hidden",g===""))},p=()=>{document.querySelectorAll("[data-field-error]").forEach(m=>{m.textContent="",m.classList.add("hidden")})},i=document.getElementById("enquiryPackageSelect"),y=document.getElementById("clearEnquiryPackageBtn");i?.addEventListener("change",()=>{const m=i.value;if(!m){T(null);return}if(m==="AI & Automation"){T({category:"AI & Automation",packageName:"AI & Automation",packagePrice:"Custom quote",solutionType:"AI Automation & BI",budgetRange:"₹25,000 – ₹75,000"});return}const g=G.find(E=>E.name===m);g&&T({category:g.category,packageName:g.name,packagePrice:g.price,solutionType:g.solutionType,budgetRange:g.budgetRange})}),y?.addEventListener("click",()=>{T(null)});let k=crypto.randomUUID(),c=null;const v=()=>(c||(c=j(()=>import("./validation-AHSSxvGn.js").then(m=>m.v),[])),c);e.addEventListener("focusin",()=>void v(),{once:!0});const q=t.textContent||"Request Free Consultation";e.addEventListener("submit",async m=>{m.preventDefault(),p(),r.classList.add("hidden"),d?.classList.add("hidden");const{enquiryInputSchema:g}=await v(),E=document.getElementById("enquiryCity"),P=document.getElementById("enquiryBudget"),M=document.getElementById("enquiryIndustry"),f=document.getElementById("enquiryTimeline"),N={fullName:document.getElementById("enquiryName").value,email:document.getElementById("enquiryEmail").value,phone:document.getElementById("enquiryPhone").value,companyName:document.getElementById("enquiryCompany")?.value||"",industry:M?.value||"",city:E?.value||"PAN India / Global",solutionType:document.getElementById("enquirySolution")?.value||e.dataset.defaultService||"Website Development",budgetRange:P?.value||"To be discussed",expectedTimeline:f?.value||"",packageCategory:document.getElementById("enquirySelectedPackageBar")?.dataset.pkgCategory||"",packageName:document.getElementById("enquirySelectedPackageBar")?.dataset.pkgName||"",packagePrice:document.getElementById("enquirySelectedPackageBar")?.dataset.pkgPrice||"",projectBrief:document.getElementById("enquiryBrief").value,consentAccepted:document.getElementById("enquiryConsent").checked,websiteUrl:document.getElementById("enquiryWebsiteTrap")?.value||""},u=g.safeParse(N);if(!u.success){for(const B of u.error.issues){const C=String(B.path[0]||"");C&&n(C,B.message)}_("Please review the highlighted fields before submitting.","error");return}a.disabled=!0,t.textContent="Submitting Brief...";const b=await W(u.data,k);if(a.disabled=!1,t.textContent=q,b.ok){S("enquiry_submitted",{city:u.data.city,industry:u.data.industry,solution_type:u.data.solutionType,budget_range:u.data.budgetRange,expected_timeline:u.data.expectedTimeline,package_category:u.data.packageCategory,package_name:u.data.packageName,package_price:u.data.packagePrice,mode:b.mode}),k=crypto.randomUUID(),e.reset(),T(null),r.className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-200",r.textContent=b.enquiryId?`${b.message} Reference ID: ${b.enquiryId.slice(0,8).toUpperCase()}`:b.message,r.classList.remove("hidden"),_("Consultation request received! We reply within 2 business hours.","success");return}if(b.details)for(const B of b.details)B.field&&n(B.field,B.reason);r.className=b.mode==="static-handoff"?"mt-4 rounded-xl border border-brand-500/40 bg-brand-500/10 p-4 text-sm text-slate-800 dark:text-slate-200":"mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-200",r.textContent=b.message,r.classList.remove("hidden"),b.mode==="static-handoff"&&d&&(s&&(s.href=U(u.data)),o&&(o.href=$(u.data)),d.classList.remove("hidden"))})}function fe(){Y(),X(),ee(),te(),ae(),document.querySelectorAll("[data-current-year]").forEach(e=>{e.textContent=String(new Date().getFullYear())}),document.querySelectorAll('a[href*="wa.me/"]').forEach(e=>{e.dataset.waBound!=="true"&&(e.dataset.waBound="true",e.addEventListener("click",()=>{S("whatsapp_click",{location:e.closest("section")?.id||"floating"})}))}),document.querySelectorAll('a[href^="mailto:"]').forEach(e=>{e.dataset.mailBound!=="true"&&(e.dataset.mailBound="true",e.addEventListener("click",()=>{S("email_click",{location:e.closest("section")?.id||"footer"})}))}),document.querySelectorAll("[data-cta-track]").forEach(e=>{e.dataset.ctaBound!=="true"&&(e.dataset.ctaBound="true",e.addEventListener("click",()=>{S("cta_click",{label:e.dataset.ctaTrack||e.textContent?.trim()||"cta"})}))})}export{le as A,oe as C,ie as E,ce as L,pe as M,ge as S,be as X,ke as a,fe as b,me as c,ue as d,se as e,ye as i,T as s};
