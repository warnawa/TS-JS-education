# Playwright Exercises

## Level 1: Beginner

### Exercise 1.1: Basic Navigation and Assertions
Create tests for a simple website navigation.

```typescript
import { test, expect } from '@playwright/test';

test.describe('Navigation Tests', () => {
  
  test('Exercise 1: Navigate to homepage and verify title', async ({ page }) => {
    // TODO:
    // 1. Navigate to https://playwright.dev/
    // 2. Verify the page title contains "Playwright"
    // 3. Verify the URL is correct
  });

  test('Exercise 2: Click link and verify navigation', async ({ page }) => {
    // TODO:
    // 1. Navigate to https://playwright.dev/
    // 2. Click on "Get started" link
    // 3. Verify URL changed to intro page
    // 4. Verify heading "Installation" is visible
  });

  test('Exercise 3: Fill form and submit', async ({ page }) => {
    // TODO:
    // 1. Navigate to a form page
    // 2. Fill in username input
    // 3. Fill in password input
    // 4. Click submit button
    // 5. Verify success message
  });
});
```

### Exercise 1.2: Working with Locators
Practice different locator strategies.

```typescript
test.describe('Locator Practice', () => {
  
  test('Exercise 1: Use role-based locators', async ({ page }) => {
    // TODO: Navigate to a page and interact using:
    // - getByRole('button')
    // - getByRole('link')
    // - getByRole('textbox')
  });

  test('Exercise 2: Use text-based locators', async ({ page }) => {
    // TODO: Find elements by:
    // - getByText()
    // - getByLabel()
    // - getByPlaceholder()
  });

  test('Exercise 3: Chain and filter locators', async ({ page }) => {
    // TODO:
    // 1. Find a container element
    // 2. Find specific element within container
    // 3. Filter by text
    // 4. Get nth element
  });
});
```

### Exercise 1.3: Basic Assertions
Practice different assertion types.

```typescript
test.describe('Assertion Practice', () => {
  
  test('Exercise 1: Element state assertions', async ({ page }) => {
    // TODO: Verify elements are:
    // - visible
    // - enabled
    // - checked (for checkboxes)
    // - focused
  });

  test('Exercise 2: Text content assertions', async ({ page }) => {
    // TODO: Verify text:
    // - exact match
    // - contains text
    // - matches regex
  });

  test('Exercise 3: Attribute assertions', async ({ page }) => {
    // TODO: Verify attributes:
    // - href attribute
    // - class attribute
    // - data attributes
  });
});
```

## Level 2: Intermediate

### Exercise 2.1: Page Object Model
Create Page Objects for a login flow.

```typescript
// TODO: Implement LoginPage class
class LoginPage {
  // Define locators
  // Implement methods: goto, login, getErrorMessage
}

// TODO: Implement DashboardPage class
class DashboardPage {
  // Define locators
  // Implement methods: goto, logout, getWelcomeMessage
}

// TODO: Write tests using Page Objects
test.describe('Login Flow with POM', () => {
  
  test('should login successfully', async ({ page }) => {
    // Use LoginPage and DashboardPage
  });

  test('should show error for invalid credentials', async ({ page }) => {
    // Use LoginPage to test error scenario
  });
});
```

### Exercise 2.2: API Testing
Create API tests with Playwright.

```typescript
test.describe('API Tests', () => {
  
  test('Exercise 1: GET request', async ({ request }) => {
    // TODO:
    // 1. Make GET request to /api/users
    // 2. Verify status code is 200
    // 3. Verify response is array
    // 4. Verify first user has required properties
  });

  test('Exercise 2: POST request', async ({ request }) => {
    // TODO:
    // 1. Create new user via POST
    // 2. Verify status code is 201
    // 3. Verify returned user has id
    // 4. GET the created user
    // 5. Verify data matches
  });

  test('Exercise 3: Error handling', async ({ request }) => {
    // TODO:
    // 1. Make request with invalid data
    // 2. Verify error status code
    // 3. Verify error message
  });
});
```

### Exercise 2.3: Network Interception
Practice mocking and intercepting network requests.

```typescript
test.describe('Network Interception', () => {
  
  test('Exercise 1: Mock API response', async ({ page }) => {
    // TODO:
    // 1. Mock /api/users endpoint
    // 2. Return fake user data
    // 3. Navigate to page
    // 4. Verify mocked data is displayed
  });

  test('Exercise 2: Intercept and modify request', async ({ page }) => {
    // TODO:
    // 1. Intercept API request
    // 2. Add custom header
    // 3. Verify request was modified
  });

  test('Exercise 3: Wait for specific response', async ({ page }) => {
    // TODO:
    // 1. Set up response listener
    // 2. Trigger action
    // 3. Wait for specific API response
    // 4. Verify response data
  });
});
```

## Level 3: Advanced

### Exercise 3.1: Custom Fixtures
Create reusable custom fixtures.

