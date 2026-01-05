/**
 * Module 3: Playwright Integration - Best Practices
 * 
 * Topics covered:
 * - Writing maintainable tests
 * - Performance optimization
 * - Error handling
 * - Debugging techniques
 * - CI/CD integration
 * - Test organization
 */

import { test, expect, Page } from '@playwright/test';

// ========================================
// 1. WRITING MAINTAINABLE TESTS
// ========================================

// ❌ BAD: Hard-coded selectors, no abstraction
test('bad example - login', async ({ page }) => {
  await page.goto('http://localhost:3000/login');
  await page.locator('input#username').fill('testuser');
  await page.locator('input#password').fill('password123');
  await page.locator('button.submit-btn').click();
  await page.waitForURL('http://localhost:3000/dashboard');
  expect(await page.locator('h1.title').textContent()).toBe('Dashboard');
});

// ✅ GOOD: Use Page Object Model, constants, semantic selectors
const URLS = {
  LOGIN: '/login',
  DASHBOARD: '/dashboard'
} as const;

class ImprovedLoginPage {
  constructor(private page: Page) {}

  // Semantic locators
  private readonly usernameInput = this.page.getByLabel('Username');
  private readonly passwordInput = this.page.getByLabel('Password');
  private readonly submitButton = this.page.getByRole('button', { name: 'Sign in' });

  async goto(): Promise<void> {
    await this.page.goto(URLS.LOGIN);
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async waitForLoginSuccess(): Promise<void> {
    await this.page.waitForURL(URLS.DASHBOARD);
  }
}

test('good example - login with POM', async ({ page }) => {
  const loginPage = new ImprovedLoginPage(page);
  
  await loginPage.goto();
  await loginPage.login('testuser', 'password123');
  await loginPage.waitForLoginSuccess();
  
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});

// ========================================
// 2. PERFORMANCE OPTIMIZATION
// ========================================

test.describe('Performance Optimization', () => {
  
  // ✅ Use test.beforeEach for common setup
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // ✅ Use Promise.all for parallel actions
  test('should load multiple resources in parallel', async ({ page }) => {
    await Promise.all([
      page.waitForResponse('**/api/users'),
      page.waitForResponse('**/api/products'),
      page.click('button[data-load]')
    ]);
  });

  // ✅ Disable unnecessary resources
  test('should block unnecessary resources', async ({ page, context }) => {
    await context.route('**/*.{png,jpg,jpeg,svg,woff,woff2}', route => route.abort());
    await page.goto('/');
  });

  // ✅ Reuse authentication state
  test.use({ storageState: 'auth.json' });

  test('should use cached auth', async ({ page }) => {
    await page.goto('/dashboard');
    // Already authenticated, no login needed
  });

  // ✅ Use efficient selectors
  test('should use efficient locators', async ({ page }) => {
    // Fast: role-based, test-id
    await page.getByRole('button', { name: 'Submit' }).click();
    await page.getByTestId('user-menu').click();
    
    // Avoid: complex CSS, XPath
    // await page.locator('div > ul > li:nth-child(3) > a').click(); // Slow
  });
});

// ========================================
// 3. ERROR HANDLING
// ========================================

test.describe('Error Handling', () => {
  
  // ✅ Handle timeouts gracefully
  test('should handle timeout errors', async ({ page }) => {
    try {
      await page.goto('/slow-page', { timeout: 5000 });
    } catch (error) {
      console.log('Page load timeout, continuing with test');
    }
  });

  // ✅ Retry flaky operations
  test('should retry flaky operations', async ({ page }) => {
    await page.goto('/');
    
    async function clickWithRetry(selector: string, retries = 3): Promise<void> {
      for (let i = 0; i < retries; i++) {
        try {
          await page.click(selector, { timeout: 2000 });
          return;
        } catch (error) {
          if (i === retries - 1) throw error;
          await page.waitForTimeout(1000);
        }
      }
    }

    await clickWithRetry('button.sometimes-detached');
  });

  // ✅ Conditional logic for optional elements
  test('should handle optional elements', async ({ page }) => {
    await page.goto('/');
    
    const modal = page.locator('.modal');
    if (await modal.isVisible()) {
      await modal.locator('.close-button').click();
    }
    
    // Continue with main flow
  });

  // ✅ Custom error messages
  test('should provide helpful error messages', async ({ page }) => {
    await page.goto('/login');
    
    const errorMsg = page.locator('.error-message');
    await expect(errorMsg, 'Login error message should be visible').toBeVisible();
    
    const errorText = await errorMsg.textContent();
    expect(errorText, 'Error message should mention invalid credentials')
      .toContain('Invalid credentials');
  });
});

// ========================================
// 4. DEBUGGING TECHNIQUES
// ========================================

test.describe('Debugging', () => {
  
  // Debug mode: npx playwright test --debug
  
  test('should use debugging helpers', async ({ page }) => {
    await page.goto('/');
    
    // Pause execution
    // await page.pause();
    
    // Slow down execution
    await page.context().tracing.start({ screenshots: true, snapshots: true });
    
    // Console log
    page.on('console', msg => console.log('Browser console:', msg.text()));
    
    // Screenshot for debugging
    await page.screenshot({ path: 'debug-screenshot.png' });
    
    // Element state debugging
    const button = page.getByRole('button', { name: 'Submit' });
    console.log('Button visible:', await button.isVisible());
    console.log('Button enabled:', await button.isEnabled());
    console.log('Button text:', await button.textContent());
    
    await page.context().tracing.stop({ path: 'trace.zip' });
  });

  // Selective debugging
  test('should debug specific steps', async ({ page }) => {
    await page.goto('/');
    
    // Only pause if environment variable is set
    if (process.env.DEBUG) {
      // await page.pause();
    }
    
    await page.click('button');
  });

  // Video recording
  test('should record video', async ({ page }) => {
    // Set in playwright.config.ts: video: 'on'
    await page.goto('/');
    await page.click('button');
    // Video automatically saved after test
  });
});

// ========================================
// 5. TEST ORGANIZATION
// ========================================

// ✅ Group related tests
test.describe('User Management', () => {
  
  test.describe('User Registration', () => {
    test('should register new user', async ({ page }) => {
      // Test implementation
    });

    test('should validate email format', async ({ page }) => {
      // Test implementation
    });
  });

  test.describe('User Login', () => {
    test('should login with valid credentials', async ({ page }) => {
      // Test implementation
    });

    test('should show error with invalid credentials', async ({ page }) => {
      // Test implementation
    });
  });
});

// ✅ Use tags for test organization
test.describe('E2E Tests', () => {
  
  test('critical user flow @smoke @critical', async ({ page }) => {
    // Run with: npx playwright test --grep @smoke
  });

  test('optional feature @optional', async ({ page }) => {
    // Skip with: npx playwright test --grep-invert @optional
  });
});

// ✅ Conditional test execution
test.describe('Browser-specific tests', () => {
  
  test('should run only on Chromium', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'Chromium-only test');
    // Test implementation
  });

