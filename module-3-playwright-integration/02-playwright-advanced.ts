/**
 * Module 3: Playwright Integration - Advanced
 * 
 * Topics covered:
 * - Fixtures and hooks
 * - API testing
 * - Network interception
 * - Authentication
 * - Parallel execution
 * - Test data management
 */

import { test, expect, Page, APIRequestContext } from '@playwright/test';
import { LoginPage } from './01-playwright-basics';

// ========================================
// 1. FIXTURES AND HOOKS
// ========================================

// Custom fixture type
type CustomFixtures = {
  authenticatedPage: Page;
  testData: {
    username: string;
    password: string;
  };
};

// Extend base test with custom fixtures
const customTest = test.extend<CustomFixtures>({
  // Custom fixture for authenticated page
  authenticatedPage: async ({ page }, use) => {
    // Setup
    await page.goto('/login');
    await page.fill('input[name="username"]', 'testuser');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForURL('/dashboard');
    
    // Provide page to test
    await use(page);
    
    // Teardown
    await page.goto('/logout');
  },

  // Test data fixture
  testData: async ({}, use) => {
    const data = {
      username: `user_${Date.now()}`,
      password: 'SecurePass123!'
    };
    await use(data);
  }
});

// Using custom fixtures
customTest('should access dashboard with authenticated page', async ({ authenticatedPage }) => {
  await expect(authenticatedPage).toHaveURL(/dashboard/);
  await expect(authenticatedPage.locator('.welcome')).toBeVisible();
});

// Test hooks
test.describe('Test Hooks', () => {
  
  // Runs before all tests in this describe block
  test.beforeAll(async ({ browser }) => {
    console.log('Setting up test suite...');
    // Setup database, create test users, etc.
  });

  // Runs after all tests in this describe block
  test.afterAll(async ({}) => {
    console.log('Cleaning up test suite...');
    // Clean database, delete test files, etc.
  });

  // Runs before each test
  test.beforeEach(async ({ page }) => {
    console.log('Setting up test...');
    await page.goto('/');
  });

  // Runs after each test
  test.afterEach(async ({ page }, testInfo) => {
    console.log(`Test "${testInfo.title}" finished`);
    
    // Take screenshot on failure
    if (testInfo.status !== 'passed') {
      await page.screenshot({ 
        path: `screenshots/failure-${testInfo.title}.png` 
      });
    }
  });

  test('example test 1', async ({ page }) => {
    await expect(page).toHaveURL('/');
  });

  test('example test 2', async ({ page }) => {
    await expect(page).toHaveURL('/');
  });
});

// ========================================
// 2. API TESTING
// ========================================

test.describe('API Testing', () => {
  
  test('should make GET request', async ({ request }) => {
    const response = await request.get('https://api.example.com/users');
    
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    
    const data = await response.json();
    expect(Array.isArray(data)).toBeTruthy();
  });

  test('should make POST request', async ({ request }) => {
    const response = await request.post('https://api.example.com/users', {
      data: {
        name: 'John Doe',
        email: 'john@example.com'
      }
    });
    
    expect(response.status()).toBe(201);
    
    const user = await response.json();
    expect(user.name).toBe('John Doe');
    expect(user.email).toBe('john@example.com');
  });

  test('should make authenticated request', async ({ request }) => {
    const response = await request.get('https://api.example.com/profile', {
      headers: {
        'Authorization': 'Bearer token123'
      }
    });
    
    expect(response.ok()).toBeTruthy();
  });

  test('should validate response schema', async ({ request }) => {
    const response = await request.get('https://api.example.com/users/1');
    const user = await response.json();
    
    // Schema validation
    expect(user).toHaveProperty('id');
    expect(user).toHaveProperty('name');
    expect(user).toHaveProperty('email');
    expect(typeof user.id).toBe('number');
    expect(typeof user.name).toBe('string');
    expect(typeof user.email).toBe('string');
  });
});

// API helper class
class APIHelper {
  constructor(private request: APIRequestContext) {}

  async getUser(id: number) {
    const response = await this.request.get(`/api/users/${id}`);
    expect(response.ok()).toBeTruthy();
    return await response.json();
  }

  async createUser(data: { name: string; email: string }) {
    const response = await this.request.post('/api/users', { data });
    expect(response.status()).toBe(201);
    return await response.json();
  }

  async updateUser(id: number, data: Partial<{ name: string; email: string }>) {
    const response = await this.request.patch(`/api/users/${id}`, { data });
    expect(response.ok()).toBeTruthy();
    return await response.json();
  }

  async deleteUser(id: number) {
    const response = await this.request.delete(`/api/users/${id}`);
    expect(response.status()).toBe(204);
  }
}