```typescript
// TODO: Create custom fixtures
type CustomFixtures = {
  authenticatedPage: Page;
  testUser: { username: string; password: string };
  apiHelper: APIHelper;
};

const test = base.extend<CustomFixtures>({
  // Implement fixtures
});

// TODO: Use custom fixtures in tests
test('should use authenticated page', async ({ authenticatedPage }) => {
  // Test with already authenticated page
});

test('should use test user data', async ({ page, testUser }) => {
  // Test with generated test user
});
```

### Exercise 3.2: Component-Based Page Objects
Create reusable component objects.

```typescript
// TODO: Implement reusable components
class NavigationComponent {
  // Navigation menu methods
}

class HeaderComponent {
  // Header actions (search, cart, profile)
}

class ProductCardComponent {
  // Product card interactions
}

// TODO: Implement page that uses components
class HomePage {
  navigation: NavigationComponent;
  header: HeaderComponent;
  
  // Page-specific methods
}

// TODO: Write tests using components
test.describe('Component-Based Tests', () => {
  
  test('should search using header component', async ({ page }) => {
    // Use header.search()
  });

  test('should navigate using navigation component', async ({ page }) => {
    // Use navigation.navigateTo()
  });
});
```

### Exercise 3.3: Complete E2E Scenario
Implement a complete e2e test scenario.

```typescript
/**
 * Scenario: Complete shopping flow
 * 1. Register new user
 * 2. Login
 * 3. Search for product
 * 4. Add product to cart
 * 5. Proceed to checkout
 * 6. Fill shipping information
 * 7. Complete payment
 * 8. Verify order confirmation
 */

test.describe('E2E Shopping Flow', () => {
  
  test('complete purchase flow', async ({ page }) => {
    // TODO: Implement complete flow using:
    // - Page Objects
    // - Custom fixtures
    // - API for setup/teardown
    // - Network interception where needed
    
    await test.step('Register user', async () => {
      // Implementation
    });

    await test.step('Search and add product', async () => {
      // Implementation
    });

    await test.step('Checkout', async () => {
      // Implementation
    });

    await test.step('Verify order', async () => {
      // Implementation
    });
  });
});
```

### Exercise 3.4: Performance and Optimization
Optimize test performance.

```typescript
test.describe('Performance Optimization', () => {
  
  test('Exercise 1: Parallel API setup', async ({ page, request }) => {
    // TODO: Create multiple test users in parallel
    // Use Promise.all()
  });

  test('Exercise 2: Reuse authentication', async ({ page }) => {
    // TODO: Use storage state for authentication
    // Avoid logging in for each test
  });

  test('Exercise 3: Block unnecessary resources', async ({ page, context }) => {
    // TODO: Block images, fonts, etc.
    // Measure performance improvement
  });
});
```

## Testing Real Applications

### Project 1: Todo Application
Create complete test suite for a todo app.

**Requirements:**
- User can add todos
- User can mark todos as complete
- User can delete todos
- User can filter todos (all/active/completed)
- Todos persist after page reload

**Tasks:**
1. Create Page Objects
2. Write tests for each feature
3. Add API tests for backend
4. Implement custom fixtures
5. Add visual regression tests

### Project 2: E-commerce Application
Test an e-commerce platform.

**Requirements:**
- Product listing and search
- Product details page
- Shopping cart
- Checkout process
- Order history

**Tasks:**
1. Design Page Object structure
2. Create component objects
3. Write E2E scenarios
4. Mock payment gateway
5. Test different user roles

### Project 3: Dashboard Application
Test a data dashboard.

**Requirements:**
- User authentication
- Data visualization
- Filters and sorting
- Export functionality
- Real-time updates

**Tasks:**
1. Test authentication flows
2. Mock API responses
3. Test data interactions
4. Verify chart rendering
5. Test WebSocket connections

## Solutions and Hints

### Hints for Common Challenges

**Challenge 1: Dealing with animations**
```typescript
// Wait for element to be stable
await element.waitFor({ state: 'visible' });
await page.waitForLoadState('networkidle');
```

**Challenge 2: Dynamic content**
```typescript
// Use auto-retry assertions
await expect(element).toHaveText('Expected text', { timeout: 10000 });
```

**Challenge 3: Multiple windows**
```typescript
const [newPage] = await Promise.all([
  context.waitForEvent('page'),
  page.click('a[target="_blank"]')
]);
```

**Challenge 4: File uploads**
```typescript
await page.setInputFiles('input[type="file"]', 'path/to/file');
```

**Challenge 5: Drag and drop**
```typescript
await page.dragAndDrop('#source', '#target');
```

## Additional Resources

- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Example Projects](https://github.com/microsoft/playwright/tree/main/examples)
- [Playwright Community](https://discord.com/invite/playwright)

## Testing Checklist

Before considering an exercise complete, verify:

- [ ] Tests are independent and can run in any order
- [ ] Proper use of locators (prefer role-based)
- [ ] No hard-coded waits (waitForTimeout)
- [ ] Clear and descriptive test names
- [ ] Proper error messages in assertions
- [ ] Tests clean up after themselves
- [ ] Page Objects follow single responsibility
- [ ] Code is properly typed with TypeScript
- [ ] Tests run reliably (no flakiness)
- [ ] Performance is optimized

Good luck with your exercises! 🚀

