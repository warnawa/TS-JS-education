/**
 * Module 2: Advanced TypeScript - Utility Types
 * 
 * Topics covered:
 * - Built-in utility types
 * - Partial, Required, Readonly
 * - Pick, Omit, Record
 * - ReturnType, Parameters
 * - Custom utility types
 */

// ========================================
// 1. PARTIAL AND REQUIRED
// ========================================

interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  address: string;
}

// Partial - makes all properties optional
type PartialUser = Partial<User>;
// Equivalent to: { id?: number; name?: string; ... }

function updateUser(user: User, updates: Partial<User>): User {
  return { ...user, ...updates };
}

const user: User = {
  id: 1,
  name: "John",
  email: "john@example.com",
  age: 30,
  address: "123 Street"
};

const updatedUser = updateUser(user, { age: 31 }); // Only update age

// Required - makes all properties required
interface PartialConfig {
  host?: string;
  port?: number;
  debug?: boolean;
}

type RequiredConfig = Required<PartialConfig>;
// All properties now required

const config: RequiredConfig = {
  host: "localhost",
  port: 3000,
  debug: true // Must provide all properties
};

// ========================================
// 2. READONLY
// ========================================

// Readonly - makes all properties readonly
type ReadonlyUser = Readonly<User>;

const immutableUser: ReadonlyUser = {
  id: 1,
  name: "John",
  email: "john@example.com",
  age: 30,
  address: "123 Street"
};

// immutableUser.age = 31; // Error: readonly

// Deep readonly for nested objects
type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object
    ? DeepReadonly<T[P]>
    : T[P];
};

interface Company {
  name: string;
  address: {
    street: string;
    city: string;
  };
}

type ImmutableCompany = DeepReadonly<Company>;

// ========================================
// 3. PICK AND OMIT
// ========================================

// Pick - select specific properties
type UserPreview = Pick<User, 'id' | 'name' | 'email'>;
// Only id, name, email properties

const preview: UserPreview = {
  id: 1,
  name: "John",
  email: "john@example.com"
  // age and address not needed
};

// Omit - exclude specific properties
type UserWithoutPassword = Omit<User, 'id'>;
// All properties except id

type CreateUserDto = Omit<User, 'id'>; // For creating new users

function createUser(data: CreateUserDto): User {
  return {
    id: Math.random(),
    ...data
  };
}

// ========================================
// 4. RECORD
// ========================================

// Record - create object type with specific keys and value type
type UserRoles = 'admin' | 'user' | 'guest';

type RolePermissions = Record<UserRoles, string[]>;

const permissions: RolePermissions = {
  admin: ['read', 'write', 'delete'],
  user: ['read', 'write'],
  guest: ['read']
};

// Dynamic object type
type PageMeta = Record<string, { title: string; description: string }>;

const pages: PageMeta = {
  home: { title: "Home", description: "Welcome to our site" },
  about: { title: "About", description: "Learn more about us" },
  contact: { title: "Contact", description: "Get in touch" }
};

// ========================================
// 5. RETURNTYPE AND PARAMETERS
// ========================================

// ReturnType - extract return type from function
function getUser() {
  return {
    id: 1,
    name: "John",
    email: "john@example.com"
  };
}

type UserType = ReturnType<typeof getUser>;
// Type: { id: number; name: string; email: string; }

// Parameters - extract parameters as tuple
function updateProduct(id: number, name: string, price: number): void {
  console.log(`Updating product ${id}`);
}

type UpdateProductParams = Parameters<typeof updateProduct>;
// Type: [number, string, number]

function logUpdate(...args: UpdateProductParams): void {
  console.log('Update called with:', args);
  updateProduct(...args);
}

// ========================================
// 6. EXTRACT AND EXCLUDE
// ========================================

type Status = 'pending' | 'approved' | 'rejected' | 'cancelled';

// Extract - pick specific union members
type PositiveStatus = Extract<Status, 'approved' | 'pending'>;
// Type: "approved" | "pending"

// Exclude - remove specific union members
type ActiveStatus = Exclude<Status, 'cancelled'>;
// Type: "pending" | "approved" | "rejected"

// Extract function types from union
type Mixed = string | number | (() => void) | (() => string);
type Functions = Extract<Mixed, Function>;
// Type: (() => void) | (() => string)

// ========================================
// 7. NONNULLABLE
// ========================================

type NullableString = string | null | undefined;
type NonNullString = NonNullable<NullableString>;
// Type: string

function processValue(value: string | null | undefined): string {
  const nonNull: NonNullable<typeof value> = value ?? "default";
  return nonNull;
}

