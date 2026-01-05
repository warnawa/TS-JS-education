# Interview Questions: TypeScript & Playwright

## TypeScript Questions

### Basic Level

#### Q1: What is TypeScript and why use it?
**Answer:**
TypeScript is a statically typed superset of JavaScript that compiles to plain JavaScript. 

**Benefits:**
- Type safety at compile time
- Better IDE support (autocomplete, refactoring)
- Catches errors early
- Improved code documentation
- Better maintainability
- Modern JavaScript features

**Example:**
```typescript
// TypeScript catches this error at compile time
function add(a: number, b: number): number {
  return a + b;
}

add(1, "2"); // Error: Argument of type 'string' is not assignable to parameter of type 'number'
```

---

#### Q2: What's the difference between `interface` and `type`?
**Answer:**

**Interface:**
- Can be extended
- Can be merged (declaration merging)
- Better for object shapes
- Better error messages

**Type:**
- More flexible (unions, intersections, mapped types)
- Cannot be merged
- Can represent primitives, unions, tuples

**Example:**
```typescript
// Interface - can be extended and merged
interface User {
  name: string;
}

interface User {
  age: number; // Declaration merging
}

// Type - more flexible
type ID = string | number;
type Point = [number, number];
type Admin = User & { role: string };
```

**When to use:**
- Use `interface` for public API, object shapes
- Use `type` for complex compositions, unions

---

#### Q3: Explain `any`, `unknown`, and `never` types
**Answer:**

**any:**
- Opts out of type checking
- Can do anything with it
- Dangerous, avoid when possible

**unknown:**
- Type-safe alternative to `any`
- Must check type before use
- Preferred over `any`

**never:**
- Represents values that never occur
- Used for functions that never return
- Used for exhaustiveness checking

**Example:**
```typescript
// any - no type checking
let value: any = "hello";
value.toUpperCase(); // OK
value = 42;
value.toFixed(); // OK

// unknown - requires type checking
let value2: unknown = "hello";
// value2.toUpperCase(); // Error
if (typeof value2 === "string") {
  value2.toUpperCase(); // OK
}

// never - function never returns
function throwError(message: string): never {
  throw new Error(message);
}

// Exhaustiveness checking
type Shape = "circle" | "square";
function getArea(shape: Shape) {
  switch (shape) {
    case "circle":
      return Math.PI;
    case "square":
      return 4;
    default:
      const _exhaustive: never = shape; // Error if new shape added
      return _exhaustive;
  }
}
```

---

### Intermediate Level

#### Q4: What are generics and why use them?
**Answer:**
Generics allow creating reusable components that work with multiple types while maintaining type safety.

**Benefits:**
- Type reusability
- Type safety
- Better IDE support
- Reduces code duplication

**Example:**
```typescript
// Without generics - need separate functions
function identityString(arg: string): string {
  return arg;
}
function identityNumber(arg: number): number {
  return arg;
}

// With generics - one function for all types
function identity<T>(arg: T): T {
  return arg;
}

const str = identity<string>("hello"); // Type: string
const num = identity<number>(42);      // Type: number
const auto = identity(true);           // Type inferred: boolean

// Generic constraints
interface Lengthwise {
  length: number;
}

function logLength<T extends Lengthwise>(arg: T): T {
  console.log(arg.length);
  return arg;
}

logLength("hello");    // OK
logLength([1, 2, 3]);  // OK
// logLength(42);      // Error: number doesn't have length
```

---

#### Q5: Explain utility types: Partial, Pick, Omit, Record
**Answer:**

**Partial<T>** - Makes all properties optional
**Required<T>** - Makes all properties required
**Pick<T, K>** - Selects specific properties
**Omit<T, K>** - Excludes specific properties
**Record<K, V>** - Creates object type with specific keys and values

**Example:**
```typescript
interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

// Partial - all optional
type PartialUser = Partial<User>;
const update: PartialUser = { age: 31 }; // OK

// Pick - select specific
type UserPreview = Pick<User, 'id' | 'name'>;
const preview: UserPreview = { id: 1, name: "John" };

// Omit - exclude specific
type UserWithoutId = Omit<User, 'id'>;
const newUser: UserWithoutId = { 
  name: "John", 
  email: "john@example.com", 
  age: 30 
};

// Record - key-value pairs
type UserRoles = 'admin' | 'user' | 'guest';
type RolePermissions = Record<UserRoles, string[]>;
const permissions: RolePermissions = {
  admin: ['read', 'write', 'delete'],
  user: ['read', 'write'],
  guest: ['read']
};
```

