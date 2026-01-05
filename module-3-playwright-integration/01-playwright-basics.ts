/**
 * Module 3: Playwright Integration - Basics
 * 
 * Topics covered:
 * - Playwright setup with TypeScript
 * - Browser context and pages
 * - Locators and selectors
 * - Basic interactions
 * - Assertions
 * - Page Object Model
 */

import { test, expect, Page, Browser, BrowserContext } from '@playwright/test';

// ========================================
// 1. BASIC TEST STRUCTURE
// ========================================

test.describe('Basic Playwright Tests', () => {
  
  test('should navigate to a page', async ({ page }) => {
    await page.goto('https://example.com');
    await expect(page).toHaveTitle(/Example Domain/);
  });

  test('should interact with elements', async ({ page }) => {
    await page.goto('https://example.com');
    
    // Click on element
    await page.click('a');
    
    // Fill input
    await page.fill('input[type="text"]', 'Hello World');
    
    // Press key
    await page.press('input', 'Enter');
  });

  test('should use auto-waiting', async ({ page }) => {
    await page.goto('https://example.com');
    
    // Playwright waits for element automatically
    await page.click('button'); // Waits until clickable
    await page.fill('input', 'text'); // Waits until editable
  });
});

// ========================================
// 2. LOCATOR STRATEGIES
// ========================================

test.describe('Locator Strategies', () => {
  
  test('should use different locators', async ({ page }) => {
    await page.goto('https://example.com');

    // By role (recommended)
    await page.getByRole('button', { name: 'Submit' }).click();
    await page.getByRole('textbox', { name: 'Email' }).fill('test@example.com');
    await page.getByRole('link', { name: 'Learn more' }).click();

    // By label
    await page.getByLabel('Username').fill('john_doe');
    await page.getByLabel('Password').fill('secret123');

    // By placeholder
    await page.getByPlaceholder('Enter your email').fill('test@example.com');

    // By text
    await page.getByText('Welcome back').click();
    await page.getByText(/Welcome.*/i).click(); // Regex

    // By test ID
    await page.getByTestId('submit-button').click();

    // CSS selector
    await page.locator('button.primary').click();
    await page.locator('#login-form input[name="email"]').fill('test@example.com');

    // XPath
    await page.locator('xpath=//button[contains(text(), "Submit")]').click();

    // Chaining locators
    const form = page.locator('#login-form');
    await form.locator('input[name="email"]').fill('test@example.com');
    await form.locator('button[type="submit"]').click();
  });

  test('should filter and narrow locators', async ({ page }) => {
    await page.goto('https://example.com');

    // Filter by text
    await page.getByRole('button').filter({ hasText: 'Submit' }).click();

    // Filter by not having text
    await page.getByRole('button').filter({ hasNotText: 'Cancel' }).click();

    // Get by nth element
    await page.getByRole('listitem').nth(2).click();
    await page.getByRole('listitem').first().click();
    await page.getByRole('listitem').last().click();

    // Count elements
    const count = await page.getByRole('listitem').count();
    expect(count).toBeGreaterThan(0);
  });
});

// ========================================
// 3. BASIC INTERACTIONS
// ========================================

test.describe('Element Interactions', () => {
  
  test('should perform various interactions', async ({ page }) => {
    await page.goto('https://example.com');

    // Click
    await page.click('button');
    await page.dblclick('button'); // Double click
    await page.click('button', { button: 'right' }); // Right click

    // Type
    await page.type('input', 'Hello World', { delay: 100 }); // With delay
    await page.fill('input', 'Instant fill'); // Without typing animation

    // Clear input
    await page.fill('input', '');

    // Check/uncheck
    await page.check('input[type="checkbox"]');
    await page.uncheck('input[type="checkbox"]');

    // Select option
    await page.selectOption('select', 'option-value');
    await page.selectOption('select', { label: 'Option Label' });
    await page.selectOption('select', { index: 2 });

    // Upload file
    await page.setInputFiles('input[type="file"]', 'path/to/file.txt');
    await page.setInputFiles('input[type="file"]', [
      'file1.txt',
      'file2.txt'
    ]); // Multiple files

    // Hover
    await page.hover('button');

    // Focus
    await page.focus('input');

    // Drag and drop
    await page.dragAndDrop('#source', '#target');
  });

  test('should handle keyboard and mouse', async ({ page }) => {
    await page.goto('https://example.com');

    // Keyboard
    await page.keyboard.press('Enter');
    await page.keyboard.press('Control+A');
    await page.keyboard.type('Hello World');
    await page.keyboard.down('Shift');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.up('Shift');

    // Mouse
    await page.mouse.move(100, 200);
    await page.mouse.click(100, 200);
    await page.mouse.dblclick(100, 200);
    await page.mouse.down();
    await page.mouse.up();
  });
});

