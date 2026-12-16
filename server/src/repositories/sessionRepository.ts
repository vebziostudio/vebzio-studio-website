import crypto from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';

export interface SessionRecord {
  id: string;
  user_id: string;
  family_id: string;
  refresh_token_hash: string;
  csrf_token_hash: string;
  ip_address: string;
  user_agent: string;
  expires_at: string;
  revoked_at: string | null;
  created_at: string;
}

export interface ResetTokenRecord {
  id: string;
  user_id: string;
  token_hash: string;
  expires_at: string;
  used_at: string | null;
}

export class SessionRepository {
  constructor(private readonly db: DatabaseSync) {}

  public createSession(input: {
    userId: string;
    familyId: string;
    refreshTokenHash: string;
    csrfTokenHash: string;
    ipAddress: string;
    userAgent: string;
    expiresAt: string;
  }): SessionRecord {
    const id = crypto.randomUUID();
    this.db
      .prepare(
        `INSERT INTO sessions (id, user_id, family_id, refresh_token_hash, csrf_token_hash, ip_address, user_agent, expires_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        id,
        input.userId,
        input.familyId,
        input.refreshTokenHash,
        input.csrfTokenHash,
        input.ipAddress.slice(0, 64),
        input.userAgent.slice(0, 240),
        input.expiresAt
      );
    return this.findById(id)!;
  }

  public findById(id: string): SessionRecord | null {
    const row = this.db.prepare('SELECT * FROM sessions WHERE id = ?').get(id) as SessionRecord | undefined;
    return row ?? null;
  }

  public findByRefreshHash(refreshTokenHash: string): SessionRecord | null {
    const row = this.db
      .prepare('SELECT * FROM sessions WHERE refresh_token_hash = ?')
      .get(refreshTokenHash) as SessionRecord | undefined;
    return row ?? null;
  }

  public revokeSession(sessionId: string): void {
    this.db
      .prepare(
        `UPDATE sessions SET revoked_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
         WHERE id = ? AND revoked_at IS NULL`
      )
      .run(sessionId);
  }

  public revokeFamily(familyId: string): void {
    this.db
      .prepare(
        `UPDATE sessions SET revoked_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
         WHERE family_id = ? AND revoked_at IS NULL`
      )
      .run(familyId);
  }

  public revokeAllForUser(userId: string): void {
    this.db
      .prepare(
        `UPDATE sessions SET revoked_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
         WHERE user_id = ? AND revoked_at IS NULL`
      )
      .run(userId);
  }

  public countActive(): number {
    const nowIso = new Date().toISOString();
    const row = this.db
      .prepare('SELECT COUNT(*) AS count FROM sessions WHERE revoked_at IS NULL AND expires_at > ?')
      .get(nowIso) as { count: number };
    return row.count;
  }

  public createResetToken(userId: string, tokenHash: string, expiresAt: string): void {
    const id = crypto.randomUUID();
    this.db
      .prepare('INSERT INTO password_reset_tokens (id, user_id, token_hash, expires_at) VALUES (?, ?, ?, ?)')
      .run(id, userId, tokenHash, expiresAt);
  }

  public findResetToken(tokenHash: string): ResetTokenRecord | null {
    const row = this.db
      .prepare('SELECT * FROM password_reset_tokens WHERE token_hash = ?')
      .get(tokenHash) as ResetTokenRecord | undefined;
    return row ?? null;
  }

  public markResetTokenUsed(id: string): void {
    this.db
      .prepare(
        `UPDATE password_reset_tokens SET used_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?`
      )
      .run(id);
  }
}

