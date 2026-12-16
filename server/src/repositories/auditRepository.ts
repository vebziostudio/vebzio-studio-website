import crypto from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';

export interface AuditLogRecord {
  id: string;
  actor_user_id: string | null;
  action: string;
  resource_type: string;
  resource_id: string;
  metadata_json: string;
  created_at: string;
}

export class AuditRepository {
  constructor(private readonly db: DatabaseSync) {}

  public record(input: {
    actorUserId?: string | null;
    action: string;
    resourceType: string;
    resourceId?: string;
    metadata?: Record<string, unknown>;
  }): void {
    const id = crypto.randomUUID();
    this.db
      .prepare(
        `INSERT INTO audit_logs (id, actor_user_id, action, resource_type, resource_id, metadata_json)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(
        id,
        input.actorUserId ?? null,
        input.action,
        input.resourceType,
        input.resourceId ?? '',
        JSON.stringify(input.metadata ?? {})
      );
  }

  public listRecent(limit = 50): AuditLogRecord[] {
    return this.db
      .prepare('SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT ?')
      .all(Math.min(Math.max(limit, 1), 200)) as unknown as AuditLogRecord[];
  }
}