---

#### Q6: What are discriminated unions?
**Answer:**
Union types with a common literal property (discriminant) that enables type narrowing.

**Example:**
```typescript
interface Circle {
  kind: "circle";
  radius: number;
}

interface Square {
  kind: "square";
  sideLength: number;
}

interface Rectangle {
  kind: "rectangle";
  width: number;
  height: number;
}

type Shape = Circle | Square | Rectangle;

function getArea(shape: Shape): number {
  switch (shape.kind) { // Type narrowing based on discriminant
    case "circle":
      return Math.PI * shape.radius ** 2; // shape is Circle
    case "square":
      return shape.sideLength ** 2;       // shape is Square
    case "rectangle":
      return shape.width * shape.height;  // shape is Rectangle
  }
}

// Common use case: API responses
interface SuccessResponse {
  status: "success";
  data: any;
}

interface ErrorResponse {
  status: "error";
  error: { code: string; message: string };
}

type APIResponse = SuccessResponse | ErrorResponse;

function handleResponse(response: APIResponse) {
  if (response.status === "success") {
    console.log(response.data); // TypeScript knows this is SuccessResponse
  } else {
    console.error(response.error.message); // TypeScript knows this is ErrorResponse
  }
}
```

---

### Advanced Level

#### Q7: Explain mapped types and conditional types
**Answer:**

**Mapped Types:** Transform properties of existing types

**Conditional Types:** Types that depend on a condition

**Example:**
```typescript
// Mapped Types
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

type Optional<T> = {
  [P in keyof T]?: T[P];
};

// Getters mapped type
type Getters<T> = {
  [P in keyof T as `get${Capitalize<string & P>}`]: () => T[P];
};

interface User {
  name: string;
  age: number;
}

type UserGetters = Getters<User>;
// { getName: () => string; getAge: () => number; }

// Conditional Types
type IsString<T> = T extends string ? true : false;

type T1 = IsString<string>;  // true
type T2 = IsString<number>;  // false

// Conditional type with inference
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

type T3 = UnwrapPromise<Promise<string>>;  // string
type T4 = UnwrapPromise<number>;           // number

// Practical example: Extract function return types
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

function getUser() {
  return { id: 1, name: "John" };
}

type User = ReturnType<typeof getUser>;
// { id: number; name: string; }
```

---

#### Q8: What are decorators and how do they work?
**Answer:**
Decorators are special declarations that can modify classes, methods, properties, or parameters. They use the `@expression` syntax.

**Types:**
1. Class decorators
2. Method decorators
3. Property decorators
4. Parameter decorators

**Example:**
```typescript
// Method decorator - logging
function log(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const originalMethod = descriptor.value;

  descriptor.value = function(...args: any[]) {
    console.log(`Calling ${propertyKey} with:`, args);
    const result = originalMethod.apply(this, args);
    console.log(`Result:`, result);
    return result;
  };

  return descriptor;
}

class Calculator {
  @log
  add(a: number, b: number): number {
    return a + b;
  }
}

// Decorator factory - with parameters
function memoize(ttl: number) {
  return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const cache = new Map();
    const originalMethod = descriptor.value;

    descriptor.value = function(...args: any[]) {
      const key = JSON.stringify(args);
      
      if (cache.has(key)) {
        return cache.get(key);
      }

      const result = originalMethod.apply(this, args);
      cache.set(key, result);
      
      setTimeout(() => cache.delete(key), ttl);
      
      return result;
    };
  };
}

class ExpensiveOperations {
  @memoize(5000) // Cache for 5 seconds
  fibonacci(n: number): number {
    if (n <= 1) return n;
    return this.fibonacci(n - 1) + this.fibonacci(n - 2);
  }
}

// Real-world use cases:
// - Logging and monitoring
// - Validation
// - Caching/memoization
// - Authentication checks
// - Dependency injection
```

---

## Playwright Questions

### Basic Level

#### Q9: What is Playwright and how does it differ from Selenium?
**Answer:**

**Playwright:**
- Modern automation framework
- Built by Microsoft
- Supports multiple browsers (Chromium, Firefox, WebKit)
- Auto-waiting built-in
- Fast and reliable
- Better developer experience

**Key Differences:**

| Feature | Playwright | Selenium |
|---------|-----------|----------|
| Auto-waiting | ✅ Built-in | ❌ Manual |
| Network interception | ✅ Yes | ⚠️ Limited |
| Multiple contexts | ✅ Yes | ❌ No |
| Speed | ⚡ Fast | 🐢 Slower |
| Setup | 🎯 Simple | 🔧 Complex |
| TypeScript support | ✅ Built-in | ⚠️ Requires setup |