// ========================================
// 4. ASSERTIONS
// ========================================

test.describe('Assertions', () => {
  
  test('should use various assertions', async ({ page }) => {
    await page.goto('https://example.com');

    // Page assertions
    await expect(page).toHaveTitle('Example Domain');
    await expect(page).toHaveURL('https://example.com');
    await expect(page).toHaveURL(/example/);

    // Element visibility
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('.hidden')).toBeHidden();
    await expect(page.locator('.not-exists')).not.toBeVisible();

    // Element state
    await expect(page.locator('button')).toBeEnabled();
    await expect(page.locator('button')).toBeDisabled();
    await expect(page.locator('input[type="checkbox"]')).toBeChecked();
    await expect(page.locator('input')).toBeEditable();
    await expect(page.locator('input')).toBeFocused();

    // Text content
    await expect(page.locator('h1')).toHaveText('Example Domain');
    await expect(page.locator('h1')).toContainText('Example');
    await expect(page.locator('h1')).toHaveText(/Example.*/);

    // Attribute
    await expect(page.locator('a')).toHaveAttribute('href', '/about');
    await expect(page.locator('a')).toHaveAttribute('href', /about/);

    // CSS class
    await expect(page.locator('div')).toHaveClass('container');
    await expect(page.locator('div')).toHaveClass(/container/);

    // Count
    await expect(page.locator('li')).toHaveCount(5);

    // Value (for inputs)
    await expect(page.locator('input')).toHaveValue('test');
    await expect(page.locator('input')).toHaveValue(/test/);

    // CSS property
    await expect(page.locator('div')).toHaveCSS('color', 'rgb(255, 0, 0)');

    // Screenshot comparison
    await expect(page).toHaveScreenshot();
    await expect(page.locator('div')).toHaveScreenshot();
  });

  test('should use soft assertions', async ({ page }) => {
    await page.goto('https://example.com');

    // Soft assertions don't stop test execution
    await expect.soft(page.locator('h1')).toHaveText('Wrong Text');
    await expect.soft(page.locator('h2')).toBeVisible();
    
    // Test continues even if soft assertions fail
    console.log('Test continues...');
  });
});

// ========================================
// 5. PAGE OBJECT MODEL
// ========================================

// Base Page class
class BasePage {
  constructor(protected page: Page) {}

  async goto(url: string): Promise<void> {
    await this.page.goto(url);
  }

  async waitForLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }

  async screenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }
}

// Login Page
class LoginPage extends BasePage {
  // Locators as properties
  private readonly usernameInput = this.page.getByLabel('Username');
  private readonly passwordInput = this.page.getByLabel('Password');
  private readonly submitButton = this.page.getByRole('button', { name: 'Login' });
  private readonly errorMessage = this.page.locator('.error-message');

  async goto(): Promise<void> {
    await super.goto('/login');
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async getErrorMessage(): Promise<string> {
    return await this.errorMessage.textContent() || '';
  }

  async isErrorVisible(): Promise<boolean> {
    return await this.errorMessage.isVisible();
  }
}

// Dashboard Page
class DashboardPage extends BasePage {
  private readonly welcomeMessage = this.page.locator('.welcome');
  private readonly logoutButton = this.page.getByRole('button', { name: 'Logout' });
  private readonly userMenu = this.page.locator('.user-menu');

  async goto(): Promise<void> {
    await super.goto('/dashboard');
  }

  async getWelcomeMessage(): Promise<string> {
    return await this.welcomeMessage.textContent() || '';
  }

  async logout(): Promise<void> {
    await this.userMenu.click();
    await this.logoutButton.click();
  }

