export type PreviewKind = 'website' | 'webapp' | 'software' | 'ai';

export function renderProductPreview(kind: PreviewKind): string {
  if (kind === 'website') {
    return `
      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-card overflow-hidden">
        <div class="px-4 py-2.5 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div class="flex items-center gap-1.5" aria-hidden="true">
            <span class="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
          </div>
          <div class="px-3 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-500 dark:text-slate-400">
            https://yourbusiness.in
          </div>
          <span class="text-[10px] font-mono font-semibold text-emerald-600 dark:text-emerald-400">HTTPS</span>
        </div>
        <div class="p-5 space-y-4">
          <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-lg bg-brand-600"></span>
              <span class="text-xs font-bold text-slate-900 dark:text-white">Brand Showcase Website</span>
            </div>
            <div class="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
              <span>Services</span>
              <span>Projects</span>
              <span class="px-2 py-1 rounded-md bg-brand-600 text-white font-semibold">Enquire</span>
            </div>
          </div>
          <div class="grid sm:grid-cols-12 gap-4 items-center">
            <div class="sm:col-span-7 space-y-2.5">
              <span class="inline-block px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                MOBILE-FIRST • SEO READY
              </span>
              <div class="text-base font-extrabold text-slate-950 dark:text-white leading-snug">
                Clear Messaging + Fast Mobile Layout + Direct Lead Capture
              </div>
              <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Structured service pages, validated contact forms, and instant WhatsApp routing designed for conversion.
              </p>
              <div class="flex gap-2 pt-1">
                <span class="px-3 py-1.5 rounded-lg bg-brand-600 text-white text-[11px] font-semibold">Get a Quote</span>
                <span class="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200">WhatsApp Chat</span>
              </div>
            </div>
            <div class="sm:col-span-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-2">
              <div class="text-[10px] font-mono uppercase text-slate-500">Included Foundations</div>
              <div class="space-y-1.5 text-[11px] text-slate-700 dark:text-slate-300">
                <div class="flex items-center justify-between px-2 py-1 rounded bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
                  <span>Responsive Breakpoints</span><span class="text-emerald-600 font-mono">OK</span>
                </div>
                <div class="flex items-center justify-between px-2 py-1 rounded bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
                  <span>Schema.org Metadata</span><span class="text-emerald-600 font-mono">OK</span>
                </div>
                <div class="flex items-center justify-between px-2 py-1 rounded bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
                  <span>Analytics &amp; Form Sync</span><span class="text-emerald-600 font-mono">OK</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (kind === 'webapp') {
    return `
      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-card overflow-hidden">
        <div class="px-4 py-2.5 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <span class="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">CRM &amp; Operations Portal</span>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-mono bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300">RBAC Protected</span>
        </div>
        <div class="p-5 space-y-4">
          <div class="grid grid-cols-3 gap-2.5">
            <div class="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
              <div class="text-[10px] font-mono text-slate-500">NEW LEADS</div>
              <div class="text-sm font-bold text-slate-900 dark:text-white mt-0.5">Live Queue</div>
            </div>
            <div class="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
              <div class="text-[10px] font-mono text-slate-500">BOOKINGS</div>
              <div class="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">Slot Locked</div>
            </div>
            <div class="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
              <div class="text-[10px] font-mono text-slate-500">ACCESS</div>
              <div class="text-sm font-bold text-brand-600 dark:text-brand-400 mt-0.5">Multi-Role</div>
            </div>
          </div>
          <div class="rounded-xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            <div class="px-3.5 py-2.5 flex items-center justify-between">
              <div>
                <div class="font-semibold text-slate-900 dark:text-white">Enquiry Pipeline &amp; Status Tracking</div>
                <div class="text-[11px] text-slate-500">New → Contacted → Qualified → Proposal → Won</div>
              </div>
              <span class="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-mono text-[10px]">QUALIFIED</span>
            </div>
            <div class="px-3.5 py-2.5 flex items-center justify-between">
              <div>
                <div class="font-semibold text-slate-900 dark:text-white">Search, Filters &amp; Cursor Pagination</div>
                <div class="text-[11px] text-slate-500">Fast database filtering across branches &amp; staff</div>
              </div>
              <span class="px-2 py-0.5 rounded bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 font-mono text-[10px]">REST API</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (kind === 'software') {
    return `
      <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-card overflow-hidden">
        <div class="px-4 py-2.5 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <span class="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">Custom ERP &amp; Inventory Suite</span>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">Audit Logged</span>
        </div>
        <div class="p-5 space-y-3.5">
          <div class="grid sm:grid-cols-2 gap-3 text-xs">
            <div class="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-1">
              <div class="font-mono text-[10px] text-brand-600 dark:text-brand-400 font-semibold">MODULE 01 • INVENTORY</div>
              <div class="font-bold text-slate-900 dark:text-white">Raw Material → Production → Dispatch</div>
              <div class="text-[11px] text-slate-500">Transactional stock updates &amp; low-stock alerts</div>
            </div>
            <div class="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-1">
              <div class="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">MODULE 02 • BILLING</div>
              <div class="font-bold text-slate-900 dark:text-white">GST Invoices &amp; Dispatch Challans</div>
              <div class="text-[11px] text-slate-500">Automated calculations, PDF/CSV exports &amp; roles</div>
            </div>
          </div>
          <div class="rounded-xl bg-slate-950 text-slate-200 p-3.5 font-mono text-[11px] space-y-1 border border-slate-800">
            <div class="text-slate-400">Role Permissions Matrix:</div>
            <div>• Operator → Shift production &amp; stock logs</div>
            <div>• Manager → Approvals, QA &amp; dispatch reports</div>
            <div>• Director → Financial BI, audit trail &amp; backups</div>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-card overflow-hidden">
      <div class="px-4 py-2.5 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <span class="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">AI &amp; Business Automation Pipeline</span>
        <span class="px-2 py-0.5 rounded-full text-[10px] font-mono bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300">Schema Validated</span>
      </div>
      <div class="p-5 space-y-3 text-xs">
        <div class="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <span class="w-7 h-7 rounded-lg bg-brand-600 text-white font-mono font-bold flex items-center justify-center shrink-0">01</span>
          <div>
            <div class="font-bold text-slate-900 dark:text-white">Inbound Trigger (Form / WhatsApp / PDF)</div>
            <div class="text-[11px] text-slate-500">Lead enquiry or vendor invoice captured automatically</div>
          </div>
        </div>
        <div class="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <span class="w-7 h-7 rounded-lg bg-emerald-600 text-white font-mono font-bold flex items-center justify-center shrink-0">02</span>
          <div>
            <div class="font-bold text-slate-900 dark:text-white">Structured AI Extraction + Validation</div>
            <div class="text-[11px] text-slate-500">Fields parsed, totals verified, edge cases flagged for review</div>
          </div>
        </div>
        <div class="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <span class="w-7 h-7 rounded-lg bg-slate-800 text-white font-mono font-bold flex items-center justify-center shrink-0">03</span>
          <div>
            <div class="font-bold text-slate-900 dark:text-white">CRM Sync &amp; Team Alerts</div>
            <div class="text-[11px] text-slate-500">Updates dashboard, alerts sales/accounts, logs full audit trail</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