// ========================================
// 8. AWAITED
// ========================================

// Awaited - extract type from Promise
type PromiseType = Promise<User>;
type UnwrappedUser = Awaited<PromiseType>;
// Type: User

async function fetchUserData(): Promise<User> {
  return {
    id: 1,
    name: "John",
    email: "john@example.com",
    age: 30,
    address: "123 Street"
  };
}

type FetchedUserType = Awaited<ReturnType<typeof fetchUserData>>;
// Type: User

// ========================================
// 9. CUSTOM UTILITY TYPES
// ========================================

// Make specific properties optional
type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

type UserWithOptionalEmail = PartialBy<User, 'email' | 'address'>;
// email and address are optional, others required

// Make specific properties required
type RequiredBy<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

// Make properties mutable (opposite of Readonly)
type Mutable<T> = {
  -readonly [P in keyof T]: T[P];
};

type MutableUser = Mutable<ReadonlyUser>;

// Extract properties of specific type
type PropertiesOfType<T, U> = {
  [K in keyof T]: T[K] extends U ? K : never;
}[keyof T];

type NumberKeys = PropertiesOfType<User, number>;
// Type: "id" | "age"

type StringKeys = PropertiesOfType<User, string>;
// Type: "name" | "email" | "address"

// Create union type from object values
type ValueOf<T> = T[keyof T];

const STATUS_CODES = {
  OK: 200,
  NOT_FOUND: 404,
  SERVER_ERROR: 500
} as const;

type StatusCode = ValueOf<typeof STATUS_CODES>;
// Type: 200 | 404 | 500

// Flatten nested type
type Flatten<T> = T extends Array<infer U> ? U : T;

type StringArray = Flatten<string[]>;  // string
type NumberType = Flatten<number>;     // number

// Deep Partial
type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object
    ? DeepPartial<T[P]>
    : T[P];
};

interface NestedConfig {
  database: {
    host: string;
    port: number;
    credentials: {
      username: string;
      password: string;
    };
  };
}

type PartialConfig2 = DeepPartial<NestedConfig>;
// All properties at all levels are optional

// ========================================
// 10. CONDITIONAL TYPES
// ========================================

// Basic conditional type
type IsString<T> = T extends string ? true : false;

type Test1 = IsString<string>;  // true
type Test2 = IsString<number>;  // false

// Conditional type with inference
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

type Unwrapped1 = UnwrapPromise<Promise<string>>;  // string
type Unwrapped2 = UnwrapPromise<number>;           // number

// Distributive conditional types
type ToArray<T> = T extends any ? T[] : never;

type StringOrNumberArray = ToArray<string | number>;
// Type: string[] | number[]

// Function type manipulation
type FunctionPropertyNames<T> = {
  [K in keyof T]: T[K] extends Function ? K : never;
}[keyof T];

interface MixedInterface {
  name: string;
  age: number;
  greet(): void;
  sayHello(): string;
}

type FunctionKeys = FunctionPropertyNames<MixedInterface>;
// Type: "greet" | "sayHello"

// ========================================
// INTERVIEW QUESTIONS
// ========================================

/*
Q1: What's the difference between Pick and Omit?
A:
- Pick: selects specified properties
- Omit: excludes specified properties
Both create new types based on existing ones

Q2: When to use Partial vs Optional properties?
A:
- Partial: when you need a version of existing type with all optional
- Optional properties: when defining types where some fields are optional by design

Q3: What is Record and when to use it?
A: Record<K, V> creates an object type with keys K and values V.
   Use for dictionaries, mappings, and dynamic object shapes.

Q4: How does ReturnType work?
A: Extracts the return type of a function type.
   Uses conditional types and infer keyword internally.

Q5: What are mapped types?
A: Types that transform properties of existing types.
   Syntax: { [P in keyof T]: TransformationType }

Q6: What is the 'infer' keyword?
A: Used in conditional types to extract and store a type.
   Example: T extends Array<infer U> ? U : T
   Extracts element type U from array T
*/

// ========================================
// EXERCISES
// ========================================

// Exercise 1: Create a utility type 'Nullable<T>' that makes
// all properties nullable (T | null)

// Exercise 2: Create a utility type 'PickByType<T, U>' that
// picks all properties of type U from T

// Exercise 3: Create a utility type 'RequiredKeys<T>' that
// extracts all required property names from T

// Exercise 4: Create a utility type 'FunctionType<T>' that
// extracts all function types from T

// Exercise 5: Create a utility type 'PromiseType<T>' that
// wraps all properties in T with Promise<>

export {};

