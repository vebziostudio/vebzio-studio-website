import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeHmacSha256,
  hashPassword,
  signAccessToken,
  verifyAccessToken,
  verifyHmacSha256,
  verifyPassword
} from '../../server/src/utils/crypto.js';
import { redactSensitiveData } from '../../server/src/utils/logger.js';
import { enquiryInputSchema, passwordPolicySchema } from '../../src/shared/validation.js';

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

