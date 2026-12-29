import http from 'node:http';
import { URL } from 'node:url';
import type { z } from 'zod';
import {
  CITIES,
  ENQUIRY_STATUSES,
  createInvoiceSchema,
  deleteAccountSchema,
  enquiryInputSchema,
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
  updateEnquirySchema,
  updateRoleSchema,
  verifyPaymentSchema
} from '../../src/shared/validation.js';
import type { AppConfig } from './config/env.js';
import { AppDatabase } from './db/database.js';
import {
  ApiRouter,
  appendSetCookie,
  createRequestId,
  parseCookies,
  readBodyWithLimit,
  sendError,
  sendJson,
  type RequestContext
} from './http/router.js';
import { attachUserMiddleware, requireAuth, requireRole } from './middleware/auth.js';
import {
  MetricsCollector,
  RateLimiter,
  corsMiddleware,
  createRateLimitMiddleware,
  csrfProtection,
  securityHeadersMiddleware
} from './middleware/security.js';
import { AuditRepository } from './repositories/auditRepository.js';
import { EnquiryRepository } from './repositories/enquiryRepository.js';
import { InvoiceRepository } from './repositories/invoiceRepository.js';
import { SessionRepository } from './repositories/sessionRepository.js';
import { UserRepository, toSafeUser } from './repositories/userRepository.js';
import { AuthService, type IssuedSessionTokens } from './services/authService.js';
import { EnquiryService } from './services/enquiryService.js';
import { PaymentService } from './services/paymentService.js';
import { AppError, Errors } from './utils/errors.js';
import { StructuredLogger } from './utils/logger.js';

function parseWithSchema<T>(schema: z.ZodType<T>, raw: unknown): T {
  const result = schema.safeParse(raw);
  if (!result.success) {
    const details = result.error.issues.map((issue) => ({
      field: issue.path.join('.') || undefined,
      reason: issue.message
    }));
    throw Errors.validation('One or more fields failed validation.', details);
  }
  return result.data;
}

function setAuthCookies(ctx: RequestContext, config: AppConfig, tokens: IssuedSessionTokens): void {
  const secure = config.isProd;
  appendSetCookie(ctx.res, 'vebzio_access', tokens.accessToken, {
    httpOnly: true,
    secure,
    sameSite: 'Lax',
    path: '/',
    maxAgeSeconds: 900
  });
  appendSetCookie(ctx.res, 'vebzio_refresh', tokens.refreshToken, {
    httpOnly: true,
    secure,
    sameSite: 'Lax',
    path: '/api/v1/auth',
    maxAgeSeconds: 7 * 24 * 60 * 60
  });
  appendSetCookie(ctx.res, 'vebzio_csrf', tokens.csrfToken, {
    httpOnly: false,
    secure,
    sameSite: 'Lax',
    path: '/',
    maxAgeSeconds: 7 * 24 * 60 * 60
  });
}

function clearAuthCookies(ctx: RequestContext, config: AppConfig): void {
  const secure = config.isProd;
  appendSetCookie(ctx.res, 'vebzio_access', '', {
    httpOnly: true,
    secure,
    sameSite: 'Lax',
    path: '/',
    maxAgeSeconds: 0
  });
  appendSetCookie(ctx.res, 'vebzio_refresh', '', {
    httpOnly: true,
    secure,
    sameSite: 'Lax',
    path: '/api/v1/auth',
    maxAgeSeconds: 0
  });
  appendSetCookie(ctx.res, 'vebzio_csrf', '', {
    httpOnly: false,
    secure,
    sameSite: 'Lax',
    path: '/',
    maxAgeSeconds: 0
  });
}

export interface ServerBundle {
  server: http.Server;
  db: AppDatabase;
  rateLimiter: RateLimiter;
  metrics: MetricsCollector;
  close: () => Promise<void>;
}

