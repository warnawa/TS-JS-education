# Quick Start Guide

Get started with the TypeScript & Playwright course in under 5 minutes!

---

## ⚡ Quick Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Install Playwright Browsers

```bash
npx playwright install
```

### 3. Verify Installation

```bash
npm run type-check
npm test
```

---

## 📚 What to Learn First

### Absolute Beginner?
Start here:
1. Read [Module 1.1 - Types and Interfaces](./module-1-typescript-basics/01-types-and-interfaces.ts)
2. Try the examples in TypeScript Playground
3. Complete Exercise 1.1

### Some TypeScript Experience?
Jump to:
1. [Module 2.1 - Utility Types](./module-2-advanced-typescript/01-utility-types.ts)
2. [Module 3.1 - Playwright Basics](./module-3-playwright-integration/01-playwright-basics.ts)

### Preparing for Interview?
Focus on:
1. [Interview Questions](./exercises/03-interview-questions.md)
2. [Study Plan](./STUDY_PLAN.md) - Week 10
3. Build a project from exercises

---

## 🎯 First Day Tasks

### Morning (30 min)
```typescript
// Open this file and experiment
// module-1-typescript-basics/01-types-and-interfaces.ts

interface User {
  name: string;
  age: number;
}

function greet(user: User): string {
  return `Hello, ${user.name}!`;
}

// Try breaking this - remove properties, change types
// Understand TypeScript errors
```

### Afternoon (30 min)
```typescript
// Run your first Playwright test
// tests/example.spec.ts

import { test, expect } from '@playwright/test';

test('my first test', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});
```

```bash
npx playwright test example
```

---

## 💡 Essential Commands

```bash
# Type check all TypeScript files
npm run type-check

# Run all tests
npm test

# Run tests with UI
npm run test:ui

# Run specific test file
npx playwright test example.spec.ts

# Debug mode (step through test)
npx playwright test --debug

# Generate code by recording actions
npx playwright codegen https://example.com
```

---

## 📖 Learning Path

### Week 1: TypeScript Basics
```
Day 1: Types and Interfaces → 2 hours
Day 2: Functions → 2 hours  
Day 3: Classes → 2 hours
Day 4-5: Practice exercises → 4 hours
Day 6-7: Review and build mini-project → 4 hours
```

### Week 2: Playwright Basics
```
Day 1: Setup and first test → 2 hours
Day 2: Locators → 2 hours
Day 3: Interactions → 2 hours
Day 4: Page Object Model → 2 hours
Day 5-7: Build test suite → 6 hours
```

[Full Study Plan →](./STUDY_PLAN.md)

---

## 🔥 Quick Wins

### 1. Write Your First Type-Safe Function (5 min)

```typescript
// Create: practice/hello.ts

interface Person {
  name: string;
  age: number;
}

function introduce(person: Person): string {
  return `I'm ${person.name}, ${person.age} years old`;
}

// Try it:
const me: Person = { name: "Your Name", age: 25 };
console.log(introduce(me));
```

```bash
npx ts-node practice/hello.ts
```

### 2. Write Your First Test (5 min)

```typescript
// Create: tests/my-first-test.spec.ts

import { test, expect } from '@playwright/test';

test('verify page title', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example Domain/);
  console.log('✅ Test passed!');
});
```

```bash
npx playwright test my-first-test
```

### 3. Create Your First Page Object (10 min)

```typescript
// Create: pages/search-page.ts

import { Page } from '@playwright/test';

export class SearchPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://google.com');
  }

  async search(query: string) {
    await this.page.fill('input[name="q"]', query);
    await this.page.press('input[name="q"]', 'Enter');
  }

  async getResults() {
    return this.page.locator('h3');
  }
}
```

```typescript
// Use in test:
import { SearchPage } from '../pages/search-page';

