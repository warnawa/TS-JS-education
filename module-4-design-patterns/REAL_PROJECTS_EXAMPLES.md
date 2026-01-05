# Реальні приклади з проектів Pecode та Yachtway

## 📋 Зміст
- [Pecode Project](#pecode-project)
- [Yachtway Project](#yachtway-project)
- [Порівняння підходів](#порівняння-підходів)
- [Що можна взяти для свого проекту](#що-можна-взяти-для-свого-проекту)

---

## Pecode Project

### 📁 Структура проекту
```
e2e/
├── fixtures/
│   ├── baseFixture.ts           # rescue5xx, expect
│   ├── adminFixture.ts          # adminApi, browser setup
│   ├── entityFixtures.ts        # createPalette, createDevice
│   ├── usersFixture.ts          # createBlissTheraOwner
│   ├── trackingFixture.ts       # trackEntity, auto-cleanup
│   └── rolesFixture.ts          # Merges: trackingTest + userTest
│
├── app/
│   ├── index.ts                 # Application class
│   ├── abstractClasses.ts       # PageHolder, Component, AppPage
│   ├── page/
│   │   └── manageDevices.page.ts
│   └── component/
│       └── table.component.ts
│
├── api/
│   ├── api.ts                   # API class (all controllers)
│   ├── palette.controller.ts
│   ├── device.controller.ts
│   └── patient.controller.ts
│
└── tests/
    └── smoke/
        └── blisstheraDevices.test.ts
```

### 🎯 Ключові патерни

#### 1. Fixture Composition (унікальний підхід)
```typescript
// rolesFixture.ts
export const test = mergeTests(trackingTest, userTest);
//                              │              └─ Contains: createBlissTheraOwner
//                              └─ Contains: trackEntity
```

**Що дає:**
- Комбінування різних fixture наборів
- Переісність та модульність
- Легко додавати нові fixtures

#### 2. Tracking Fixture (auto-cleanup)
```typescript
// trackingFixture.ts
export const trackingTest = baseTest.extend({
  trackEntity: async ({}, use) => {
    const tracked: Map<string, string[]> = new Map();
    
    await use((type: string, id: string) => {
      if (!tracked.has(type)) {
        tracked.set(type, []);
      }
      tracked.get(type)!.push(id);
    });
    
    // Auto cleanup after test
    for (const [type, ids] of tracked) {
      for (const id of ids.reverse()) {
        await deleteEntity(type, id);
      }
    }
  }
});
```

**Використання:**
```typescript
test('my test', async ({ createDevice, trackEntity }) => {
  const deviceId = await createDevice();
  trackEntity('device', deviceId);
  
  // Test logic
  
  // Cleanup автоматично виконається
});
```

**Переваги:**
- Автоматичне очищення
- Не треба пам'ятати про cleanup
- Cleanup в правильному порядку (reverse)

#### 3. Entity Fixtures Hierarchy
```typescript
// adminFixture.ts
export const adminTest = baseTest.extend({
  adminApi: async ({ request }, use) => {
    const api = new API(request);
    await use(api);
  }
});

// entityFixtures.ts (extends adminTest)
export const entityTest = adminTest.extend({
  createPalette: async ({ adminApi }, use) => {
    await use(async (data = {}) => {
      const paletteData = generatePaletteDataModel(data);
      return await adminApi.palette.createPalette(paletteData);
    });
  },
  
  createDevice: async ({ adminApi }, use) => {
    await use(async (paletteId, ownerId, data = {}) => {
      const deviceData = generateDeviceDataModel({
        palette_id: paletteId,
        owner_id: ownerId,
        ...data
      });
      return await adminApi.device.createDevice(deviceData);
    });
  }
});

// usersFixture.ts (extends entityTest)
export const userTest = entityTest.extend({
  createBlissTheraOwner: async ({ 
    createOwnerWithTreatmentBundle 
  }, use) => {
    await use(() => createOwnerWithTreatmentBundle(1)); // ownerType = 1
  }
});
```

**Ієрархія залежностей:**
```
baseFixture
    ↓
adminFixture (API client)
    ↓
entityFixtures (createPalette, createDevice)
    ↓
usersFixture (createBlissTheraOwner)
    ↓
rolesFixture (merge all)
```

#### 4. Application Class Pattern
```typescript
// app/index.ts
export class Application {
  readonly manageDevices: ManageDevicesPage;
  readonly signin: SigninPage;
  // ... інші pages
  
  constructor(
    private page: Page,
    private api: API,
    private role: AppRole
  ) {
    this.manageDevices = new ManageDevicesPage(this);
    this.signin = new SigninPage(this);
  }
}

// Використання в тесті
test('check devices', async ({ createBlissTheraOwner }) => {
  const { owner } = await createBlissTheraOwner();
  
  // owner.app - це Application instance
  await owner.app.manageDevices.open();
  await owner.app.manageDevices.table.expectTableLoadedWithRows();
});
```

#### 5. Component Pattern
```typescript
// app/component/table.component.ts
export class Table extends Component {
  private get tableLocator() {
    return this.page.locator('.table.b-table');
  }
  
  private get rows() {
    return this.tableLocator.locator('tbody tr');
  }
  
  async expectTableLoadedWithRows(): Promise<void> {
    await this.rows.first().waitFor();
    const count = await this.rows.count();
    expect(count).toBeGreaterThan(0);
  }
  
  async getRowCount(): Promise<number> {
    return await this.rows.count();
  }
}

// В Page Object
export class ManageDevicesPage extends AppPage {
  readonly table: Table;
  
  constructor(app: Application) {
    super(app);
    this.table = new Table(this.page);
  }
}
```

### 💡 Унікальні підходи Pecode

1. **mergeTests** - комбінування fixtures
2. **trackEntity** - автоматичний cleanup
3. **API-First Setup** - всі fixtures створюють дані через API
4. **Application Class** - централізований доступ до pages
5. **Component Composition** - page містить components

---

## Yachtway Project

### 📁 Структура проекту
```
yachtway-ui-tests/
├── api-controllers/
│   ├── auth.controller.ts
│   ├── listing.controller.ts
│   ├── broker.controller.ts
│   └── dealer.controller.ts
│
├── page-objects/
│   ├── components/
│   │   ├── Navigation.ts
│   │   ├── Header.ts
│   │   └── Profile.ts
│   ├── pages/
│   │   ├── LoginPage.ts
│   │   ├── HomePage.ts
│   │   └── ListingPage.ts
│   └── easysign/
│       └── EasySignPage.ts
│
├── test-data/
│   ├── listingData.ts
│   ├── signupData.ts
│   └── cardData.ts
│
├── tests/
│   ├── api/
│   │   ├── sign-in/
│   │   ├── Listing/
│   │   └── Profiles/
│   ├── e2e/
│   │   ├── auth.setup.ts
│   │   ├── sign in/
│   │   ├── broker tests/
│   │   ├── dealer tests/
│   │   └── shipyard tests/
│   └── playwright/
│       └── auth/
│           ├── brokerSetup.json
│           ├── dealerSetup.json
│           └── shipyardSetup.json
│
├── helpers.ts
├── imap.helper.ts
└── pdf.helper.ts
```

### 🎯 Ключові патерни

#### 1. Controller Pattern
```typescript
// api-controllers/auth.controller.ts
export class AuthController {
  readonly baseUrl: string;
  
  constructor(baseUrl: string = process.env.API_BASE_URL!) {
    this.baseUrl = baseUrl;
  }
  
  async signIn(email: string, password: string) {
    const context = await request.newContext();
    const response = await context.post(`${this.baseUrl}/auth/signin`, {
      data: { email, password }
    });
    
    const body = await response.json();
    
    return {
      statusCode: response.status(),
      body,
      token: body.tokens?.access
    };
  }
  
  async signUp(userData: SignUpData) {
    // ...
  }
}

// Singleton export
export const authController = new AuthController();
```

**Використання:**
```typescript
import { authController } from '../api-controllers/auth.controller';

test('API sign in', async () => {
  const { statusCode, token } = await authController.signIn(
    'user@example.com',
    'password123'
  );
  
  expect(statusCode).toBe(200);
  expect(token).toBeTruthy();
});
```

#### 2. Setup/Teardown Pattern
```typescript
// tests/e2e/auth.setup.ts
import { test as setup } from '@playwright/test';
import { LoginPage } from '../../page-objects/pages/LoginPage';

const users = [
  { 
    role: 'Broker', 
    email: process.env.BROKER_EMAIL!, 
    password: process.env.BROKER_PASSWORD!,
    storageState: 'playwright/auth/brokerSetup.json'
  },
  { 
    role: 'Dealer', 
    email: process.env.DEALER_EMAIL!, 
    password: process.env.DEALER_PASSWORD!,
    storageState: 'playwright/auth/dealerSetup.json'
  }
];

for (const user of users) {
  setup(`Setup ${user.role}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await loginPage.goto();
    await loginPage.fillCreds(user.email, user.password);
    await loginPage.clickSignInButton();
    
    await page.waitForURL('**/');
    
    // Save auth state
    await page.context().storageState({ 
      path: user.storageState 
    });
  });
}
```

**Використання в тестах:**
```typescript
// Використання збереженого auth state
test.use({ storageState: 'playwright/auth/brokerSetup.json' });

test('Broker can see listings', async ({ page }) => {
  // Вже залогінений як Broker
  await page.goto('/listings');
});
```

#### 3. Data Factory Pattern
```typescript
// test-data/listingData.ts
import { faker } from '@faker-js/faker';

export function generateListingData(overrides = {}) {
  return {
    title: faker.lorem.words(3),
    description: faker.lorem.paragraph(),
    price: faker.number.int({ min: 50000, max: 1000000 }),
    year: faker.number.int({ min: 2000, max: 2024 }),
    length: faker.number.int({ min: 20, max: 100 }),
    manufacturer: faker.company.name(),
    model: faker.vehicle.model(),
    ...overrides
  };
}

export function photoFactory(ids: string[], listingId: string) {
  return ids.map(id => ({
    id: id,
    listingId: listingId,
    url: faker.image.url(),
    order: faker.number.int({ min: 0, max: 10 })
  }));
}
```

**Використання:**
```typescript
test('Create listing', async () => {
  const listingData = generateListingData({
    title: 'Custom Yacht',
    price: 150000
  });
  
  const { statusCode } = await listingController.create(
    listingData,
    token
  );
  
  expect(statusCode).toBe(201);
});
```

#### 4. Data-Driven Testing
```typescript
// Параметризовані тести для різних ролей
const users = [
  { role: "Shipyard", email: "shipyard@example.com", password: "pass123" },
  { role: "Dealer", email: "dealer@example.com", password: "pass123" },
  { role: "Broker", email: "broker@example.com", password: "pass123" },
  { role: "Manager", email: "manager@example.com", password: "pass123" },
  { role: "Customer", email: "customer@example.com", password: "pass123" }
];

for (const user of users) {
  test(`Sign In as ${user.role}`, { tag: ['@release-smoke'] }, async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await loginPage.goto();
    await loginPage.fillCreds(user.email, user.password);
    await loginPage.clickSignInButton();
    
    await page.waitForURL('**/');
    await expect(page).toHaveURL(process.env.BASE_URL!);
  });
}
```

#### 5. Component Pattern
```typescript
// page-objects/components/Navigation.ts
export class NavigationComponent {
  constructor(private page: Page) {}
  
