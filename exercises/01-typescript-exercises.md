# TypeScript Exercises

## Level 1: Beginner

### Exercise 1.1: Basic Types
Create a function that takes a user object and returns a formatted string.

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  age?: number;
}

// Implement this function
function formatUser(user: User): string {
  // Your code here
}

// Test cases
const user1: User = { id: 1, name: "John", email: "john@example.com", age: 30 };
const user2: User = { id: 2, name: "Jane", email: "jane@example.com" };

console.log(formatUser(user1)); // "John (30) - john@example.com"
console.log(formatUser(user2)); // "Jane - jane@example.com"
```

### Exercise 1.2: Array Operations
Create type-safe array manipulation functions.

```typescript
// Implement these functions with proper types
function findById<T>(items: T[], id: /* type here */): T | undefined {
  // Your code here
}

function filterByProperty<T>(items: T[], property: /* type here */, value: /* type here */): T[] {
  // Your code here
}

// Test with different data types
interface Product {
  id: number;
  name: string;
  price: number;
}

const products: Product[] = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Mouse", price: 25 }
];
```

### Exercise 1.3: Function Overloading
Create an overloaded function for data formatting.

```typescript
// Implement function overloading
function format(input: string): string;
function format(input: number): string;
function format(input: Date): string;
function format(input: string | number | Date): string {
  // Your implementation
}

// Test cases
console.log(format("hello"));        // "HELLO"
console.log(format(42.5678));        // "42.57"
console.log(format(new Date()));     // "2024-01-01"
```

## Level 2: Intermediate

### Exercise 2.1: Generic Data Store
Implement a generic data store with CRUD operations.

```typescript
interface Entity {
  id: number;
}

class DataStore<T extends Entity> {
  private items: T[] = [];

  // Implement these methods
  add(item: T): void {
    // Your code here
  }

  getById(id: number): T | undefined {
    // Your code here
  }

  update(id: number, updates: Partial<T>): T | undefined {
    // Your code here
  }

  delete(id: number): boolean {
    // Your code here
  }

  getAll(): T[] {
    // Your code here
  }

  filter(predicate: (item: T) => boolean): T[] {
    // Your code here
  }
}

// Test with different entity types
interface User extends Entity {
  name: string;
  email: string;
}

interface Product extends Entity {
  name: string;
  price: number;
}
```

### Exercise 2.2: Utility Types
Create custom utility types.

```typescript
// 1. Create a type that makes specific properties required
type RequireProperties<T, K extends keyof T> = /* Your type here */;

interface User {
  id?: number;
  name?: string;
  email?: string;
}

type UserWithRequiredEmail = RequireProperties<User, 'email'>;
// Result: { id?: number; name?: string; email: string }

// 2. Create a type that extracts properties of specific type
type PropertiesOfType<T, U> = /* Your type here */;

interface Example {
  a: string;
  b: number;
  c: string;
  d: boolean;
}

type StringProperties = PropertiesOfType<Example, string>;
// Result: "a" | "c"

// 3. Create a deep readonly type
type DeepReadonly<T> = /* Your type here */;

interface Config {
  server: {
    host: string;
    port: number;
  };
}

type ImmutableConfig = DeepReadonly<Config>;
```

### Exercise 2.3: Discriminated Unions
Implement a state machine using discriminated unions.

```typescript
// Define state types
interface IdleState {
  type: 'idle';
}

interface LoadingState {
  type: 'loading';
  progress: number;
}

interface SuccessState {
  type: 'success';
  data: any;
}

interface ErrorState {
  type: 'error';
  error: Error;
}

type State = IdleState | LoadingState | SuccessState | ErrorState;

// Implement state handler
function handleState(state: State): string {
  // Use switch to handle each state
  // Return appropriate message for each state
}

// Implement state transitions
class StateMachine {
  private state: State = { type: 'idle' };

  getState(): State {
    return this.state;
  }

  startLoading(): void {
    // Transition to loading state
  }

