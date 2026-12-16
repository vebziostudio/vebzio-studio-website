import crypto from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';
import type { SafeUser, UserRole } from '../../../src/shared/validation.js';

export type { SafeUser };

export interface UserRecord {
  id: string;
  email: string;
  full_name: string;
  password_hash: string;
  role: UserRole;
  failed_login_attempts: number;
  locked_until: string | null;
  created_at: string;
  updated_at: string;
}

export function toSafeUser(row: UserRecord): SafeUser {
  return {
    id: row.id,
    email: row.email,
    fullName: row.full_name,
    role: row.role,
    createdAt: row.created_at
  };
}

export class UserRepository {
  constructor(private readonly db: DatabaseSync) {}

  public findByEmail(email: string): UserRecord | null {
    const row = this.db
      .prepare('SELECT * FROM users WHERE email = ?')
      .get(email.toLowerCase()) as UserRecord | undefined;
    return row ?? null;
  }

  public findById(id: string): UserRecord | null {
    const row = this.db.prepare('SELECT * FROM users WHERE id = ?').get(id) as UserRecord | undefined;
    return row ?? null;
  }

  public create(input: {
    email: string;
    fullName: string;
    passwordHash: string;
    role?: UserRole;
  }): UserRecord {
    const id = crypto.randomUUID();
    const email = input.email.toLowerCase();
    const role = input.role ?? 'USER';
    this.db
      .prepare(
        `INSERT INTO users (id, email, full_name, password_hash, role)
         VALUES (?, ?, ?, ?, ?)`
      )
      .run(id, email, input.fullName, input.passwordHash, role);
    return this.findById(id)!;
  }

  public recordFailedAttempt(userId: string, nextCount: number, lockedUntil: string | null): void {
    this.db
      .prepare(
        `UPDATE users
         SET failed_login_attempts = ?, locked_until = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
         WHERE id = ?`
      )
      .run(nextCount, lockedUntil, userId);
  }

  public resetLoginFailures(userId: string): void {
    this.db
      .prepare(
        `UPDATE users
         SET failed_login_attempts = 0, locked_until = NULL, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
         WHERE id = ?`
      )
      .run(userId);
  }

  public updatePassword(userId: string, passwordHash: string): void {
    this.db
      .prepare(
        `UPDATE users
         SET password_hash = ?, failed_login_attempts = 0, locked_until = NULL, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
         WHERE id = ?`
      )
      .run(passwordHash, userId);
  }

  public updateRole(userId: string, role: UserRole): UserRecord | null {
    const info = this.db
      .prepare(
        `UPDATE users SET role = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?`
      )
      .run(role, userId);
    if (info.changes === 0) return null;
    return this.findById(userId);
  }

  public deleteUser(userId: string): boolean {
    const info = this.db.prepare('DELETE FROM users WHERE id = ?').run(userId);
    return Number(info.changes) > 0;
  }

  public countAll(): number {
    const row = this.db.prepare('SELECT COUNT(*) AS count FROM users').get() as { count: number };
    return row.count;
  }
}
