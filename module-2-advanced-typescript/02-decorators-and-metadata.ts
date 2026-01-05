/**
 * Module 2: Advanced TypeScript - Decorators and Metadata
 * 
 * Topics covered:
 * - Class decorators
 * - Method decorators
 * - Property decorators
 * - Parameter decorators
 * - Decorator factories
 * - Metadata reflection
 */

// Note: Enable experimentalDecorators and emitDecoratorMetadata in tsconfig.json

// ========================================
// 1. CLASS DECORATORS
// ========================================

// Basic class decorator
function sealed(constructor: Function) {
  Object.seal(constructor);
  Object.seal(constructor.prototype);
}

@sealed
class SealedClass {
  name: string = "Sealed";
}

// Class decorator with parameters (decorator factory)
function component(name: string) {
  return function(constructor: Function) {
    console.log(`Registering component: ${name}`);
    constructor.prototype.componentName = name;
  };
}

@component("UserComponent")
class UserComponent {
  render() {
    console.log("Rendering user component");
  }
}

// Class decorator that modifies constructor
function timestamped<T extends { new(...args: any[]): {} }>(constructor: T) {
  return class extends constructor {
    createdAt = new Date();
    updatedAt = new Date();
  };
}

@timestamped
class Article {
  constructor(public title: string, public content: string) {}
}

const article = new Article("TypeScript", "Learning decorators");
console.log(article); // Has createdAt and updatedAt

// ========================================
// 2. METHOD DECORATORS
// ========================================

// Basic method decorator
function log(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;

  descriptor.value = function(...args: any[]) {
    console.log(`Calling ${propertyKey} with args:`, args);
    const result = originalMethod.apply(this, args);
    console.log(`${propertyKey} returned:`, result);
    return result;
  };

  return descriptor;
}

class Calculator {
  @log
  add(a: number, b: number): number {
    return a + b;
  }

  @log
  multiply(a: number, b: number): number {
    return a * b;
  }
}

// Performance measurement decorator
function measure(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;

  descriptor.value = async function(...args: any[]) {
    const start = performance.now();
    const result = await originalMethod.apply(this, args);
    const end = performance.now();
    console.log(`${propertyKey} took ${end - start}ms`);
    return result;
  };

  return descriptor;
}

class DataService {
  @measure
  async fetchData(): Promise<any[]> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return [1, 2, 3, 4, 5];
  }
}

// Memoization decorator
function memoize(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;
  const cache = new Map<string, any>();

  descriptor.value = function(...args: any[]) {
    const key = JSON.stringify(args);
    
    if (cache.has(key)) {
      console.log(`Cache hit for ${propertyKey}`);
      return cache.get(key);
    }

    const result = originalMethod.apply(this, args);
    cache.set(key, result);
    return result;
  };

  return descriptor;
}

class ExpensiveOperations {
  @memoize
  fibonacci(n: number): number {
    if (n <= 1) return n;
    return this.fibonacci(n - 1) + this.fibonacci(n - 2);
  }
}

// ========================================
// 3. PROPERTY DECORATORS
// ========================================

// Validation decorator
function minLength(length: number) {
  return function(target: any, propertyKey: string) {
    let value: string;

    const getter = () => value;
    const setter = (newValue: string) => {
      if (newValue.length < length) {
        throw new Error(`${propertyKey} must be at least ${length} characters`);
      }
      value = newValue;
    };

    Object.defineProperty(target, propertyKey, {
      get: getter,
      set: setter,
      enumerable: true,
      configurable: true
    });
  };
}

function range(min: number, max: number) {
  return function(target: any, propertyKey: string) {
    let value: number;

    const getter = () => value;
    const setter = (newValue: number) => {
      if (newValue < min || newValue > max) {
        throw new Error(`${propertyKey} must be between ${min} and ${max}`);
      }
      value = newValue;
    };

    Object.defineProperty(target, propertyKey, {
      get: getter,
      set: setter,
      enumerable: true,
      configurable: true
    });
  };
}

class UserRegistration {
  @minLength(3)
  username!: string;

  @minLength(8)
  password!: string;

  @range(18, 100)
  age!: number;
}

// Readonly property decorator
function readonly(target: any, propertyKey: string) {
  Object.defineProperty(target, propertyKey, {
    writable: false,
    configurable: false
  });
}

class Configuration {
  @readonly
  apiKey: string = "secret-key-123";
}

// ========================================
// 4. PARAMETER DECORATORS
// ========================================

// Parameter validation decorator
function required(target: any, propertyKey: string, parameterIndex: number) {
  const existingRequiredParameters: number[] = 
    Reflect.getOwnMetadata("required", target, propertyKey) || [];
  
  existingRequiredParameters.push(parameterIndex);
  
  Reflect.defineMetadata(
    "required",
    existingRequiredParameters,
    target,
    propertyKey
  );
}

