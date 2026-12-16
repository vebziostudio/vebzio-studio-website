import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 30_000,
  use: {
    baseURL: 'http://127.0.0.1:4173',
    ...(process.env.CI ? {} : { channel: 'chrome' }),
    headless: true,
    trace: 'on-first-retry'
  },
  webServer: [
    {
      command: 'npx tsx tests/e2e/test-api-server.ts',
      port: 3001,
      reuseExistingServer: false,
      timeout: 15_000
    },
    {
      command: 'npx vite preview --port 4173 --host 127.0.0.1 --strictPort',
      port: 4173,
      reuseExistingServer: false,
      timeout: 15_000
    }
  ]
});

