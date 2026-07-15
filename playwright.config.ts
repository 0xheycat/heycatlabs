import { defineConfig } from '@playwright/test';

const testPort = 4317;
const testUrl = `http://127.0.0.1:${testPort}`;

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: testUrl,
    trace: 'retain-on-failure',
  },
  webServer: {
    command: `bun run dev -- --hostname 127.0.0.1 --port ${testPort}`,
    url: testUrl,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