function validate(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;

  descriptor.value = function(...args: any[]) {
    const requiredParameters: number[] =
      Reflect.getOwnMetadata("required", target, propertyKey) || [];

    for (const parameterIndex of requiredParameters) {
      if (args[parameterIndex] === undefined || args[parameterIndex] === null) {
        throw new Error(`Parameter at index ${parameterIndex} is required`);
      }
    }

    return originalMethod.apply(this, args);
  };

  return descriptor;
}

class UserService {
  @validate
  createUser(
    @required name: string,
    @required email: string,
    age?: number
  ): void {
    console.log(`Creating user: ${name}, ${email}, ${age}`);
  }
}

// ========================================
// 5. DECORATOR COMPOSITION
// ========================================

// Multiple decorators on same target
function first() {
  console.log("first(): factory evaluated");
  return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    console.log("first(): decorator executed");
  };
}

function second() {
  console.log("second(): factory evaluated");
  return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    console.log("second(): decorator executed");
  };
}

class ExampleClass {
  @first()
  @second()
  method() {
    console.log("method called");
  }
}

// Decorators execute: factories top-to-bottom, decorators bottom-to-top

// ========================================
// 6. REAL-WORLD EXAMPLES
// ========================================

// REST API endpoint decorator
function route(method: string, path: string) {
  return function(
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    if (!target.routes) {
      target.routes = [];
    }
    target.routes.push({
      method,
      path,
      handler: propertyKey
    });
  };
}

function authenticate(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;

  descriptor.value = function(...args: any[]) {
    const [request] = args;
    if (!request.user) {
      throw new Error("Unauthorized");
    }
    return originalMethod.apply(this, args);
  };

  return descriptor;
}

class UserController {
  @route("GET", "/users")
  getUsers(request: any) {
    return [{ id: 1, name: "John" }];
  }

  @route("POST", "/users")
  @authenticate
  createUser(request: any) {
    return { id: 2, name: request.body.name };
  }

  @route("GET", "/users/:id")
  getUserById(request: any) {
    return { id: request.params.id, name: "John" };
  }
}

// Retry decorator for async operations
function retry(times: number = 3, delay: number = 1000) {
  return function(
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const originalMethod = descriptor.value;

    descriptor.value = async function(...args: any[]) {
      for (let i = 0; i < times; i++) {
        try {
          return await originalMethod.apply(this, args);
        } catch (error) {
          if (i === times - 1) throw error;
          console.log(`Retry ${i + 1}/${times} after ${delay}ms`);
          await new Promise(resolve => setTimeout(resolve, delay));
        }
      }
    };

    return descriptor;
  };
}

class ApiClient {
  @retry(3, 2000)
  async fetchData(url: string): Promise<any> {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Request failed");
    return response.json();
  }
}

// Debounce decorator
function debounce(delay: number) {
  return function(
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const originalMethod = descriptor.value;
    let timeout: NodeJS.Timeout;

    descriptor.value = function(...args: any[]) {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        originalMethod.apply(this, args);
      }, delay);
    };

    return descriptor;
  };
}

class SearchComponent {
  @debounce(500)
  onSearchInput(query: string): void {
    console.log(`Searching for: ${query}`);
    // Perform search
  }
}

// ========================================
// INTERVIEW QUESTIONS
// ========================================

/*
Q1: What are decorators in TypeScript?
A: Special declarations that can modify classes, methods, properties,
   or parameters. They use the @expression syntax and are executed at
   declaration time.

Q2: What's the execution order of multiple decorators?
A: Decorator factories evaluate top-to-bottom, but decorators execute
   bottom-to-top.

Q3: What are the different types of decorators?
A:
- Class decorators: modify/replace class constructor
- Method decorators: modify method behavior
- Property decorators: modify property definitions
- Parameter decorators: mark parameters with metadata

Q4: What is a decorator factory?
A: A function that returns a decorator function, allowing you to
   pass parameters to decorators.

Q5: When are decorators executed?
A: At declaration time (when the class is defined), not when
   instances are created.

Q6: What are common use cases for decorators?
A:
- Logging and monitoring
- Validation
- Caching/memoization
- Authentication/authorization
- Dependency injection
- Routing
- Error handling
*/

// ========================================
// EXERCISES
// ========================================

// Exercise 1: Create a @timeout decorator that throws error
// if method execution exceeds specified time

// Exercise 2: Create a @cache decorator with TTL (time to live)
// that invalidates cached values after specified time

// Exercise 3: Create a @deprecated decorator that logs warning
// when deprecated method is called

// Exercise 4: Create decorators for a simple dependency injection
// container (@injectable, @inject)

// Exercise 5: Create a @validate decorator that validates method
// parameters against a schema

export {};

