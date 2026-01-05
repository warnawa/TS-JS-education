/**
 * Module 4: Design Patterns - Test Automation Patterns
 * 
 * Специфічні патерни для автоматизації тестування
 * 
 * Topics covered:
 * - Controller/Service Pattern
 * - Factory Pattern
 * - Builder Pattern
 * - Fixture Pattern
 * - Setup/Teardown Pattern
 * - Data-Driven Testing
 * - Helper/Utility Pattern
 */

import { Page, APIRequestContext } from '@playwright/test';

// ========================================
// 1. CONTROLLER/SERVICE PATTERN
// ========================================
// Інкапсуляція API взаємодії в окремі контролери

/**
 * Приклад з Yachtway проекту
 */

// Base API Client
class ApiClient {
  constructor(
    protected baseUrl: string,
    protected requestContext?: APIRequestContext
  ) {}

  protected async request<T>(
    endpoint: string,
    options?: any
  ): Promise<{ statusCode: number; body: T }> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers
      }
    });

    return {
      statusCode: response.status,
      body: await response.json()
    };
  }
}

// Auth Controller
class AuthController extends ApiClient {
  async signIn(email: string, password: string) {
    const response = await this.request<any>('/auth/signin', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });

    return {
      ...response,
      token: response.body.tokens?.access
    };
  }

  async signUp(userData: any) {
    return await this.request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
  }

  async signOut(token: string) {
    return await this.request('/auth/signout', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  }

  async refreshToken(refreshToken: string) {
    return await this.request('/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ refreshToken })
    });
  }
}

// Listing Controller
class ListingController extends ApiClient {
  async create(listingData: any, token: string) {
    return await this.request('/listings', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(listingData)
    });
  }

  async getAll() {
    return await this.request<any[]>('/listings', {
      method: 'GET'
    });
  }

  async getById(id: string) {
    return await this.request(`/listings/${id}`, {
      method: 'GET'
    });
  }

  async update(id: string, data: any, token: string) {
    return await this.request(`/listings/${id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });
  }

  async delete(id: string, token: string) {
    return await this.request(`/listings/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  }
}

// User Controller
class UserController extends ApiClient {
  async getProfile(token: string) {
    return await this.request('/users/profile', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  }

  async updateProfile(data: any, token: string) {
    return await this.request('/users/profile', {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });
  }
}

// Usage
async function testWithControllers() {
  const baseUrl = 'https://api.example.com';
  
  const authController = new AuthController(baseUrl);
  const listingController = new ListingController(baseUrl);
  const userController = new UserController(baseUrl);

  // Login
  const { token } = await authController.signIn('user@example.com', 'password123');

  // Create listing
  await listingController.create({
    title: 'Yacht for sale',
    price: 100000
  }, token!);

  // Get profile
  const profile = await userController.getProfile(token!);
}

// ========================================
// 2. FACTORY PATTERN
// ========================================
// Створення тестових даних

/**
 * Test Data Factory
 */
class TestDataFactory {
  // Generate random email
  static generateEmail(): string {
    return `user_${Date.now()}_${Math.random().toString(36).substring(7)}@example.com`;
  }

  // Generate random phone
  static generatePhone(): string {
    return `+1${Math.floor(Math.random() * 9000000000) + 1000000000}`;
  }

  // Generate user data
  static createUser(overrides: Partial<any> = {}): any {
    return {
      name: 'Test User',
      email: this.generateEmail(),
      password: 'Password123!',
      phone: this.generatePhone(),
      ...overrides
    };
  }

  // Generate listing data
  static createListing(overrides: Partial<any> = {}): any {
    return {
      title: `Yacht ${Date.now()}`,
      description: 'Beautiful yacht for sale',
      price: Math.floor(Math.random() * 1000000) + 50000,
      year: 2020,
      length: 45,
      ...overrides
    };
  }