  test('should run on multiple browsers', async ({ page, browserName }) => {
    if (browserName === 'webkit') {
      // WebKit-specific assertions
    } else {
      // Other browsers
    }
  });
});

// ========================================
// 6. HELPER UTILITIES
// ========================================

// Reusable helper functions
class TestHelpers {
  static async waitForNetworkIdle(page: Page): Promise<void> {
    await page.waitForLoadState('networkidle');
  }

  static async clearAndType(page: Page, selector: string, text: string): Promise<void> {
    await page.fill(selector, '');
    await page.type(selector, text);
  }

  static async takeScreenshotOnFailure(page: Page, testName: string): Promise<void> {
    await page.screenshot({ 
      path: `screenshots/failure-${testName}-${Date.now()}.png`,
      fullPage: true
    });
  }

  static async getInnerTexts(page: Page, selector: string): Promise<string[]> {
    const elements = await page.locator(selector).all();
    return Promise.all(elements.map(el => el.textContent() || ''));
  }

  static async scrollToElement(page: Page, selector: string): Promise<void> {
    await page.locator(selector).scrollIntoViewIfNeeded();
  }

  static async waitForAnimation(page: Page, selector: string): Promise<void> {
    const element = page.locator(selector);
    await element.waitFor({ state: 'visible' });
    
    // Wait for animations to complete
    await page.waitForTimeout(300);
  }
}

// Custom assertions
class CustomAssertions {
  static async toBeInViewport(page: Page, selector: string): Promise<void> {
    const element = page.locator(selector);
    const box = await element.boundingBox();
    const viewport = page.viewportSize();
    
    if (!box || !viewport) {
      throw new Error('Element or viewport not found');
    }
    
    expect(box.y).toBeGreaterThanOrEqual(0);
    expect(box.y + box.height).toBeLessThanOrEqual(viewport.height);
  }

