import { errorCatalog } from './error-catalog';

type ErrorCode = keyof typeof errorCatalog;

export class GatewayError extends Error {
  constructor(
    message: string,
    public status: number = 500,
    public cause?: Error
  ) {
    super(message);
    this.name = 'GatewayError';
    this.status = status;
  }

  static fromCode(
    errorCode: ErrorCode,
    params?: Record<string, string | number>,
    cause?: Error
  ): GatewayError {
    const errorDetails = errorCatalog[errorCode];

    if (!errorDetails) {
      // Fallback for unknown error codes
      return new GatewayError('An unexpected error occurred.', 500);
    }

    let message = errorDetails.message;
    if (params) {
      message = Object.entries(params).reduce((acc, [key, value]) => {
        const regex = new RegExp(`{{${key}}}`, 'g');
        return acc.replace(regex, String(value));
      }, message);
    }

    return new GatewayError(message, errorDetails.status, cause);
  }
}
