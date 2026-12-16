const SENSITIVE_KEYS = new Set([
  'password',
  'newpassword',
  'passwordhash',
  'token',
  'accesstoken',
  'refreshtoken',
  'csrftoken',
  'authorization',
  'cookie',
  'set-cookie',
  'secret',
  'signature',
  'x-payment-signature',
  'phone',
  'email'
]);

export function redactValue(key: string, value: unknown): unknown {
  const lowerKey = key.toLowerCase();
  if (SENSITIVE_KEYS.has(lowerKey)) {
    if (lowerKey === 'email' && typeof value === 'string') {
      const [local, domain] = value.split('@');
      if (local && domain) {
        return `${local.slice(0, 2)}***@${domain}`;
      }
    }
    return '[REDACTED]';
  }
  return redactSensitiveData(value);
}

export function redactSensitiveData(input: unknown): unknown {
  if (input === null || input === undefined) return input;
  if (Array.isArray(input)) {
    return input.map((item) => redactSensitiveData(item));
  }
  if (typeof input === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(input as Record<string, unknown>)) {
      out[k] = redactValue(k, v);
    }
    return out;
  }
  return input;
}

export type LogLevel = 'info' | 'warn' | 'error';

export class StructuredLogger {
  private readonly silent: boolean;

  constructor(silent = process.env.NODE_ENV === 'test' && process.env.LOG_TESTS !== 'true') {
    this.silent = silent;
  }

  public log(level: LogLevel, event: string, data: Record<string, unknown> = {}): void {
    if (this.silent) return;
    const entry = {
      timestamp: new Date().toISOString(),
      level,
      event,
      ...(redactSensitiveData(data) as Record<string, unknown>)
    };
    const line = JSON.stringify(entry);
    if (level === 'error') {
      process.stderr.write(`${line}\n`);
    } else {
      process.stdout.write(`${line}\n`);
    }
  }

  public info(event: string, data?: Record<string, unknown>): void {
    this.log('info', event, data);
  }

  public warn(event: string, data?: Record<string, unknown>): void {
    this.log('warn', event, data);
  }

  public error(event: string, data?: Record<string, unknown>): void {
    this.log('error', event, data);
  }
}

