(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))s(e);new MutationObserver(e=>{for(const o of e)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function n(e){const o={};return e.integrity&&(o.integrity=e.integrity),e.referrerPolicy&&(o.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?o.credentials="include":e.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(e){if(e.ep)return;e.ep=!0;const o=n(e);fetch(e.href,o)}})();/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=([t,r,n])=>{const s=document.createElementNS("http://www.w3.org/2000/svg",t);return Object.keys(r).forEach(e=>{s.setAttribute(e,String(r[e]))}),n?.length&&n.forEach(e=>{const o=f(e);s.appendChild(o)}),s},p=(t,r={})=>{const s={...u,...r};return f(["svg",s,t])};/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=t=>Array.from(t.attributes).reduce((r,n)=>(r[n.name]=n.value,r),{}),g=t=>typeof t=="string"?t:!t||!t.class?"":t.class&&typeof t.class=="string"?t.class.split(" "):t.class&&Array.isArray(t.class)?t.class:"",y=t=>t.flatMap(g).map(n=>n.trim()).filter(Boolean).filter((n,s,e)=>e.indexOf(n)===s).join(" "),w=t=>t.replace(/(\w)(\w*)(_|-|\s*)/g,(r,n,s)=>n.toUpperCase()+s.toLowerCase()),d=(t,{nameAttr:r,icons:n,attrs:s})=>{const e=t.getAttribute(r);if(e==null)return;const o=w(e),c=n[o];if(!c)return console.warn(`${t.outerHTML} icon name was not found in the provided icons object.`);const a=h(t),i={...u,"data-lucide":e,...s,...a},l=y(["lucide",`lucide-${e}`,a,s]);l&&Object.assign(i,{class:l});const m=p(c,i);return t.parentNode?.replaceChild(m,t)};/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E=({icons:t={},nameAttr:r="data-lucide",attrs:n={}}={})=>{if(!Object.values(t).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof document>"u")throw new Error("`createIcons()` only works in a browser environment.");const s=document.querySelectorAll(`[${r}]`);if(Array.from(s).forEach(e=>d(e,{nameAttr:r,icons:t,attrs:n})),r==="data-lucide"){const e=document.querySelectorAll("[icon-name]");e.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(e).forEach(o=>d(o,{nameAttr:"icon-name",icons:t,attrs:n})))}};function k(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function S(t,r="success"){const n=document.getElementById("toastNotification"),s=document.getElementById("toastMessage"),e=document.getElementById("toastIndicator");if(!n||!s)return;s.textContent=t,e&&(e.className=r==="error"?"h-2.5 w-2.5 rounded-full bg-rose-500 shrink-0":r==="info"?"h-2.5 w-2.5 rounded-full bg-brand-400 shrink-0":"h-2.5 w-2.5 rounded-full bg-emerald-400 shrink-0"),n.classList.remove("translate-y-6","opacity-0","pointer-events-none"),n.classList.add("translate-y-0","opacity-100");const o=Number(n.dataset.timerId||"0");o&&window.clearTimeout(o);const c=window.setTimeout(()=>{n.classList.add("translate-y-6","opacity-0","pointer-events-none"),n.classList.remove("translate-y-0","opacity-100")},4500);n.dataset.timerId=String(c)}function A(){const t=document.documentElement,r=document.querySelectorAll("[data-theme-toggle]"),n=e=>{e==="dark"?t.classList.add("dark"):t.classList.remove("dark");try{localStorage.setItem("vebzio_theme",e)}catch{}r.forEach(o=>{o.setAttribute("aria-pressed",String(e==="dark")),o.setAttribute("aria-label",e==="dark"?"Switch to light theme":"Switch to dark theme");const c=o.querySelector('[data-icon="sun"]'),a=o.querySelector('[data-icon="moon"]');c?.classList.toggle("hidden",e!=="dark"),a?.classList.toggle("hidden",e==="dark")})};let s="light";try{const e=localStorage.getItem("vebzio_theme");(e==="light"||e==="dark")&&(s=e)}catch{s="light"}n(s),r.forEach(e=>{e.addEventListener("click",()=>{const o=t.classList.contains("dark")?"light":"dark";n(o)})})}function L(t,r){const n='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',s=o=>{if(o.key==="Escape"){o.preventDefault(),r();return}if(o.key!=="Tab")return;const c=Array.from(t.querySelectorAll(n));if(c.length===0)return;const a=c[0],i=c[c.length-1];o.shiftKey&&document.activeElement===a?(o.preventDefault(),i.focus()):!o.shiftKey&&document.activeElement===i&&(o.preventDefault(),a.focus())};return document.addEventListener("keydown",s),t.querySelector(n)?.focus(),()=>document.removeEventListener("keydown",s)}export{b as M,v as S,E as c,k as e,A as i,S as s,L as t};
