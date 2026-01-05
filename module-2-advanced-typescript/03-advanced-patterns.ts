/**
 * Module 2: Advanced TypeScript - Advanced Patterns
 * 
 * Topics covered:
 * - Mapped types
 * - Conditional types
 * - Template literal types
 * - Type guards
 * - Discriminated unions
 * - Builder pattern
 */

// ========================================
// 1. MAPPED TYPES
// ========================================

// Basic mapped type
type ReadonlyType<T> = {
  readonly [P in keyof T]: T[P];
};

interface User {
  id: number;
  name: string;
  email: string;
}

type ReadonlyUser = ReadonlyType<User>;

// Optional mapped type
type OptionalType<T> = {
  [P in keyof T]?: T[P];
};

// Nullable mapped type
type Nullable<T> = {
  [P in keyof T]: T[P] | null;
};

// Remove readonly modifier
type Mutable<T> = {
  -readonly [P in keyof T]: T[P];
};

// Remove optional modifier
type Concrete<T> = {
  [P in keyof T]-?: T[P];
};

// Map to getters
type Getters<T> = {
  [P in keyof T as `get${Capitalize<string & P>}`]: () => T[P];
};

type UserGetters = Getters<User>;
// { getId: () => number; getName: () => string; getEmail: () => string; }

// Map to setters
type Setters<T> = {
  [P in keyof T as `set${Capitalize<string & P>}`]: (value: T[P]) => void;
};

// Combine getters and setters
type Accessors<T> = Getters<T> & Setters<T>;

// ========================================
// 2. CONDITIONAL TYPES ADVANCED
// ========================================

// Nested conditional types
type TypeName<T> = 
  T extends string ? "string" :
  T extends number ? "number" :
  T extends boolean ? "boolean" :
  T extends undefined ? "undefined" :
  T extends Function ? "function" :
  "object";

type T1 = TypeName<string>;    // "string"
type T2 = TypeName<number[]>;  // "object"

// Conditional type with inference
type UnpackArray<T> = T extends (infer U)[] ? U : T;

type StringType = UnpackArray<string[]>;  // string
type NumberType = UnpackArray<number>;    // number

// Function return type extraction
type GetReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

function getValue(): { x: number; y: number } {
  return { x: 1, y: 2 };
}

type ValueType = GetReturnType<typeof getValue>;
// { x: number; y: number }

// Promise unwrapping
type UnwrapPromise<T> = T extends Promise<infer U> 
  ? U extends Promise<any>
    ? UnwrapPromise<U>
    : U
  : T;

type P1 = UnwrapPromise<Promise<string>>;           // string
type P2 = UnwrapPromise<Promise<Promise<number>>>;  // number

// ========================================
// 3. TEMPLATE LITERAL TYPES
// ========================================

// Basic template literal type
type EventName = "click" | "focus" | "blur";
type EventHandler = `on${Capitalize<EventName>}`;
// "onClick" | "onFocus" | "onBlur"

// Combining template literals
type HTTPMethod = "GET" | "POST" | "PUT" | "DELETE";
type Endpoint = "/users" | "/products" | "/orders";
type APIRoute = `${HTTPMethod} ${Endpoint}`;
// "GET /users" | "POST /users" | ... (12 combinations)

// Nested template literals
type Prefix = "data" | "aria";
type Attribute = "label" | "role" | "hidden";
type HTMLAttribute = `${Prefix}-${Attribute}`;
// "data-label" | "data-role" | "data-hidden" | "aria-label" | ...

// CSS properties
type CSSProperty = "margin" | "padding";
type CSSDirection = "top" | "right" | "bottom" | "left";
type CSSPropertyName = `${CSSProperty}-${CSSDirection}`;
// "margin-top" | "margin-right" | ... (8 combinations)

// Extract type from template literal
type ExtractRouteParams<T extends string> = 
  T extends `${infer _Start}:${infer Param}/${infer Rest}`
    ? Param | ExtractRouteParams<`/${Rest}`>
    : T extends `${infer _Start}:${infer Param}`
      ? Param
      : never;

type RouteParams = ExtractRouteParams<"/users/:id/posts/:postId">;
// "id" | "postId"

// ========================================
// 4. TYPE GUARDS
// ========================================

// typeof type guard
function processValue(value: string | number): string {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else {
    return value.toFixed(2);
  }
}

// instanceof type guard
class Dog {
  bark() { console.log("Woof!"); }
}

class Cat {
  meow() { console.log("Meow!"); }
}

function makeSound(animal: Dog | Cat): void {
  if (animal instanceof Dog) {
    animal.bark();
  } else {
    animal.meow();
  }
}

// Custom type guard
interface Fish {
  swim(): void;
}

interface Bird {
  fly(): void;
}

function isFish(pet: Fish | Bird): pet is Fish {
  return (pet as Fish).swim !== undefined;
}

function move(pet: Fish | Bird): void {
  if (isFish(pet)) {
    pet.swim();
  } else {
    pet.fly();
  }
}

// Type predicate with generics
function isArray<T>(value: T | T[]): value is T[] {
  return Array.isArray(value);
}

// Assertion function
function assertIsString(value: unknown): asserts value is string {
  if (typeof value !== "string") {
    throw new Error("Value must be a string");
  }
}

function processInput(input: unknown): string {
  assertIsString(input);
  return input.toUpperCase(); // TypeScript knows input is string
}

// ========================================
// 5. DISCRIMINATED UNIONS
// ========================================

// Basic discriminated union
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
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.sideLength ** 2;
    case "rectangle":
      return shape.width * shape.height;
  }
}

