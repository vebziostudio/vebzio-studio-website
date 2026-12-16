import crypto from 'node:crypto';
import type { AppConfig } from '../config/env.js';
import type { AppDatabase } from '../db/database.js';
import type { AuditRepository } from '../repositories/auditRepository.js';
import type { EnquiryRepository } from '../repositories/enquiryRepository.js';
import type { SessionRepository } from '../repositories/sessionRepository.js';
import { toSafeUser, type SafeUser, type UserRepository } from '../repositories/userRepository.js';
import {
  generateOpaqueToken,
  hashPassword,
  sha256Hex,
  signAccessToken,
  verifyPassword
} from '../utils/crypto.js';
import { Errors } from '../utils/errors.js';

const MAX_FAILED_ATTEMPTS = 5;
const LOCK_DURATION_MS = 15 * 60 * 1000;
const ACCESS_TTL_SECONDS = 15 * 60;
const REFRESH_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const RESET_TOKEN_TTL_MS = 30 * 60 * 1000;

export interface IssuedSessionTokens {
  user: SafeUser;
  accessToken: string;
  refreshToken: string;
  csrfToken: string;
}

export class AuthService {
  constructor(
    private readonly config: AppConfig,
    private readonly db: AppDatabase,
    private readonly users: UserRepository,
    private readonly sessions: SessionRepository,
    private readonly enquiries: EnquiryRepository,
    private readonly audits: AuditRepository
  ) {}

  public async register(input: { fullName: string; email: string; password: string }): Promise<SafeUser> {
    const existing = this.users.findByEmail(input.email);
    if (existing) {
      throw Errors.conflict('EMAIL_EXISTS', 'An account with this email address already exists.');
    }

    const passwordHash = await hashPassword(input.password);
    const created = this.db.transaction(() => {
      const user = this.users.create({
        email: input.email,
        fullName: input.fullName,
        passwordHash,
        role: 'USER'
      });
      this.audits.record({
        actorUserId: user.id,
        action: 'USER_REGISTERED',
        resourceType: 'user',
        resourceId: user.id
      });
      return user;
    });

    return toSafeUser(created);
  }

  public async login(
    input: { email: string; password: string },
    meta: { ip: string; userAgent: string }
  ): Promise<IssuedSessionTokens> {
    const user = this.users.findByEmail(input.email);
    if (!user) {
      // Constant-work mitigation for timing side-channels
      await hashPassword('TimingNormalization#2026');
      throw Errors.unauthorized('INVALID_CREDENTIALS', 'Invalid email or password.');
    }

    if (user.locked_until && new Date(user.locked_until).getTime() > Date.now()) {
      throw Errors.locked();
    }

    const ok = await verifyPassword(input.password, user.password_hash);
    if (!ok) {
      const attempts = user.failed_login_attempts + 1;
      const lockedUntil =
        attempts >= MAX_FAILED_ATTEMPTS ? new Date(Date.now() + LOCK_DURATION_MS).toISOString() : null;
      this.users.recordFailedAttempt(user.id, attempts, lockedUntil);
      this.audits.record({
        actorUserId: user.id,
        action: 'LOGIN_FAILED',
        resourceType: 'user',
        resourceId: user.id,
        metadata: { attempts }
      });
      if (lockedUntil) {
        throw Errors.locked();
      }
      throw Errors.unauthorized('INVALID_CREDENTIALS', 'Invalid email or password.');
    }

    const refreshToken = generateOpaqueToken(32);
    const csrfToken = generateOpaqueToken(24);
    const familyId = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + REFRESH_TTL_MS).toISOString();

    const session = this.db.transaction(() => {
      this.users.resetLoginFailures(user.id);
      const createdSession = this.sessions.createSession({
        userId: user.id,
        familyId,
        refreshTokenHash: sha256Hex(refreshToken),
        csrfTokenHash: sha256Hex(csrfToken),
        ipAddress: meta.ip,
        userAgent: meta.userAgent,
        expiresAt
      });
      this.audits.record({
        actorUserId: user.id,
        action: 'LOGIN_SUCCESS',
        resourceType: 'session',
        resourceId: createdSession.id
      });
      return createdSession;
    });

    const accessToken = signAccessToken(
      { sub: user.id, role: user.role, sid: session.id },
      this.config.jwtSecret,
      ACCESS_TTL_SECONDS
    );