**Example:**
```typescript
// Playwright - auto-waits
await page.click('button'); // Waits until clickable

// Selenium equivalent - manual waits
await driver.wait(until.elementLocated(By.css('button')));
await driver.wait(until.elementIsVisible(element));
await driver.wait(until.elementIsEnabled(element));
await element.click();
```

---

#### Q10: Explain Playwright's auto-waiting mechanism
**Answer:**
Playwright automatically waits for elements to be actionable before performing actions.

**Auto-waiting checks:**
1. Element is visible
2. Element is stable (not animating)
3. Element is enabled
4. Element receives events

**Example:**
```typescript
// Playwright waits for all these conditions automatically
await page.click('button');        // Waits until button is clickable
await page.fill('input', 'text');  // Waits until input is editable
await page.check('checkbox');      // Waits until checkbox is checkable

// Custom timeouts
await page.click('button', { timeout: 5000 });

// Wait for specific conditions
await page.waitForSelector('.dynamic-content');
await page.waitForLoadState('networkidle');
await page.waitForResponse('**/api/data');

// No auto-wait (not recommended)
await page.locator('button').click({ force: true });
```

---

#### Q11: What locator strategies does Playwright provide?
**Answer:**

**Recommended (in order of priority):**
1. `getByRole()` - Semantic, accessible
2. `getByLabel()` - Form fields
3. `getByPlaceholder()` - Input placeholders
4. `getByText()` - User-visible text
5. `getByTestId()` - Test-specific

**Use sparingly:**
6. CSS selectors
7. XPath

**Example:**
```typescript
// 1. Role-based (best) - accessible and resilient
await page.getByRole('button', { name: 'Submit' }).click();
await page.getByRole('textbox', { name: 'Email' }).fill('test@example.com');
await page.getByRole('link', { name: 'Learn more' }).click();

// 2. Label-based (good for forms)
await page.getByLabel('Username').fill('john_doe');
await page.getByLabel('Password').fill('secret');

// 3. Placeholder
await page.getByPlaceholder('Enter your email').fill('test@example.com');

// 4. Text-based
await page.getByText('Welcome back').click();
await page.getByText(/Welcome.*/).click(); // Regex

// 5. Test ID
await page.getByTestId('submit-button').click();

// 6. CSS selector (less resilient)
await page.locator('button.primary').click();
await page.locator('#login-form input[name="email"]').fill('test@example.com');

// Chaining and filtering
await page.locator('.product-list')
  .locator('.product-card')
  .filter({ hasText: 'Laptop' })
  .first()
  .click();

// Why order matters:
// - Role-based: Works across refactors, accessible
// - CSS/XPath: Breaks with DOM changes, not accessible
```

---

### Intermediate Level

#### Q12: What is the Page Object Model and why use it?
**Answer:**
Design pattern that encapsulates page structure and behavior into reusable classes.

**Benefits:**
- Maintainability
- Reusability
- Readability
- Separation of concerns
- Easier refactoring

**Example:**
```typescript
// Page Object
class LoginPage {
  constructor(private page: Page) {}

  // Locators
  private readonly usernameInput = this.page.getByLabel('Username');
  private readonly passwordInput = this.page.getByLabel('Password');
  private readonly submitButton = this.page.getByRole('button', { name: 'Login' });
  private readonly errorMessage = this.page.locator('.error-message');

  // Methods
  async goto(): Promise<void> {
    await this.page.goto('/login');
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async getError(): Promise<string> {
    return await this.errorMessage.textContent() || '';
  }
}

// Test using Page Object
test('should login successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  await loginPage.goto();
  await loginPage.login('testuser', 'password123');
  
  await expect(page).toHaveURL('/dashboard');
});

// Advanced: Component-based
class NavigationComponent {
  constructor(private page: Page) {}

  async navigateToProducts(): Promise<void> {
    await this.page.getByRole('link', { name: 'Products' }).click();
  }
}

class HomePage {
  readonly navigation: NavigationComponent;

  constructor(page: Page) {
    this.navigation = new NavigationComponent(page);
  }
}
```

---

#### Q13: How do you handle authentication in Playwright?
**Answer:**

**Methods:**
1. Storage state reuse
2. Global setup
3. Custom fixtures
4. API-based login