  // Generate product data
  static createProduct(overrides: Partial<any> = {}): any {
    return {
      name: `Product ${Date.now()}`,
      sku: `SKU-${Math.random().toString(36).substring(7)}`,
      price: Math.floor(Math.random() * 1000) + 10,
      quantity: Math.floor(Math.random() * 100) + 1,
      ...overrides
    };
  }
}

// Usage
const user1 = TestDataFactory.createUser();
const user2 = TestDataFactory.createUser({ name: 'John Doe' });
const listing = TestDataFactory.createListing({ price: 150000 });

/**
 * Приклад з Pecode проекту - Data Generators
 */
interface PaletteData {
  name: string;
  description: string;
  owner_id: number;
}

function generatePaletteDataModel(overrides: Partial<PaletteData> = {}): PaletteData {
  return {
    name: `Palette_${Date.now()}`,
    description: 'Test palette',
    owner_id: 1,
    ...overrides
  };
}

interface DeviceData {
  serial: string;
  palette_id: number;
  owner_id: number;
}

function generateDeviceDataModel(overrides: Partial<DeviceData> = {}): DeviceData {
  return {
    serial: `SN-${Date.now()}`,
    palette_id: 1,
    owner_id: 1,
    ...overrides
  };
}

// ========================================
// 3. BUILDER PATTERN
// ========================================
// Поступове створення складних об'єктів

/**
 * User Builder
 */
class UserBuilder {
  private user: any = {};

  setName(name: string): this {
    this.user.name = name;
    return this;
  }

  setEmail(email: string): this {
    this.user.email = email;
    return this;
  }

  setPassword(password: string): this {
    this.user.password = password;
    return this;
  }

  setRole(role: string): this {
    this.user.role = role;
    return this;
  }

  setActive(active: boolean): this {
    this.user.active = active;
    return this;
  }

  build(): any {
    // Validation
    if (!this.user.email || !this.user.password) {
      throw new Error('Email and password are required');
    }

    return {
      name: this.user.name || 'Test User',
      email: this.user.email,
      password: this.user.password,
      role: this.user.role || 'user',
      active: this.user.active ?? true
    };
  }
}

// Usage
const user = new UserBuilder()
  .setName('John Doe')
  .setEmail('john@example.com')
  .setPassword('password123')
  .setRole('admin')
  .setActive(true)
  .build();

/**
 * HTTP Request Builder
 */
class RequestBuilder {
  private method: string = 'GET';
  private url: string = '';
  private headers: Record<string, string> = {};
  private body?: any;
  private params: Record<string, string> = {};

  setMethod(method: string): this {
    this.method = method;
    return this;
  }

  setUrl(url: string): this {
    this.url = url;
    return this;
  }

  addHeader(key: string, value: string): this {
    this.headers[key] = value;
    return this;
  }

  setBody(body: any): this {
    this.body = body;
    return this;
  }

  addParam(key: string, value: string): this {
    this.params[key] = value;
    return this;
  }

  setBearerToken(token: string): this {
    this.headers['Authorization'] = `Bearer ${token}`;
    return this;
  }

  async execute() {
    const urlWithParams = new URL(this.url);
    Object.entries(this.params).forEach(([key, value]) => {
      urlWithParams.searchParams.append(key, value);
    });

    const options: any = {
      method: this.method,
      headers: this.headers
    };

    if (this.body) {
      options.body = JSON.stringify(this.body);
      options.headers['Content-Type'] = 'application/json';
    }

    const response = await fetch(urlWithParams.toString(), options);
    return {
      status: response.status,
      body: await response.json()
    };
  }
}

// Usage
const response = await new RequestBuilder()
  .setMethod('POST')
  .setUrl('https://api.example.com/users')
  .setBearerToken('token123')
  .setBody({ name: 'John', email: 'john@example.com' })
  .execute();

// ========================================
// 4. FIXTURE PATTERN
// ========================================
// Підготовка та очищення тестового середовища

/**
 * Приклад з Playwright Test Fixtures
 */

// Base fixture type
type BaseFixtures = {
  page: Page;
};

// Extended fixture type
type AuthenticatedFixtures = BaseFixtures & {
  authenticatedPage: Page;
  authToken: string;
};

// Custom fixture implementation concept
class FixtureManager {
  private cleanupFunctions: (() => Promise<void>)[] = [];

  async setup(): Promise<void> {
    // Setup code
  }

  async use<T>(setupFn: () => Promise<T>): Promise<T> {
    const resource = await setupFn();
    return resource;
  }

  async teardown(): Promise<void> {
    // Execute cleanup in reverse order
    for (const cleanup of this.cleanupFunctions.reverse()) {
      await cleanup();
    }
  }

