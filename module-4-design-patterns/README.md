# Module 4: Design Patterns для Test Automation

## 📚 Огляд модуля

Цей модуль присвячений патернам проектування, які використовуються в професійній автоматизації тестування. Всі приклади базуються на **реальних проектах** (Pecode та Yachtway).

---

## 📖 Структура модуля

### 4.1 SOLID Principles
**Файл:** `01-solid-principles.ts`

**Що вивчиш:**
- Single Responsibility Principle (SRP)
- Open/Closed Principle (OCP)
- Liskov Substitution Principle (LSP)
- Interface Segregation Principle (ISP)
- Dependency Inversion Principle (DIP)

**Реальні приклади з проектів:**
- ✅ LoginPage (Yachtway) - SRP
- ✅ Component pattern (Pecode) - OCP
- ✅ AppPage hierarchy (Pecode) - LSP
- ✅ Розділені інтерфейси для контролерів (Yachtway) - ISP
- ✅ API Client abstraction (Pecode) - DIP

**Час на вивчення:** 3-4 години

---

### 4.2 Page Object Model (POM)
**Файл:** `02-page-object-model.ts`

**Що вивчиш:**
- Classic Page Object Model
- Page Factory Pattern
- Component Pattern
- Base Page Pattern
- Application Class Pattern
- Fluent API Pattern
- Best Practices та Anti-Patterns

**Реальні приклади з проектів:**
- ✅ YachtwayLoginPage (Yachtway)
- ✅ ManageDevicesPage (Pecode)
- ✅ TableComponent (Pecode)
- ✅ NavigationComponent (Yachtway)
- ✅ Application Class (Pecode)

**Час на вивчення:** 4-5 годин

---

### 4.3 Test Automation Patterns
**Файл:** `03-test-patterns.ts`

**Що вивчиш:**
- Controller/Service Pattern
- Factory Pattern
- Builder Pattern
- Fixture Pattern
- Setup/Teardown Pattern
- Data-Driven Testing
- Helper/Utility Pattern
- Singleton Pattern

**Реальні приклади з проектів:**
- ✅ AuthController, ListingController (Yachtway)
- ✅ Test Data Factory (обидва проекти)
- ✅ Tracking Fixture (Pecode)
- ✅ Setup/Teardown (Yachtway)
- ✅ Data-Driven Tests з user roles (Yachtway)

**Час на вивчення:** 4-5 годин

---

## 🎯 Реальні проекти для аналізу

### Проект 1: Pecode (Hypnos Virtual Frontend)
**Шлях:** `D:\PET project\testArchitecture\pecode`

**Ключові особливості:**
- ✅ Fixture Composition (mergeTests)
- ✅ Tracking Fixture для auto-cleanup
- ✅ Component-based Page Objects
- ✅ API-First Setup approach
- ✅ Entity Fixtures hierarchy

**Основні патерни:**
```
baseFixture
    ↓
adminFixture (adminApi, browser)
    ↓
entityFixtures (createPalette, createDevice, createPatient)
    ↓
usersFixture (createBlissTheraOwner)
    ↓
trackingFixture (trackEntity, auto-cleanup)
    ↓
rolesFixture (merge всіх fixtures)
```

**Приклад архітектури:**
```typescript
// Fixture Composition
export const test = mergeTests(trackingTest, userTest);

// Auto-Cleanup Pattern
trackEntity('device', deviceId);
// Автоматично видалиться в cleanup фазі

// Component Pattern
app.manageDevices.table.expectTableLoadedWithRows()
// └─ app: Application
//    └─ manageDevices: Page Object
//       └─ table: Component
```

**Документація:**
- [ARCHITECTURE_1.md](../../testArchitecture/pecode/ARCHITECTURE_1.md)
- [README_ARCHITECTURE.md](../../testArchitecture/pecode/README_ARCHITECTURE.md)

---

### Проект 2: Yachtway UI Tests
**Шлях:** `D:\PET project\testArchitecture\yachtway`

**Ключові особливості:**
- ✅ Page Object Model з компонентами
- ✅ Controller Pattern для API
- ✅ Factory Pattern для тестових даних
- ✅ Setup/Teardown для auth states
- ✅ Data-Driven Testing з user roles
- ✅ Singleton контролери

**Основні патерни:**
```
Page Objects (LoginPage, HomePage, etc.)
    ↓
Components (Navigation, Header, Profile)
    ↓
API Controllers (AuthController, ListingController)
    ↓
Test Data Factory (generateUser, generateListing)
```