**Example:**
```typescript
// Method 1: Storage state
test('save auth state', async ({ page, context }) => {
  await page.goto('/login');
  await page.fill('[name="username"]', 'testuser');
  await page.fill('[name="password"]', 'password123');
  await page.click('button[type="submit"]');
  
  await page.waitForURL('/dashboard');
  
  // Save authentication state
  await context.storageState({ path: 'auth.json' });
});

// Use saved state
test.use({ storageState: 'auth.json' });

test('use authenticated session', async ({ page }) => {
  await page.goto('/dashboard'); // Already authenticated
});

// Method 2: Global setup (global-setup.ts)
async function globalSetup() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  await page.goto('/login');
  // ... perform login
  
  await page.context().storageState({ path: 'auth.json' });
  await browser.close();
}

// Method 3: Custom fixture
const test = base.extend<{ authenticatedPage: Page }>({
  authenticatedPage: async ({ page }, use) => {
    await page.goto('/login');
    await page.fill('[name="username"]', 'testuser');
    await page.fill('[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForURL('/dashboard');
    
    await use(page);
    
    await page.goto('/logout');
  }
});

// Method 4: API-based login
test.beforeEach(async ({ page, request }) => {
  // Login via API
  const response = await request.post('/api/auth/login', {
    data: { username: 'testuser', password: 'password123' }
  });
  
  const { token } = await response.json();
  
  // Set auth cookie/header
  await page.context().addCookies([{
    name: 'auth_token',
    value: token,
    domain: 'localhost',
    path: '/'
  }]);
});
```

---

#### Q14: Explain network interception in Playwright
**Answer:**
Playwright can intercept, modify, and mock network requests.

**Use cases:**
- Mock API responses
- Test error scenarios
- Block resources
- Modify requests
- Wait for specific requests

**Example:**
```typescript
// Mock API response
await page.route('**/api/users', async (route) => {
  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify([
      { id: 1, name: 'John' },
      { id: 2, name: 'Jane' }
    ])
  });
});

await page.goto('/users');

// Modify request
await page.route('**/api/users', async (route) => {
  await route.continue({
    headers: {
      ...route.request().headers(),
      'X-Custom-Header': 'custom-value'
    }
  });
});

// Block resources (improve performance)
await page.route('**/*.{png,jpg,jpeg,svg}', route => route.abort());

// Wait for response
const responsePromise = page.waitForResponse('**/api/users');
await page.click('button.load-users');
const response = await responsePromise;
const data = await response.json();

// Test error scenarios
await page.route('**/api/users', async (route) => {
  await route.fulfill({
    status: 500,
    body: JSON.stringify({ error: 'Internal Server Error' })
  });
});

await page.goto('/users');
await expect(page.locator('.error-message')).toBeVisible();
```

---

### Advanced Level

#### Q15: What are custom fixtures and when to use them?
**Answer:**
Fixtures provide reusable setup for tests. Custom fixtures extend Playwright's built-in fixtures.

**Use cases:**
- Authenticated pages
- Test data generation
- Database connections
- API clients
- Complex setup/teardown

**Example:**
```typescript
// Define custom fixtures
type CustomFixtures = {
  authenticatedPage: Page;
  testUser: { username: string; password: string };
  apiHelper: APIHelper;
  database: DatabaseConnection;
};

// Extend test
const test = base.extend<CustomFixtures>({
  // Fixture: Authenticated page
  authenticatedPage: async ({ page }, use) => {
    // Setup
    await page.goto('/login');
    await page.fill('[name="username"]', 'testuser');
    await page.fill('[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForURL('/dashboard');
    
    // Provide to test
    await use(page);
    
    // Teardown
    await page.goto('/logout');
  },

  // Fixture: Test user data
  testUser: async ({}, use) => {
    const user = {
      username: `user_${Date.now()}`,
      password: 'TestPass123!'
    };
    
    // Create user in database
    await createUser(user);
    
    await use(user);
    
    // Cleanup
    await deleteUser(user.username);
  },

  // Fixture: API helper
  apiHelper: async ({ request }, use) => {
    const helper = new APIHelper(request);
    await use(helper);
  },

  // Fixture: Database connection
  database: async ({}, use) => {
    const db = await connectToDatabase();
    await use(db);
    await db.close();
  }
});

// Use fixtures in tests
test('should access dashboard', async ({ authenticatedPage }) => {
  await expect(authenticatedPage).toHaveURL('/dashboard');
});

test('should create new user', async ({ page, testUser, apiHelper }) => {
  // Test with generated user
  const response = await apiHelper.getUser(testUser.username);
  expect(response.username).toBe(testUser.username);
});

// Fixture dependencies
test.extend({
  adminPage: async ({ authenticatedPage }, use) => {
    // This fixture depends on authenticatedPage fixture
    await authenticatedPage.goto('/admin');
    await use(authenticatedPage);
  }
});
```

