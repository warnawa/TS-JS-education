/**
 * Module 4: Design Patterns - Page Object Model (POM)
 * 
 * Page Object Model - патерн проектування для автоматизації тестування,
 * який інкапсулює елементи та дії сторінки в окремий клас.
 * 
 * Topics covered:
 * - Classic Page Object Model
 * - Page Factory pattern
 * - Component pattern
 * - Base Page pattern
 * - Приклади з реальних проектів
 */

import { Page, Locator, expect } from '@playwright/test';

// ========================================
// 1. ПРОБЛЕМА БЕЗ PAGE OBJECT MODEL
// ========================================

// ❌ BAD - тест містить всі селектори та логіку
async function badLoginTest(page: Page) {
  // Hardcoded selectors everywhere
  await page.goto('/login');
  await page.locator('input[name="email"]').fill('user@example.com');
  await page.locator('input[name="password"]').fill('password123');
  await page.locator('button[type="submit"]').click();
  await page.waitForSelector('.dashboard');
  
  const userName = await page.locator('.user-name').textContent();
  if (userName !== 'John Doe') {
    throw new Error('Login failed');
  }
}

// Проблеми:
// 1. Дублювання селекторів у кожному тесті
// 2. Важко підтримувати при зміні UI
// 3. Тести важко читати
// 4. Немає переісності

// ========================================
// 2. CLASSIC PAGE OBJECT MODEL
// ========================================

// ✅ GOOD - Page Object інкапсулює логіку сторінки
class LoginPage {
  readonly page: Page;
  
  // Locators as properties
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // Initialize locators
    this.emailInput = this.page.locator('input[name="email"]');
    this.passwordInput = this.page.locator('input[name="password"]');
    this.submitButton = this.page.locator('button[type="submit"]');
    this.errorMessage = this.page.locator('.error-message');
  }

  // Page actions
  async goto(): Promise<void> {
    await this.page.goto('/login');
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async clickSubmit(): Promise<void> {
    await this.submitButton.click();
  }

  async login(email: string, password: string): Promise<void> {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickSubmit();
  }

  async getErrorMessage(): Promise<string> {
    return await this.errorMessage.textContent() || '';
  }

  async waitForError(): Promise<void> {
    await this.errorMessage.waitFor({ state: 'visible' });
  }
}

// Використання в тесті
async function goodLoginTest(page: Page) {
  const loginPage = new LoginPage(page);
  
  await loginPage.goto();
  await loginPage.login('user@example.com', 'password123');
  
  // Очікування переходу
  await page.waitForURL('/dashboard');
}

// ========================================
// 3. ПРИКЛАД З РЕАЛЬНОГО ПРОЕКТУ (Yachtway)
// ========================================

/**
 * Real-world Login Page from Yachtway project
 */
class YachtwayLoginPage {
  readonly page: Page;
  
  // Locators
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly signUpLink: Locator;
  readonly googleSignInButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = this.page.locator('[name="email"]');
    this.passwordInput = this.page.locator('[name="password"]');
    this.submitButton = this.page.locator('button[type="submit"]');
    this.forgotPasswordLink = this.page.locator('a:has-text("Forgot Password")');
    this.signUpLink = this.page.locator('a:has-text("Sign Up")');
    this.googleSignInButton = this.page.locator('button:has-text("Google")');
  }

  async goto(): Promise<void> {
    await this.page.goto('/signin');
  }

  async fillCredentials(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  async login(email: string, password: string): Promise<void> {
    await this.goto();
    await this.fillCredentials(email, password);
    await this.submit();
  }

  async clickForgotPassword(): Promise<void> {
    await this.forgotPasswordLink.click();
  }

  async clickSignUp(): Promise<void> {
    await this.signUpLink.click();
  }

  async loginWithGoogle(): Promise<void> {
    await this.googleSignInButton.click();
  }
}

// ========================================
// 4. BASE PAGE PATTERN
// ========================================

// Базовий клас для всіх Page Objects
abstract class BasePage {
  constructor(protected page: Page) {}

