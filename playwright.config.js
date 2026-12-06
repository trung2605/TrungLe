const { defineConfig, devices } = require('@playwright/test');

const browserChannel = process.env.PW_CHANNEL || undefined;

module.exports = defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    ...(browserChannel ? { channel: browserChannel } : {}),
  },
  projects: [
    {
      name: 'Desktop Chrome',
      use: { ...devices['Desktop Chrome'], ...(browserChannel ? { channel: browserChannel } : {}), viewport: { width: 1280, height: 800 } },
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'], ...(browserChannel ? { channel: browserChannel } : {}) },
    },
  ],
  webServer: {
    command: process.env.PW_SERVE_CMD || 'npm start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
