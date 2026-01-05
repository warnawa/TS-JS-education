/**
 * Module 1: TypeScript Basics - Classes and OOP
 * 
 * Topics covered:
 * - Class basics
 * - Access modifiers
 * - Inheritance
 * - Abstract classes
 * - Static members
 * - Getters and setters
 */

// ========================================
// 1. CLASS BASICS
// ========================================

class Person {
  // Properties
  name: string;
  age: number;

  // Constructor
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  // Methods
  greet(): string {
    return `Hello, my name is ${this.name}`;
  }

  haveBirthday(): void {
    this.age++;
  }
}

const person = new Person("John", 30);
console.log(person.greet());

// ========================================
// 2. ACCESS MODIFIERS
// ========================================

class BankAccount {
  public accountNumber: string;     // Accessible everywhere
  private balance: number;           // Only within class
  protected owner: string;           // Within class and subclasses

  constructor(accountNumber: string, owner: string, initialBalance: number) {
    this.accountNumber = accountNumber;
    this.owner = owner;
    this.balance = initialBalance;
  }

  // Public method
  public deposit(amount: number): void {
    this.balance += amount;
  }

  // Public method accessing private property
  public getBalance(): number {
    return this.balance;
  }

  // Private method
  private calculateInterest(): number {
    return this.balance * 0.05;
  }

  // Protected method
  protected validateTransaction(amount: number): boolean {
    return amount > 0 && amount <= this.balance;
  }
}

const account = new BankAccount("123456", "John Doe", 1000);
console.log(account.accountNumber); // OK
// console.log(account.balance); // Error: private
account.deposit(500); // OK

// Parameter properties shorthand
class User {
  constructor(
    public id: number,
    public name: string,
    private password: string,
    protected role: string = "user"
  ) {
    // Properties automatically created and assigned
  }

  public authenticate(inputPassword: string): boolean {
    return this.password === inputPassword;
  }
}

// ========================================
// 3. INHERITANCE
// ========================================

class Animal {
  constructor(public name: string) {}

  move(distance: number = 0): void {
    console.log(`${this.name} moved ${distance}m`);
  }

  makeSound(): void {
    console.log("Some generic sound");
  }
}

class Dog extends Animal {
  constructor(name: string, public breed: string) {
    super(name); // Call parent constructor
  }

  // Override parent method
  makeSound(): void {
    console.log("Woof! Woof!");
  }

  // New method
  fetch(): void {
    console.log(`${this.name} is fetching the ball`);
  }
}

const dog = new Dog("Buddy", "Golden Retriever");
dog.makeSound(); // "Woof! Woof!"
dog.move(10); // "Buddy moved 10m"
dog.fetch(); // "Buddy is fetching the ball"

// ========================================
// 4. ABSTRACT CLASSES
// ========================================

abstract class Shape {
  constructor(public color: string) {}

  // Abstract method - must be implemented by subclasses
  abstract calculateArea(): number;
  abstract calculatePerimeter(): number;

  // Concrete method
  describe(): string {
    return `This is a ${this.color} shape with area ${this.calculateArea()}`;
  }
}

class Circle extends Shape {
  constructor(color: string, public radius: number) {
    super(color);
  }

  calculateArea(): number {
    return Math.PI * this.radius ** 2;
  }

  calculatePerimeter(): number {
    return 2 * Math.PI * this.radius;
  }
}

class Rectangle extends Shape {
  constructor(
    color: string,
    public width: number,
    public height: number
  ) {
    super(color);
  }

  calculateArea(): number {
    return this.width * this.height;
  }

  calculatePerimeter(): number {
    return 2 * (this.width + this.height);
  }
}

const circle = new Circle("red", 5);
const rectangle = new Rectangle("blue", 4, 6);

console.log(circle.describe());
// const shape = new Shape("green"); // Error: cannot instantiate abstract class

// ========================================
// 5. STATIC MEMBERS
// ========================================

class MathUtils {
  static PI: number = 3.14159;
  private static instance: MathUtils;

  // Private constructor for singleton pattern
  private constructor() {}

  // Static method
  static circleArea(radius: number): number {
    return this.PI * radius ** 2;
  }

  static getInstance(): MathUtils {
    if (!this.instance) {
      this.instance = new MathUtils();
    }
    return this.instance;
  }

  static isEven(num: number): boolean {
    return num % 2 === 0;
  }
}

console.log(MathUtils.PI); // 3.14159
console.log(MathUtils.circleArea(5)); // 78.53975
console.log(MathUtils.isEven(4)); // true

