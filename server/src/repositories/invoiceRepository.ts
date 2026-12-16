import crypto from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';

export interface InvoiceRecord {
  id: string;
  user_id: string | null;
  enquiry_id: string | null;
  order_ref: string;
  amount_paise: number;
  currency: 'INR' | 'USD';
  status: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  provider_payment_id: string | null;
  verified_at: string | null;
  created_at: string;
}

export class InvoiceRepository {
  constructor(private readonly db: DatabaseSync) {}

  public create(input: {
    userId: string | null;
    enquiryId: string | null;
    orderRef: string;
    amountPaise: number;
    currency: 'INR' | 'USD';
  }): InvoiceRecord {
    const id = crypto.randomUUID();
    this.db
      .prepare(
        `INSERT INTO invoices (id, user_id, enquiry_id, order_ref, amount_paise, currency)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(id, input.userId, input.enquiryId, input.orderRef, input.amountPaise, input.currency);
    return this.findById(id)!;
  }

  public findById(id: string): InvoiceRecord | null {
    const row = this.db.prepare('SELECT * FROM invoices WHERE id = ?').get(id) as InvoiceRecord | undefined;
    return row ?? null;
  }

  public findByOrderRef(orderRef: string): InvoiceRecord | null {
    const row = this.db
      .prepare('SELECT * FROM invoices WHERE order_ref = ?')
      .get(orderRef) as InvoiceRecord | undefined;
    return row ?? null;
  }

  public markPaid(invoiceId: string, providerPaymentId: string): InvoiceRecord {
    this.db
      .prepare(
        `UPDATE invoices
         SET status = 'PAID', provider_payment_id = ?, verified_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
         WHERE id = ?`
      )
      .run(providerPaymentId, invoiceId);
    return this.findById(invoiceId)!;
  }

  public markFailed(invoiceId: string): InvoiceRecord {
    this.db.prepare(`UPDATE invoices SET status = 'FAILED' WHERE id = ?`).run(invoiceId);
    return this.findById(invoiceId)!;
  }

  public findWebhookEvent(eventId: string): { id: string } | null {
    const row = this.db
      .prepare('SELECT id FROM payment_webhook_events WHERE event_id = ?')
      .get(eventId) as { id: string } | undefined;
    return row ?? null;
  }

  public recordWebhookEvent(input: {
    eventId: string;
    invoiceId: string | null;
    eventType: string;
    signatureVerified: boolean;
    payloadHash: string;
  }): void {
    const id = crypto.randomUUID();
    this.db
      .prepare(
        `INSERT INTO payment_webhook_events (id, event_id, invoice_id, event_type, signature_verified, payload_hash)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(id, input.eventId, input.invoiceId, input.eventType, input.signatureVerified ? 1 : 0, input.payloadHash);
  }
}

