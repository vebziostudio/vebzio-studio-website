import type { AppConfig } from '../config/env.js';
import type { AppDatabase } from '../db/database.js';
import type { AuditRepository } from '../repositories/auditRepository.js';
import type { EnquiryNoteRecord, EnquiryRecord, EnquiryRepository } from '../repositories/enquiryRepository.js';
import type { City, EnquiryInput, EnquiryStatus } from '../../../src/shared/validation.js';
import { sha256Hex } from '../utils/crypto.js';
import { Errors } from '../utils/errors.js';

export class EnquiryService {
  constructor(
    private readonly config: AppConfig,
    private readonly db: AppDatabase,
    private readonly enquiries: EnquiryRepository,
    private readonly audits: AuditRepository
  ) {}

  public submitEnquiry(
    input: EnquiryInput,
    meta: { userId: string | null; ip: string; idempotencyKey: string | null }
  ): { enquiry: EnquiryRecord; replayed: boolean } {
    if (input.websiteUrl && input.websiteUrl.trim().length > 0) {
      throw Errors.validation('Automated submission rejected.');
    }

    if (meta.idempotencyKey) {
      const existing = this.enquiries.findByIdempotencyKey(meta.idempotencyKey);
      if (existing) {
        return { enquiry: existing, replayed: true };
      }
    }

    const ipHash = sha256Hex(`${meta.ip}:${this.config.cookieSecret}`).slice(0, 32);
    const created = this.db.transaction(() => {
      const record = this.enquiries.create({
        userId: meta.userId,
        fullName: input.fullName,
        email: input.email.toLowerCase(),
        phone: input.phone,
        companyName: input.companyName,
        industry: input.industry ?? '',
        city: input.city,
        solutionType: input.solutionType,
        budgetRange: input.budgetRange,
        expectedTimeline: input.expectedTimeline ?? '',
        packageCategory: input.packageCategory ?? '',
        packageName: input.packageName ?? '',
        packagePrice: input.packagePrice ?? '',
        projectBrief: input.projectBrief,
        idempotencyKey: meta.idempotencyKey,
        sourceIpHash: ipHash
      });
      this.audits.record({
        actorUserId: meta.userId,
        action: 'ENQUIRY_CREATED',
        resourceType: 'enquiry',
        resourceId: record.id,
        metadata: {
          city: record.city,
          industry: record.industry || undefined,
          solutionType: record.solution_type,
          packageName: record.package_name || undefined
        }
      });
      return record;
    });

    return { enquiry: created, replayed: false };
  }

  public listEnquiries(filters: {
    limit: number;
    cursor?: string;
    status?: EnquiryStatus;
    city?: City;
    query?: string;
  }) {
    const clampedLimit = Math.min(Math.max(filters.limit || 20, 1), 100);
    return this.enquiries.listPaginated({ ...filters, limit: clampedLimit });
  }

  public updateEnquiry(
    enquiryId: string,
    actorUserId: string,
    patch: { status?: EnquiryStatus; note?: string }
  ): { enquiry: EnquiryRecord; notes: EnquiryNoteRecord[] } {
    const existing = this.enquiries.findById(enquiryId);
    if (!existing) {
      throw Errors.notFound('Enquiry not found.');
    }

    const updated = this.db.transaction(() => {
      let current = existing;
      if (patch.status) {
        current = this.enquiries.updateStatus(enquiryId, patch.status) ?? existing;
      }
      if (patch.note) {
        this.enquiries.addNote(enquiryId, actorUserId, patch.note);
      }
      this.audits.record({
        actorUserId,
        action: 'ENQUIRY_UPDATED',
        resourceType: 'enquiry',
        resourceId: enquiryId,
        metadata: { status: patch.status ?? current.status, addedNote: Boolean(patch.note) }
      });
      return current;
    });

    return {
      enquiry: updated,
      notes: this.enquiries.listNotes(enquiryId)
    };
  }

  public deleteEnquiry(enquiryId: string, actorUserId: string): void {
    const deleted = this.db.transaction(() => {
      const ok = this.enquiries.deleteById(enquiryId);
      if (!ok) {
        throw Errors.notFound('Enquiry not found.');
      }
      this.audits.record({
        actorUserId,
        action: 'ENQUIRY_DELETED',
        resourceType: 'enquiry',
        resourceId: enquiryId
      });
      return ok;
    });
    if (!deleted) {
      throw Errors.notFound('Enquiry not found.');
    }
  }
}

