/**
 * Example Test Suite
 * Demonstrates TypeScript + Playwright integration
 */

import { test, expect } from '@playwright/test';
import { LoginPage, DashboardPage } from '../module-3-playwright-integration/01-playwright-basics';

test.describe('Example Test Suite', () => {
  
  test('should have correct page title', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('should navigate to getting started', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    
    await page.getByRole('link', { name: 'Get started' }).click();
    await expect(page).toHaveURL(/.*intro/);
  });

  test('should search documentation', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    
    await page.getByRole('button', { name: 'Search' }).click();
    await page.getByPlaceholder('Search docs').fill('locators');
    
    await page.waitForTimeout(1000);
    
    const results = page.locator('.DocSearch-Hits');
    await expect(results).toBeVisible();
  });
});

// Type-safe test example
interface TestUser {
  username: string;
  password: string;
  expectedRole: string;
}

test.describe('Type-Safe Tests', () => {
  
  const testUsers: TestUser[] = [
    { username: 'admin', password: 'admin123', expectedRole: 'Administrator' },
    { username: 'user', password: 'user123', expectedRole: 'User' }
  ];

  for (const user of testUsers) {
    test(`should login as ${user.username}`, async ({ page }) => {
      // This is a demonstration of type-safe test structure
      console.log(`Testing user: ${user.username}`);
      console.log(`Expected role: ${user.expectedRole}`);
      
      // Actual test would interact with your application
      expect(user.username).toBeTruthy();
      expect(user.password).toBeTruthy();
    });
  }
});

// Generic test helper example
async function performAction<T>(
  page: any,
  action: () => Promise<T>
): Promise<T> {
  try {
    return await action();
  } catch (error) {
    await page.screenshot({ path: 'error-screenshot.png' });
    throw error;
  }
}

test.describe('Advanced TypeScript Features', () => {
  
  test('should demonstrate generic helper', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    
    const title = await performAction(page, async () => {
      return await page.title();
    });
    
    expect(title).toBeTruthy();
  });
});

