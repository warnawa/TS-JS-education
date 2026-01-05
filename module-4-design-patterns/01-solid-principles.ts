/**
 * Module 4: Design Patterns - SOLID Principles
 * 
 * SOLID - це п'ять принципів об'єктно-орієнтованого програмування,
 * які допомагають створювати підтримуваний та масштабований код.
 * 
 * Topics covered:
 * - Single Responsibility Principle (SRP)
 * - Open/Closed Principle (OCP)
 * - Liskov Substitution Principle (LSP)
 * - Interface Segregation Principle (ISP)
 * - Dependency Inversion Principle (DIP)
 */

import { Page, Locator } from '@playwright/test';

// ========================================
// 1. SINGLE RESPONSIBILITY PRINCIPLE (SRP)
// ========================================
// "Клас повинен мати тільки одну причину для зміни"

// ❌ BAD - клас має багато відповідальностей
class BadUserManager {
  async createUser(data: any) {
    // Валідація
    if (!data.email) throw new Error('Email required');
    
    // API виклик
    const response = await fetch('/api/users', {
      method: 'POST',
      body: JSON.stringify(data)
    });
    
    // Логування
    console.log('User created:', data);
    
    // Відправка email
    await this.sendWelcomeEmail(data.email);
    
    return response.json();
  }
  
  private async sendWelcomeEmail(email: string) {
    // Email logic
  }
}

// ✅ GOOD - кожен клас має одну відповідальність
class UserValidator {
  validate(data: any): boolean {
    if (!data.email) throw new Error('Email required');
    if (!data.password) throw new Error('Password required');
    return true;
  }
}

class UserApiClient {
  async create(data: any) {
    const response = await fetch('/api/users', {
      method: 'POST',
      body: JSON.stringify(data)
    });
    return response.json();
  }
}

class EmailService {
  async sendWelcomeEmail(email: string) {
    // Email sending logic
  }
}

class Logger {
  log(message: string, data?: any) {
    console.log(`[${new Date().toISOString()}] ${message}`, data);
  }
}

// Використання
class UserService {
  constructor(
    private validator: UserValidator,
    private apiClient: UserApiClient,
    private emailService: EmailService,
    private logger: Logger
  ) {}
  
  async createUser(data: any) {
    this.validator.validate(data);
    const user = await this.apiClient.create(data);
    this.logger.log('User created', user);
    await this.emailService.sendWelcomeEmail(data.email);
    return user;
  }
}

// ========================================
// ПРИКЛАД З РЕАЛЬНОГО ПРОЕКТУ (Yachtway)
// ========================================

// ✅ LoginPage - тільки логіка входу
class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = this.page.locator('[name="email"]');
    this.passwordInput = this.page.locator('[name="password"]');
    this.submitButton = this.page.locator('button[type="submit"]');
  }

  async fillCredentials(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  async submit() {
    await this.submitButton.click();
  }

  async login(email: string, password: string) {
    await this.fillCredentials(email, password);
    await this.submit();
  }
}

// ✅ AuthController - тільки API аутентифікації
class AuthController {
  constructor(private baseUrl: string) {}