// API response with discriminated union
interface SuccessResponse {
  status: "success";
  data: any;
}

interface ErrorResponse {
  status: "error";
  error: {
    code: string;
    message: string;
  };
}

interface LoadingResponse {
  status: "loading";
}

type APIResponse = SuccessResponse | ErrorResponse | LoadingResponse;

function handleResponse(response: APIResponse): void {
  switch (response.status) {
    case "success":
      console.log("Data:", response.data);
      break;
    case "error":
      console.error("Error:", response.error.message);
      break;
    case "loading":
      console.log("Loading...");
      break;
  }
}

// Redux-style actions
interface IncrementAction {
  type: "INCREMENT";
  payload: number;
}

interface DecrementAction {
  type: "DECREMENT";
  payload: number;
}

interface ResetAction {
  type: "RESET";
}

type CounterAction = IncrementAction | DecrementAction | ResetAction;

function reducer(state: number, action: CounterAction): number {
  switch (action.type) {
    case "INCREMENT":
      return state + action.payload;
    case "DECREMENT":
      return state - action.payload;
    case "RESET":
      return 0;
  }
}

// ========================================
// 6. BUILDER PATTERN
// ========================================

// Fluent API builder
class QueryBuilder {
  private query: string = "";
  private params: any[] = [];

  select(...fields: string[]): this {
    this.query += `SELECT ${fields.join(", ")} `;
    return this;
  }

  from(table: string): this {
    this.query += `FROM ${table} `;
    return this;
  }

  where(condition: string, ...params: any[]): this {
    this.query += `WHERE ${condition} `;
    this.params.push(...params);
    return this;
  }

  orderBy(field: string, direction: "ASC" | "DESC" = "ASC"): this {
    this.query += `ORDER BY ${field} ${direction} `;
    return this;
  }

  build(): { query: string; params: any[] } {
    return {
      query: this.query.trim(),
      params: this.params
    };
  }
}

// Usage
const query = new QueryBuilder()
  .select("id", "name", "email")
  .from("users")
  .where("age > ?", 18)
  .orderBy("name", "ASC")
  .build();

// Type-safe builder with required steps
interface RequiresName {
  name(value: string): RequiresAge;
}

interface RequiresAge {
  age(value: number): RequiresEmail;
}

interface RequiresEmail {
  email(value: string): BuildableUser;
}

interface BuildableUser {
  address(value: string): BuildableUser;
  build(): User;
}

class UserBuilder implements RequiresName {
  private user: Partial<User> = {};

  name(value: string): RequiresAge {
    this.user.name = value;
    return this as any;
  }

  age(value: number): RequiresEmail {
    this.user.id = value;
    return this as any;
  }

  email(value: string): BuildableUser {
    this.user.email = value;
    return this as any;
  }

  address(value: string): BuildableUser {
    return this as any;
  }

  build(): User {
    return this.user as User;
  }

  static create(): RequiresName {
    return new UserBuilder();
  }
}

// Usage - all steps required
const newUser = UserBuilder.create()
  .name("John")
  .age(30)
  .email("john@example.com")
  .build();

// ========================================
// 7. ADVANCED GENERICS PATTERNS
// ========================================

// Constrained generic with multiple type parameters
function merge<T extends object, U extends object>(obj1: T, obj2: U): T & U {
  return { ...obj1, ...obj2 };
}

const merged = merge({ name: "John" }, { age: 30 });
// Type: { name: string } & { age: number }

// Generic with default type
interface Response<T = any> {
  data: T;
  status: number;
}

const response1: Response<User> = {
  data: { id: 1, name: "John", email: "john@example.com" },
  status: 200
};

const response2: Response = {
  data: "any data",
  status: 200
};

// Recursive generic types
type JSONValue =
  | string
  | number
  | boolean
  | null
  | JSONValue[]
  | { [key: string]: JSONValue };

interface TreeNode<T> {
  value: T;
  children: TreeNode<T>[];
}

const tree: TreeNode<number> = {
  value: 1,
  children: [
    { value: 2, children: [] },
    { value: 3, children: [
      { value: 4, children: [] }
    ]}
  ]
};

// ========================================
// INTERVIEW QUESTIONS
// ========================================

/*
Q1: What are mapped types?
A: Types that transform properties of existing types using a mapping
   operation. Syntax: { [P in keyof T]: TransformationType }

Q2: What are template literal types?
A: Types that use template literal syntax to create string literal
   types from combinations of other string literal types.

Q3: What are type guards?
A: Runtime checks that narrow down types within a conditional block.
   Types: typeof, instanceof, custom type predicates.

Q4: What are discriminated unions?
A: Union types with a common literal property (discriminant) that
   enables type narrowing in switch/if statements.

Q5: What are assertion functions?
A: Functions that throw error if condition is false, telling TypeScript
   to narrow the type. Use 'asserts' keyword.

Q6: What's the difference between 'is' and 'asserts' type predicates?
A:
- 'is': Returns boolean, narrows type in if block
- 'asserts': Throws error, narrows type for rest of scope
*/

// ========================================
// EXERCISES
// ========================================

// Exercise 1: Create a mapped type that converts all properties
// to Promise<T>

// Exercise 2: Create a template literal type for all possible
// CSS grid properties (grid-template-rows, grid-template-columns, etc.)

// Exercise 3: Create a discriminated union for form validation
// states (valid, invalid, pending) with appropriate data

// Exercise 4: Create a type-safe event emitter using
// template literal types and mapped types

// Exercise 5: Implement a builder pattern for HTTP requests
// with required method, url, and optional headers, body

export {};