// ========================================
// 6. GETTERS AND SETTERS
// ========================================

class Temperature {
  private _celsius: number = 0;

  get celsius(): number {
    return this._celsius;
  }

  set celsius(value: number) {
    if (value < -273.15) {
      throw new Error("Temperature below absolute zero!");
    }
    this._celsius = value;
  }

  get fahrenheit(): number {
    return (this._celsius * 9/5) + 32;
  }

  set fahrenheit(value: number) {
    this._celsius = (value - 32) * 5/9;
  }
}

const temp = new Temperature();
temp.celsius = 25;
console.log(temp.fahrenheit); // 77
temp.fahrenheit = 86;
console.log(temp.celsius); // 30

// ========================================
// 7. IMPLEMENTING INTERFACES
// ========================================

interface Printable {
  print(): void;
}

interface Saveable {
  save(): Promise<void>;
}

class Document implements Printable, Saveable {
  constructor(
    public title: string,
    public content: string
  ) {}

  print(): void {
    console.log(`Printing: ${this.title}`);
    console.log(this.content);
  }

  async save(): Promise<void> {
    console.log(`Saving document: ${this.title}`);
    // Simulate async operation
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("Document saved!");
  }
}

// ========================================
// 8. ADVANCED PATTERNS
// ========================================

// Generic class
class DataStore<T> {
  private data: T[] = [];

  add(item: T): void {
    this.data.push(item);
  }

  get(index: number): T | undefined {
    return this.data[index];
  }

  getAll(): T[] {
    return [...this.data];
  }

  remove(index: number): void {
    this.data.splice(index, 1);
  }
}

interface Product {
  id: number;
  name: string;
  price: number;
}

const productStore = new DataStore<Product>();
productStore.add({ id: 1, name: "Laptop", price: 1000 });
productStore.add({ id: 2, name: "Mouse", price: 25 });

// Mixins pattern
type Constructor<T = {}> = new (...args: any[]) => T;

function Timestamped<TBase extends Constructor>(Base: TBase) {
  return class extends Base {
    createdAt: Date = new Date();
    updatedAt: Date = new Date();

    touch(): void {
      this.updatedAt = new Date();
    }
  };
}

function Tagged<TBase extends Constructor>(Base: TBase) {
  return class extends Base {
    tags: string[] = [];

    addTag(tag: string): void {
      this.tags.push(tag);
    }
  };
}

class BaseEntity {
  constructor(public id: number) {}
}

const TimestampedEntity = Timestamped(BaseEntity);
const TaggedTimestampedEntity = Tagged(Timestamped(BaseEntity));

const entity = new TaggedTimestampedEntity(1);
entity.addTag("important");
entity.touch();

// ========================================
// INTERVIEW QUESTIONS
// ========================================

/*
Q1: What are access modifiers in TypeScript?
A:
- public: accessible from anywhere (default)
- private: accessible only within the class
- protected: accessible within class and subclasses
- readonly: can only be set in constructor

Q2: What's the difference between abstract class and interface?
A:
Abstract class:
- Can have implementation
- Can have constructors
- Supports access modifiers
- Single inheritance only

Interface:
- No implementation
- No constructors
- All members are public
- Multiple inheritance (implements multiple interfaces)

Q3: When to use abstract class vs interface?
A:
Use abstract class when:
- Need shared implementation
- Need to define constructors
- Need access modifiers

Use interface when:
- Defining contracts
- Need multiple inheritance
- Describing object shapes

Q4: What are static members?
A: Members that belong to the class itself, not instances.
   Accessed via ClassName.member, not instance.member

Q5: What is the purpose of getters and setters?
A:
- Encapsulation: hide internal representation
- Validation: validate values before setting
- Computed properties: calculate values on the fly
- Side effects: trigger actions on get/set
*/

// ========================================
// EXERCISES
// ========================================

// Exercise 1: Create a class hierarchy for vehicles:
// - Abstract Vehicle class with brand, model, year
// - Car and Motorcycle subclasses
// - Implement start(), stop(), getInfo() methods

// Exercise 2: Create a generic Queue class with:
// - enqueue, dequeue, peek, isEmpty methods
// - Type-safe implementation

// Exercise 3: Implement a singleton Logger class with:
// - log, warn, error methods
// - Private constructor
// - getInstance static method

// Exercise 4: Create a class using mixins for:
// - A User class
// - Add Serializable mixin (toJSON, fromJSON)
// - Add Comparable mixin (equals, compare)

export {};

