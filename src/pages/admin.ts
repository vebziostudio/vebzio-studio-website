import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '../styles/main.css';

import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  LogOut,
  Moon,
  RefreshCw,
  ShieldAlert,
  Sun,
  Trash2,
  UserPlus,
  createIcons
} from 'lucide';
import { ENQUIRY_STATUSES, type EnquiryStatus, type SafeUser } from '../shared/validation';
import { apiRequest } from '../services/api';
import { escapeHtml, initThemeController, showToast } from '../utils/dom';

interface EnquiryDto {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  company_name: string;
  industry?: string;
  city: string;
  solution_type: string;
  budget_range: string;
  expected_timeline?: string;
  package_category?: string;
  package_name?: string;
  package_price?: string;
  project_brief: string;
  status: EnquiryStatus;
  created_at: string;
}

let activeUser: SafeUser | null = null;
let currentCursor: string | null = null;

function refreshIcons(): void {
  createIcons({
    icons: {
      ArrowLeft,
      CheckCircle2,
      Lock,
      LogOut,
      Moon,
      RefreshCw,
      ShieldAlert,
      Sun,
      Trash2,
      UserPlus
    }
  });
}

function showAuthBanner(msg: string, isError = true): void {
  const el = document.getElementById('portalAuthMessage');
  if (!el) return;
  el.textContent = msg;
  el.className = isError
    ? 'mt-3 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-200'
    : 'mt-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-200';
  el.classList.remove('hidden');
}

