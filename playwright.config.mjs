// Playwright + axe tests for the generated site. Run `npm run build` first, then `npm test`.
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  outputDir: 'reports/test-results',
  fullyParallel: true,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:8080' },
  webServer: { command: 'node tools/serve.mjs 8080', url: 'http://localhost:8080/', reuseExistingServer: true },
  projects: [
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'] }, testIgnore: /pages\.spec/ }
  ]
});
