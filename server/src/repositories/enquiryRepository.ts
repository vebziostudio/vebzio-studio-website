import crypto from 'node:crypto';
import type { DatabaseSync, SQLInputValue } from 'node:sqlite';
import type { BudgetRange, City, EnquiryStatus, SolutionType } from '../../../src/shared/validation.js';

export interface EnquiryRecord {
  id: string;
  user_id: string | null;
  full_name: string;
  email: string;
  phone: string;
  company_name: string;
  industry: string;
  city: City;
  solution_type: SolutionType;
  budget_range: BudgetRange;
  expected_timeline: string;
  package_category: string;
  package_name: string;
  package_price: string;
  project_brief: string;
  status: EnquiryStatus;
  consent_accepted: number;
  idempotency_key: string | null;
  source_ip_hash: string;
  created_at: string;
  updated_at: string;
}

export interface EnquiryNoteRecord {
  id: string;
  enquiry_id: string;
  author_id: string | null;
  note: string;
  created_at: string;
}

export class EnquiryRepository {
  constructor(private readonly db: DatabaseSync) {}

  public findById(id: string): EnquiryRecord | null {
    const row = this.db.prepare('SELECT * FROM enquiries WHERE id = ?').get(id) as EnquiryRecord | undefined;
    return row ?? null;
  }

  public findByIdempotencyKey(key: string): EnquiryRecord | null {
    const row = this.db
      .prepare('SELECT * FROM enquiries WHERE idempotency_key = ?')
      .get(key) as EnquiryRecord | undefined;
    return row ?? null;
  }

  public create(input: {
    userId: string | null;
    fullName: string;
    email: string;
    phone: string;
    companyName: string;
    industry?: string;
    city: City;
    solutionType: SolutionType;
    budgetRange: BudgetRange;
    expectedTimeline?: string;
    packageCategory?: string;
    packageName?: string;
    packagePrice?: string;
    projectBrief: string;
    idempotencyKey: string | null;
    sourceIpHash: string;
  }): EnquiryRecord {
    const id = crypto.randomUUID();
    this.db
      .prepare(
        `INSERT INTO enquiries (
          id, user_id, full_name, email, phone, company_name, industry, city,
          solution_type, budget_range, expected_timeline, package_category, package_name, package_price,
          project_brief, consent_accepted, idempotency_key, source_ip_hash
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`
      )
      .run(
        id,
        input.userId,
        input.fullName,
        input.email,
        input.phone,
        input.companyName,
        input.industry ?? '',
        input.city,
        input.solutionType,
        input.budgetRange,
        input.expectedTimeline ?? '',
        input.packageCategory ?? '',
        input.packageName ?? '',
        input.packagePrice ?? '',
        input.projectBrief,
        input.idempotencyKey,
        input.sourceIpHash
      );
    return this.findById(id)!;
  }

  public listPaginated(filters: {
    limit: number;
    cursor?: string;
    status?: EnquiryStatus;
    city?: City;
    query?: string;
  }): { items: EnquiryRecord[]; nextCursor: string | null; totalCount: number } {
    const where: string[] = [];
    const params: SQLInputValue[] = [];

    if (filters.status) {
      where.push('status = ?');
      params.push(filters.status);
    }
    if (filters.city) {
      where.push('city = ?');
      params.push(filters.city);
    }
    if (filters.query && filters.query.trim().length > 0) {
      const pattern = `%${filters.query.trim()}%`;
      where.push('(full_name LIKE ? OR company_name LIKE ? OR email LIKE ? OR project_brief LIKE ?)');
      params.push(pattern, pattern, pattern, pattern);
    }

    const baseWhere = where.length > 0 ? `WHERE ${where.join(' AND ')}` : '';
    const countRow = this.db
      .prepare(`SELECT COUNT(*) AS count FROM enquiries ${baseWhere}`)
      .get(...params) as { count: number };

    const cursorWhere = [...where];
    const cursorParams = [...params];
    if (filters.cursor) {
      const sep = filters.cursor.indexOf('|');
      if (sep > 0) {
        const cursorCreated = filters.cursor.slice(0, sep);
        const cursorId = filters.cursor.slice(sep + 1);
        cursorWhere.push('(created_at < ? OR (created_at = ? AND id < ?))');
        cursorParams.push(cursorCreated, cursorCreated, cursorId);
      }
    }

    const fullWhere = cursorWhere.length > 0 ? `WHERE ${cursorWhere.join(' AND ')}` : '';
    const rows = this.db
      .prepare(
        `SELECT * FROM enquiries ${fullWhere}
         ORDER BY created_at DESC, id DESC
         LIMIT ?`
      )
      .all(...cursorParams, filters.limit + 1) as unknown as EnquiryRecord[];

    const hasMore = rows.length > filters.limit;
    const items = hasMore ? rows.slice(0, filters.limit) : rows;
    const last = items[items.length - 1];
    const nextCursor = hasMore && last ? `${last.created_at}|${last.id}` : null;

    return {
      items,
      nextCursor,
      totalCount: countRow.count
    };
  }

  public updateStatus(id: string, status: EnquiryStatus): EnquiryRecord | null {
    const info = this.db
      .prepare(
        `UPDATE enquiries
         SET status = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
         WHERE id = ?`
      )
      .run(status, id);
    if (Number(info.changes) === 0) return null;
    return this.findById(id);
  }

  public addNote(enquiryId: string, authorId: string | null, note: string): EnquiryNoteRecord {
    const id = crypto.randomUUID();
    this.db
      .prepare('INSERT INTO enquiry_notes (id, enquiry_id, author_id, note) VALUES (?, ?, ?, ?)')
      .run(id, enquiryId, authorId, note);
    return this.db.prepare('SELECT * FROM enquiry_notes WHERE id = ?').get(id) as unknown as EnquiryNoteRecord;
  }

  public listNotes(enquiryId: string): EnquiryNoteRecord[] {
    return this.db
      .prepare('SELECT * FROM enquiry_notes WHERE enquiry_id = ? ORDER BY created_at DESC')
      .all(enquiryId) as unknown as EnquiryNoteRecord[];
  }

  public deleteById(id: string): boolean {
    const info = this.db.prepare('DELETE FROM enquiries WHERE id = ?').run(id);
    return Number(info.changes) > 0;
  }

  public anonymizeForUser(userId: string): void {
    this.db
      .prepare(
        `UPDATE enquiries
         SET user_id = NULL,
             full_name = 'Deleted User',
             email = 'deleted@redacted.local',
             phone = '0000000000',
             updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
         WHERE user_id = ?`
      )
      .run(userId);
  }

  public summaryByCityAndSolution(): {
    total: number;
    byCity: Array<{ city: string; count: number }>;
    bySolution: Array<{ solutionType: string; count: number }>;
  } {
    const totalRow = this.db.prepare('SELECT COUNT(*) AS count FROM enquiries').get() as { count: number };
    const byCity = this.db
      .prepare('SELECT city, COUNT(*) AS count FROM enquiries GROUP BY city ORDER BY count DESC')
      .all() as Array<{ city: string; count: number }>;
    const bySolution = this.db
      .prepare('SELECT solution_type AS solutionType, COUNT(*) AS count FROM enquiries GROUP BY solution_type ORDER BY count DESC')
      .all() as Array<{ solutionType: string; count: number }>;
    return { total: totalRow.count, byCity, bySolution };
  }
}

