export interface ErrorDetail {
  field?: string;
  reason: string;
}

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details?: ErrorDetail[];

  constructor(statusCode: number, code: string, message: string, details?: ErrorDetail[]) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

export const Errors = {
  validation: (message: string, details?: ErrorDetail[]) =>
    new AppError(400, 'VALIDATION_ERROR', message, details),
  badRequest: (code: string, message: string) => new AppError(400, code, message),
  unauthorized: (code = 'UNAUTHORIZED', message = 'Authentication required.') =>
    new AppError(401, code, message),
  forbidden: (message = 'You do not have permission to perform this action.') =>
    new AppError(403, 'FORBIDDEN', message),
  notFound: (message = 'Resource not found.') => new AppError(404, 'NOT_FOUND', message),
  conflict: (code: string, message: string) => new AppError(409, code, message),
  locked: (message = 'Account temporarily locked due to repeated failed attempts.') =>
    new AppError(423, 'ACCOUNT_LOCKED', message),
  rateLimited: (retryAfterSeconds: number) =>
    new AppError(429, 'RATE_LIMITED', `Too many requests. Retry after ${retryAfterSeconds}s.`),
  payloadTooLarge: () => new AppError(413, 'PAYLOAD_TOO_LARGE', 'Request payload exceeds 64 KB limit.')
};

