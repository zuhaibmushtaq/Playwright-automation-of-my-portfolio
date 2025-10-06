import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
testDir: 'tests/',
timeout: 30 * 1000,
expect: { timeout: 5000 },
fullyParallel: true,
retries: process.env.CI ? 2 : 0,
workers: process.env.CI ? 2 : undefined,
reporter: [
['list'],
['html', { open: 'never' }],
['junit', { outputFile: 'results/junit.xml' }]
],
use: {
headless: true,
viewport: { width: 1280, height: 720 },
actionTimeout: 0,
navigationTimeout: 30 * 1000,
trace: 'on-first-retry',
screenshot: 'only-on-failure'
},
projects: [
{ name: 'Chromium', use: { ...devices['Desktop Chrome'] } },
{ name: 'Firefox', use: { ...devices['Desktop Firefox'] } },
{ name: 'WebKit', use: { ...devices['Desktop Safari'] } }
]
});