  addCleanup(cleanupFn: () => Promise<void>): void {
    this.cleanupFunctions.push(cleanupFn);
  }
}

/**
 * Tracking Fixture - приклад з Pecode
 */
class TrackingFixture {
  private trackedEntities: Map<string, string[]> = new Map();

  trackEntity(type: string, id: string): void {
    if (!this.trackedEntities.has(type)) {
      this.trackedEntities.set(type, []);
    }
    this.trackedEntities.get(type)!.push(id);
  }

  async cleanup(apiClient: any): Promise<void> {
    // Clean in reverse order
    for (const [type, ids] of this.trackedEntities) {
      for (const id of ids.reverse()) {
        await this.deleteEntity(type, id, apiClient);
      }
    }
    this.trackedEntities.clear();
  }

  private async deleteEntity(type: string, id: string, apiClient: any): Promise<void> {
    try {
      console.log(`Cleaning up ${type} with id ${id}`);
      await apiClient.delete(`/api/${type}/${id}`);
    } catch (error) {
      console.error(`Failed to delete ${type} ${id}:`, error);
    }
  }
}

// Usage in test
async function testWithTracking() {
  const tracking = new TrackingFixture();
  const apiClient = new ApiClient('https://api.example.com');

  try {
    // Create entities and track them
    const userId = '123';
    tracking.trackEntity('user', userId);

    const productId = '456';
    tracking.trackEntity('product', productId);

    // Test logic here

  } finally {
    // Cleanup tracked entities
    await tracking.cleanup(apiClient);
  }
}

// ========================================
// 5. SETUP/TEARDOWN PATTERN
// ========================================

/**
 * Test lifecycle management
 */
class TestLifecycle {
  private setupSteps: (() => Promise<void>)[] = [];
  private teardownSteps: (() => Promise<void>)[] = [];

  addSetup(step: () => Promise<void>): void {
    this.setupSteps.push(step);
  }

  addTeardown(step: () => Promise<void>): void {
    this.teardownSteps.push(step);
  }

  async runSetup(): Promise<void> {
    for (const step of this.setupSteps) {
      await step();
    }
  }

  async runTeardown(): Promise<void> {
    // Run teardown in reverse order
    for (const step of this.teardownSteps.reverse()) {
      try {
        await step();
      } catch (error) {
        console.error('Teardown step failed:', error);
      }
    }
  }
}

// Usage
async function testWithLifecycle() {
  const lifecycle = new TestLifecycle();

  // Setup
  lifecycle.addSetup(async () => {
    console.log('Creating test database');
  });

  lifecycle.addSetup(async () => {
    console.log('Seeding test data');
  });

  // Teardown
  lifecycle.addTeardown(async () => {
    console.log('Cleaning test data');
  });

  lifecycle.addTeardown(async () => {
    console.log('Dropping test database');
  });

  try {
    await lifecycle.runSetup();
    // Test logic
  } finally {
    await lifecycle.runTeardown();
  }
}

// ========================================
// 6. DATA-DRIVEN TESTING
// ========================================

/**
 * Test with multiple data sets
 */
interface TestCase {
  description: string;
  input: any;
  expected: any;
}

// Test cases
const loginTestCases: TestCase[] = [
  {
    description: 'Valid credentials',
    input: { email: 'user@example.com', password: 'password123' },
    expected: { success: true }
  },
  {
    description: 'Invalid email',
    input: { email: 'invalid', password: 'password123' },
    expected: { success: false, error: 'Invalid email' }
  },
  {
    description: 'Wrong password',
    input: { email: 'user@example.com', password: 'wrong' },
    expected: { success: false, error: 'Invalid credentials' }
  },
  {
    description: 'Empty email',
    input: { email: '', password: 'password123' },
    expected: { success: false, error: 'Email is required' }
  }
];

// Data-driven test execution
async function runDataDrivenTests() {
  for (const testCase of loginTestCases) {
    console.log(`Testing: ${testCase.description}`);
    
    // Run test with this data
    const result = await performLogin(testCase.input);
    
    // Validate result
    if (JSON.stringify(result) !== JSON.stringify(testCase.expected)) {
      console.error(`Test failed: ${testCase.description}`);
    } else {
      console.log(`Test passed: ${testCase.description}`);
    }
  }
}

async function performLogin(input: any) {
  // Login logic
  return { success: true };
}

/**
 * Parametrized tests - приклад з Yachtway
 */
interface UserRole {
  role: string;
  email: string;
  password: string;
}

const userRoles: UserRole[] = [
  { role: 'Shipyard', email: 'shipyard@example.com', password: 'pass123' },
  { role: 'Dealer', email: 'dealer@example.com', password: 'pass123' },
  { role: 'Broker', email: 'broker@example.com', password: 'pass123' },
  { role: 'Customer', email: 'customer@example.com', password: 'pass123' }
];

// Test for each role
for (const user of userRoles) {
  console.log(`Testing login as ${user.role}`);
  // Test logic
}

// ========================================
// 7. HELPER/UTILITY PATTERN
// ========================================

/**
 * Common utility functions
 */
class TestHelpers {
  // Wait helper
  static async sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Random data
  static randomString(length: number = 10): string {
    return Math.random().toString(36).substring(2, 2 + length);
  }

