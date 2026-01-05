/**
 * Module 1: TypeScript Basics - Types and Interfaces
 * 
 * Topics covered:
 * - Primitive types
 * - Object types
 * - Interfaces
 * - Type aliases
 * - Union and Intersection types
 */

// ========================================
// 1. PRIMITIVE TYPES
// ========================================

// Basic types
const userName: string = "John Doe";
const age: number = 30;
const isActive: boolean = true;
const notDefined: undefined = undefined;
const empty: null = null;

// Array types
const numbers: number[] = [1, 2, 3, 4, 5];
const names: Array<string> = ["Alice", "Bob", "Charlie"];

// Tuple types - fixed-length arrays with specific types
const userInfo: [string, number, boolean] = ["John", 30, true];

// Enum types
enum UserRole {
  Admin = "ADMIN",
  User = "USER",
  Guest = "GUEST"
}

const currentRole: UserRole = UserRole.Admin;

// Any and Unknown types
let dynamicValue: any = "string";
dynamicValue = 42; // No error

let unknownValue: unknown = "string";
// unknownValue.toUpperCase(); // Error: type checking required
if (typeof unknownValue === "string") {
  unknownValue.toUpperCase(); // OK
}

// Void, Never types
function logMessage(message: string): void {
  console.log(message);
}

function throwError(message: string): never {
  throw new Error(message);
}

// ========================================
// 2. INTERFACES
// ========================================

// Basic interface
interface User {
  id: number;
  name: string;
  email: string;
  age?: number; // Optional property
  readonly createdAt: Date; // Readonly property
}

const user: User = {
  id: 1,
  name: "John Doe",
  email: "john@example.com",
  createdAt: new Date()
};

// user.createdAt = new Date(); // Error: readonly property

// Interface with methods
interface UserService {
  getUser(id: number): User;
  createUser(user: Omit<User, 'id' | 'createdAt'>): User;
  updateUser(id: number, user: Partial<User>): User;
  deleteUser(id: number): void;
}

// Interface extension
interface AdminUser extends User {
  permissions: string[];
  role: UserRole;
}

// Interface for function types
interface SearchFunction {
  (source: string, subString: string): boolean;
}

const mySearch: SearchFunction = (source, subString) => {
  return source.includes(subString);
};

// ========================================
// 3. TYPE ALIASES
// ========================================

// Basic type alias
type ID = string | number;

type UserStatus = "active" | "inactive" | "suspended"; // Literal types

type Point = {
  x: number;
  y: number;
};

// Function type alias
type MathOperation = (a: number, b: number) => number;

const add: MathOperation = (a, b) => a + b;
const subtract: MathOperation = (a, b) => a - b;

// ========================================
// 4. UNION AND INTERSECTION TYPES
// ========================================

// Union types
type StringOrNumber = string | number;

function printId(id: StringOrNumber): void {
  if (typeof id === "string") {
    console.log(`String ID: ${id.toUpperCase()}`);
  } else {
    console.log(`Number ID: ${id.toFixed(2)}`);
  }
}

// Intersection types
type Timestamped = {
  createdAt: Date;
  updatedAt: Date;
};

type Entity = {
  id: number;
};

type TimestampedEntity = Entity & Timestamped;

const entity: TimestampedEntity = {
  id: 1,
  createdAt: new Date(),
  updatedAt: new Date()
};

// ========================================
// INTERVIEW QUESTIONS
// ========================================

/*
Q1: What's the difference between 'interface' and 'type'?
A: 
- Interfaces can be extended and merged (declaration merging)
- Types are more flexible (can use unions, intersections, mapped types)
- Interfaces are better for object shapes and class contracts
- Types are better for complex type compositions

Q2: What's the difference between 'any' and 'unknown'?
A:
- 'any' disables type checking completely
- 'unknown' requires type checking before use
- 'unknown' is type-safe, 'any' is not

Q3: When to use 'never' type?
A:
- Functions that never return (throw errors, infinite loops)
- Exhaustiveness checking in switch statements
- Type guards that eliminate all possibilities

Q4: What are literal types?
A: Types that represent exact values, not just general types
   Example: type Status = "success" | "error" | "pending"
*/

// ========================================
// EXERCISES
// ========================================

// Exercise 1: Create an interface for a Product with:
// - id (number), name (string), price (number)
// - optional description and category
// - readonly sku

// Exercise 2: Create a type alias for HTTP methods
// that can only be "GET" | "POST" | "PUT" | "DELETE"

// Exercise 3: Create an intersection type that combines:
// - A base Product type
// - An Inventory type (quantity, warehouse)
// - A Pricing type (discount, tax)

export {};

