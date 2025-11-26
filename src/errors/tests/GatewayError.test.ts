import { GatewayError } from '../GatewayError';

describe('GatewayError', () => {
  describe('constructor', () => {
    it('should create a basic error with a message and default status', () => {
      const error = new GatewayError('Test message');
      expect(error.message).toBe('Test message');
      expect(error.status).toBe(500);
    });

    it('should create an error with a specific status code', () => {
      const error = new GatewayError('Test message', 404);
      expect(error.message).toBe('Test message');
      expect(error.status).toBe(404);
    });

    it('should preserve the cause of the error', () => {
      const cause = new Error('Original error');
      const error = new GatewayError('Test message', 500, cause);
      expect(error.cause).toBe(cause);
    });
  });

  describe('fromCode', () => {
    it('should create an error with a message from the catalog', () => {
      const error = GatewayError.fromCode('GW_002');
      expect(error.message).toBe('Model is required.');
      expect(error.status).toBe(400);
    });

    it('should create an error with interpolated dynamic values', () => {
      const error = GatewayError.fromCode('GW_001', { provider: 'test-provider' });
      expect(error.message).toBe('Provider not found: test-provider');
      expect(error.status).toBe(404);
    });

    it('should handle multiple dynamic values', () => {
      const error = GatewayError.fromCode('GW_003', {
        fn: 'test-function',
        provider: 'test-provider',
      });
      expect(error.message).toBe(
        'test-function is not supported by test-provider.'
      );
      expect(error.status).toBe(400);
    });

    it('should fall back to a default error for unknown error codes', () => {
      // @ts-ignore
      const error = GatewayError.fromCode('UNKNOWN_ERROR_CODE');
      expect(error.message).toBe('An unexpected error occurred.');
      expect(error.status).toBe(500);
    });

    it('should preserve the cause of the error', () => {
      const cause = new Error('Original error');
      const error = GatewayError.fromCode('GW_002', undefined, cause);
      expect(error.cause).toBe(cause);
    });
  });
});