  readonly homeLink = this.page.locator('a[href="/"]');
  readonly listingsLink = this.page.locator('a[href="/listings"]');
  readonly aboutLink = this.page.locator('a[href="/about"]');
  
  async navigateToHome(): Promise<void> {
    await this.homeLink.click();
  }
  
  async navigateToListings(): Promise<void> {
    await this.listingsLink.click();
  }
}

// page-objects/pages/HomePage.ts
export class HomePage {
  readonly navigation: NavigationComponent;
  readonly header: HeaderComponent;
  
  constructor(private page: Page) {
    this.navigation = new NavigationComponent(page);
    this.header = new HeaderComponent(page);
  }
  
  async goto(): Promise<void> {
    await this.page.goto('/');
  }
}
```

#### 6. Helper Pattern
```typescript
// helpers.ts
export function getEmail(): string {
  return `test_${Date.now()}_${Math.random().toString(36).substring(7)}@example.com`;
}

export function getMobileNumber(): string {
  return `+1${Math.floor(Math.random() * 9000000000) + 1000000000}`;
}

export function getRandomDate(
  start: Date = new Date(2000, 0, 1),
  end: Date = new Date()
): Date {
  return new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  );
}

export async function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// imap.helper.ts
export async function getUnreadEmailBySubject(
  subject: string
): Promise<string | null> {
  // IMAP logic to get email
}

