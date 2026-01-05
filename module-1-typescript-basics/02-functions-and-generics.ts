/**
 * Module 1: TypeScript Basics - Functions and Generics
 * 
 * Topics covered:
 * - Function types
 * - Optional and default parameters
 * - Rest parameters
 * - Function overloading
 * - Generic functions
 * - Generic constraints
 */

// ========================================
// 1. FUNCTION TYPES
// ========================================

// Basic function
function greet(name: string): string {
  return `Hello, ${name}!`;
}

// Arrow function
const greetArrow = (name: string): string => {
  return `Hello, ${name}!`;
};

// Function expression
const greetExpression: (name: string) => string = function(name) {
  return `Hello, ${name}!`;
};

// ========================================
// 2. OPTIONAL AND DEFAULT PARAMETERS
// ========================================

// Optional parameters
function buildName(firstName: string, lastName?: string): string {
  return lastName ? `${firstName} ${lastName}` : firstName;
}

console.log(buildName("John")); // "John"
console.log(buildName("John", "Doe")); // "John Doe"

// Default parameters
function calculatePrice(price: number, tax: number = 0.2): number {
  return price * (1 + tax);
}

console.log(calculatePrice(100)); // 120
console.log(calculatePrice(100, 0.1)); // 110

// ========================================
// 3. REST PARAMETERS
// ========================================

function sum(...numbers: number[]): number {
  return numbers.reduce((acc, num) => acc + num, 0);
}

console.log(sum(1, 2, 3, 4, 5)); // 15

// Type-safe rest parameters
function logMessages(prefix: string, ...messages: string[]): void {
  messages.forEach(msg => console.log(`${prefix}: ${msg}`));
}

// ========================================
// 4. FUNCTION OVERLOADING
// ========================================

// Overload signatures
function formatInput(input: string): string;
function formatInput(input: number): string;
function formatInput(input: boolean): string;

// Implementation signature
function formatInput(input: string | number | boolean): string {
  if (typeof input === "string") {
    return input.toUpperCase();
  } else if (typeof input === "number") {
    return input.toFixed(2);
  } else {
    return input ? "YES" : "NO";
  }
}

console.log(formatInput("hello")); // "HELLO"
console.log(formatInput(42.5678)); // "42.57"
console.log(formatInput(true)); // "YES"

// Advanced overloading example
interface User {
  id: number;
  name: string;
  email: string;
}

function getUser(id: number): User;
function getUser(email: string): User;
function getUser(idOrEmail: number | string): User {
  // Implementation
  if (typeof idOrEmail === "number") {
    return { id: idOrEmail, name: "User", email: "user@example.com" };
  } else {
    return { id: 1, name: "User", email: idOrEmail };
  }
}

// ========================================
// 5. GENERIC FUNCTIONS
// ========================================

// Basic generic function
function identity<T>(arg: T): T {
  return arg;
}

const num = identity<number>(42); // Type: number
const str = identity<string>("hello"); // Type: string
const auto = identity(true); // Type inferred as boolean

// Generic with arrays
function getFirstElement<T>(arr: T[]): T | undefined {
  return arr[0];
}

const firstNum = getFirstElement([1, 2, 3]); // Type: number | undefined
const firstName = getFirstElement(["Alice", "Bob"]); // Type: string | undefined

// Multiple type parameters
function pair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

const result = pair("age", 30); // Type: [string, number]

// Generic function with object types
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 1, name: "John", age: 30 };
const userName = getProperty(user, "name"); // Type: string
const userAge = getProperty(user, "age"); // Type: number
// const invalid = getProperty(user, "email"); // Error: invalid key

// ========================================
// 6. GENERIC CONSTRAINTS
// ========================================

// Constraint using interface
interface Lengthwise {
  length: number;
}

function logLength<T extends Lengthwise>(arg: T): T {
  console.log(`Length: ${arg.length}`);
  return arg;
}

logLength("hello"); // OK: string has length
logLength([1, 2, 3]); // OK: array has length
logLength({ length: 10, value: "test" }); // OK: object has length
// logLength(42); // Error: number doesn't have length

// Constraint using type parameter
function findInArray<T, K extends keyof T>(
  arr: T[],
  key: K,
  value: T[K]
): T | undefined {
  return arr.find(item => item[key] === value);
}

interface Product {
  id: number;
  name: string;
  price: number;
}

const products: Product[] = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Mouse", price: 25 }
];

const laptop = findInArray(products, "name", "Laptop");

// Generic with class constraint
class Animal {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
}

function createInstance<T extends Animal>(
  ctor: new (name: string) => T,
  name: string
): T {
  return new ctor(name);
}

class Dog extends Animal {
  bark() {
    console.log("Woof!");
  }
}

const myDog = createInstance(Dog, "Buddy");

// ========================================
// ADVANCED PATTERNS
// ========================================

// Generic utility function for API responses
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

async function fetchData<T>(url: string): Promise<ApiResponse<T>> {
  const response = await fetch(url);
  const data = await response.json();
  return {
    data: data as T,
    status: response.status,
    message: response.statusText
  };
}

// Usage
interface UserData {
  id: number;
  name: string;
}

async function getUsers(): Promise<UserData[]> {
  const response = await fetchData<UserData[]>("/api/users");
  return response.data;
}

// Conditional return types based on generics
function process<T extends string | number>(
  value: T
): T extends string ? string : number {
  if (typeof value === "string") {
    return value.toUpperCase() as any;
  }
  return (value * 2) as any;
}

// ========================================
// INTERVIEW QUESTIONS
// ========================================

/*
Q1: What are generics and why use them?
A: Generics allow creating reusable components that work with multiple types
   while maintaining type safety. They enable type parameters to be defined
   and used throughout a function, class, or interface.

Q2: What's the difference between function overloading and union types?
A: 
- Overloading: Multiple function signatures with different parameter types
  Each signature can have different return types based on input
- Union types: Single signature accepting multiple types
  Return type must accommodate all possible input types

Q3: What is 'keyof' operator?
A: Creates a union type of all property names (keys) of a given type
   Example: keyof { a: string, b: number } = "a" | "b"

Q4: How do generic constraints work?
A: Generic constraints limit the types that can be used with a generic
   using 'extends' keyword. Example: <T extends HasLength>

Q5: What is the difference between T[] and Array<T>?
A: They are equivalent. T[] is shorthand syntax, Array<T> is generic syntax.
   Both represent an array of type T.
*/

// ========================================
// EXERCISES
// ========================================

// Exercise 1: Create a generic function 'swap' that swaps two values
// and returns them as a tuple: swap(1, "hello") => ["hello", 1]

// Exercise 2: Create a function 'filterByProperty' that:
// - Takes an array of objects, a property key, and a value
// - Returns filtered array where property matches value
// - Use generics with keyof constraint

// Exercise 3: Create an overloaded function 'createElement' that:
// - Takes a tag name and returns an HTML element
// - Can take optional attributes object
// - Can take optional children array

// Exercise 4: Create a generic function that merges two objects
// and returns the combined type

export {};

