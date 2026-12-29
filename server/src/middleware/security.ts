import crypto from 'node:crypto';
import type { AppConfig } from '../config/env.js';
import type { Middleware, RequestContext } from '../http/router.js';
import { Errors } from '../utils/errors.js';

interface BucketEntry {
  count: number;
  resetAt: number;
}

export class RateLimiter {
  private readonly buckets = new Map<string, BucketEntry>();

  constructor(private readonly windowMs: number) {}

  public consume(key: string, maxRequests: number): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
    const now = Date.now();
    const current = this.buckets.get(key);

    if (!current || current.resetAt <= now) {
      this.buckets.set(key, { count: 1, resetAt: now + this.windowMs });
      if (this.buckets.size > 10_000) {
        this.prune(now);
      }
      return {
        allowed: true,
        remaining: Math.max(0, maxRequests - 1),
        retryAfterSeconds: Math.ceil(this.windowMs / 1000)
      };
    }

    current.count += 1;
    const remaining = Math.max(0, maxRequests - current.count);
    const retryAfterSeconds = Math.max(1, Math.ceil((current.resetAt - now) / 1000));
    return {
      allowed: current.count <= maxRequests,
      remaining,
      retryAfterSeconds
    };
  }

  public reset(): void {
    this.buckets.clear();
  }

  private prune(now: number): void {
    for (const [k, v] of this.buckets.entries()) {
      if (v.resetAt <= now) this.buckets.delete(k);
    }
  }
}

export class MetricsCollector {
  public totalRequests = 0;
  public error4xx = 0;
  public error5xx = 0;
  private readonly latencies: number[] = [];
  private readonly startedAtMs = Date.now();

  public record(statusCode: number, durationMs: number): void {
    this.totalRequests += 1;
    if (statusCode >= 400 && statusCode < 500) this.error4xx += 1;
    if (statusCode >= 500) this.error5xx += 1;
    this.latencies.push(durationMs);
    if (this.latencies.length > 500) {
      this.latencies.shift();
    }
  }

  public snapshot(): {
    uptimeSeconds: number;
    totalRequests: number;
    error4xx: number;
    error5xx: number;
    p50LatencyMs: number;
    p95LatencyMs: number;
  } {
    const sorted = [...this.latencies].sort((a, b) => a - b);
    const pick = (pct: number) => {
      if (sorted.length === 0) return 0;
      const idx = Math.min(sorted.length - 1, Math.floor(sorted.length * pct));
      return Number((sorted[idx] ?? 0).toFixed(2));
    };
    return {
      uptimeSeconds: Math.floor((Date.now() - this.startedAtMs) / 1000),
      totalRequests: this.totalRequests,
      error4xx: this.error4xx,
      error5xx: this.error5xx,
      p50LatencyMs: pick(0.5),
      p95LatencyMs: pick(0.95)
    };
  }
}

export function securityHeadersMiddleware(config: AppConfig): Middleware {
  return async (ctx, next) => {
    ctx.res.setHeader('X-Content-Type-Options', 'nosniff');
    ctx.res.setHeader('X-Frame-Options', 'DENY');
    ctx.res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    ctx.res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
    ctx.res.setHeader('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'");
    ctx.res.setHeader('X-Request-Id', ctx.requestId);
    if (config.isProd) {
      ctx.res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
    }
    await next();
  };
}

export function corsMiddleware(config: AppConfig): Middleware {
  const allowed = new Set(config.corsAllowedOrigins);
  return async (ctx, next) => {
    const originHeader = ctx.headers.origin;
    const origin = Array.isArray(originHeader) ? originHeader[0] : originHeader;

    if (origin) {
      if (allowed.has(origin)) {
        ctx.res.setHeader('Access-Control-Allow-Origin', origin);
        ctx.res.setHeader('Access-Control-Allow-Credentials', 'true');
        ctx.res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
        ctx.res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-CSRF-Token, Idempotency-Key');
        ctx.res.setHeader('Vary', 'Origin');
      } else if (ctx.method === 'OPTIONS') {
        ctx.res.statusCode = 403;
        ctx.res.end();
        return;
      }
    }

    if (ctx.method === 'OPTIONS') {
      ctx.res.statusCode = 204;
      ctx.res.end();
      return;
    }

    await next();
  };
}

export function createRateLimitMiddleware(
  limiter: RateLimiter,
  bucket: string,
  maxRequests: number
): Middleware {
  return async (ctx, next) => {
    const key = `${bucket}:${ctx.ip}`;
    const result = limiter.consume(key, maxRequests);
    ctx.res.setHeader('X-RateLimit-Limit', String(maxRequests));
    ctx.res.setHeader('X-RateLimit-Remaining', String(result.remaining));
    if (!result.allowed) {
      ctx.res.setHeader('Retry-After', String(result.retryAfterSeconds));
      throw Errors.rateLimited(result.retryAfterSeconds);
    }
    await next();
  };
}

export function csrfProtection(config: AppConfig): Middleware {
  const allowedOrigins = new Set(config.corsAllowedOrigins);

  return async (ctx: RequestContext, next) => {
    const method = ctx.method.toUpperCase();
    if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
      await next();
      return;
    }

    const authHeader = ctx.headers.authorization;
    const hasBearer = typeof authHeader === 'string' && authHeader.startsWith('Bearer ');
    const hasAuthCookie = Boolean(ctx.cookies.vebzio_access || ctx.cookies.vebzio_refresh);

    // Requests using explicit Bearer header (no cookies) or unauthenticated public endpoints
    // (no auth cookies present, e.g., login/register/public enquiry) are not vulnerable to cookie CSRF.
    if (!hasAuthCookie || (hasBearer && !hasAuthCookie)) {
      await next();
      return;
    }

    const originHeader = ctx.headers.origin;
    const origin = Array.isArray(originHeader) ? originHeader[0] : originHeader;
    if (origin && !allowedOrigins.has(origin)) {
      throw Errors.forbidden('Cross-site request origin rejected by CSRF policy.');
    }

    const csrfCookie = ctx.cookies.vebzio_csrf;
    const csrfHeaderRaw = ctx.headers['x-csrf-token'];
    const csrfHeader = Array.isArray(csrfHeaderRaw) ? csrfHeaderRaw[0] : csrfHeaderRaw;

    if (!csrfCookie || !csrfHeader) {
      throw Errors.forbidden('Missing CSRF verification token.');
    }

    const a = Buffer.from(csrfCookie, 'utf8');
    const b = Buffer.from(csrfHeader, 'utf8');
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      throw Errors.forbidden('Invalid CSRF verification token.');
    }

    await next();
  };
}

/**
 * Verifies a Cloudflare Turnstile token when TURNSTILE_SECRET_KEY is configured.
 */
export async function verifyTurnstileToken(
  token: string | undefined,
  secretKey: string,
  remoteIp?: string
): Promise<boolean> {
  if (!secretKey) return true;
  if (!token || token.trim().length === 0) return false;

  const body = new URLSearchParams({
    secret: secretKey,
    response: token.trim(),
    ...(remoteIp ? { remoteip: remoteIp } : {})
  });

  const resp = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body
  });
  if (!resp.ok) return false;
  const data = (await resp.json()) as { success?: boolean };
  return data.success === true;
}