export function createAppServer(config: AppConfig): ServerBundle {
  const db = new AppDatabase(config.sqliteDbPath);
  db.migrate();

  const logger = new StructuredLogger(config.nodeEnv === 'test' && process.env.LOG_TESTS !== 'true');
  const rateLimiter = new RateLimiter(config.rateLimitWindowMs);
  const metrics = new MetricsCollector();

  const userRepo = new UserRepository(db.db);
  const sessionRepo = new SessionRepository(db.db);
  const enquiryRepo = new EnquiryRepository(db.db);
  const invoiceRepo = new InvoiceRepository(db.db);
  const auditRepo = new AuditRepository(db.db);

  const authService = new AuthService(config, db, userRepo, sessionRepo, enquiryRepo, auditRepo);
  const enquiryService = new EnquiryService(config, db, enquiryRepo, auditRepo);
  const paymentService = new PaymentService(config, db, invoiceRepo, auditRepo);

  const router = new ApiRouter();
  router.use(securityHeadersMiddleware(config));
  router.use(corsMiddleware(config));
  router.use(attachUserMiddleware(config, userRepo, sessionRepo));

  const publicLimit = createRateLimitMiddleware(rateLimiter, 'public', config.rateLimitMaxPublic);
  const authLimit = createRateLimitMiddleware(rateLimiter, 'auth', config.rateLimitMaxAuth);
  const csrf = csrfProtection(config);

  // Health & Telemetry
  router.add('GET', '/api/v1/health', async (ctx) => {
    const dbOk = db.ping();
    sendJson(ctx, dbOk ? 200 : 503, {
      status: dbOk ? 'healthy' : 'degraded',
      database: dbOk ? 'ok' : 'error',
      uptimeSeconds: metrics.snapshot().uptimeSeconds,
      timestamp: new Date().toISOString(),
      version: '2.0.0'
    });
  });

  router.add('GET', '/api/v1/metrics', requireAuth, requireRole('ADMIN'), async (ctx) => {
    sendJson(ctx, 200, {
      http: metrics.snapshot(),
      activeSessions: sessionRepo.countActive(),
      users: userRepo.countAll(),
      enquiries: enquiryRepo.summaryByCityAndSolution()
    });
  });

  // Authentication & Account Lifecycle
  router.add('POST', '/api/v1/auth/register', authLimit, async (ctx) => {
    const input = parseWithSchema(registerSchema, ctx.body);
    const user = await authService.register(input);
    sendJson(ctx, 201, { user });
  });

  router.add('POST', '/api/v1/auth/login', authLimit, async (ctx) => {
    const input = parseWithSchema(loginSchema, ctx.body);
    const userAgent = String(ctx.headers['user-agent'] ?? '');
    const tokens = await authService.login(input, { ip: ctx.ip, userAgent });
    setAuthCookies(ctx, config, tokens);
    sendJson(ctx, 200, {
      user: tokens.user,
      accessToken: tokens.accessToken,
      csrfToken: tokens.csrfToken
    });
  });

  router.add('POST', '/api/v1/auth/refresh', authLimit, csrf, async (ctx) => {
    const bodyToken =
      typeof ctx.body === 'object' && ctx.body !== null && 'refreshToken' in ctx.body
        ? String((ctx.body as Record<string, unknown>).refreshToken ?? '')
        : '';
    const refreshToken = ctx.cookies.vebzio_refresh || bodyToken;
    const userAgent = String(ctx.headers['user-agent'] ?? '');
    const tokens = authService.refreshSession(refreshToken, { ip: ctx.ip, userAgent });
    setAuthCookies(ctx, config, tokens);
    sendJson(ctx, 200, {
      user: tokens.user,
      accessToken: tokens.accessToken,
      csrfToken: tokens.csrfToken
    });
  });

  router.add('POST', '/api/v1/auth/logout', requireAuth, csrf, async (ctx) => {
    authService.logout(ctx.user!.sessionId, ctx.user!.id);
    clearAuthCookies(ctx, config);
    sendJson(ctx, 200, { loggedOut: true });
  });

  router.add('POST', '/api/v1/auth/forgot-password', authLimit, async (ctx) => {
    const input = parseWithSchema(forgotPasswordSchema, ctx.body);
    const result = authService.requestPasswordReset(input.email);
    sendJson(ctx, 200, {
      message: 'If an account matches that email address, password reset instructions have been issued.',
      ...(result.devResetToken ? { devResetToken: result.devResetToken } : {})
    });
  });

  router.add('POST', '/api/v1/auth/reset-password', authLimit, async (ctx) => {
    const input = parseWithSchema(resetPasswordSchema, ctx.body);
    await authService.resetPassword(input.token, input.newPassword);
    clearAuthCookies(ctx, config);
    sendJson(ctx, 200, { passwordReset: true });
  });

  router.add('GET', '/api/v1/auth/me', requireAuth, async (ctx) => {
    const user = userRepo.findById(ctx.user!.id);
    if (!user) throw Errors.unauthorized();
    sendJson(ctx, 200, { user: toSafeUser(user) });
  });

  router.add('DELETE', '/api/v1/account', requireAuth, csrf, async (ctx) => {
    const input = parseWithSchema(deleteAccountSchema, ctx.body);
    await authService.deleteAccount(ctx.user!.id, input.password);
    clearAuthCookies(ctx, config);
    sendJson(ctx, 200, { deleted: true });
  });

  // Enquiries (Lead Capture & CRM Pipeline)
  router.add('POST', '/api/v1/enquiries', publicLimit, csrf, async (ctx) => {
    const input = parseWithSchema(enquiryInputSchema, ctx.body);
    const rawKey = ctx.headers['idempotency-key'];
    const idempotencyKey =
      typeof rawKey === 'string' && rawKey.trim().length > 0 ? rawKey.trim().slice(0, 128) : null;

    const result = enquiryService.submitEnquiry(input, {
      userId: ctx.user?.id ?? null,
      ip: ctx.ip,
      idempotencyKey
    });

    sendJson(ctx, result.replayed ? 200 : 201, {
      enquiry: {
        id: result.enquiry.id,
        fullName: result.enquiry.full_name,
        industry: result.enquiry.industry,
        city: result.enquiry.city,
        solutionType: result.enquiry.solution_type,
        budgetRange: result.enquiry.budget_range,
        expectedTimeline: result.enquiry.expected_timeline,
        packageCategory: result.enquiry.package_category,
        packageName: result.enquiry.package_name,
        packagePrice: result.enquiry.package_price,
        status: result.enquiry.status,
        createdAt: result.enquiry.created_at
      },
      replayed: result.replayed
    });
  });

  router.add('GET', '/api/v1/enquiries', requireAuth, requireRole('ADMIN', 'MANAGER'), async (ctx) => {
    const limit = Number(ctx.query.get('limit') ?? 20);
    const cursor = ctx.query.get('cursor') ?? undefined;
    const statusParam = ctx.query.get('status') ?? undefined;
    const cityParam = ctx.query.get('city') ?? undefined;
    const query = ctx.query.get('q') ?? undefined;

    const status =
      statusParam && (ENQUIRY_STATUSES as readonly string[]).includes(statusParam)
        ? (statusParam as (typeof ENQUIRY_STATUSES)[number])
        : undefined;
    const city =
      cityParam && (CITIES as readonly string[]).includes(cityParam)
        ? (cityParam as (typeof CITIES)[number])
        : undefined;

    const data = enquiryService.listEnquiries({ limit, cursor, status, city, query });
    sendJson(ctx, 200, data);
  });

  router.add('PATCH', '/api/v1/enquiries/:id', requireAuth, requireRole('ADMIN', 'MANAGER'), csrf, async (ctx) => {
    const id = ctx.params.id ?? '';
    const patch = parseWithSchema(updateEnquirySchema, ctx.body);
    const result = enquiryService.updateEnquiry(id, ctx.user!.id, patch);
    sendJson(ctx, 200, result);
  });

  router.add('DELETE', '/api/v1/enquiries/:id', requireAuth, requireRole('ADMIN'), csrf, async (ctx) => {
    const id = ctx.params.id ?? '';
    enquiryService.deleteEnquiry(id, ctx.user!.id);
    sendJson(ctx, 200, { deleted: true, id });
  });

  // Invoices, Payment Verification & Webhooks
  router.add('POST', '/api/v1/invoices', requireAuth, requireRole('ADMIN', 'MANAGER'), csrf, async (ctx) => {
    const input = parseWithSchema(createInvoiceSchema, ctx.body);
    const invoice = paymentService.createInvoice(ctx.user!.id, input);
    sendJson(ctx, 201, { invoice });
  });

  router.add('POST', '/api/v1/payments/verify', requireAuth, csrf, async (ctx) => {
    const input = parseWithSchema(verifyPaymentSchema, ctx.body);
    const invoice = paymentService.verifyClientPayment(
      { id: ctx.user!.id, role: ctx.user!.role },
      input
    );
    sendJson(ctx, 200, { invoice });
  });

  router.add('POST', '/api/v1/webhooks/payment', publicLimit, async (ctx) => {
    const sigRaw = ctx.headers['x-payment-signature'];
    const tsRaw = ctx.headers['x-payment-timestamp'];
    const signatureHeader = Array.isArray(sigRaw) ? (sigRaw[0] ?? '') : (sigRaw ?? '');
    const timestampHeader = Array.isArray(tsRaw) ? (tsRaw[0] ?? '') : (tsRaw ?? '');

    const result = paymentService.processWebhook({
      rawBody: ctx.rawBody,
      signatureHeader,
      timestampHeader
    });
    sendJson(ctx, 200, result);
  });

  // Admin & Audit Endpoints
  router.add('GET', '/api/v1/audit-logs', requireAuth, requireRole('ADMIN'), async (ctx) => {
    const limit = Number(ctx.query.get('limit') ?? 50);
    const logs = auditRepo.listRecent(limit);
    sendJson(ctx, 200, { logs });
  });

  router.add('PATCH', '/api/v1/admin/users/:id/role', requireAuth, requireRole('ADMIN'), csrf, async (ctx) => {
    const targetId = ctx.params.id ?? '';
    const input = parseWithSchema(updateRoleSchema, ctx.body);
    const updated = userRepo.updateRole(targetId, input.role);
    if (!updated) throw Errors.notFound('User not found.');
    auditRepo.record({
      actorUserId: ctx.user!.id,
      action: 'ROLE_CHANGED',
      resourceType: 'user',
      resourceId: targetId,
      metadata: { role: input.role }
    });
    sendJson(ctx, 200, { user: toSafeUser(updated) });
  });

  const server = http.createServer(async (req, res) => {
    const startedAt = performance.now();
    const requestId = createRequestId();
    const parsedUrl = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);
    const forwardedFor = req.headers['x-forwarded-for'];
    const clientIp =
      (Array.isArray(forwardedFor) ? forwardedFor[0] : forwardedFor)?.split(',')[0]?.trim() ||
      req.socket.remoteAddress ||
      '127.0.0.1';

    const ctx: RequestContext = {
      req,
      res,
      method: (req.method ?? 'GET').toUpperCase(),
      path: parsedUrl.pathname,
      url: parsedUrl,
      params: {},
      query: parsedUrl.searchParams,
      headers: req.headers,
      cookies: parseCookies(req.headers.cookie),
      rawBody: '',
      body: undefined,
      ip: clientIp,
      requestId,
      user: null,
      startedAt
    };

    try {
      const normalizedAdminPath = config.adminRoutePath.toLowerCase();
      if (
        (ctx.path === '/admin' || ctx.path === '/admin.html') &&
        normalizedAdminPath !== '/admin' &&
        normalizedAdminPath !== '/admin.html'
      ) {
        throw Errors.notFound('Route not found.');
      }

      if (ctx.method === 'POST' || ctx.method === 'PATCH' || ctx.method === 'PUT' || ctx.method === 'DELETE') {
        ctx.rawBody = await readBodyWithLimit(req, 65_536);
        if (ctx.rawBody.trim().length > 0) {
          try {
            ctx.body = JSON.parse(ctx.rawBody);
          } catch {
            throw Errors.badRequest('INVALID_JSON', 'Request body must be valid JSON.');
          }
        }
      }

      await router.dispatch(ctx);
    } catch (err) {
      const errorObj = err instanceof Error ? err : new Error(String(err));
      if (!(err instanceof AppError)) {
        logger.error('unhandled_api_error', {
          requestId,
          path: ctx.path,
          method: ctx.method,
          message: errorObj.message
        });
      }
      sendError(ctx, errorObj);
    } finally {
      const durationMs = performance.now() - startedAt;
      metrics.record(res.statusCode || 200, durationMs);
      logger.info('http_request', {
        requestId,
        method: ctx.method,
        path: ctx.path,
        statusCode: res.statusCode,
        durationMs: Number(durationMs.toFixed(2)),
        userId: ctx.user?.id ?? null
      });
    }
  });

  return {
    server,
    db,
    rateLimiter,
    metrics,
    close: () =>
      new Promise<void>((resolve, reject) => {
        server.close((err) => {
          db.close();
          if (err) reject(err);
          else resolve();
        });
      })
  };
}

