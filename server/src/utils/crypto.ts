import crypto from 'node:crypto';
import { promisify } from 'node:util';

type Argon2Algorithm = 'argon2d' | 'argon2i' | 'argon2id';
interface Argon2Params {
  message: string | Buffer;
  nonce: Buffer;
  parallelism: number;
  tagLength: number;
  memory: number;
  passes: number;
}
type Argon2Callback = (err: Error | null, derivedKey: Buffer) => void;
type Argon2Fn = (algorithm: Argon2Algorithm, params: Argon2Params, cb: Argon2Callback) => void;

const nativeArgon2 = (crypto as unknown as { argon2: Argon2Fn }).argon2;
const argon2Async = promisify(nativeArgon2);

const ARGON2_MEMORY_KIB = 65536;
const ARGON2_PASSES = 3;
const ARGON2_PARALLELISM = 1;
const ARGON2_TAG_LENGTH = 32;

export async function hashPassword(plainPassword: string): Promise<string> {
  const nonce = crypto.randomBytes(16);
  const derived = await argon2Async('argon2id', {
    message: plainPassword,
    nonce,
    memory: ARGON2_MEMORY_KIB,
    passes: ARGON2_PASSES,
    parallelism: ARGON2_PARALLELISM,
    tagLength: ARGON2_TAG_LENGTH
  });
  return `$argon2id$v=19$m=${ARGON2_MEMORY_KIB},t=${ARGON2_PASSES},p=${ARGON2_PARALLELISM}$${nonce.toString('base64url')}$${derived.toString('base64url')}`;
}

export async function verifyPassword(plainPassword: string, storedHash: string): Promise<boolean> {
  const parts = storedHash.split('$');
  if (parts.length !== 6 || parts[1] !== 'argon2id') {
    return false;
  }
  const paramStr = parts[3] ?? '';
  const saltB64 = parts[4];
  const expectedB64 = parts[5];
  if (!saltB64 || !expectedB64) return false;

  const params = Object.fromEntries(
    paramStr.split(',').map((kv) => {
      const [k, v] = kv.split('=');
      return [k, Number(v)];
    })
  );

  const memory = Number.isFinite(params.m) ? params.m : ARGON2_MEMORY_KIB;
  const passes = Number.isFinite(params.t) ? params.t : ARGON2_PASSES;
  const parallelism = Number.isFinite(params.p) ? params.p : ARGON2_PARALLELISM;
  const nonce = Buffer.from(saltB64, 'base64url');
  const expected = Buffer.from(expectedB64, 'base64url');

  const derived = await argon2Async('argon2id', {
    message: plainPassword,
    nonce,
    memory,
    passes,
    parallelism,
    tagLength: expected.length
  });

  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function sha256Hex(value: string): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}

export function generateOpaqueToken(bytes = 32): string {
  return crypto.randomBytes(bytes).toString('base64url');
}

export function computeHmacSha256(payload: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(payload).digest('hex');
}

export function verifyHmacSha256(payload: string, signatureHex: string, secret: string): boolean {
  const expected = computeHmacSha256(payload, secret);
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(signatureHex.trim().toLowerCase(), 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export interface AccessTokenPayload {
  sub: string;
  role: 'ADMIN' | 'MANAGER' | 'USER';
  sid: string;
  iat: number;
  exp: number;
}

export function signAccessToken(
  payload: Omit<AccessTokenPayload, 'iat' | 'exp'>,
  secret: string,
  ttlSeconds = 900
): string {
  const now = Math.floor(Date.now() / 1000);
  const fullPayload: AccessTokenPayload = {
    ...payload,
    iat: now,
    exp: now + ttlSeconds
  };
  const headerB64 = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const payloadB64 = Buffer.from(JSON.stringify(fullPayload)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', secret)
    .update(`${headerB64}.${payloadB64}`)
    .digest('base64url');
  return `${headerB64}.${payloadB64}.${sig}`;
}

export function verifyAccessToken(token: string, secret: string): AccessTokenPayload | null {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [headerB64, payloadB64, sigB64] = parts;
  if (!headerB64 || !payloadB64 || !sigB64) return null;

  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(`${headerB64}.${payloadB64}`)
    .digest('base64url');

  const sigBuf = Buffer.from(sigB64, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as AccessTokenPayload;
    const now = Math.floor(Date.now() / 1000);
    if (!decoded.sub || !decoded.sid || !decoded.role || typeof decoded.exp !== 'number') {
      return null;
    }
    if (decoded.exp <= now) return null;
    return decoded;
  } catch {
    return null;
  }
}