// pdf.helper.ts
export async function getTextFromPdf(
  path: string
): Promise<string> {
  // PDF parsing logic
}
```

### 💡 Унікальні підходи Yachtway

1. **Auth Setup Project** - окремий проект для збереження auth states
2. **Singleton Controllers** - експортовані екземпляри контролерів
3. **Data-Driven з user roles** - тести для всіх ролей одночасно
4. **Helper функції** - IMAP, PDF, utilities
5. **Testomat.io integration** - трекінг тестів через теги
6. **Multi-project structure** - окремі проекти для setup, e2e, api

---

## Порівняння підходів

| Аспект | Pecode | Yachtway |
|--------|--------|----------|
| **Fixtures** | Fixture Composition (mergeTests) | Auth Setup Project |
| **Cleanup** | trackEntity (auto) | Teardown projects |
| **API Calls** | Through fixtures | Through controllers |
| **Auth** | storageState in fixtures | storageState files |
| **Data Creation** | Data generators | Faker.js factories |
| **Page Objects** | Application Class + Components | Direct Page Objects + Components |
| **Structure** | Hierarchical fixtures | Multiple projects |
| **Controllers** | Part of API class | Separate singletons |

### Спільні підходи:
✅ Page Object Model  
✅ Component Pattern  
✅ TypeScript strong typing  
✅ Test data factories  
✅ Setup/Teardown  

### Унікальні риси Pecode:
- mergeTests для fixture composition
- trackEntity для auto-cleanup
- Application Class як entry point
- API-First Setup approach

### Унікальні риси Yachtway:
- Auth Setup як окремий проект
- Singleton controllers
- Data-Driven testing з roles
- IMAP та PDF helpers
- Testomat.io integration

---

## Що можна взяти для свого проекту

### З Pecode:
1. **Fixture Composition** - якщо потрібна модульність
2. **trackEntity** - для автоматичного cleanup
3. **Application Class** - для централізованого доступу
4. **Component composition** - для переісних компонентів

### З Yachtway:
1. **Auth Setup Project** - для швидкого запуску тестів
2. **Controller Pattern** - для чіткої структури API тестів
3. **Data-Driven testing** - для параметризованих тестів
4. **Helper utilities** - IMAP, PDF, та інші helpers

### Рекомендована комбінація:
```
Твій проект:
├── fixtures/                     # Від Pecode
│   ├── baseFixture.ts
│   ├── apiFixture.ts            # Controllers
│   ├── entityFixtures.ts        # Create entities
│   └── trackingFixture.ts       # Auto-cleanup
│
├── api-controllers/             # Від Yachtway
│   ├── auth.controller.ts
│   └── user.controller.ts
│
├── page-objects/                # Обидва
│   ├── components/             # Yachtway style
│   └── pages/                  # Pecode Application style
│
├── test-data/                   # Yachtway
│   └── factories.ts            # Faker.js
│
├── helpers/                     # Yachtway
│   └── utilities.ts
│
└── tests/
    ├── setup/                   # Yachtway
    │   └── auth.setup.ts
    └── e2e/
        └── *.test.ts
```

---

## Підсумок

Обидва проекти демонструють **професійний рівень** автоматизації:

**Pecode** - складніша архітектура з унікальним підходом до fixtures  
**Yachtway** - класичніша структура з добре організованими компонентами

Найкраще - **комбінувати** сильні сторони обох підходів для свого проекту! 🚀

---

*Базовано на реальних проектах Pecode (Hypnos Virtual) та Yachtway UI Tests*