**Best Practices:**
- Keep fixtures focused (single responsibility)
- Clean up resources in teardown
- Use fixture dependencies
- Don't put test logic in fixtures

---

## Behavioral Questions

#### Q16: How do you approach writing maintainable tests?
**Answer:**

**Key Principles:**
1. **Independence** - Tests don't depend on each other
2. **Deterministic** - Same result every run
3. **Fast** - Quick feedback loop
4. **Clear** - Easy to understand failures
5. **Focused** - Test one thing at a time

**Implementation:**
```typescript
// ❌ BAD: Dependent tests
test('create user', async () => { /* creates user */ });
test('update user', async () => { /* depends on previous test */ });

// ✅ GOOD: Independent tests
test('should update existing user', async ({ apiHelper }) => {
  // Create user as part of test setup
  const user = await apiHelper.createUser({ name: 'John' });
  
  // Test update
  await apiHelper.updateUser(user.id, { name: 'Jane' });
  
  // Verify
  const updated = await apiHelper.getUser(user.id);
  expect(updated.name).toBe('Jane');
  
  // Cleanup
  await apiHelper.deleteUser(user.id);
});

// ❌ BAD: Hard to maintain
test('test', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.locator('div > ul > li:nth-child(3)').click();
  await page.locator('#input-123').fill('text');
});

// ✅ GOOD: Maintainable with POM
test('should edit user profile', async ({ page }) => {
  const profilePage = new ProfilePage(page);
  
  await profilePage.goto();
  await profilePage.editName('New Name');
  await profilePage.save();
  
  await expect(profilePage.successMessage).toBeVisible();
});
```

**Code Organization:**
- Use Page Object Model
- Extract common utilities
- Use constants for test data
- Implement custom fixtures
- Group related tests

---

#### Q17: How do you handle flaky tests?
**Answer:**

**Causes of Flakiness:**
1. Timing issues
2. Test dependencies
3. External dependencies
4. Animation/transitions
5. Race conditions

**Solutions:**
```typescript
// ❌ BAD: Hard waits
await page.waitForTimeout(5000); // Unreliable

// ✅ GOOD: Proper waits
await page.waitForLoadState('networkidle');
await page.waitForSelector('.content', { state: 'visible' });
await page.waitForResponse('**/api/data');

// ✅ Auto-retry assertions
await expect(page.locator('.status')).toHaveText('Complete', {
  timeout: 10000 // Retries for 10 seconds
});

// ✅ Retry logic for flaky operations
async function retryOperation<T>(
  operation: () => Promise<T>,
  retries: number = 3
): Promise<T> {
  for (let i = 0; i < retries; i++) {
    try {
      return await operation();
    } catch (error) {
      if (i === retries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }
  throw new Error('Should not reach here');
}

// ✅ Use test.retry() for critical paths
test.describe('Critical user flow', () => {
  test.use({ retries: 2 });
  
  test('checkout process', async ({ page }) => {
    // Test implementation
  });
});

// ✅ Handle animations
await page.locator('.modal').waitFor({ state: 'visible' });
await page.waitForLoadState('networkidle');
// Wait for CSS animations to complete
await page.waitForFunction(() => {
  const el = document.querySelector('.animated');
  return window.getComputedStyle(el!).animationPlayState === 'running';
});

// ✅ Stabilize tests
test.beforeEach(async ({ page }) => {
  // Block analytics/tracking that can cause flakiness
  await page.route('**/analytics/**', route => route.abort());
  await page.route('**/tracking/**', route => route.abort());
});
```

**Prevention:**
- Use Playwright's auto-waiting
- Avoid hard-coded waits
- Mock external APIs
- Use proper locators
- Run tests in isolation
- Use test retries sparingly

---

## Practical Scenarios

#### Q18: How would you test a file upload feature?
#### Q19: How do you test WebSocket connections?
#### Q20: Describe your approach to API testing with Playwright

[Solutions provided in separate document: `interview-scenarios.md`]

---

## Study Tips

1. **Practice coding** - Don't just read, implement
2. **Build projects** - Create real test suites
3. **Review error messages** - Understand TypeScript errors
4. **Use TypeScript Playground** - Experiment with types
5. **Read documentation** - Official docs are excellent
6. **Join communities** - Discord, Stack Overflow
7. **Mock interviews** - Practice explaining concepts
8. **Build portfolio** - Showcase your work on GitHub

Good luck with your interview! 🚀