  async signIn(email: string, password: string) {
    const response = await fetch(`${this.baseUrl}/auth/signin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const body = await response.json();
    
    return {
      statusCode: response.status,
      body,
      token: body.tokens?.access
    };
  }
}

// ========================================
// 2. OPEN/CLOSED PRINCIPLE (OCP)
// ========================================
// "Класи повинні бути відкриті для розширення, але закриті для модифікації"

// ❌ BAD - потрібно модифікувати код для додавання нових типів
class BadReportGenerator {
  generateReport(type: string, data: any) {
    if (type === 'PDF') {
      return this.generatePDF(data);
    } else if (type === 'Excel') {
      return this.generateExcel(data);
    } else if (type === 'CSV') {
      return this.generateCSV(data);
    }
    // Додавання нового типу потребує модифікації цього методу
  }
  
  private generatePDF(data: any) { /* ... */ }
  private generateExcel(data: any) { /* ... */ }
  private generateCSV(data: any) { /* ... */ }
}

// ✅ GOOD - можна розширювати без модифікації
interface ReportGenerator {
  generate(data: any): string;
}

class PDFReportGenerator implements ReportGenerator {
  generate(data: any): string {
    return `PDF Report: ${JSON.stringify(data)}`;
  }
}

class ExcelReportGenerator implements ReportGenerator {
  generate(data: any): string {
    return `Excel Report: ${JSON.stringify(data)}`;
  }
}

class CSVReportGenerator implements ReportGenerator {
  generate(data: any): string {
    return `CSV Report: ${JSON.stringify(data)}`;
  }
}

// Легко додати новий тип без модифікації існуючого коду
class JSONReportGenerator implements ReportGenerator {
  generate(data: any): string {
    return JSON.stringify(data, null, 2);
  }
}

class ReportService {
  constructor(private generator: ReportGenerator) {}
  
  createReport(data: any): string {
    return this.generator.generate(data);
  }
}

// ========================================
// ПРИКЛАД З РЕАЛЬНОГО ПРОЕКТУ (Pecode)
// ========================================

// ✅ Базовий клас компонента
abstract class Component {
  constructor(protected page: Page) {}
  
  abstract getLocator(): Locator;
  
  async isVisible(): Promise<boolean> {
    return await this.getLocator().isVisible();
  }
}

// ✅ Розширення без модифікації базового класу
class TableComponent extends Component {
  getLocator(): Locator {
    return this.page.locator('.table');
  }
  
  async getRowCount(): Promise<number> {
    return await this.page.locator('.table tbody tr').count();
  }
  
  async expectTableLoadedWithRows(): Promise<void> {
    await this.page.locator('.table tbody tr').first().waitFor();
    const count = await this.getRowCount();
    if (count === 0) {
      throw new Error('Table has no rows');
    }
  }
}

class ModalComponent extends Component {
  getLocator(): Locator {
    return this.page.locator('.modal');
  }
  
  async close(): Promise<void> {
    await this.page.locator('.modal .close-button').click();
  }
}

// ========================================
// 3. LISKOV SUBSTITUTION PRINCIPLE (LSP)
// ========================================
// "Об'єкти підкласів повинні замінювати об'єкти базових класів без зміни поведінки"

// ❌ BAD - порушує LSP
class Bird {
  fly(): void {
    console.log('Flying...');
  }
}

class Penguin extends Bird {
  fly(): void {
    throw new Error('Penguins cannot fly!'); // Порушення LSP
  }
}

function makeBirdFly(bird: Bird) {
  bird.fly(); // Може викинути помилку для Penguin
}

// ✅ GOOD - дотримується LSP
interface Flyable {
  fly(): void;
}

interface Swimmable {
  swim(): void;
}

class GoodBird implements Flyable {
  fly(): void {
    console.log('Flying...');
  }
}

class GoodPenguin implements Swimmable {
  swim(): void {
    console.log('Swimming...');
  }
}

function makeFlyableObjectFly(flyable: Flyable) {
  flyable.fly(); // Гарантовано працює
}

// ========================================
// ПРИКЛАД З РЕАЛЬНОГО ПРОЕКТУ
// ========================================

// ✅ Базовий клас AppPage
abstract class AppPage {
  constructor(protected page: Page) {}
  
  abstract open(): Promise<void>;
  
  async waitForLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }
}

// ✅ Всі підкласи можна замінити базовим класом
class ManageDevicesPage extends AppPage {
  async open(): Promise<void> {
    await this.page.goto('/owner/devices');
    await this.waitForLoad();
  }
  
  async getDeviceCount(): Promise<number> {
    return await this.page.locator('.device-card').count();
  }
}

class DashboardPage extends AppPage {
  async open(): Promise<void> {
    await this.page.goto('/dashboard');
    await this.waitForLoad();
  }
}

// Функція приймає будь-який AppPage
async function navigateToPage(appPage: AppPage) {
  await appPage.open(); // Працює для всіх підкласів
}

// ========================================
// 4. INTERFACE SEGREGATION PRINCIPLE (ISP)
// ========================================
// "Клієнти не повинні залежати від інтерфейсів, які вони не використовують"

// ❌ BAD - занадто великий інтерфейс
interface BadWorker {
  work(): void;
  eat(): void;
  sleep(): void;
  code(): void;
  design(): void;
  manage(): void;
}

class BadDeveloper implements BadWorker {
  work(): void { console.log('Working...'); }
  eat(): void { console.log('Eating...'); }
  sleep(): void { console.log('Sleeping...'); }
  code(): void { console.log('Coding...'); }
  design(): void { throw new Error('Developer does not design'); } // Непотрібний метод
  manage(): void { throw new Error('Developer does not manage'); } // Непотрібний метод
}

// ✅ GOOD - розділені інтерфейси
interface Workable {
  work(): void;
}

interface Eatable {
  eat(): void;
}

interface Sleepable {
  sleep(): void;
}

interface Codeable {
  code(): void;
}

interface Designable {
  design(): void;
}

interface Manageable {
  manage(): void;
}

class Developer implements Workable, Eatable, Sleepable, Codeable {
  work(): void { console.log('Working...'); }
  eat(): void { console.log('Eating...'); }
  sleep(): void { console.log('Sleeping...'); }
  code(): void { console.log('Coding...'); }
}

class Designer implements Workable, Eatable, Sleepable, Designable {
  work(): void { console.log('Working...'); }
  eat(): void { console.log('Eating...'); }
  sleep(): void { console.log('Sleeping...'); }
  design(): void { console.log('Designing...'); }
}

// ========================================
// ПРИКЛАД З РЕАЛЬНОГО ПРОЕКТУ (Yachtway)
// ========================================

// ✅ Розділені інтерфейси для різних контролерів
interface Creatable<T> {
  create(data: T): Promise<any>;
}

interface Readable<T> {
  getById(id: string): Promise<T>;
  getAll(): Promise<T[]>;
}

interface Updatable<T> {
  update(id: string, data: Partial<T>): Promise<T>;
}

interface Deletable {
  delete(id: string): Promise<void>;
}

// Listing Controller використовує всі операції
class ListingController implements Creatable<any>, Readable<any>, Updatable<any>, Deletable {
  async create(data: any): Promise<any> { /* ... */ return {}; }
  async getById(id: string): Promise<any> { /* ... */ return {}; }
  async getAll(): Promise<any[]> { /* ... */ return []; }
  async update(id: string, data: Partial<any>): Promise<any> { /* ... */ return {}; }
  async delete(id: string): Promise<void> { /* ... */ }
}

// Auth Controller використовує тільки необхідні операції
class SimpleAuthController implements Creatable<any> {
  async create(data: any): Promise<any> {
    // Sign up logic
    return {};
  }
}

// ========================================
// 5. DEPENDENCY INVERSION PRINCIPLE (DIP)
// ========================================
// "Високорівневі модулі не повинні залежати від низькорівневих. 
// Обидва повинні залежати від абстракцій"

// ❌ BAD - залежність від конкретної реалізації
class BadEmailSender {
  sendEmail(to: string, subject: string, body: string) {
    console.log(`Sending email to ${to}`);
  }
}

class BadUserNotifier {
  private emailSender = new BadEmailSender(); // Жорстка залежність
  
  notifyUser(email: string) {
    this.emailSender.sendEmail(email, 'Notification', 'You have a notification');
  }
}

// ✅ GOOD - залежність від абстракції
interface MessageSender {
  send(to: string, subject: string, body: string): Promise<void>;
}

class EmailSender implements MessageSender {
  async send(to: string, subject: string, body: string): Promise<void> {
    console.log(`Sending email to ${to}`);
  }
}

class SMSSender implements MessageSender {
  async send(to: string, subject: string, body: string): Promise<void> {
    console.log(`Sending SMS to ${to}: ${body}`);
  }
}

class PushNotificationSender implements MessageSender {
  async send(to: string, subject: string, body: string): Promise<void> {
    console.log(`Sending push notification to ${to}`);
  }
}

class UserNotifier {
  constructor(private messageSender: MessageSender) {} // Dependency Injection
  
  async notifyUser(recipient: string) {
    await this.messageSender.send(
      recipient,
      'Notification',
      'You have a notification'
    );
  }
}

// Використання
const emailNotifier = new UserNotifier(new EmailSender());
const smsNotifier = new UserNotifier(new SMSSender());
const pushNotifier = new UserNotifier(new PushNotificationSender());

// ========================================
// ПРИКЛАД З РЕАЛЬНОГО ПРОЕКТУ (Pecode)
// ========================================

// ✅ Абстракція для API клієнта
interface ApiClient {
  request<T>(endpoint: string, options?: any): Promise<T>;
}

// ✅ Конкретна реалізація
class PlaywrightApiClient implements ApiClient {
  constructor(private context: any) {}
  
  async request<T>(endpoint: string, options?: any): Promise<T> {
    const response = await this.context.request(endpoint, options);
    return await response.json();
  }
}

// ✅ Контролер залежить від абстракції
class PaletteController {
  constructor(private apiClient: ApiClient) {}
  
  async createPalette(data: any): Promise<number> {
    const result = await this.apiClient.request<{id: number}>('/api/palette', {
      method: 'POST',
      data
    });
    return result.id;
  }
}

// Легко замінити реалізацію
class FetchApiClient implements ApiClient {
  async request<T>(endpoint: string, options?: any): Promise<T> {
    const response = await fetch(endpoint, options);
    return await response.json();
  }
}

// ========================================
// КОМБІНАЦІЯ ВСІХ SOLID ПРИНЦИПІВ
// ========================================

// Реальний приклад з тестового фреймворку
interface DataGenerator<T> {
  generate(): T;
}

interface DataValidator<T> {
  validate(data: T): boolean;
}

interface DataPersister<T> {
  save(data: T): Promise<void>;
}

// SRP - кожен клас має одну відповідальність
class UserDataGenerator implements DataGenerator<any> {
  generate(): any {
    return {
      name: 'John Doe',
      email: `user_${Date.now()}@example.com`,
      password: 'Password123!'
    };
  }
}

class UserDataValidator implements DataValidator<any> {
  validate(data: any): boolean {
    return !!(data.name && data.email && data.password);
  }
}

// OCP - можна розширювати без модифікації
class ApiDataPersister implements DataPersister<any> {
  constructor(private apiClient: ApiClient) {}
  
  async save(data: any): Promise<void> {
    await this.apiClient.request('/api/users', {
      method: 'POST',
      data
    });
  }
}

// DIP - залежності через абстракції
class TestDataManager {
  constructor(
    private generator: DataGenerator<any>,
    private validator: DataValidator<any>,
    private persister: DataPersister<any>
  ) {}
  
  async createTestData(): Promise<any> {
    const data = this.generator.generate();
    
    if (!this.validator.validate(data)) {
      throw new Error('Invalid data');
    }
    
    await this.persister.save(data);
    return data;
  }
}

// ========================================
// INTERVIEW QUESTIONS
// ========================================

/*
Q1: Що таке SOLID принципи?
A: П'ять принципів ООП для створення підтримуваного коду:
   - SRP: Single Responsibility Principle
   - OCP: Open/Closed Principle
   - LSP: Liskov Substitution Principle
   - ISP: Interface Segregation Principle
   - DIP: Dependency Inversion Principle

Q2: Чому важливий Single Responsibility Principle?
A: 
- Легше розуміти код
- Легше тестувати
- Легше підтримувати
- Зменшує coupling
- Підвищує cohesion

Q3: Як застосовувати Open/Closed Principle?
A: 
- Використовувати абстракції (interfaces)
- Розширювати через наслідування
- Уникати модифікації існуючого коду
- Використовувати Strategy pattern

Q4: Що таке Dependency Injection?
A: Техніка реалізації DIP, де залежності передаються ззовні
   замість створення всередині класу

Q5: Як SOLID допомагає в тестуванні?
A:
- SRP: Легше тестувати малі класи
- OCP: Легко замінювати реалізації
- LSP: Можна тестувати через базові класи
- ISP: Легше створювати mock об'єкти
- DIP: Легко інжектити test doubles
*/

console.log('\n✅ Module 4.1 - SOLID Principles completed!');

export {};