  static randomNumber(min: number = 0, max: number = 100): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // Date helpers
  static getRandomDate(start: Date = new Date(2020, 0, 1), end: Date = new Date()): Date {
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  }

  static formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  // Validation helpers
  static isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  static isValidPhone(phone: string): boolean {
    return /^\+?[1-9]\d{1,14}$/.test(phone);
  }

  // Retry helper
  static async retry<T>(
    fn: () => Promise<T>,
    maxAttempts: number = 3,
    delay: number = 1000
  ): Promise<T> {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await fn();
      } catch (error) {
        if (attempt === maxAttempts) {
          throw error;
        }
        console.log(`Attempt ${attempt} failed, retrying...`);
        await this.sleep(delay * attempt);
      }
    }
    throw new Error('Should not reach here');
  }

  // Screenshot helper
  static async takeScreenshot(page: Page, name: string): Promise<void> {
    const timestamp = Date.now();
    await page.screenshot({
      path: `screenshots/${name}_${timestamp}.png`,
      fullPage: true
    });
  }

  // Environment helpers
  static getEnv(key: string, defaultValue?: string): string {
    return process.env[key] || defaultValue || '';
  }

  static isCI(): boolean {
    return process.env.CI === 'true';
  }
}

// ========================================
// 8. SINGLETON PATTERN
// ========================================

/**
 * Single instance of configuration
 */
class Config {
  private static instance: Config;
  private config: Map<string, any> = new Map();

  private constructor() {
    this.loadConfig();
  }

  static getInstance(): Config {
    if (!Config.instance) {
      Config.instance = new Config();
    }
    return Config.instance;
  }

  private loadConfig(): void {
    this.config.set('baseUrl', process.env.BASE_URL || 'http://localhost:3000');
    this.config.set('apiUrl', process.env.API_URL || 'http://localhost:4000');
    this.config.set('timeout', parseInt(process.env.TIMEOUT || '30000'));
  }

  get(key: string): any {
    return this.config.get(key);
  }

  set(key: string, value: any): void {
    this.config.set(key, value);
  }
}

// Usage
const config = Config.getInstance();
const baseUrl = config.get('baseUrl');

// ========================================
// INTERVIEW QUESTIONS
// ========================================

/*
Q1: Що таке Controller Pattern?
A: Патерн для інкапсуляції API взаємодії в окремі класи.
   Кожен контролер відповідає за специфічну область API.

Q2: Навіщо використовувати Factory Pattern?
A:
- Централізоване створення тестових даних
- Консистентність даних
- Легко змінювати дані
- Уникнення дублювання

Q3: В чому різниця між Factory і Builder?
A:
- Factory: Створює об'єкт за один виклик
- Builder: Поступове створення об'єкта через ланцюжок методів

Q4: Що таке Fixture Pattern?
A: Патерн для підготовки та очищення тестового середовища.
   Setup перед тестом, teardown після тесту.

Q5: Що таке Data-Driven Testing?
A: Підхід, де один тест виконується з різними наборами даних.
   Дозволяє покрити багато сценаріїв одним тестом.

Q6: Навіщо використовувати Singleton для Config?
A: 
- Одна точка доступу до конфігурації
- Уникнення множинних завантажень
- Централізоване управління налаштуваннями

Q7: Які переваги Setup/Teardown Pattern?
A:
- Ізоляція тестів
- Автоматичне очищення
- Консистентне середовище
- Уникнення side effects
*/

console.log('\n✅ Module 4.3 - Test Automation Patterns completed!');

export {};

