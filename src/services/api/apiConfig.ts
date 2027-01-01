export const apiConfig = {
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  useMockData: import.meta.env.VITE_USE_MOCK_DATA !== 'false',
  timeoutMs: 12000,
  mockDelayMs: 180,
} as const;

export const delay = (ms: number = apiConfig.mockDelayMs): Promise<void> =>
  new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