  // Common methods for all pages
  async goto(url: string): Promise<void> {
    await this.page.goto(url);
  }

  async waitForLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  async getUrl(): Promise<string> {
    return this.page.url();
  }

  async screenshot(name: string): Promise<void> {
    await this.page.screenshot({ 
      path: `screenshots/${name}.png`,
      fullPage: true
    });
  }

  async refresh(): Promise<void> {
    await this.page.reload();
  }

  async waitForElement(selector: string): Promise<void> {
    await this.page.waitForSelector(selector);
  }

  async clickElement(selector: string): Promise<void> {
    await this.page.click(selector);
  }

  async fillInput(selector: string, value: string): Promise<void> {
    await this.page.fill(selector, value);
  }

  async getText(selector: string): Promise<string> {
    return await this.page.textContent(selector) || '';
  }
}

// Page extends Base Page
class DashboardPage extends BasePage {
  readonly welcomeMessage: Locator;
  readonly logoutButton: Locator;
  readonly userMenu: Locator;

  constructor(page: Page) {
    super(page);
    this.welcomeMessage = this.page.locator('.welcome-message');
    this.logoutButton = this.page.locator('button:has-text("Logout")');
    this.userMenu = this.page.locator('.user-menu');
  }

  async open(): Promise<void> {
    await this.goto('/dashboard');
    await this.waitForLoad();
  }

  async getWelcomeText(): Promise<string> {
    return await this.welcomeMessage.textContent() || '';
  }

  async logout(): Promise<void> {
    await this.userMenu.click();
    await this.logoutButton.click();
  }
}

// ========================================
// 5. COMPONENT PATTERN
// ========================================

// Переісні компоненти UI
class NavigationComponent {
  constructor(private page: Page) {}

  readonly homeLink = this.page.locator('a[href="/"]');
  readonly aboutLink = this.page.locator('a[href="/about"]');
  readonly productsLink = this.page.locator('a[href="/products"]');
  readonly contactLink = this.page.locator('a[href="/contact"]');
  readonly userMenu = this.page.locator('.user-menu');

  async navigateToHome(): Promise<void> {
    await this.homeLink.click();
  }

  async navigateToAbout(): Promise<void> {
    await this.aboutLink.click();
  }

  async navigateToProducts(): Promise<void> {
    await this.productsLink.click();
  }

  async navigateToContact(): Promise<void> {
    await this.contactLink.click();
  }

  async openUserMenu(): Promise<void> {
    await this.userMenu.click();
  }
}

class HeaderComponent {
  constructor(private page: Page) {}

  readonly logo = this.page.locator('.logo');
  readonly searchInput = this.page.locator('input[type="search"]');
  readonly searchButton = this.page.locator('button.search');
  readonly cartIcon = this.page.locator('.cart-icon');
  readonly cartCount = this.page.locator('.cart-count');

  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
    await this.searchButton.click();
  }

  async getCartItemCount(): Promise<number> {
    const text = await this.cartCount.textContent();
    return parseInt(text || '0');
  }

  async openCart(): Promise<void> {
    await this.cartIcon.click();
  }
}

// Page використовує компоненти
class HomePage extends BasePage {
  readonly navigation: NavigationComponent;
  readonly header: HeaderComponent;
  readonly hero: Locator;

  constructor(page: Page) {
    super(page);
    this.navigation = new NavigationComponent(page);
    this.header = new HeaderComponent(page);
    this.hero = page.locator('.hero-section');
  }

  async open(): Promise<void> {
    await this.goto('/');
  }

  async searchForProduct(query: string): Promise<void> {
    await this.header.search(query);
  }

  async navigateToProducts(): Promise<void> {
    await this.navigation.navigateToProducts();
  }
}

// ========================================
// 6. ПРИКЛАД З РЕАЛЬНОГО ПРОЕКТУ (Pecode)
// ========================================

/**
 * Real component from Pecode project
 */
class TableComponent {
  constructor(private page: Page) {}

  // Locators
  private get table() {
    return this.page.locator('.table.b-table');
  }

  private get rows() {
    return this.table.locator('tbody tr');
  }

