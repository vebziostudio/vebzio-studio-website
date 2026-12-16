export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function showToast(message: string, variant: 'success' | 'error' | 'info' = 'success'): void {
  const toast = document.getElementById('toastNotification');
  const msgEl = document.getElementById('toastMessage');
  const dotEl = document.getElementById('toastIndicator');
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  if (dotEl) {
    dotEl.className =
      variant === 'error'
        ? 'h-2.5 w-2.5 rounded-full bg-rose-500 shrink-0'
        : variant === 'info'
          ? 'h-2.5 w-2.5 rounded-full bg-brand-400 shrink-0'
          : 'h-2.5 w-2.5 rounded-full bg-emerald-400 shrink-0';
  }

  toast.classList.remove('translate-y-6', 'opacity-0', 'pointer-events-none');
  toast.classList.add('translate-y-0', 'opacity-100');

  const prevTimer = Number(toast.dataset.timerId || '0');
  if (prevTimer) window.clearTimeout(prevTimer);

  const timerId = window.setTimeout(() => {
    toast.classList.add('translate-y-6', 'opacity-0', 'pointer-events-none');
    toast.classList.remove('translate-y-0', 'opacity-100');
  }, 4500);

  toast.dataset.timerId = String(timerId);
}

export function initThemeController(): void {
  const root = document.documentElement;
  const toggleButtons = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');

  const applyTheme = (mode: 'dark' | 'light') => {
    if (mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('vebzio_theme', mode);
    } catch {
      // Ignore storage access errors in restricted privacy modes
    }
    toggleButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(mode === 'dark'));
      btn.setAttribute('aria-label', mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      const sun = btn.querySelector('[data-icon="sun"]');
      const moon = btn.querySelector('[data-icon="moon"]');
      sun?.classList.toggle('hidden', mode !== 'dark');
      moon?.classList.toggle('hidden', mode === 'dark');
    });
  };

  let initial: 'dark' | 'light' = 'light';
  try {
    const saved = localStorage.getItem('vebzio_theme');
    if (saved === 'light' || saved === 'dark') {
      initial = saved;
    }
  } catch {
    initial = 'light';
  }

  applyTheme(initial);

  toggleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = root.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(next);
    });
  });
}

export function trapFocus(container: HTMLElement, onEscape: () => void): () => void {
  const focusableSelector =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onEscape();
      return;
    }
    if (e.key !== 'Tab') return;

    const focusables = Array.from(container.querySelectorAll<HTMLElement>(focusableSelector));
    if (focusables.length === 0) return;

    const first = focusables[0]!;
    const last = focusables[focusables.length - 1]!;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  document.addEventListener('keydown', handleKeyDown);
  const firstFocusable = container.querySelector<HTMLElement>(focusableSelector);
  firstFocusable?.focus();

  return () => document.removeEventListener('keydown', handleKeyDown);
}

