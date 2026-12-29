import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'staging', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().min(0).max(65535).default(3001),
  APP_URL: z.string().url().default('http://localhost:5173'),
  API_BASE_URL: z.string().url().default('http://localhost:3001'),
  DB_ENGINE: z.enum(['sqlite', 'postgres']).default('sqlite'),
  SQLITE_DB_PATH: z.string().min(1).default('./data/vebzio.sqlite'),
  DATABASE_URL: z.string().optional().default(''),
  JWT_SECRET: z
    .string()
    .min(16)
    .default('dev_only_jwt_secret_replace_with_32_plus_random_bytes_in_prod'),
  COOKIE_SECRET: z
    .string()
    .min(16)
    .default('dev_only_cookie_secret_replace_with_32_plus_random_bytes'),
  WEBHOOK_SECRET: z
    .string()
    .min(16)
    .default('dev_only_webhook_secret_replace_with_32_plus_random_bytes'),
  PAYMENT_KEY_SECRET: z
    .string()
    .min(16)
    .default('dev_only_payment_secret_replace_with_32_plus_random_bytes'),
  LEAD_ENCRYPTION_KEY: z
    .string()
    .min(16)
    .default('dev_only_lead_aes_256_gcm_key_replace_with_32_plus_chars'),
  ADMIN_ROUTE_PATH: z.string().min(1).default('/admin.html'),
  TURNSTILE_SECRET_KEY: z.string().optional().default(''),
  CORS_ALLOWED_ORIGINS: z
    .string()
    .default(
      'http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173,http://127.0.0.1:4173,https://vebziostudio.me,https://www.vebziostudio.me'
    ),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().int().positive().default(60_000),
  RATE_LIMIT_MAX_PUBLIC: z.coerce.number().int().positive().default(30),
  RATE_LIMIT_MAX_AUTH: z.coerce.number().int().positive().default(10),
  RETURN_DEV_RESET_TOKEN: z.enum(['true', 'false']).optional().default('false')
});

export interface AppConfig {
  nodeEnv: 'development' | 'staging' | 'production' | 'test';
  isProd: boolean;
  port: number;
  appUrl: string;
  apiBaseUrl: string;
  dbEngine: 'sqlite' | 'postgres';
  sqliteDbPath: string;
  databaseUrl: string;
  jwtSecret: string;
  cookieSecret: string;
  webhookSecret: string;
  paymentKeySecret: string;
  leadEncryptionKey: string;
  adminRoutePath: string;
  turnstileSecretKey: string;
  corsAllowedOrigins: string[];
  rateLimitWindowMs: number;
  rateLimitMaxPublic: number;
  rateLimitMaxAuth: number;
  returnDevResetToken: boolean;
}

export function loadConfig(source: NodeJS.ProcessEnv = process.env): AppConfig {
  const parsed = envSchema.parse(source);
  const isProd = parsed.NODE_ENV === 'production' || parsed.NODE_ENV === 'staging';

  if (isProd) {
    const secrets = [
      ['JWT_SECRET', parsed.JWT_SECRET],
      ['COOKIE_SECRET', parsed.COOKIE_SECRET],
      ['WEBHOOK_SECRET', parsed.WEBHOOK_SECRET],
      ['PAYMENT_KEY_SECRET', parsed.PAYMENT_KEY_SECRET],
      ['LEAD_ENCRYPTION_KEY', parsed.LEAD_ENCRYPTION_KEY]
    ] as const;

    for (const [name, value] of secrets) {
      if (value.startsWith('dev_only_') || value.includes('CHANGE_ME') || value.length < 32) {
        throw new Error(
          `Security boot check failed: ${name} must be at least 32 characters and non-default in ${parsed.NODE_ENV}.`
        );
      }
    }
  }

  return {
    nodeEnv: parsed.NODE_ENV,
    isProd,
    port: parsed.PORT,
    appUrl: parsed.APP_URL,
    apiBaseUrl: parsed.API_BASE_URL,
    dbEngine: parsed.DB_ENGINE,
    sqliteDbPath: parsed.SQLITE_DB_PATH,
    databaseUrl: parsed.DATABASE_URL,
    jwtSecret: parsed.JWT_SECRET,
    cookieSecret: parsed.COOKIE_SECRET,
    webhookSecret: parsed.WEBHOOK_SECRET,
    paymentKeySecret: parsed.PAYMENT_KEY_SECRET,
    leadEncryptionKey: parsed.LEAD_ENCRYPTION_KEY,
    adminRoutePath: parsed.ADMIN_ROUTE_PATH.startsWith('/') ? parsed.ADMIN_ROUTE_PATH : `/${parsed.ADMIN_ROUTE_PATH}`,
    turnstileSecretKey: parsed.TURNSTILE_SECRET_KEY,
    corsAllowedOrigins: parsed.CORS_ALLOWED_ORIGINS.split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    rateLimitWindowMs: parsed.RATE_LIMIT_WINDOW_MS,
    rateLimitMaxPublic: parsed.RATE_LIMIT_MAX_PUBLIC,
    rateLimitMaxAuth: parsed.RATE_LIMIT_MAX_AUTH,
    returnDevResetToken: !isProd && parsed.RETURN_DEV_RESET_TOKEN === 'true'
  };
}

