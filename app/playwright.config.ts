import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4300',
    // Usa el Chrome instalado; en CI puede sustituirse por el Chromium de Playwright.
    channel: process.env['PW_CHANNEL'] ?? 'chrome',
    locale: 'es-ES',
  },
  webServer: {
    command: 'npx ng serve --port 4300',
    url: 'http://localhost:4300',
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
