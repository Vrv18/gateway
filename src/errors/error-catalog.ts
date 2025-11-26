export const errorCatalog = {
  // Gateway Errors
  GW_001: {
    message: 'Provider not found: {{provider}}',
    status: 404,
  },
  GW_002: {
    message: 'Model is required.',
    status: 400,
  },
  GW_003: {
    message: '{{fn}} is not supported by {{provider}}.',
    status: 400,
  },
};