  static async toHaveLoadedImages(page: Page): Promise<void> {
    const images = page.locator('img');
    const count = await images.count();
    
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      const isLoaded = await img.evaluate((el: HTMLImageElement) => el.complete);
      expect(isLoaded).toBeTruthy();
    }
  }
}

// ========================================
// 7. CI/CD INTEGRATION
// ========================================

/*
GitHub Actions example (.github/workflows/playwright.yml):

name: Playwright Tests
on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]
jobs:
  test:
    timeout-minutes: 60
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - uses: actions/setup-node@v3
      with:
        node-version: 18
    - name: Install dependencies
      run: npm ci
    - name: Install Playwright Browsers
      run: npx playwright install --with-deps
    - name: Run Playwright tests
      run: npx playwright test
    - uses: actions/upload-artifact@v3
      if: always()
      with:
        name: playwright-report
        path: playwright-report/
        retention-days: 30
*/

// Environment-specific configuration
const getBaseURL = (): string => {
  const env = process.env.ENV || 'development';
  
  const urls = {
    development: 'http://localhost:3000',
    staging: 'https://staging.example.com',
    production: 'https://example.com'
  };
  
  return urls[env as keyof typeof urls] || urls.development;
};

// ========================================
// 8. ACCESSIBILITY TESTING
// ========================================

test.describe('Accessibility', () => {
  
  test('should have proper heading hierarchy', async ({ page }) => {
    await page.goto('/');
    
    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBe(1); // Only one h1 per page
  });

  test('should have alt text for images', async ({ page }) => {
    await page.goto('/');
    
    const images = page.locator('img');
    const count = await images.count();
    
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      const alt = await img.getAttribute('alt');
      expect(alt).toBeTruthy();
    }
  });

  test('should be keyboard navigable', async ({ page }) => {
    await page.goto('/');
    
    await page.keyboard.press('Tab');
    const focusedElement = await page.evaluate(() => {
      return document.activeElement?.tagName;
    });
    
    expect(focusedElement).toBeTruthy();
  });
});

// ========================================
// INTERVIEW QUESTIONS
// ========================================

/*
Q1: What are best practices for writing maintainable Playwright tests?
A:
- Use Page Object Model
- Use semantic locators (role, label, text)
- Extract common functionality
- Use constants for URLs and data
- Keep tests independent
- Use descriptive test names

Q2: How to handle flaky tests?
A:
- Use auto-waiting (built-in)
- Avoid hard waits (waitForTimeout)
- Use proper waits (waitForLoadState, waitForResponse)
- Implement retry logic for known flaky operations
- Use test.retry() for critical tests

Q3: What are efficient locator strategies?
A:
Priority order:
1. getByRole (most resilient)
2. getByLabel, getByPlaceholder
3. getByTestId
4. getByText
5. CSS selectors (last resort)
Avoid: XPath, complex CSS

Q4: How to optimize test performance?
A:
- Reuse authentication state
- Run tests in parallel
- Block unnecessary resources
- Use beforeAll for expensive setup
- Mock API responses when appropriate

Q5: What debugging tools does Playwright provide?
A:
- --debug flag (inspector)
- page.pause()
- Tracing
- Video recording
- Screenshots
- Console logs
- Browser DevTools

Q6: How to integrate Playwright with CI/CD?
A:
- Use GitHub Actions / GitLab CI
- Install browsers in CI environment
- Set timeout appropriately
- Upload test artifacts (reports, videos)
- Run on PR and main branch
- Parallel execution with sharding
*/

// ========================================
// EXERCISES
// ========================================

/*
Exercise 1: Refactor a test to use Page Object Model
- Take a test with hard-coded selectors
- Create appropriate page objects
- Extract common functionality

Exercise 2: Implement retry logic
- Create a function that retries failed operations
- Add exponential backoff
- Log retry attempts

Exercise 3: Create custom assertion helpers
- toBeInViewport
- toHaveValidLinks
- toHaveNoConsoleErrors

Exercise 4: Write accessibility tests
- Check color contrast
- Verify keyboard navigation
- Test screen reader support

Exercise 5: Optimize a slow test suite
- Identify bottlenecks
- Implement parallelization
- Add resource blocking
- Reuse authentication
*/

export { TestHelpers, CustomAssertions, getBaseURL };

