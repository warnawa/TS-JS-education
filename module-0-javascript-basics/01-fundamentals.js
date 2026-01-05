/**
 * Module 0: JavaScript Basics - Fundamentals
 * 
 * Topics covered:
 * - Variables and data types
 * - Operators
 * - Conditionals and loops
 * - Functions
 * - Arrays and objects
 * - ES6+ features
 */

// ========================================
// 1. VARIABLES AND DATA TYPES
// ========================================

// Variable declarations
var oldWay = "var is function-scoped (avoid in modern JS)";
let modernWay = "let is block-scoped (use this)";
const constant = "const is block-scoped and cannot be reassigned";

// Data types
const string = "Hello World";
const number = 42;
const boolean = true;
const nullValue = null;
const undefinedValue = undefined;
const symbol = Symbol("unique");
const bigInt = 9007199254740991n;

// Type checking
console.log(typeof string);     // "string"
console.log(typeof number);     // "number"
console.log(typeof boolean);    // "boolean"
console.log(typeof undefinedValue); // "undefined"
console.log(typeof nullValue);  // "object" (JavaScript quirk!)

// ========================================
// 2. OPERATORS
// ========================================

// Arithmetic operators
let sum = 5 + 3;        // 8
let diff = 5 - 3;       // 2
let product = 5 * 3;    // 15
let quotient = 5 / 3;   // 1.666...
let remainder = 5 % 3;  // 2
let power = 5 ** 3;     // 125

// Comparison operators
console.log(5 == "5");   // true (loose equality - type coercion)
console.log(5 === "5");  // false (strict equality - no type coercion)
console.log(5 != "5");   // false
console.log(5 !== "5");  // true
console.log(5 > 3);      // true
console.log(5 <= 5);     // true

// Logical operators
console.log(true && false);  // false (AND)
console.log(true || false);  // true (OR)
console.log(!true);          // false (NOT)

// Nullish coalescing operator
const value1 = null ?? "default";        // "default"
const value2 = undefined ?? "default";   // "default"
const value3 = 0 ?? "default";          // 0 (0 is not null/undefined)

// Optional chaining
const user = { name: "John", address: { city: "Kyiv" } };
console.log(user?.address?.city);        // "Kyiv"
console.log(user?.phone?.number);        // undefined (no error)

// ========================================
// 3. CONDITIONALS
// ========================================

// if-else statement
const age = 25;

if (age >= 18) {
  console.log("Adult");
} else if (age >= 13) {
  console.log("Teenager");
} else {
  console.log("Child");
}

// Ternary operator
const status = age >= 18 ? "Adult" : "Minor";

// Switch statement
const day = "Monday";

switch (day) {
  case "Monday":
    console.log("Start of the week");
    break;
  case "Friday":
    console.log("Almost weekend");
    break;
  case "Saturday":
  case "Sunday":
    console.log("Weekend!");
    break;
  default:
    console.log("Regular day");
}

// ========================================
// 4. LOOPS
// ========================================

// for loop
for (let i = 0; i < 5; i++) {
  console.log(i); // 0, 1, 2, 3, 4
}

// while loop
let count = 0;
while (count < 3) {
  console.log(count);
  count++;
}

// do-while loop
let num = 0;
do {
  console.log(num);
  num++;
} while (num < 3);

// for...of loop (iterate over values)
const colors = ["red", "green", "blue"];
for (const color of colors) {
  console.log(color);
}

// for...in loop (iterate over keys)
const person = { name: "John", age: 30 };
for (const key in person) {
  console.log(key, person[key]);
}

// ========================================
// 5. FUNCTIONS
// ========================================

// Function declaration
function greet(name) {
  return `Hello, ${name}!`;
}

// Function expression
const greetExpression = function(name) {
  return `Hello, ${name}!`;
};

// Arrow function
const greetArrow = (name) => {
  return `Hello, ${name}!`;
};

// Arrow function (short syntax)
const greetShort = name => `Hello, ${name}!`;

// Multiple parameters
const add = (a, b) => a + b;

// Default parameters
function introduce(name = "Guest", age = 18) {
  return `I'm ${name}, ${age} years old`;
}

console.log(introduce());              // "I'm Guest, 18 years old"
console.log(introduce("John"));        // "I'm John, 18 years old"
console.log(introduce("John", 25));    // "I'm John, 25 years old"

// Rest parameters
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3, 4, 5)); // 15

// ========================================
// 6. ARRAYS
// ========================================

// Creating arrays
const fruits = ["apple", "banana", "orange"];
const numbers = [1, 2, 3, 4, 5];
const mixed = [1, "two", true, null];

// Array methods
fruits.push("grape");           // Add to end
fruits.pop();                   // Remove from end
fruits.unshift("strawberry");   // Add to beginning
fruits.shift();                 // Remove from beginning

// Array iteration methods
const doubled = numbers.map(n => n * 2);              // [2, 4, 6, 8, 10]
const evens = numbers.filter(n => n % 2 === 0);       // [2, 4]
const total = numbers.reduce((sum, n) => sum + n, 0); // 15
numbers.forEach(n => console.log(n));                 // Print each number

// Array methods (ES6+)
console.log(numbers.includes(3));              // true
console.log(numbers.find(n => n > 3));         // 4
console.log(numbers.findIndex(n => n > 3));    // 3
console.log(numbers.some(n => n > 4));         // true
console.log(numbers.every(n => n > 0));        // true

