import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildTotpUri,
  computeHmacSha256,
  computeTotpCode,
  decryptPiiAesGcm,
  encryptPiiAesGcm,
  generateRecoveryCodes,
  generateTotpSecret,
  hashPassword,
  maskEmail,
  maskPhone,
  signAccessToken,
  verifyAccessToken,
  verifyHmacSha256,
  verifyPassword,
  verifyTotpCode
} from '../../server/src/utils/crypto.js';
import { redactSensitiveData } from '../../server/src/utils/logger.js';
import {
  ADDITIONAL_SERVICES,
  BUSINESS_POSITIONING,
  DELIVERY_STANDARDS,
  PAYMENT_STRUCTURE,
  PRICING_CATEGORIES
} from '../../src/data/pricingData.js';
import { OFFICIAL_PACKAGE_LOOKUP } from '../../src/shared/packageCatalog.js';
import {
  ENQUIRY_STATUSES,
  enquiryInputSchema,
  passwordPolicySchema,
  updateEnquirySchema
} from '../../src/shared/validation.js';

test('enquiryInputSchema accepts valid Kolhapur custom software enquiry and strips control chars', () => {
  const result = enquiryInputSchema.safeParse({
    fullName: '  Rohan\u0007 Kulkarni  ',
    email: 'rohan@kolhapurfoundry.in',
    phone: '+91 98220 11223',
    companyName: 'Kulkarni Castings',
    city: 'Kolhapur',
    solutionType: 'Custom Software',
    budgetRange: '₹2,00,000 – ₹5,00,000',
    projectBrief: 'Need custom heat-batch ERP and GST dispatch software with role permissions.',
    consentAccepted: true,
    websiteUrl: ''
  });
  assert.equal(result.success, true);
  if (result.success) {
    assert.equal(result.data.fullName, 'Rohan Kulkarni');
  }
});

test('enquiryInputSchema rejects invalid email, short brief, missing consent, and bad phone', () => {
  const result = enquiryInputSchema.safeParse({
    fullName: 'A',
    email: 'not-an-email',
    phone: '123',
    city: 'Kolhapur',
    solutionType: 'Static Website',
    budgetRange: 'Under ₹25,000',
    projectBrief: 'too short',
    consentAccepted: false
  });
  assert.equal(result.success, false);
  if (!result.success) {
    assert.ok(result.error.issues.length >= 4);
  }
});

test('passwordPolicySchema enforces strong complexity requirements', () => {
  assert.equal(passwordPolicySchema.safeParse('weak').success, false);
  assert.equal(passwordPolicySchema.safeParse('alllowercase123!').success, false);
  assert.equal(passwordPolicySchema.safeParse('NoSpecialChar123').success, false);
  assert.equal(passwordPolicySchema.safeParse('StrongPass#2026').success, true);
});

test('Argon2id password hashing and verification succeed for valid password and reject wrong password', async () => {
  const hash = await hashPassword('VebzioStrong#2026');
  assert.ok(hash.startsWith('$argon2id$v=19$'));
  assert.equal(await verifyPassword('VebzioStrong#2026', hash), true);
  assert.equal(await verifyPassword('WrongPass#2026', hash), false);
  assert.equal(await verifyPassword('VebzioStrong#2026', '$bcrypt$invalid'), false);
});

test('JWT access tokens verify cleanly and reject tampered or expired tokens', () => {
  const secret = 'test_secret_key_for_unit_tests_32_bytes_min';
  const token = signAccessToken({ sub: 'user-1', role: 'ADMIN', sid: 'sess-1' }, secret, 300);
  const verified = verifyAccessToken(token, secret);
  assert.equal(verified?.sub, 'user-1');
  assert.equal(verified?.role, 'ADMIN');

  const tampered = `${token.slice(0, -4)}zzzz`;
  assert.equal(verifyAccessToken(tampered, secret), null);

  const expired = signAccessToken({ sub: 'user-1', role: 'USER', sid: 'sess-2' }, secret, -5);
  assert.equal(verifyAccessToken(expired, secret), null);
});

test('HMAC signature verification and PII log redaction work accurately', () => {
  const secret = 'webhook_secret_32_bytes_minimum_value';
  const sig = computeHmacSha256('order_1|pay_9', secret);
  assert.equal(verifyHmacSha256('order_1|pay_9', sig, secret), true);
  assert.equal(verifyHmacSha256('order_1|pay_TAMPERED', sig, secret), false);

  const redacted = redactSensitiveData({
    password: 'SecretPassword123!',
    accessToken: 'abc.def.ghi',
    email: 'founder@vebziostudio.me',
    city: 'Pune'
  }) as Record<string, unknown>;

  assert.equal(redacted.password, '[REDACTED]');
  assert.equal(redacted.accessToken, '[REDACTED]');
  assert.equal(redacted.email, 'fo***@vebziostudio.me');
  assert.equal(redacted.city, 'Pune');
});

