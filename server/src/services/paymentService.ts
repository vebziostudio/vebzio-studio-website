import type { AppConfig } from '../config/env.js';
import type { AppDatabase } from '../db/database.js';
import type { AuditRepository } from '../repositories/auditRepository.js';
import type { InvoiceRecord, InvoiceRepository } from '../repositories/invoiceRepository.js';
import type { UserRole } from '../../../src/shared/validation.js';
import { sha256Hex, verifyHmacSha256 } from '../utils/crypto.js';
import { Errors } from '../utils/errors.js';

const WEBHOOK_MAX_SKEW_SECONDS = 300;

export class PaymentService {
  constructor(
    private readonly config: AppConfig,
    private readonly db: AppDatabase,
    private readonly invoices: InvoiceRepository,
    private readonly audits: AuditRepository
  ) {}

  public createInvoice(
    actorUserId: string,
    input: {
      enquiryId?: string | null;
      userId?: string | null;
      orderRef: string;
      amountPaise: number;
      currency: 'INR' | 'USD';
    }
  ): InvoiceRecord {
    const existing = this.invoices.findByOrderRef(input.orderRef);
    if (existing) {
      throw Errors.conflict('ORDER_REF_EXISTS', 'An invoice with this order reference already exists.');
    }
    return this.db.transaction(() => {
      const inv = this.invoices.create({
        userId: input.userId ?? null,
        enquiryId: input.enquiryId ?? null,
        orderRef: input.orderRef,
        amountPaise: input.amountPaise,
        currency: input.currency
      });
      this.audits.record({
        actorUserId,
        action: 'INVOICE_CREATED',
        resourceType: 'invoice',
        resourceId: inv.id,
        metadata: { orderRef: inv.order_ref, amountPaise: inv.amount_paise }
      });
      return inv;
    });
  }

  public verifyClientPayment(
    actor: { id: string; role: UserRole },
    input: { orderRef: string; paymentId: string; signature: string }
  ): InvoiceRecord {
    const invoice = this.invoices.findByOrderRef(input.orderRef);
    if (!invoice) {
      throw Errors.notFound('Invoice not found.');
    }

    const isStaff = actor.role === 'ADMIN' || actor.role === 'MANAGER';
    if (!isStaff && invoice.user_id !== actor.id) {
      throw Errors.forbidden('You are not authorized to verify this invoice.');
    }

    if (invoice.status === 'PAID') {
      return invoice;
    }

    const payload = `${input.orderRef}|${input.paymentId}`;
    const valid = verifyHmacSha256(payload, input.signature, this.config.paymentKeySecret);
    if (!valid) {
      throw Errors.badRequest('SIGNATURE_MISMATCH', 'Payment verification signature failed.');
    }

    return this.db.transaction(() => {
      const updated = this.invoices.markPaid(invoice.id, input.paymentId);
      this.audits.record({
        actorUserId: actor.id,
        action: 'PAYMENT_VERIFIED',
        resourceType: 'invoice',
        resourceId: invoice.id,
        metadata: { orderRef: invoice.order_ref }
      });
      return updated;
    });
  }

  public processWebhook(input: {
    rawBody: string;
    signatureHeader: string;
    timestampHeader: string;
  }): { status: 'processed' | 'duplicate'; eventId: string } {
    if (!input.signatureHeader || !input.timestampHeader) {
      throw Errors.unauthorized('INVALID_WEBHOOK_SIGNATURE', 'Missing webhook signature or timestamp headers.');
    }

    const ts = Number(input.timestampHeader);
    const nowSeconds = Math.floor(Date.now() / 1000);
    if (!Number.isFinite(ts) || Math.abs(nowSeconds - ts) > WEBHOOK_MAX_SKEW_SECONDS) {
      throw Errors.badRequest('STALE_WEBHOOK_TIMESTAMP', 'Webhook timestamp outside acceptable 300s window.');
    }

    const signedPayload = `${input.timestampHeader}.${input.rawBody}`;
    const validSig = verifyHmacSha256(signedPayload, input.signatureHeader, this.config.webhookSecret);
    if (!validSig) {
      throw Errors.unauthorized('INVALID_WEBHOOK_SIGNATURE', 'Webhook HMAC signature mismatch.');
    }

    let parsed: {
      eventId?: string;
      eventType?: string;
      orderRef?: string;
      paymentId?: string;
      amountPaise?: number;
    };
    try {
      parsed = JSON.parse(input.rawBody);
    } catch {
      throw Errors.badRequest('INVALID_JSON', 'Webhook body must be valid JSON.');
    }

    if (!parsed.eventId || !parsed.eventType || !parsed.orderRef) {
      throw Errors.validation('Webhook payload missing required eventId, eventType, or orderRef.');
    }

    const alreadyProcessed = this.invoices.findWebhookEvent(parsed.eventId);
    if (alreadyProcessed) {
      return { status: 'duplicate', eventId: parsed.eventId };
    }

    const invoice = this.invoices.findByOrderRef(parsed.orderRef);
    if (!invoice) {
      throw Errors.notFound('Referenced invoice not found.');
    }

    if (typeof parsed.amountPaise === 'number' && parsed.amountPaise !== invoice.amount_paise) {
      throw Errors.badRequest('AMOUNT_MISMATCH', 'Webhook payment amount does not match invoice amount.');
    }

    const payloadHash = sha256Hex(input.rawBody);
    this.db.transaction(() => {
      if (parsed.eventType === 'payment.captured' && parsed.paymentId) {
        this.invoices.markPaid(invoice.id, parsed.paymentId);
      } else if (parsed.eventType === 'payment.failed') {
        this.invoices.markFailed(invoice.id);
      }

      this.invoices.recordWebhookEvent({
        eventId: parsed.eventId!,
        invoiceId: invoice.id,
        eventType: parsed.eventType!,
        signatureVerified: true,
        payloadHash
      });

      this.audits.record({
        actorUserId: null,
        action: 'WEBHOOK_PROCESSED',
        resourceType: 'invoice',
        resourceId: invoice.id,
        metadata: { eventId: parsed.eventId, eventType: parsed.eventType }
      });
    });

    return { status: 'processed', eventId: parsed.eventId };
  }
}