**Приклад структури:**
```typescript
// Page Object with Components
class HomePage {
  readonly navigation: NavigationComponent;
  readonly header: HeaderComponent;
  
  constructor(page: Page) {
    this.navigation = new NavigationComponent(page);
    this.header = new HeaderComponent(page);
  }
}

// Controller Pattern
class AuthController {
  async signIn(email: string, password: string) {
    const response = await this.request.post('/auth/signin', {
      data: { email, password }
    });
    return { token: response.tokens.access };
  }
}

// Data-Driven Testing
const users = [
  { role: "Shipyard", email: "...", password: "..." },
  { role: "Dealer", email: "...", password: "..." }
];

for (const user of users) {
  test(`Sign In as ${user.role}`, async ({ page }) => {
    await loginPage.login(user.email, user.password);
  });
}
```

**Документація:**
- [ARCHITECTURE.md](../../testArchitecture/yachtway/ARCHITECTURE.md)

---

## 🚀 Як використовувати цей модуль

### Крок 1: Теорія (3-4 години)
```bash
# Прочитай файли послідовно
1. 01-solid-principles.ts     # SOLID принципи
2. 02-page-object-model.ts    # POM та Component Pattern
3. 03-test-patterns.ts        # Інші патерни
```

### Крок 2: Аналіз реальних проектів (2-3 години)
```bash
# Подивись на реальні приклади
1. Відкрий D:\PET project\testArchitecture\pecode\ARCHITECTURE_1.md
2. Проаналізуй структуру fixtures
3. Подивись на Component pattern в page objects

4. Відкрий D:\PET project\testArchitecture\yachtway\ARCHITECTURE.md
5. Проаналізуй Controller pattern
6. Подивись на Data-Driven Testing
```

### Крок 3: Практика (4-5 годин)
```bash
# Створи власний тестовий фреймворк
1. Створи Base Page class
2. Створи 2-3 Page Objects з компонентами
3. Створи API Controller
4. Створи Data Factory
5. Додай Fixture для setup/cleanup
6. Напиши Data-Driven тест
```

---

## 📊 Порівняльна таблиця патернів

| Патерн | Призначення | Коли використовувати | Приклад проекту |
|--------|-------------|---------------------|-----------------|
| **Page Object Model** | Інкапсуляція UI логіки | Завжди для UI тестів | Обидва |
| **Component Pattern** | Переісні UI компоненти | Header, Modal, Table | Обидва |
| **Controller Pattern** | API взаємодія | API тести, Setup | Yachtway |
| **Factory Pattern** | Створення тестових даних | Завжди | Обидва |
| **Builder Pattern** | Складні об'єкти | Request builder, Form data | - |
| **Fixture Pattern** | Setup/Teardown | Підготовка середовища | Pecode |
| **Singleton Pattern** | Єдиний екземпляр | Config, Controllers | Yachtway |
| **Data-Driven** | Множина тест-кейсів | Параметризовані тести | Yachtway |

---

## 🎓 Навчальний план

### День 1: SOLID Principles (3-4 години)
- [ ] Прочитай 01-solid-principles.ts
- [ ] Запиши приклади кожного принципу
- [ ] Проаналізуй приклади з Pecode
- [ ] Спробуй застосувати SRP до існуючого коду

**Практика:**
```typescript
// Створи UserService з правильним SRP
// - Окремий Validator
// - Окремий API Client
// - Окремий Logger
```

### День 2: Page Object Model (4-5 годин)
- [ ] Прочитай 02-page-object-model.ts
- [ ] Створи Base Page class
- [ ] Створи Login Page Object
- [ ] Виділи Navigation в окремий компонент
- [ ] Проаналізуй TableComponent з Pecode

**Практика:**
```typescript
// Створи Page Object для:
// 1. HomePage з Navigation та Header компонентами
// 2. ProductPage з Product Card компонентом
// 3. CartPage з Cart Items компонентом
```

### День 3: Test Automation Patterns (4-5 годин)
- [ ] Прочитай 03-test-patterns.ts
- [ ] Створи API Controller
- [ ] Створи Data Factory
- [ ] Реалізуй Fixture Pattern
- [ ] Напиши Data-Driven тест

**Практика:**
```typescript
// Створи:
// 1. AuthController з signIn/signUp методами
// 2. UserFactory для генерації тестових даних
// 3. TrackingFixture для auto-cleanup
// 4. Data-Driven тест для різних user roles
```

