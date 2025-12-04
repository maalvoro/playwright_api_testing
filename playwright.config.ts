import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './api-tests',
  testMatch: ['**/*.spec.ts', '**/*.test.ts'],
  timeout: 30000,
  retries: 1,
  use: {
    baseURL: 'http://127.0.0.1:3000',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'API Tests',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
