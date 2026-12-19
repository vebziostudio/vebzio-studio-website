import { STUDIO_CONTACT } from '../data/studioData';
import type { EnquiryInput } from '../shared/validation';

export interface ApiEnvelope<T> {
  ok: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: Array<{ field?: string; reason: string }>;
  };
  meta?: { requestId: string };
}

export function getApiBaseUrl(): string {
  const configured = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();
  if (configured) {
    return configured.replace(/\/$/, '');
  }
  // When running on local dev/preview alongside local API proxy, use same-origin /api/v1
  if (
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ) {
    return '';
  }
  // Static GitHub Pages without external API configured
  return '';
}

export function readCsrfCookie(): string {
  if (typeof document === 'undefined') return '';
  const pairs = document.cookie.split(';');
  for (const part of pairs) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    if (key === 'vebzio_csrf') {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return '';
}

export async function apiRequest<T>(
  path: string,
  options: {
    method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
    body?: unknown;
    headers?: Record<string, string>;
    bearerToken?: string;
  } = {}
): Promise<ApiEnvelope<T>> {
  const baseUrl = getApiBaseUrl();
  const method = options.method ?? 'GET';
  const headers: Record<string, string> = {
    ...(options.headers ?? {})
  };

  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (options.bearerToken) {
    headers['Authorization'] = `Bearer ${options.bearerToken}`;
  }
  const csrfToken = readCsrfCookie();
  if (csrfToken && method !== 'GET') {
    headers['X-CSRF-Token'] = csrfToken;
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12_000);

  try {
    const response = await fetch(`${baseUrl}${path}`, {
      method,
      headers,
      credentials: 'include',
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      signal: controller.signal
    });

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return {
        ok: false,
        error: {
          code: 'STATIC_MODE_OR_UNREACHABLE',
          message: 'Dynamic API endpoint is not attached to this static host.'
        }
      };
    }

    const parsed = (await response.json()) as ApiEnvelope<T>;
    return parsed;
  } catch (err) {
    return {
      ok: false,
      error: {
        code: 'NETWORK_UNAVAILABLE',
        message: err instanceof Error ? err.message : 'Unable to reach API server.'
      }
    };
  } finally {
    window.clearTimeout(timeout);
  }
}

export async function submitEnquiryLead(
  payload: EnquiryInput,
  idempotencyKey: string
): Promise<{
  mode: 'api' | 'web3forms' | 'static-handoff';
  ok: boolean;
  enquiryId?: string;
  message: string;
  details?: Array<{ field?: string; reason: string }>;
}> {
  const configuredApi = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();
  const isLocalHost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  if (configuredApi || isLocalHost) {
    const res = await apiRequest<{ enquiry: { id: string } }>('/api/v1/enquiries', {
      method: 'POST',
      body: payload,
      headers: { 'Idempotency-Key': idempotencyKey }
    });

    if (res.ok && res.data?.enquiry) {
      return {
        mode: 'api',
        ok: true,
        enquiryId: res.data.enquiry.id,
        message: 'Enquiry securely logged! Our engineering lead will respond within 2 business hours.'
      };
    }

    if (res.error?.code && res.error.code !== 'STATIC_MODE_OR_UNREACHABLE' && res.error.code !== 'NETWORK_UNAVAILABLE') {
      return {
        mode: 'api',
        ok: false,
        message: res.error.message,
        details: res.error.details
      };
    }
  }

  const web3Key = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim();
  if (web3Key) {
    try {
      const resp = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3Key,
          subject: `[Vebzio Studio] ${payload.solutionType} Enquiry — ${payload.city}`,
          from_name: payload.fullName,
          email: payload.email,
          phone: payload.phone,
          company: payload.companyName,
          industry: payload.industry || '',
          city: payload.city,
          solution_type: payload.solutionType,
          budget_range: payload.budgetRange,
          expected_timeline: payload.expectedTimeline || '',
          package_category: payload.packageCategory || '',
          package_name: payload.packageName || '',
          package_price: payload.packagePrice || '',
          message: payload.projectBrief
        })
      });
      const json = (await resp.json()) as { success?: boolean; message?: string };
      if (json.success) {
        return {
          mode: 'web3forms',
          ok: true,
          message: 'Project brief delivered to Vebzio Studio! Expect a reply within 2 business hours.'
        };
      }
    } catch {
      // Fall through cleanly to static handoff
    }
  }

  return {
    mode: 'static-handoff',
    ok: false,
    message:
      'Live API persistence is not connected to this static preview. Use the instant pre-filled WhatsApp or Email buttons below to transmit your validated project brief directly.'
  };
}

export function buildWhatsAppEnquiryUrl(payload: Partial<EnquiryInput>): string {
  const lines = [
    `Hello Vebzio Studio, I'd like to discuss a project:`,
    payload.fullName ? `• Name: ${payload.fullName}` : '',
    payload.companyName ? `• Business: ${payload.companyName}` : '',
    payload.industry ? `• Industry: ${payload.industry}` : '',
    payload.city ? `• Location: ${payload.city}` : '',
    payload.packageCategory ? `• Category: ${payload.packageCategory}` : '',
    payload.packageName ? `• Package: ${payload.packageName}${payload.packagePrice ? ` (${payload.packagePrice})` : ''}` : '',
    payload.solutionType ? `• Solution: ${payload.solutionType}` : '',
    payload.budgetRange ? `• Budget: ${payload.budgetRange}` : '',
    payload.expectedTimeline ? `• Timeline: ${payload.expectedTimeline}` : '',
    payload.projectBrief ? `• Brief: ${payload.projectBrief}` : ''
  ].filter(Boolean);
  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${text}`;
}

export function buildMailtoEnquiryUrl(payload: Partial<EnquiryInput>): string {
  const packageSubject = payload.packageName ? ` [${payload.packageName}]` : '';
  const subject = encodeURIComponent(
    `[Vebzio Studio Consultation]${packageSubject} ${payload.solutionType ?? 'Project Enquiry'} — ${payload.industry || payload.city || 'India'}`
  );
  const body = encodeURIComponent(
    [
      `Name: ${payload.fullName ?? ''}`,
      `Email: ${payload.email ?? ''}`,
      `Phone / WhatsApp: ${payload.phone ?? ''}`,
      `Business Name: ${payload.companyName ?? ''}`,
      payload.industry ? `Industry: ${payload.industry}` : '',
      `Location: ${payload.city ?? 'PAN India / Global'}`,
      payload.packageCategory ? `Selected Category: ${payload.packageCategory}` : '',
      payload.packageName ? `Selected Package: ${payload.packageName}` : '',
      payload.packagePrice ? `Package Price: ${payload.packagePrice}` : '',
      `Solution Type: ${payload.solutionType ?? ''}`,
      `Estimated Budget: ${payload.budgetRange ?? 'To be discussed'}`,
      payload.expectedTimeline ? `Expected Timeline: ${payload.expectedTimeline}` : '',
      '',
      'Project Brief:',
      payload.projectBrief ?? ''
    ]
      .filter((line) => line !== '')
      .join('\n')
  );
  return `mailto:${STUDIO_CONTACT.email}?subject=${subject}&body=${body}`;
}