  async isLoggedIn(): Promise<boolean> {
    return await this.welcomeMessage.isVisible();
  }
}

// Usage in tests
test.describe('Page Object Model Tests', () => {
  
  test('should login using Page Object', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.login('john_doe', 'password123');
    
    await expect(page).toHaveURL(/dashboard/);
    const welcomeText = await dashboardPage.getWelcomeMessage();
    expect(welcomeText).toContain('Welcome');
  });

  test('should handle login error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('wrong_user', 'wrong_pass');
    
    const isErrorVisible = await loginPage.isErrorVisible();
    expect(isErrorVisible).toBe(true);
    
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toContain('Invalid credentials');
  });
});

// ========================================
// 6. ADVANCED PAGE OBJECT WITH COMPONENTS
// ========================================

// Component class
class NavigationComponent {
  constructor(private page: Page) {}

  private readonly homeLink = this.page.getByRole('link', { name: 'Home' });
  private readonly productsLink = this.page.getByRole('link', { name: 'Products' });
  private readonly aboutLink = this.page.getByRole('link', { name: 'About' });

  async navigateToHome(): Promise<void> {
    await this.homeLink.click();
  }

  async navigateToProducts(): Promise<void> {
    await this.productsLink.click();
  }

  async navigateToAbout(): Promise<void> {
    await this.aboutLink.click();
  }
}

class HeaderComponent {
  constructor(private page: Page) {}

  private readonly searchInput = this.page.getByPlaceholder('Search...');
  private readonly searchButton = this.page.getByRole('button', { name: 'Search' });
  private readonly cartIcon = this.page.locator('.cart-icon');

  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
    await this.searchButton.click();
  }

  async getCartItemCount(): Promise<number> {
    const text = await this.cartIcon.textContent();
    return parseInt(text || '0');
  }
}

// Page using components
class HomePage extends BasePage {
  readonly navigation: NavigationComponent;
  readonly header: HeaderComponent;

  constructor(page: Page) {
    super(page);
    this.navigation = new NavigationComponent(page);
    this.header = new HeaderComponent(page);
  }

  private readonly hero = this.page.locator('.hero-section');
  private readonly featuredProducts = this.page.locator('.featured-products');

  async goto(): Promise<void> {
    await super.goto('/');
  }

  async isHeroVisible(): Promise<boolean> {
    return await this.hero.isVisible();
  }

  async getFeaturedProductCount(): Promise<number> {
    return await this.featuredProducts.locator('.product-card').count();
  }
}

// ========================================
// INTERVIEW QUESTIONS
// ========================================

/*
Q1: What is Playwright?
A: Cross-browser automation library supporting Chromium, Firefox, and WebKit.
   Offers reliable, fast, and powerful end-to-end testing capabilities.

Q2: What's the difference between Playwright and Selenium?
A:
Playwright:
- Auto-waits for elements
- Intercepts network requests
- Multiple contexts in single browser
- Built-in TypeScript support
- Faster execution

Selenium:
- Manual waits needed
- Limited network control
- One session per browser
- Requires extra setup for TypeScript

Q3: What are Playwright's auto-waiting features?
A: Automatically waits for:
- Element to be visible
- Element to be enabled
- Element to be stable (not animating)
- Network to be idle

Q4: What is the Page Object Model?
A: Design pattern that encapsulates page structure and behavior into classes.
   Benefits: maintainability, reusability, readability.

Q5: What's the difference between click() and locator().click()?
A: 
- page.click(selector): Direct page method
- page.locator(selector).click(): Locator-based (recommended)
  Locators are lazy, more flexible, and support chaining.

Q6: How does Playwright handle iframes?
A: Use page.frameLocator() to access iframe content:
   await page.frameLocator('iframe').locator('button').click();
*/

// ========================================
// EXERCISES
// ========================================

/*
Exercise 1: Create a Page Object for a registration form with:
- Fields: username, email, password, confirm password
- Submit and cancel buttons
- Error message display

Exercise 2: Create a reusable component for a modal dialog with:
- Open/close methods
- Title and content getters
- Confirm/cancel actions

Exercise 3: Create a Page Object for a product list with:
- Search functionality
- Filter options
- Product card interactions
- Pagination

Exercise 4: Implement a base test class with:
- Common setup/teardown
- Screenshot on failure
- Login helper method
*/

export { BasePage, LoginPage, DashboardPage, HomePage, NavigationComponent };