// ========================================
// 3. NETWORK INTERCEPTION
// ========================================

test.describe('Network Interception', () => {
  
  test('should wait for API response', async ({ page }) => {
    // Wait for specific API call
    const responsePromise = page.waitForResponse('**/api/users');
    
    await page.goto('/users');
    
    const response = await responsePromise;
    expect(response.status()).toBe(200);
    
    const data = await response.json();
    expect(Array.isArray(data)).toBeTruthy();
  });

  test('should intercept and modify request', async ({ page }) => {
    // Intercept and modify request
    await page.route('**/api/users', async (route) => {
      const request = route.request();
      
      await route.continue({
        headers: {
          ...request.headers(),
          'X-Custom-Header': 'custom-value'
        }
      });
    });

    await page.goto('/users');
  });

  test('should mock API response', async ({ page }) => {
    // Mock API response
    await page.route('**/api/users', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          { id: 1, name: 'John Doe', email: 'john@example.com' },
          { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
        ])
      });
    });

    await page.goto('/users');
    
    const userList = page.locator('.user-list .user-item');
    await expect(userList).toHaveCount(2);
  });

  test('should abort requests', async ({ page }) => {
    // Block images and stylesheets for faster tests
    await page.route('**/*.{png,jpg,jpeg,svg,css}', route => route.abort());

    await page.goto('/');
  });

  test('should handle multiple routes', async ({ page }) => {
    // Mock users endpoint
    await page.route('**/api/users', route => {
      route.fulfill({
        status: 200,
        body: JSON.stringify([{ id: 1, name: 'John' }])
      });
    });

    // Mock products endpoint
    await page.route('**/api/products', route => {
      route.fulfill({
        status: 200,
        body: JSON.stringify([{ id: 1, name: 'Product 1' }])
      });
    });

    await page.goto('/dashboard');
  });

  test('should track network requests', async ({ page }) => {
    const requests: string[] = [];
    
    page.on('request', request => {
      requests.push(request.url());
    });

    page.on('response', response => {
      console.log(`${response.status()} ${response.url()}`);
    });

    await page.goto('/');
    
    expect(requests.length).toBeGreaterThan(0);
  });
});

// ========================================
// 4. AUTHENTICATION PATTERNS
// ========================================

// Authentication state storage
test.describe('Authentication', () => {
  
  test('should save authentication state', async ({ page, context }) => {
    await page.goto('/login');
    await page.fill('input[name="username"]', 'testuser');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    
    await page.waitForURL('/dashboard');
    
    // Save authentication state
    await context.storageState({ path: 'auth.json' });
  });

  test('should load authentication state', async ({ page }) => {
    // In playwright.config.ts:
    // use: { storageState: 'auth.json' }
    
    await page.goto('/dashboard');
    await expect(page).toHaveURL('/dashboard');
  });
});

// Global setup for authentication
// In global-setup.ts:
/*
import { chromium, FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig) {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  await page.goto('https://example.com/login');
  await page.fill('input[name="username"]', 'testuser');
  await page.fill('input[name="password"]', 'password123');
  await page.click('button[type="submit"]');
  await page.waitForURL('**/dashboard');
  
  await page.context().storageState({ path: 'auth.json' });
  await browser.close();
}

export default globalSetup;
*/

// ========================================
// 5. PARALLEL EXECUTION AND SHARDING
// ========================================

test.describe('Parallel Execution', () => {
  
  // Run tests in parallel (default in Playwright)
  test.describe.configure({ mode: 'parallel' });

  test('test 1', async ({ page }) => {
    await page.goto('/page1');
  });

  test('test 2', async ({ page }) => {
    await page.goto('/page2');
  });

  test('test 3', async ({ page }) => {
    await page.goto('/page3');
  });
});

test.describe('Serial Execution', () => {
  
  // Run tests serially
  test.describe.configure({ mode: 'serial' });

  test('test 1 - must run first', async ({ page }) => {
    await page.goto('/setup');
  });

  test('test 2 - depends on test 1', async ({ page }) => {
    await page.goto('/verify');
  });
});

// Test dependencies with test.step
test('multi-step test with dependencies', async ({ page }) => {
  
  await test.step('Login', async () => {
    await page.goto('/login');
    await page.fill('input[name="username"]', 'testuser');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
  });

  await test.step('Navigate to products', async () => {
    await page.click('a[href="/products"]');
    await expect(page).toHaveURL('/products');
  });

  await test.step('Add product to cart', async () => {
    await page.click('.product-card:first-child .add-to-cart');
    await expect(page.locator('.cart-count')).toHaveText('1');
  });
});

