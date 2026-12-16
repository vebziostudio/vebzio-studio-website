import type { AppConfig } from '../config/env.js';
import type { Middleware } from '../http/router.js';
import type { SessionRepository } from '../repositories/sessionRepository.js';
import type { UserRepository } from '../repositories/userRepository.js';
import type { UserRole } from '../../../src/shared/validation.js';
import { verifyAccessToken } from '../utils/crypto.js';
import { Errors } from '../utils/errors.js';

export function attachUserMiddleware(
  config: AppConfig,
  users: UserRepository,
  sessions: SessionRepository
): Middleware {
  return async (ctx, next) => {
    const authHeader = ctx.headers.authorization;
    const bearer =
      typeof authHeader === 'string' && authHeader.startsWith('Bearer ')
        ? authHeader.slice(7).trim()
        : '';
    const token = bearer || ctx.cookies.vebzio_access || '';

    if (token) {
      const payload = verifyAccessToken(token, config.jwtSecret);
      if (payload) {
        const session = sessions.findById(payload.sid);
        if (session && !session.revoked_at && new Date(session.expires_at).getTime() > Date.now()) {
          const user = users.findById(payload.sub);
          if (user) {
            ctx.user = {
              id: user.id,
              email: user.email,
              fullName: user.full_name,
              role: user.role,
              sessionId: session.id
            };
          }
        }
      }
    }

    await next();
  };
}

export const requireAuth: Middleware = async (ctx, next) => {
  if (!ctx.user) {
    throw Errors.unauthorized('UNAUTHORIZED', 'Valid authentication session is required.');
  }
  await next();
};

export function requireRole(...allowedRoles: UserRole[]): Middleware {
  const roleSet = new Set<UserRole>(allowedRoles);
  return async (ctx, next) => {
    if (!ctx.user) {
      throw Errors.unauthorized('UNAUTHORIZED', 'Valid authentication session is required.');
    }
    if (!roleSet.has(ctx.user.role)) {
      throw Errors.forbidden('Insufficient permissions for this resource.');
    }
    await next();
  };
}

