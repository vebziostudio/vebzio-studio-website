import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export class AppDatabase {
  public readonly db: DatabaseSync;
  public readonly dbPath: string;

  constructor(sqlitePath: string) {
    this.dbPath = sqlitePath;
    if (sqlitePath !== ':memory:') {
      fs.mkdirSync(path.dirname(path.resolve(sqlitePath)), { recursive: true });
    }
    this.db = new DatabaseSync(sqlitePath);
    this.db.exec('PRAGMA foreign_keys = ON;');
    if (sqlitePath !== ':memory:') {
      this.db.exec('PRAGMA journal_mode = WAL;');
    }
    this.db.exec('PRAGMA busy_timeout = 5000;');
  }

  public migrate(migrationsDir = path.resolve(process.cwd(), 'db/migrations/sqlite')): string[] {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS _migrations (
        name TEXT PRIMARY KEY,
        applied_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
      );
    `);

    const files = fs
      .readdirSync(migrationsDir)
      .filter((f) => f.endsWith('.sql'))
      .sort();

    const applied: string[] = [];
    const checkStmt = this.db.prepare('SELECT 1 FROM _migrations WHERE name = ?');
    const insertStmt = this.db.prepare('INSERT INTO _migrations (name) VALUES (?)');

    const pending: string[] = [];
    for (const file of files) {
      const existing = checkStmt.get(file);
      if (!existing) pending.push(file);
    }

    if (pending.length === 0) {
      return [];
    }

    // Temporarily disable FK checks outside transactions for schema migrations that rebuild tables
    this.db.exec('PRAGMA foreign_keys = OFF;');
    try {
      for (const file of pending) {
        const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
        this.transaction(() => {
          this.db.exec(sql);
          insertStmt.run(file);
        });
        applied.push(file);
      }
    } finally {
      this.db.exec('PRAGMA foreign_keys = ON;');
      this.db.exec('PRAGMA foreign_key_check;');
    }

    return applied;
  }

  public transaction<T>(fn: () => T): T {
    this.db.exec('BEGIN IMMEDIATE');
    try {
      const result = fn();
      this.db.exec('COMMIT');
      return result;
    } catch (error) {
      try {
        this.db.exec('ROLLBACK');
      } catch {
        // Ignore rollback failure if connection already closed
      }
      throw error;
    }
  }

  public ping(): boolean {
    const row = this.db.prepare('SELECT 1 AS ok').get() as { ok?: number } | undefined;
    return row?.ok === 1;
  }

  public close(): void {
    this.db.close();
  }
}