  updateProgress(progress: number): void {
    // Update progress if in loading state
  }

  setSuccess(data: any): void {
    // Transition to success state
  }

  setError(error: Error): void {
    // Transition to error state
  }

  reset(): void {
    // Reset to idle state
  }
}
```

## Level 3: Advanced

### Exercise 3.1: Builder Pattern with Type Safety
Implement a type-safe builder pattern.

```typescript
// Create a builder that enforces required steps

interface User {
  id: number;
  name: string;
  email: string;
  age?: number;
  address?: string;
}

// Define builder stages
interface RequiresName {
  name(value: string): RequiresEmail;
}

interface RequiresEmail {
  email(value: string): BuildableUser;
}

interface BuildableUser {
  age(value: number): BuildableUser;
  address(value: string): BuildableUser;
  build(): User;
}

// Implement the builder
class UserBuilder implements RequiresName {
  // Your implementation
}

// Usage should enforce order:
const user = UserBuilder.create()
  .name("John")     // Required, must be first
  .email("john@example.com")  // Required, must be second
  .age(30)          // Optional
  .address("123 St") // Optional
  .build();
```

### Exercise 3.2: Advanced Mapped Types
Create complex mapped types.

```typescript
// 1. Create a type that converts all methods to async
type Asyncify<T> = /* Your type here */;

interface Service {
  getUser(id: number): User;
  deleteUser(id: number): void;
  updateUser(id: number, data: Partial<User>): User;
}

type AsyncService = Asyncify<Service>;
// All methods should return Promise<...>

// 2. Create a type that generates event handlers
type EventHandlers<T> = /* Your type here */;

interface Events {
  click: MouseEvent;
  input: InputEvent;
  submit: SubmitEvent;
}

type Handlers = EventHandlers<Events>;
// Result: {
//   onClick: (event: MouseEvent) => void;
//   onInput: (event: InputEvent) => void;
//   onSubmit: (event: SubmitEvent) => void;
// }

// 3. Create a type that flattens nested objects
type Flatten<T> = /* Your type here */;

interface Nested {
  user: {
    profile: {
      name: string;
      age: number;
    };
  };
}

type Flattened = Flatten<Nested>;
// Result: {
//   user_profile_name: string;
//   user_profile_age: number;
// }
```

### Exercise 3.3: Decorator Implementation
Implement practical decorators.

```typescript
// 1. Implement @memoize decorator with TTL
function memoize(ttl: number) {
  // Your implementation
}

class Calculator {
  @memoize(5000) // Cache for 5 seconds
  fibonacci(n: number): number {
    if (n <= 1) return n;
    return this.fibonacci(n - 1) + this.fibonacci(n - 2);
  }
}

// 2. Implement @retry decorator
function retry(times: number, delay: number) {
  // Your implementation
}

class ApiClient {
  @retry(3, 1000) // Retry 3 times with 1s delay
  async fetchData(url: string): Promise<any> {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Request failed');
    return response.json();
  }
}

// 3. Implement @validate decorator
function validate(schema: any) {
  // Your implementation
}

class UserService {
  @validate({
    name: { type: 'string', minLength: 3 },
    age: { type: 'number', min: 0, max: 120 }
  })
  createUser(data: { name: string; age: number }): User {
    // Implementation
  }
}
```

## Solutions

Solutions are provided in separate files:
- `solutions/01-typescript-solutions.ts`
- Run tests: `npm test exercises`

## Tips for Success

1. **Read error messages carefully** - TypeScript errors are very informative
2. **Use type inference** - Let TypeScript infer types when possible
3. **Start simple** - Get basic version working, then add type safety
4. **Test edge cases** - Consider null, undefined, empty arrays, etc.
5. **Use utility types** - TypeScript provides many built-in utilities
6. **Practice regularly** - These concepts become intuitive with practice

## Additional Resources

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [TypeScript Playground](https://www.typescriptlang.org/play)
- [Type Challenges](https://github.com/type-challenges/type-challenges)