### День 4-5: Інтеграція та Проект (6-8 годин)
- [ ] Поєднай всі патерни в один фреймворк
- [ ] Створи структуру проекту як в Yachtway
- [ ] Додай всі необхідні patterns
- [ ] Напиши 5-10 тестів
- [ ] Створи README для проекту

---

## 💡 Best Practices

### ✅ DO:
1. **Використовуй Page Object Model** для всіх UI тестів
2. **Виділяй компоненти** (Header, Modal, Table)
3. **Створюй Base Page** з common методами
4. **Використовуй Controller Pattern** для API
5. **Створюй Data Factories** замість hardcode
6. **Впроваджуй Fixture Pattern** для setup/cleanup
7. **Застосовуй SOLID принципи** до тестового коду
8. **Документуй архітектуру** як в Pecode

### ❌ DON'T:
1. **Не хардкодь селектори** в тестах
2. **Не дублюй код** між тестами
3. **Не змішуй UI та API логіку** в одному класі
4. **Не ігноруй cleanup** після тестів
5. **Не створюй God Objects** (занадто великі класи)
6. **Не пиши assertions** в Page Objects
7. **Не використовуй глобальні змінні** без потреби

---

## 🔗 Додаткові ресурси

### Книги
- "Design Patterns" - Gang of Four
- "Test Driven Development" - Kent Beck
- "Growing Object-Oriented Software, Guided by Tests" - Freeman & Pryce

### Статті
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Page Object Model Tutorial](https://www.selenium.dev/documentation/test_practices/encouraged/page_object_models/)
- [SOLID Principles](https://www.digitalocean.com/community/conceptual-articles/s-o-l-i-d-the-first-five-principles-of-object-oriented-design)

### Відео
- [Playwright: Page Object Model](https://www.youtube.com/results?search_query=playwright+page+object+model)
- [SOLID Principles Explained](https://www.youtube.com/results?search_query=solid+principles+explained)

---

## ✅ Checklist готовності

Після завершення модуля ти повинен вміти:

### SOLID Principles
- [ ] Пояснити кожен з 5 принципів
- [ ] Навести приклади з реальних проектів
- [ ] Застосувати SRP до тестового коду
- [ ] Використати DIP для dependency injection

### Page Object Model
- [ ] Створити Page Object з нуля
- [ ] Виділити компоненти з Page Object
- [ ] Створити Base Page з common методами
- [ ] Організувати структуру Page Objects

### Test Patterns
- [ ] Створити API Controller
- [ ] Реалізувати Data Factory
- [ ] Написати Fixture з cleanup
- [ ] Створити Data-Driven тест
- [ ] Використати Builder Pattern

### Архітектура
- [ ] Спроектувати тестовий фреймворк
- [ ] Організувати файлову структуру
- [ ] Документувати архітектурні рішення
- [ ] Пояснити dependency flow

---

## 🎯 Проектне завдання

### Створи власний тестовий фреймворк

**Вимоги:**
1. Base Page class з common методами
2. Мінімум 3 Page Objects з компонентами
3. 2 API Controllers
4. Data Factory для тестових даних
5. Fixture для setup/cleanup
6. 5 Data-Driven тестів
7. README з архітектурою

**Структура:**
```
my-test-framework/
├── page-objects/
│   ├── base/
│   │   └── BasePage.ts
│   ├── components/
│   │   ├── Header.ts
│   │   ├── Navigation.ts
│   │   └── Modal.ts
│   └── pages/
│       ├── LoginPage.ts
│       ├── HomePage.ts
│       └── ProductPage.ts
├── api-controllers/
│   ├── AuthController.ts
│   └── ProductController.ts
├── fixtures/
│   ├── baseFixture.ts
│   └── authFixture.ts
├── test-data/
│   ├── UserFactory.ts
│   └── ProductFactory.ts
├── tests/
│   ├── auth.test.ts
│   └── products.test.ts
└── README.md
```

---

## 📞 Питання?

Якщо щось незрозуміло:
1. Перечитай конкретний розділ
2. Подивись на реальні приклади в проектах
3. Спробуй імплементувати самостійно
4. Порівняй з прикладами з Pecode/Yachtway

---

**Успіхів у вивченні патернів проектування! 🚀**

---

<p align="center">
  Приклади базуються на реальних проектах:<br>
  <strong>Pecode (Hypnos Virtual)</strong> та <strong>Yachtway UI Tests</strong>
</p>

