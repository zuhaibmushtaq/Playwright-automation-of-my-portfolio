// tests/login.spec.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('ZuhaibMushtaq.in - Basic Page Validation', () => {
  
  test('should open homepage successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Step 1: Navigate to the website
    await loginPage.goto();

    // Step 2: Verify page title
    await expect(page).toHaveTitle(/Zuhaib's Portfolio/i);

    // Step 3: Verify key elements are visible (adjust based on your actual site)
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();

    // Example: Verify main heading exists (adjust selector/text)
    const mainHeading = page.locator('h1');
    await expect(mainHeading).toBeVisible();
  });

});

test.describe('Click - Download Resume', () => {
  test('should navigate to resume link', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    loginPage.clickResumeLink();

    // Wait for the new page (tab) to open    

    const context = page.context();

    const [newPage] = await Promise.all([
      context.waitForEvent('page'), // for new tab
      
    ]);

    await newPage.waitForLoadState('load');

    // Check URL ends with .pdf
    await expect(newPage).toHaveURL(/.*\.pdf$/i);

    // Remove body text assertion for PDF
  });
});

