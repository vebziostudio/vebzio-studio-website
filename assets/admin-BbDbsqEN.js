import{i as B,s as c,c as I,S as L,M as S,e as n}from"./dom-C_FtZ4Q1.js";import{a as u,L as k,C as $,E as M}from"./validation-C3xOXx5g.js";import{A as w}from"./arrow-left-CO_rjSxV.js";/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=[["path",{d:"m16 17 5-5-5-5"}],["path",{d:"M21 12H9"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M12 8v4"}],["path",{d:"M12 16h.01"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q=[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11"}]];let s=null,E=null;function N(){I({icons:{ArrowLeft:w,CheckCircle2:$,Lock:k,LogOut:A,Moon:S,RefreshCw:C,ShieldAlert:T,Sun:L,Trash2:q,UserPlus:_}})}function h(o,t=!0){const d=document.getElementById("portalAuthMessage");d&&(d.textContent=o,d.className=t?"mt-3 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-200":"mt-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-200",d.classList.remove("hidden"))}async function x(o){const t=document.getElementById("enquiriesTableBody"),d=document.getElementById("enquiriesEmptyState"),m=document.getElementById("nextPageBtn"),g=document.getElementById("enquiriesTotalBadge"),y=document.getElementById("staffPipelineSection");if(!t||!y)return;if(!s||s.role!=="ADMIN"&&s.role!=="MANAGER"){y.classList.add("hidden");return}y.classList.remove("hidden");const f=document.getElementById("filterStatus")?.value||"",i=document.getElementById("filterSearch")?.value||"",r=new URLSearchParams({limit:"10"});o&&r.set("cursor",o),f&&r.set("status",f),i.trim()&&r.set("q",i.trim());const a=await u(`/api/v1/enquiries?${r.toString()}`);if(!a.ok||!a.data){c(a.error?.message||"Unable to load enquiries.","error");return}if(E=a.data.nextCursor,m&&(m.disabled=!E),g&&(g.textContent=`${a.data.totalCount} total enquiries`),a.data.items.length===0){t.innerHTML="",d?.classList.remove("hidden");return}d?.classList.add("hidden"),t.innerHTML=a.data.items.map(e=>`
      <tr class="border-b border-slate-200 dark:border-slate-800 text-xs">
        <td class="py-3 pr-4">
          <div class="font-bold text-slate-900 dark:text-white">${n(e.full_name)}</div>
          <div class="text-slate-500">${n(e.email)} • ${n(e.phone)}</div>
          ${e.company_name?`<div class="text-slate-400">${n(e.company_name)}</div>`:""}
        </td>
        <td class="py-3 pr-4">
          <div class="font-semibold text-brand-600 dark:text-brand-400">${n(e.solution_type)}</div>
          ${e.package_name?`<div class="mt-0.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[11px] font-mono font-semibold">${n(e.package_name)}${e.package_price?` • ${n(e.package_price)}`:""}</div>`:""}
          <div class="text-slate-500">${n(e.city)} • ${n(e.budget_range)}</div>
          ${e.industry||e.expected_timeline?`<div class="text-[11px] text-slate-400">${n([e.industry,e.expected_timeline].filter(Boolean).join(" • "))}</div>`:""}
        </td>
        <td class="py-3 pr-4 max-w-xs">
          <p class="line-clamp-2 text-slate-600 dark:text-slate-300">${n(e.project_brief)}</p>
        </td>
        <td class="py-3 pr-4">
          <select aria-label="Status for ${n(e.full_name)}" data-status-select="${n(e.id)}"
            class="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-mono">
            ${M.map(l=>`<option value="${l}" ${l===e.status?"selected":""}>${l}</option>`).join("")}
          </select>
        </td>
        <td class="py-3 text-right">
          ${s?.role==="ADMIN"?`<button type="button" data-delete-enquiry="${n(e.id)}"
                  class="px-2.5 py-1.5 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 font-semibold">
                  Delete
                </button>`:'<span class="text-slate-400">Read/Update</span>'}
        </td>
      </tr>
    `).join(""),t.querySelectorAll("[data-status-select]").forEach(e=>{e.addEventListener("change",async()=>{const l=e.dataset.statusSelect,p=await u(`/api/v1/enquiries/${encodeURIComponent(l)}`,{method:"PATCH",body:{status:e.value}});p.ok?c("Enquiry status updated.","success"):c(p.error?.message||"Status update failed.","error")})}),t.querySelectorAll("[data-delete-enquiry]").forEach(e=>{e.addEventListener("click",async()=>{const l=e.dataset.deleteEnquiry,p=await u(`/api/v1/enquiries/${encodeURIComponent(l)}`,{method:"DELETE"});p.ok?(c("Enquiry deleted.","success"),x()):c(p.error?.message||"Delete failed.","error")})})}function v(){const o=document.getElementById("portalAuthSection"),t=document.getElementById("portalDashboardSection"),d=document.getElementById("portalUserName"),m=document.getElementById("portalUserMeta");if(!(!o||!t)){if(!s){o.classList.remove("hidden"),t.classList.add("hidden");return}o.classList.add("hidden"),t.classList.remove("hidden"),d&&(d.textContent=s.fullName),m&&(m.textContent=`${s.email} • Role: ${s.role}`),x()}}async function P(){const o=document.getElementById("staticModeNotice"),t=await u("/api/v1/auth/me");t.ok&&t.data?.user?(s=t.data.user,o?.classList.add("hidden")):((t.error?.code==="STATIC_MODE_OR_UNREACHABLE"||t.error?.code==="NETWORK_UNAVAILABLE")&&o?.classList.remove("hidden"),s=null),v()}document.addEventListener("DOMContentLoaded",()=>{B(),N();const o=document.getElementById("loginForm"),t=document.getElementById("registerForm"),d=document.getElementById("forgotForm"),m=document.getElementById("logoutBtn"),g=document.getElementById("deleteAccountForm"),y=document.getElementById("applyFiltersBtn"),f=document.getElementById("nextPageBtn");o?.addEventListener("submit",async i=>{i.preventDefault();const r=document.getElementById("loginEmail").value,a=document.getElementById("loginPassword").value,e=await u("/api/v1/auth/login",{method:"POST",body:{email:r,password:a}});e.ok&&e.data?.user?(s=e.data.user,v(),c(`Signed in as ${s.fullName}.`,"success")):h(e.error?.message||"Sign-in failed.",!0)}),t?.addEventListener("submit",async i=>{i.preventDefault();const r=document.getElementById("regName").value,a=document.getElementById("regEmail").value,e=document.getElementById("regPassword").value,l=await u("/api/v1/auth/register",{method:"POST",body:{fullName:r,email:a,password:e}});if(l.ok)h("Account created! You can now sign in with your credentials.",!1),t.reset();else{const p=l.error?.details?.map(b=>b.reason).join(" ")||l.error?.message||"Registration failed.";h(p,!0)}}),d?.addEventListener("submit",async i=>{i.preventDefault();const r=document.getElementById("forgotEmail").value,a=await u("/api/v1/auth/forgot-password",{method:"POST",body:{email:r}});h(a.data?.message||a.error?.message||"Reset request processed.",!a.ok)}),m?.addEventListener("click",async()=>{await u("/api/v1/auth/logout",{method:"POST",body:{}}),s=null,v(),c("Signed out securely.","info")}),g?.addEventListener("submit",async i=>{i.preventDefault();const r=document.getElementById("deleteConfirmPassword").value,a=await u("/api/v1/account",{method:"DELETE",body:{password:r}});a.ok?(s=null,g.reset(),v(),c("Account permanently deleted and personal data anonymized.","info")):c(a.error?.message||"Account deletion failed.","error")}),y?.addEventListener("click",()=>void x()),f?.addEventListener("click",()=>{E&&x(E)}),P()});