  private get cells() {
    return this.table.locator('tbody td');
  }

  // Methods
  async getRowCount(): Promise<number> {
    return await this.rows.count();
  }

  async getCellText(row: number, column: number): Promise<string> {
    const cell = this.rows.nth(row).locator('td').nth(column);
    return await cell.textContent() || '';
  }

  async clickRow(index: number): Promise<void> {
    await this.rows.nth(index).click();
  }

  async expectTableLoadedWithRows(): Promise<void> {
    // Wait for first row
    await this.rows.first().waitFor({ state: 'visible' });
    
    // Verify has rows
    const count = await this.getRowCount();
    expect(count).toBeGreaterThan(0);
  }

  async isVisible(): Promise<boolean> {
    return await this.table.isVisible();
  }
}

/**
 * Page using Table Component
 */
class ManageDevicesPage extends BasePage {
  readonly table: TableComponent;

  constructor(page: Page) {
    super(page);
    this.table = new TableComponent(page);
  }

  async open(): Promise<void> {
    await this.goto('/owner/devices');
    await this.waitForLoad();
  }

  async getDeviceAtRow(index: number): Promise<string> {
    return await this.table.getCellText(index, 0);
  }
}

// ========================================
// 7. PAGE FACTORY PATTERN
// ========================================

/**
 * Factory для створення Page Objects
 */
class PageFactory {
  constructor(private page: Page) {}

  loginPage(): LoginPage {
    return new LoginPage(this.page);
  }

  dashboardPage(): DashboardPage {
    return new DashboardPage(this.page);
  }

  homePage(): HomePage {
    return new HomePage(this.page);
  }

  manageDevicesPage(): ManageDevicesPage {
    return new ManageDevicesPage(this.page);
  }
}

// Використання
async function testWithFactory(page: Page) {
  const pageFactory = new PageFactory(page);
  
  const loginPage = pageFactory.loginPage();
  await loginPage.login('user@example.com', 'password123');
  
  const dashboardPage = pageFactory.dashboardPage();
  await dashboardPage.open();
}

// ========================================
// 8. APPLICATION CLASS PATTERN
// ========================================

/**
 * Centralized application class
 * (використовується в Pecode проекті)
 */
class Application {
  readonly loginPage: LoginPage;
  readonly dashboardPage: DashboardPage;
  readonly manageDevicesPage: ManageDevicesPage;
  readonly navigation: NavigationComponent;
  readonly header: HeaderComponent;

  constructor(private page: Page) {
    this.loginPage = new LoginPage(page);
    this.dashboardPage = new DashboardPage(page);
    this.manageDevicesPage = new ManageDevicesPage(page);
    this.navigation = new NavigationComponent(page);
    this.header = new HeaderComponent(page);
  }

  // Utility methods
  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
  }

  async waitForLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }
}

// Використання
async function testWithApplication(page: Page) {
  const app = new Application(page);
  
  await app.loginPage.login('user@example.com', 'password123');
  await app.dashboardPage.open();
  await app.manageDevicesPage.open();
  await app.manageDevicesPage.table.expectTableLoadedWithRows();
}

// ========================================
// 9. ADVANCED PATTERNS
// ========================================

/**
 * Fluent API Pattern
 */
class FluentLoginPage {
  constructor(private page: Page) {}

  async goto(): Promise<this> {
    await this.page.goto('/login');
    return this;
  }

  async fillEmail(email: string): Promise<this> {
    await this.page.locator('[name="email"]').fill(email);
    return this;
  }

  async fillPassword(password: string): Promise<this> {
    await this.page.locator('[name="password"]').fill(password);
    return this;
  }

  async submit(): Promise<this> {
    await this.page.locator('button[type="submit"]').click();
    return this;
  }

  async expectErrorMessage(message: string): Promise<this> {
    const error = await this.page.locator('.error-message').textContent();
    expect(error).toContain(message);
    return this;
  }
}

// Fluent API usage
async function testFluentAPI(page: Page) {
  const loginPage = new FluentLoginPage(page);
  
  await loginPage
    .goto()
    .fillEmail('user@example.com')
    .fillPassword('wrong_password')
    .submit()
    .expectErrorMessage('Invalid credentials');
}