// ========================================
// 6. TEST DATA MANAGEMENT
// ========================================

// Test data types
interface UserData {
  username: string;
  email: string;
  password: string;
}

interface ProductData {
  name: string;
  price: number;
  category: string;
}

// Test data factory
class TestDataFactory {
  static createUser(overrides?: Partial<UserData>): UserData {
    return {
      username: `user_${Date.now()}`,
      email: `user_${Date.now()}@example.com`,
      password: 'Password123!',
      ...overrides
    };
  }

  static createProduct(overrides?: Partial<ProductData>): ProductData {
    return {
      name: `Product ${Date.now()}`,
      price: Math.floor(Math.random() * 1000),
      category: 'Electronics',
      ...overrides
    };
  }

  static createUsers(count: number): UserData[] {
    return Array.from({ length: count }, () => this.createUser());
  }
}

// Test data from JSON file
import * as testData from './test-data.json';

test.describe('Data-Driven Tests', () => {
  
  test('should use test data factory', async ({ page }) => {
    const user = TestDataFactory.createUser({
      username: 'john_doe'
    });

    await page.goto('/register');
    await page.fill('input[name="username"]', user.username);
    await page.fill('input[name="email"]', user.email);
    await page.fill('input[name="password"]', user.password);
    await page.click('button[type="submit"]');
  });

  // Parameterized tests
  const users = [
    { username: 'user1', email: 'user1@example.com' },
    { username: 'user2', email: 'user2@example.com' },
    { username: 'user3', email: 'user3@example.com' }
  ];

  for (const user of users) {
    test(`should register user ${user.username}`, async ({ page }) => {
      await page.goto('/register');
      await page.fill('input[name="username"]', user.username);
      await page.fill('input[name="email"]', user.email);
      await page.click('button[type="submit"]');
    });
  }
});

// Database helper for test data
class DatabaseHelper {
  async createUser(data: UserData): Promise<number> {
    // Insert user into database
    return 1; // Return user ID
  }

  async deleteUser(id: number): Promise<void> {
    // Delete user from database
  }

  async cleanupTestData(): Promise<void> {
    // Delete all test data
  }
}

// ========================================
// 7. VISUAL REGRESSION TESTING
// ========================================

test.describe('Visual Regression', () => {
  
  test('should match screenshot', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveScreenshot('homepage.png');
  });

  test('should match element screenshot', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero')).toHaveScreenshot('hero-section.png');
  });

  test('should match with threshold', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveScreenshot('homepage.png', {
      maxDiffPixels: 100 // Allow 100 pixels difference
    });
  });

  test('should mask dynamic content', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveScreenshot('homepage.png', {
      mask: [page.locator('.dynamic-timestamp')]
    });
  });
});

// ========================================
// INTERVIEW QUESTIONS
// ========================================

/*
Q1: What are fixtures in Playwright?
A: Reusable test setup that provides initialized objects to tests.
   Built-in: page, context, browser, request
   Custom: can extend test with custom fixtures

Q2: How to handle authentication in Playwright?
A:
- Save storage state after login
- Reuse storage state in tests
- Use global setup
- Use custom fixtures for authenticated pages

Q3: What's the difference between route.abort() and route.fulfill()?
A:
- route.abort(): Block request completely
- route.fulfill(): Mock response with custom data

Q4: How does Playwright handle parallel execution?
A:
- Tests run in parallel by default
- Each test gets isolated browser context
- Use test.describe.configure() to control parallelism
- Use --workers flag to control worker count

Q5: What is test.step()?
A: Groups operations into named steps for better reporting.
   Shows step-by-step progress in test reports.

Q6: How to share data between tests?
A:
- Use fixtures
- Use test.describe-level variables
- Use external data sources (files, database)
- Storage state for authentication

Q7: What's the difference between beforeAll and beforeEach?
A:
- beforeAll: Runs once before all tests
- beforeEach: Runs before each test
*/

// ========================================
// EXERCISES
// ========================================

/*
Exercise 1: Create custom fixtures for:
- Database connection
- Test user with specific role
- API client with authentication

Exercise 2: Implement network mocking for:
- Slow network simulation
- Failed requests
- Pagination responses

Exercise 3: Create test data management system with:
- Factory for different entity types
- Cleanup after tests
- Database seeding

Exercise 4: Implement visual regression tests for:
- Homepage
- Login page
- Product listing
- Mobile viewport

Exercise 5: Create parameterized tests for:
- Different user roles
- Different browsers
- Different viewport sizes
*/

export { CustomFixtures, APIHelper, TestDataFactory, DatabaseHelper };