    return {
      user: toSafeUser(user),
      accessToken,
      refreshToken,
      csrfToken
    };
  }

  public refreshSession(
    rawRefreshToken: string,
    meta: { ip: string; userAgent: string }
  ): IssuedSessionTokens {
    if (!rawRefreshToken) {
      throw Errors.unauthorized('INVALID_SESSION', 'Refresh token missing.');
    }

    const existing = this.sessions.findByRefreshHash(sha256Hex(rawRefreshToken));
    if (!existing) {
      throw Errors.unauthorized('INVALID_SESSION', 'Invalid refresh session.');
    }

    if (existing.revoked_at) {
      // Refresh token reuse detected -> revoke entire token family
      this.sessions.revokeFamily(existing.family_id);
      this.audits.record({
        actorUserId: existing.user_id,
        action: 'REFRESH_REUSE_DETECTED',
        resourceType: 'session',
        resourceId: existing.id
      });
      throw Errors.unauthorized('INVALID_SESSION', 'Session revoked due to token replay detection.');
    }

    if (new Date(existing.expires_at).getTime() <= Date.now()) {
      this.sessions.revokeSession(existing.id);
      throw Errors.unauthorized('INVALID_SESSION', 'Session expired.');
    }

    const user = this.users.findById(existing.user_id);
    if (!user) {
      throw Errors.unauthorized('INVALID_SESSION', 'Account no longer exists.');
    }

    const nextRefreshToken = generateOpaqueToken(32);
    const nextCsrfToken = generateOpaqueToken(24);
    const expiresAt = new Date(Date.now() + REFRESH_TTL_MS).toISOString();

    const rotatedSession = this.db.transaction(() => {
      this.sessions.revokeSession(existing.id);
      return this.sessions.createSession({
        userId: user.id,
        familyId: existing.family_id,
        refreshTokenHash: sha256Hex(nextRefreshToken),
        csrfTokenHash: sha256Hex(nextCsrfToken),
        ipAddress: meta.ip,
        userAgent: meta.userAgent,
        expiresAt
      });
    });

    const accessToken = signAccessToken(
      { sub: user.id, role: user.role, sid: rotatedSession.id },
      this.config.jwtSecret,
      ACCESS_TTL_SECONDS
    );

    return {
      user: toSafeUser(user),
      accessToken,
      refreshToken: nextRefreshToken,
      csrfToken: nextCsrfToken
    };
  }

  public logout(sessionId: string, userId: string): void {
    this.sessions.revokeSession(sessionId);
    this.audits.record({
      actorUserId: userId,
      action: 'LOGOUT',
      resourceType: 'session',
      resourceId: sessionId
    });
  }

  public requestPasswordReset(email: string): { devResetToken?: string } {
    const user = this.users.findByEmail(email);
    if (!user) {
      return {};
    }

    const rawToken = generateOpaqueToken(32);
    const expiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MS).toISOString();

    this.db.transaction(() => {
      this.sessions.createResetToken(user.id, sha256Hex(rawToken), expiresAt);
      this.audits.record({
        actorUserId: user.id,
        action: 'PASSWORD_RESET_REQUESTED',
        resourceType: 'user',
        resourceId: user.id
      });
    });

    if (this.config.returnDevResetToken) {
      return { devResetToken: rawToken };
    }
    return {};
  }

  public async resetPassword(rawToken: string, newPassword: string): Promise<void> {
    const record = this.sessions.findResetToken(sha256Hex(rawToken));
    if (!record || record.used_at || new Date(record.expires_at).getTime() <= Date.now()) {
      throw Errors.badRequest('INVALID_OR_EXPIRED_TOKEN', 'Password reset token is invalid or has expired.');
    }

    const passwordHash = await hashPassword(newPassword);
    this.db.transaction(() => {
      this.sessions.markResetTokenUsed(record.id);
      this.users.updatePassword(record.user_id, passwordHash);
      this.sessions.revokeAllForUser(record.user_id);
      this.audits.record({
        actorUserId: record.user_id,
        action: 'PASSWORD_RESET_COMPLETED',
        resourceType: 'user',
        resourceId: record.user_id
      });
    });
  }

  public async deleteAccount(userId: string, currentPassword: string): Promise<void> {
    const user = this.users.findById(userId);
    if (!user) {
      throw Errors.notFound('Account not found.');
    }
    const ok = await verifyPassword(currentPassword, user.password_hash);
    if (!ok) {
      throw Errors.unauthorized('INVALID_PASSWORD', 'Password confirmation failed.');
    }

    this.db.transaction(() => {
      this.enquiries.anonymizeForUser(user.id);
      this.sessions.revokeAllForUser(user.id);
      this.audits.record({
        actorUserId: null,
        action: 'ACCOUNT_DELETED',
        resourceType: 'user',
        resourceId: user.id
      });
      this.users.deleteUser(user.id);
    });
  }
}