async function loadEnquiries(cursor?: string): Promise<void> {
  const tableBody = document.getElementById('enquiriesTableBody');
  const emptyEl = document.getElementById('enquiriesEmptyState');
  const nextBtn = document.getElementById('nextPageBtn') as HTMLButtonElement | null;
  const totalBadge = document.getElementById('enquiriesTotalBadge');
  const staffPanel = document.getElementById('staffPipelineSection');
  if (!tableBody || !staffPanel) return;

  if (!activeUser || (activeUser.role !== 'ADMIN' && activeUser.role !== 'MANAGER')) {
    staffPanel.classList.add('hidden');
    return;
  }

  staffPanel.classList.remove('hidden');
  const statusFilter = (document.getElementById('filterStatus') as HTMLSelectElement | null)?.value || '';
  const searchQ = (document.getElementById('filterSearch') as HTMLInputElement | null)?.value || '';

  const params = new URLSearchParams({ limit: '10' });
  if (cursor) params.set('cursor', cursor);
  if (statusFilter) params.set('status', statusFilter);
  if (searchQ.trim()) params.set('q', searchQ.trim());

  const res = await apiRequest<{
    items: EnquiryDto[];
    nextCursor: string | null;
    totalCount: number;
  }>(`/api/v1/enquiries?${params.toString()}`);

  if (!res.ok || !res.data) {
    showToast(res.error?.message || 'Unable to load enquiries.', 'error');
    return;
  }

  currentCursor = res.data.nextCursor;
  if (nextBtn) nextBtn.disabled = !currentCursor;
  if (totalBadge) totalBadge.textContent = `${res.data.totalCount} total enquiries`;

  if (res.data.items.length === 0) {
    tableBody.innerHTML = '';
    emptyEl?.classList.remove('hidden');
    return;
  }

  emptyEl?.classList.add('hidden');
  tableBody.innerHTML = res.data.items
    .map(
      (item) => `
      <tr class="border-b border-slate-200 dark:border-slate-800 text-xs">
        <td class="py-3 pr-4">
          <div class="font-bold text-slate-900 dark:text-white">${escapeHtml(item.full_name)}</div>
          <div class="text-slate-500">${escapeHtml(item.email)} • ${escapeHtml(item.phone)}</div>
          ${item.company_name ? `<div class="text-slate-400">${escapeHtml(item.company_name)}</div>` : ''}
        </td>
        <td class="py-3 pr-4">
          <div class="font-semibold text-brand-600 dark:text-brand-400">${escapeHtml(item.solution_type)}</div>
          ${
            item.package_name
              ? `<div class="mt-0.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[11px] font-mono font-semibold">${escapeHtml(item.package_name)}${item.package_price ? ` • ${escapeHtml(item.package_price)}` : ''}</div>`
              : ''
          }
          <div class="text-slate-500">${escapeHtml(item.city)} • ${escapeHtml(item.budget_range)}</div>
          ${item.industry || item.expected_timeline ? `<div class="text-[11px] text-slate-400">${escapeHtml([item.industry, item.expected_timeline].filter(Boolean).join(' • '))}</div>` : ''}
        </td>
        <td class="py-3 pr-4 max-w-xs">
          <p class="line-clamp-2 text-slate-600 dark:text-slate-300">${escapeHtml(item.project_brief)}</p>
        </td>
        <td class="py-3 pr-4">
          <select aria-label="Status for ${escapeHtml(item.full_name)}" data-status-select="${escapeHtml(item.id)}"
            class="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-mono">
            ${ENQUIRY_STATUSES.map(
              (st) => `<option value="${st}" ${st === item.status ? 'selected' : ''}>${st}</option>`
            ).join('')}
          </select>
        </td>
        <td class="py-3 text-right">
          ${
            activeUser?.role === 'ADMIN'
              ? `<button type="button" data-delete-enquiry="${escapeHtml(item.id)}"
                  class="px-2.5 py-1.5 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 font-semibold">
                  Delete
                </button>`
              : '<span class="text-slate-400">Read/Update</span>'
          }
        </td>
      </tr>
    `
    )
    .join('');

  tableBody.querySelectorAll<HTMLSelectElement>('[data-status-select]').forEach((select) => {
    select.addEventListener('change', async () => {
      const id = select.dataset.statusSelect!;
      const resPatch = await apiRequest(`/api/v1/enquiries/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        body: { status: select.value }
      });
      if (resPatch.ok) {
        showToast('Enquiry status updated.', 'success');
      } else {
        showToast(resPatch.error?.message || 'Status update failed.', 'error');
      }
    });
  });

  tableBody.querySelectorAll<HTMLButtonElement>('[data-delete-enquiry]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.deleteEnquiry!;
      const resDel = await apiRequest(`/api/v1/enquiries/${encodeURIComponent(id)}`, {
        method: 'DELETE'
      });
      if (resDel.ok) {
        showToast('Enquiry deleted.', 'success');
        void loadEnquiries();
      } else {
        showToast(resDel.error?.message || 'Delete failed.', 'error');
      }
    });
  });
}

function renderPortalState(): void {
  const authSection = document.getElementById('portalAuthSection');
  const dashboardSection = document.getElementById('portalDashboardSection');
  const userNameEl = document.getElementById('portalUserName');
  const userMetaEl = document.getElementById('portalUserMeta');
  if (!authSection || !dashboardSection) return;

  if (!activeUser) {
    authSection.classList.remove('hidden');
    dashboardSection.classList.add('hidden');
    return;
  }

  authSection.classList.add('hidden');
  dashboardSection.classList.remove('hidden');
  if (userNameEl) userNameEl.textContent = activeUser.fullName;
  if (userMetaEl) userMetaEl.textContent = `${activeUser.email} • Role: ${activeUser.role}`;
  void loadEnquiries();
}

async function checkSession(): Promise<void> {
  const staticNotice = document.getElementById('staticModeNotice');
  const res = await apiRequest<{ user: SafeUser }>('/api/v1/auth/me');
  if (res.ok && res.data?.user) {
    activeUser = res.data.user;
    staticNotice?.classList.add('hidden');
  } else if (res.error?.code === 'STATIC_MODE_OR_UNREACHABLE' || res.error?.code === 'NETWORK_UNAVAILABLE') {
    staticNotice?.classList.remove('hidden');
    activeUser = null;
  } else {
    activeUser = null;
  }
  renderPortalState();
}

document.addEventListener('DOMContentLoaded', () => {
  initThemeController();
  refreshIcons();

  const loginForm = document.getElementById('loginForm') as HTMLFormElement | null;
  const registerForm = document.getElementById('registerForm') as HTMLFormElement | null;
  const forgotForm = document.getElementById('forgotForm') as HTMLFormElement | null;
  const logoutBtn = document.getElementById('logoutBtn');
  const deleteAccountForm = document.getElementById('deleteAccountForm') as HTMLFormElement | null;
  const filterBtn = document.getElementById('applyFiltersBtn');
  const nextBtn = document.getElementById('nextPageBtn');

  loginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = (document.getElementById('loginEmail') as HTMLInputElement).value;
    const password = (document.getElementById('loginPassword') as HTMLInputElement).value;
    const res = await apiRequest<{ user: SafeUser }>('/api/v1/auth/login', {
      method: 'POST',
      body: { email, password }
    });
    if (res.ok && res.data?.user) {
      activeUser = res.data.user;
      renderPortalState();
      showToast(`Signed in as ${activeUser.fullName}.`, 'success');
    } else {
      showAuthBanner(res.error?.message || 'Sign-in failed.', true);
    }
  });

  registerForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fullName = (document.getElementById('regName') as HTMLInputElement).value;
    const email = (document.getElementById('regEmail') as HTMLInputElement).value;
    const password = (document.getElementById('regPassword') as HTMLInputElement).value;
    const res = await apiRequest<{ user: SafeUser }>('/api/v1/auth/register', {
      method: 'POST',
      body: { fullName, email, password }
    });
    if (res.ok) {
      showAuthBanner('Account created! You can now sign in with your credentials.', false);
      registerForm.reset();
    } else {
      const detailText = res.error?.details?.map((d) => d.reason).join(' ') || res.error?.message || 'Registration failed.';
      showAuthBanner(detailText, true);
    }
  });

  forgotForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = (document.getElementById('forgotEmail') as HTMLInputElement).value;
    const res = await apiRequest<{ message: string }>('/api/v1/auth/forgot-password', {
      method: 'POST',
      body: { email }
    });
    showAuthBanner(
      res.data?.message || res.error?.message || 'Reset request processed.',
      !res.ok
    );
  });

  logoutBtn?.addEventListener('click', async () => {
    await apiRequest('/api/v1/auth/logout', { method: 'POST', body: {} });
    activeUser = null;
    renderPortalState();
    showToast('Signed out securely.', 'info');
  });

  deleteAccountForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const password = (document.getElementById('deleteConfirmPassword') as HTMLInputElement).value;
    const res = await apiRequest('/api/v1/account', {
      method: 'DELETE',
      body: { password }
    });
    if (res.ok) {
      activeUser = null;
      deleteAccountForm.reset();
      renderPortalState();
      showToast('Account permanently deleted and personal data anonymized.', 'info');
    } else {
      showToast(res.error?.message || 'Account deletion failed.', 'error');
    }
  });

  filterBtn?.addEventListener('click', () => void loadEnquiries());
  nextBtn?.addEventListener('click', () => {
    if (currentCursor) void loadEnquiries(currentCursor);
  });

  void checkSession();
});
