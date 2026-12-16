import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { URL } from 'node:url';
import { AppError, Errors } from '../utils/errors.js';
import type { UserRole } from '../../../src/shared/validation.js';

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  sessionId: string;
}

export interface RequestContext {
  req: IncomingMessage;
  res: ServerResponse;
  method: string;
  path: string;
  url: URL;
  params: Record<string, string>;
  query: URLSearchParams;
  headers: IncomingMessage['headers'];
  cookies: Record<string, string>;
  rawBody: string;
  body: unknown;
  ip: string;
  requestId: string;
  user: AuthUser | null;
  startedAt: number;
}

export type Middleware = (ctx: RequestContext, next: () => Promise<void>) => Promise<void>;
export type RouteHandler = (ctx: RequestContext) => Promise<void>;

interface RouteEntry {
  method: string;
  segments: string[];
  middlewares: Middleware[];
  handler: RouteHandler;
}

export function parseCookies(headerValue: string | undefined): Record<string, string> {
  const result: Record<string, string> = {};
  if (!headerValue) return result;
  for (const part of headerValue.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    try {
      result[key] = decodeURIComponent(val);
    } catch {
      result[key] = val;
    }
  }
  return result;
}

export interface CookieOptions {
  httpOnly?: boolean;
  secure?: boolean;
  sameSite?: 'Strict' | 'Lax' | 'None';
  path?: string;
  maxAgeSeconds?: number;
}

export function appendSetCookie(res: ServerResponse, name: string, value: string, opts: CookieOptions): void {
  const parts = [`${name}=${encodeURIComponent(value)}`];
  parts.push(`Path=${opts.path ?? '/'}`);
  if (opts.httpOnly) parts.push('HttpOnly');
  if (opts.secure) parts.push('Secure');
  if (opts.sameSite) parts.push(`SameSite=${opts.sameSite}`);
  if (typeof opts.maxAgeSeconds === 'number') {
    parts.push(`Max-Age=${Math.max(0, Math.floor(opts.maxAgeSeconds))}`);
  }
  const serialized = parts.join('; ');
  const existing = res.getHeader('Set-Cookie');
  if (!existing) {
    res.setHeader('Set-Cookie', [serialized]);
  } else if (Array.isArray(existing)) {
    res.setHeader('Set-Cookie', [...existing, serialized]);
  } else {
    res.setHeader('Set-Cookie', [String(existing), serialized]);
  }
}

export function sendJson(ctx: RequestContext, statusCode: number, data: unknown): void {
  if (ctx.res.writableEnded) return;
  const payload = JSON.stringify({
    ok: true,
    data,
    meta: { requestId: ctx.requestId }
  });
  ctx.res.statusCode = statusCode;
  ctx.res.setHeader('Content-Type', 'application/json; charset=utf-8');
  ctx.res.setHeader('Cache-Control', 'no-store');
  ctx.res.end(payload);
}

export function sendError(ctx: RequestContext, err: AppError | Error): void {
  if (ctx.res.writableEnded) return;
  const isAppErr = err instanceof AppError;
  const statusCode = isAppErr ? err.statusCode : 500;
  const code = isAppErr ? err.code : 'INTERNAL_ERROR';
  const message = isAppErr
    ? err.message
    : 'An unexpected internal error occurred. Please try again later.';

  const payload = JSON.stringify({
    ok: false,
    error: {
      code,
      message,
      ...(isAppErr && err.details ? { details: err.details } : {})
    },
    meta: { requestId: ctx.requestId }
  });

  ctx.res.statusCode = statusCode;
  ctx.res.setHeader('Content-Type', 'application/json; charset=utf-8');
  ctx.res.setHeader('Cache-Control', 'no-store');
  if (statusCode === 413) {
    ctx.res.setHeader('Connection', 'close');
  }
  ctx.res.end(payload);
}

export async function readBodyWithLimit(req: IncomingMessage, maxBytes = 65_536): Promise<string> {
  const contentLength = Number(req.headers['content-length']);
  if (Number.isFinite(contentLength) && contentLength > maxBytes) {
    req.resume();
    throw Errors.payloadTooLarge();
  }

  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;
    let settled = false;

    req.on('data', (chunk: Buffer) => {
      if (settled) return;
      total += chunk.length;
      if (total > maxBytes) {
        settled = true;
        req.pause();
        reject(Errors.payloadTooLarge());
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (settled) return;
      settled = true;
      resolve(Buffer.concat(chunks).toString('utf8'));
    });

    req.on('error', (err) => {
      if (settled) return;
      settled = true;
      reject(err);
    });
  });
}

export class ApiRouter {
  private readonly routes: RouteEntry[] = [];
  private readonly globalMiddlewares: Middleware[] = [];

  public use(mw: Middleware): void {
    this.globalMiddlewares.push(mw);
  }

  public add(method: string, routePath: string, ...handlers: [...Middleware[], RouteHandler]): void {
    const handler = handlers.pop() as RouteHandler;
    const middlewares = handlers as Middleware[];
    const segments = routePath.split('/').filter(Boolean);
    this.routes.push({
      method: method.toUpperCase(),
      segments,
      middlewares,
      handler
    });
  }

  public match(method: string, reqPath: string): { route: RouteEntry; params: Record<string, string> } | null {
    const reqSegments = reqPath.split('/').filter(Boolean);
    const upperMethod = method.toUpperCase();

    for (const route of this.routes) {
      if (route.method !== upperMethod) continue;
      if (route.segments.length !== reqSegments.length) continue;

      const params: Record<string, string> = {};
      let matched = true;
      for (let i = 0; i < route.segments.length; i++) {
        const patternSeg = route.segments[i]!;
        const actualSeg = reqSegments[i]!;
        if (patternSeg.startsWith(':')) {
          params[patternSeg.slice(1)] = decodeURIComponent(actualSeg);
        } else if (patternSeg !== actualSeg) {
          matched = false;
          break;
        }
      }
      if (matched) return { route, params };
    }
    return null;
  }

  public async dispatch(ctx: RequestContext): Promise<void> {
    const matched = this.match(ctx.method, ctx.path);
    if (matched) {
      ctx.params = matched.params;
    }

    const chain: Middleware[] = [...this.globalMiddlewares];
    if (matched) {
      chain.push(...matched.route.middlewares);
    }

    const finalHandler = async () => {
      if (!matched) {
        if (ctx.method === 'OPTIONS') {
          ctx.res.statusCode = 204;
          ctx.res.end();
          return;
        }
        throw Errors.notFound(`Endpoint ${ctx.method} ${ctx.path} does not exist.`);
      }
      await matched.route.handler(ctx);
    };

    let idx = -1;
    const invoke = async (pos: number): Promise<void> => {
      if (pos <= idx) throw new Error('Middleware called next() multiple times.');
      idx = pos;
      const mw = chain[pos];
      if (!mw) {
        await finalHandler();
        return;
      }
      await mw(ctx, () => invoke(pos + 1));
    };

    await invoke(0);
  }
}

export function createRequestId(): string {
  return `req_${crypto.randomBytes(8).toString('hex')}`;
}