test('Official pricing catalog preserves all 10 packages, services, standards, and milestones', () => {
  const allPackages = PRICING_CATEGORIES.flatMap((c) => c.packages);
  assert.equal(PRICING_CATEGORIES.length, 3);
  assert.equal(allPackages.length, 10);
  assert.equal(OFFICIAL_PACKAGE_LOOKUP.length, 10);
  assert.equal(ADDITIONAL_SERVICES.items.length, 13);
  assert.equal(DELIVERY_STANDARDS.rows.length, 11);
  assert.equal(PAYMENT_STRUCTURE.rows.length, 3);
  assert.equal(PAYMENT_STRUCTURE.terms.length, 7);
  assert.equal(BUSINESS_POSITIONING.categories.length, 4);

  const popularNames = allPackages.filter((p) => p.badge === 'POPULAR').map((p) => p.name);
  assert.deepEqual(popularNames, [
    'Business Website',
    'Professional Application',
    'Professional Enterprise Software'
  ]);

  for (const row of PAYMENT_STRUCTURE.rows) {
    assert.equal(row.advancePct + row.milestonePct + row.finalPct, 100);
  }
});

test('enquiryInputSchema accepts valid official package metadata and rejects tampered package prices', () => {
  const validPkg = enquiryInputSchema.safeParse({
    fullName: 'Sneha Deshmukh',
    email: 'sneha@startup.in',
    phone: '+91 98220 33445',
    companyName: 'Sahyadri Digital',
    city: 'Pune',
    solutionType: 'Dynamic Website',
    budgetRange: 'Under ₹25,000',
    packageCategory: 'Website Development',
    packageName: 'Business Website',
    packagePrice: '₹9,999',
    projectBrief: 'Need a 6-page business website with WhatsApp integration and SEO setup.',
    consentAccepted: true
  });
  assert.equal(validPkg.success, true);

  const tamperedPrice = enquiryInputSchema.safeParse({
    fullName: 'Sneha Deshmukh',
    email: 'sneha@startup.in',
    phone: '+91 98220 33445',
    city: 'Pune',
    solutionType: 'Dynamic Website',
    budgetRange: 'Under ₹25,000',
    packageCategory: 'Website Development',
    packageName: 'Business Website',
    packagePrice: '₹199',
    projectBrief: 'Attempting to tamper with official package price.',
    consentAccepted: true
  });
  assert.equal(tamperedPrice.success, false);
});

test('enquiryInputSchema applies streamlined defaults for optional city/budgetRange and accepts industry & timeline', () => {
  const streamlined = enquiryInputSchema.safeParse({
    fullName: 'Dr. Kavita Joshi',
    email: 'kavita@careclinic.in',
    phone: '+91 98111 22334',
    industry: 'Healthcare & Clinics',
    solutionType: 'Website Development',
    expectedTimeline: '1–2 months',
    projectBrief: 'Looking for an appointment-ready clinic website with WhatsApp enquiry routing.',
    consentAccepted: true
  });
  assert.equal(streamlined.success, true);
  if (streamlined.success) {
    assert.equal(streamlined.data.city, 'PAN India / Global');
    assert.equal(streamlined.data.budgetRange, 'To be discussed');
    assert.equal(streamlined.data.industry, 'Healthcare & Clinics');
    assert.equal(streamlined.data.expectedTimeline, '1–2 months');
    assert.equal(streamlined.data.solutionType, 'Website Development');
  }
});

test('updateEnquirySchema accepts all official CRM pipeline statuses', () => {
  for (const status of ['CONTACTED', 'QUALIFIED', 'NEGOTIATION', 'LOST'] as const) {
    assert.ok(ENQUIRY_STATUSES.includes(status));
    const parsed = updateEnquirySchema.safeParse({ status, note: `Pipeline stage moved to ${status}` });
    assert.equal(parsed.success, true);
  }
});

test('AES-256-GCM PII encryption, tamper detection, and masking work accurately', () => {
  const key = 'test_lead_encryption_key_32_bytes_minimum!';
  const encrypted = encryptPiiAesGcm('+91-9322554318', key);
  assert.ok(encrypted.startsWith('v1.'));
  assert.equal(decryptPiiAesGcm(encrypted, key), '+91-9322554318');
  assert.throws(() => decryptPiiAesGcm(`${encrypted.slice(0, -2)}AA`, key));
  assert.equal(maskEmail('vebziostudio@gmail.com'), 've***@gmail.com');
  assert.equal(maskPhone('+91 9322554318'), '*********4318');
});

test('TOTP 2FA secret, URI, code verification, and 8 recovery codes work accurately', () => {
  const secret = generateTotpSecret();
  assert.ok(secret.length >= 32);
  const uri = buildTotpUri(secret, 'owner@vebziostudio.me');
  assert.ok(uri.startsWith('otpauth://totp/'));
  const now = 1_760_000_000_000;
  const code = computeTotpCode(secret, now);
  assert.match(code, /^\d{6}$/);
  assert.equal(verifyTotpCode(secret, code, 1, now), true);
  assert.equal(verifyTotpCode(secret, '000000', 0, now), code === '000000');
  const codes = generateRecoveryCodes(8);
  assert.equal(codes.length, 8);
  assert.match(codes[0] ?? '', /^[0-9A-F]{4}-[0-9A-F]{4}$/);
});