test('search test', async ({ page }) => {
  const searchPage = new SearchPage(page);
  await searchPage.goto();
  await searchPage.search('Playwright');
  const results = await searchPage.getResults();
  await expect(results.first()).toBeVisible();
});
```

---

## 🎓 Key Concepts to Master

### TypeScript Essentials
- [ ] Types vs Interfaces
- [ ] Generics
- [ ] Utility Types (Partial, Pick, Omit)
- [ ] Type Guards
- [ ] Union Types

### Playwright Essentials
- [ ] Locators (getByRole, getByLabel)
- [ ] Auto-waiting
- [ ] Page Object Model
- [ ] Fixtures
- [ ] Network Interception

---

## 🚨 Common Mistakes to Avoid

### TypeScript
```typescript
// ❌ Using 'any' everywhere
function process(data: any): any {
  return data;
}

// ✅ Use proper types
function process<T>(data: T): T {
  return data;
}
```

### Playwright
```typescript
// ❌ Using hard waits
await page.waitForTimeout(5000);

// ✅ Use smart waits
await page.waitForSelector('.content');
await page.waitForLoadState('networkidle');
```

---

## 📱 Get Help

### Stuck? Try these:

1. **Search the modules** - Use Ctrl+F in relevant module
2. **Check exercises** - Look for similar examples
3. **TypeScript errors** - Read the error message carefully
4. **Playwright errors** - Check element selector is correct

### Still stuck?

- 💬 [TypeScript Discord](https://discord.com/invite/typescript)
- 💬 [Playwright Discord](https://discord.com/invite/playwright)
- 💬 [Stack Overflow](https://stackoverflow.com/)

---

## 🎯 Daily Checklist

Use this for your first week:

### Every Day
- [ ] Study for 1-2 hours
- [ ] Code along with examples
- [ ] Complete at least one exercise
- [ ] Take notes on key concepts

### Every Week
- [ ] Review all modules from week
- [ ] Complete week's exercises
- [ ] Build a mini-project
- [ ] Review interview questions

---

## 📚 Recommended Reading Order

For maximum understanding:

```
1. README.md (Overview)
   ↓
2. module-1-typescript-basics/01-types-and-interfaces.ts
   ↓
3. exercises/01-typescript-exercises.md (Exercise 1.1)
   ↓
4. module-1-typescript-basics/02-functions-and-generics.ts
   ↓
5. Continue with remaining modules...
```

Or if you're short on time:

```
Fast Track (2 weeks):
1. All Module 1 (basics)
2. Module 3.1 (Playwright basics)
3. Module 3.3 (Best practices)
4. Interview questions
5. Build one project
```

---

## 🏆 Success Checklist

After first week, you should be able to:

### TypeScript
- [ ] Define interfaces and types
- [ ] Use type annotations
- [ ] Understand generics basics
- [ ] Create typed functions
- [ ] Fix type errors

### Playwright
- [ ] Write basic tests
- [ ] Use different locators
- [ ] Make assertions
- [ ] Run tests from CLI
- [ ] Read test reports

---

## 🎬 Next Steps

After completing Quick Start:

1. **Follow Study Plan** - [STUDY_PLAN.md](./STUDY_PLAN.md)
2. **Complete Exercises** - Start with beginner level
3. **Build Projects** - Apply what you learned
4. **Join Community** - Share progress, get help
5. **Prepare for Interview** - Review Q&A regularly

---

## 💪 Motivation

> "The expert in anything was once a beginner."

- ✅ Every module you complete is progress
- ✅ Every error you fix is learning
- ✅ Every test you write builds confidence
- ✅ Every day of practice gets you closer

---

## 🚀 Ready to Start?

```bash
# Let's go!
npm install
npm run type-check
npm test

# Open first module in VS Code
code module-1-typescript-basics/01-types-and-interfaces.ts
```

**Good luck! You've got this! 🎉**

---

[← Back to Main README](./README.md) | [Study Plan →](./STUDY_PLAN.md)