// Array destructuring
const [first, second, ...rest] = fruits;
console.log(first);  // "apple"
console.log(rest);   // ["orange"]

// Spread operator
const moreFruits = [...fruits, "mango", "kiwi"];
const combined = [...fruits, ...numbers];

// ========================================
// 7. OBJECTS
// ========================================

// Creating objects
const student = {
  name: "John",
  age: 20,
  grades: [90, 85, 95],
  isActive: true
};

// Accessing properties
console.log(student.name);           // "John"
console.log(student["age"]);         // 20

// Adding/modifying properties
student.email = "john@example.com";
student.age = 21;

// Deleting properties
delete student.isActive;

// Methods
const calculator = {
  value: 0,
  add(n) {
    this.value += n;
    return this;
  },
  subtract(n) {
    this.value -= n;
    return this;
  },
  getValue() {
    return this.value;
  }
};

calculator.add(5).subtract(2); // Method chaining
console.log(calculator.getValue()); // 3

// Object destructuring
const { name, age: studentAge } = student;
console.log(name);        // "John"
console.log(studentAge);  // 21

// Object spread
const updatedStudent = {
  ...student,
  city: "Kyiv",
  age: 22
};

// Object methods
console.log(Object.keys(student));      // Array of keys
console.log(Object.values(student));    // Array of values
console.log(Object.entries(student));   // Array of [key, value] pairs

// ========================================
// 8. ES6+ FEATURES
// ========================================

// Template literals
const firstName = "John";
const lastName = "Doe";
const fullName = `${firstName} ${lastName}`;
const multiLine = `
  This is a
  multi-line
  string
`;

// Shorthand property names
const x = 10;
const y = 20;
const point = { x, y }; // Same as { x: x, y: y }

// Computed property names
const propName = "score";
const game = {
  [propName]: 100,
  [`${propName}Doubled`]: 200
};

// Enhanced object literals
const enhanced = {
  // Method shorthand
  greet() {
    console.log("Hello!");
  },
  
  // Computed property
  [1 + 2]: "three"
};

// ========================================
// 9. COMMON PATTERNS
// ========================================

// Callback pattern
function fetchData(callback) {
  setTimeout(() => {
    const data = { id: 1, name: "User" };
    callback(data);
  }, 1000);
}

fetchData(data => {
  console.log("Data received:", data);
});

// Guard clauses
function processUser(user) {
  if (!user) return;
  if (!user.name) return;
  
  console.log(`Processing ${user.name}`);
}

// IIFE (Immediately Invoked Function Expression)
(function() {
  const privateVar = "I'm private";
  console.log("IIFE executed");
})();

// Module pattern
const myModule = (function() {
  const privateData = "secret";
  
  return {
    publicMethod() {
      return "public";
    },
    getPrivateData() {
      return privateData;
    }
  };
})();

// ========================================
// 10. COMMON GOTCHAS
// ========================================

// == vs ===
console.log(0 == false);    // true (type coercion)
console.log(0 === false);   // false (different types)

// Truthy and falsy values
// Falsy: false, 0, "", null, undefined, NaN
// Everything else is truthy

if ("") {
  console.log("Won't print");
}

if ("0") {
  console.log("Will print - non-empty string is truthy");
}

// Variable hoisting
console.log(hoistedVar); // undefined (not error)
var hoistedVar = 5;

// console.log(notHoisted); // ReferenceError
// let notHoisted = 5;

// this context
const obj = {
  name: "Object",
  regularFunc: function() {
    console.log(this.name); // "Object"
  },
  arrowFunc: () => {
    console.log(this.name); // undefined (arrow function uses outer this)
  }
};

// Array/Object reference
const arr1 = [1, 2, 3];
const arr2 = arr1;
arr2.push(4);
console.log(arr1); // [1, 2, 3, 4] - same reference!

// Correct way to copy
const arr3 = [...arr1]; // Shallow copy
const arr4 = JSON.parse(JSON.stringify(arr1)); // Deep copy

// ========================================
// EXERCISES
// ========================================

/*
Exercise 1: Write a function that returns the sum of all even numbers in an array

Exercise 2: Create an object representing a book with title, author, and pages.
Add a method that returns a description.

Exercise 3: Write a function that takes an array of numbers and returns
a new array with only unique values.

Exercise 4: Create a function that accepts any number of arguments
and returns their average.

Exercise 5: Write a function that deep clones an object.
*/

// ========================================
// INTERVIEW QUESTIONS
// ========================================

/*
Q1: What's the difference between let, const, and var?
A: 
- var: function-scoped, hoisted, can be redeclared
- let: block-scoped, not hoisted, cannot be redeclared
- const: block-scoped, not hoisted, cannot be reassigned

Q2: What is the difference between == and ===?
A:
- == compares values with type coercion
- === compares values and types without coercion

Q3: What are arrow functions and how do they differ from regular functions?
A:
- Shorter syntax
- Don't have their own 'this' (inherit from parent scope)
- Cannot be used as constructors
- No 'arguments' object

Q4: What is the spread operator?
A: Expands iterables (arrays, objects) into individual elements
   Used for copying, merging, and passing elements

Q5: What are template literals?
A: String literals allowing embedded expressions and multi-line strings
   Using backticks and ${} syntax

Q6: What is destructuring?
A: Extract values from arrays/objects into distinct variables
   Provides cleaner, more readable code
*/

console.log("\n✅ Module 0.1 - JavaScript Fundamentals completed!");