/**
 * Builder Pattern для Page Objects
 */
class PageBuilder {
  private components: any = {};

  withNavigation(page: Page): this {
    this.components.navigation = new NavigationComponent(page);
    return this;
  }

  withHeader(page: Page): this {
    this.components.header = new HeaderComponent(page);
    return this;
  }

  withTable(page: Page): this {
    this.components.table = new TableComponent(page);
    return this;
  }

  build(page: Page): any {
    return {
      page,
      ...this.components
    };
  }
}

// ========================================
// 10. BEST PRACTICES
// ========================================

/**
 * ✅ DO:
 * 1. One Page Object per page
 * 2. Keep locators as class properties
 * 3. Create small, reusable components
 * 4. Use descriptive method names
 * 5. Return types for methods (this, void, Promise)
 * 6. Group related methods
 * 7. Use base classes for common functionality
 * 8. Separate data from logic
 */

/**
 * ❌ DON'T:
 * 1. Put assertions in Page Objects (except waitFor)
 * 2. Create God objects (too many responsibilities)
 * 3. Hardcode test data
 * 4. Access page directly in tests
 * 5. Duplicate selectors
 * 6. Mix UI and API logic
 */

// ✅ GOOD Example
class GoodProductPage extends BasePage {
  readonly addToCartButton = this.page.locator('.add-to-cart');
  readonly productTitle = this.page.locator('h1.product-title');
  readonly productPrice = this.page.locator('.price');

  async open(productId: string): Promise<void> {
    await this.goto(`/products/${productId}`);
  }

  async getTitle(): Promise<string> {
    return await this.productTitle.textContent() || '';
  }

  async getPrice(): Promise<number> {
    const priceText = await this.productPrice.textContent() || '0';
    return parseFloat(priceText.replace('$', ''));
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }
}

// ❌ BAD Example
class BadProductPage {
  constructor(private page: Page) {}

  // ❌ Assertion in Page Object
  async verifyTitle(expected: string) {
    const title = await this.page.locator('h1').textContent();
    expect(title).toBe(expected); // Don't do this!
  }

  // ❌ Hardcoded data
  async fillForm() {
    await this.page.fill('#name', 'John Doe'); // Don't hardcode
    await this.page.fill('#email', 'john@example.com');
  }

  // ❌ Too much responsibility
  async completeCheckout() {
    await this.page.click('#cart');
    await this.page.fill('#address', '123 St');
    await this.page.fill('#card', '1234567890');
    await this.page.click('#submit');
    await this.page.waitForURL('/success');
    const message = await this.page.locator('.success').textContent();
    expect(message).toContain('Success'); // Assertion!
  }
}

// ========================================
// INTERVIEW QUESTIONS
// ========================================

/*
Q1: Що таке Page Object Model?
A: Патерн проектування, який інкапсулює елементи та дії сторінки
   в окремий клас для покращення підтримуваності тестів.

Q2: Які переваги POM?
A:
- Переісність коду
- Легше підтримувати
- Централізовані селектори
- Зменшення дублювання
- Кращачитабельність тестів
- Легше оновлювати при зміні UI

Q3: Що таке Page Factory?
A: Патерн для створення та управління Page Objects через
   централізований factory клас.

Q4: Чи повинні Page Objects містити assertions?
A: Ні! Page Objects повинні містити тільки дії та елементи.
   Assertions повинні бути в тестах.
   Виняток: waitFor методи.

Q5: Що таке Component Pattern?
A: Виділення переісних UI компонентів (header, navigation, modal)
   в окремі класи для використання в різних Page Objects.

Q6: Як організувати великі Page Objects?
A:
- Розділити на компоненти
- Використати Base Page
- Групувати related methods
- Використати helper methods
- Створити Application class

Q7: Як тестувати Page Objects?
A: Page Objects не тестуються окремо - вони тестуються через
   E2E тести, які їх використовують.
*/

console.log('\n✅ Module 4.2 - Page Object Model completed!');

export {};

