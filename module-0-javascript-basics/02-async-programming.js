/**
 * Module 0: JavaScript Basics - Async Programming
 * 
 * Topics covered:
 * - Callbacks
 * - Promises
 * - Async/Await
 * - Error handling
 * - Fetch API
 * - Timers
 */

// ========================================
// 1. CALLBACKS
// ========================================

// Callback function
function fetchUserData(userId, callback) {
  console.log("Fetching user data...");
  
  setTimeout(() => {
    const user = {
      id: userId,
      name: "John Doe",
      email: "john@example.com"
    };
    callback(null, user);
  }, 1000);
}

// Using callback
fetchUserData(1, (error, user) => {
  if (error) {
    console.error("Error:", error);
    return;
  }
  console.log("User:", user);
});

// Callback hell (pyramid of doom)
function callbackHell() {
  fetchUserData(1, (err1, user) => {
    if (err1) return console.error(err1);
    
    fetchUserPosts(user.id, (err2, posts) => {
      if (err2) return console.error(err2);
      
      fetchPostComments(posts[0].id, (err3, comments) => {
        if (err3) return console.error(err3);
        
        console.log("Finally got comments:", comments);
      });
    });
  });
}

// ========================================
// 2. PROMISES
// ========================================

// Creating a Promise
function fetchData(url) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (url) {
        resolve({ data: "Success!" });
      } else {
        reject(new Error("URL is required"));
      }
    }, 1000);
  });
}

// Using Promise
fetchData("https://api.example.com")
  .then(response => {
    console.log("Data:", response.data);
    return response.data;
  })
  .then(data => {
    console.log("Processing:", data);
  })
  .catch(error => {
    console.error("Error:", error.message);
  })
  .finally(() => {
    console.log("Promise completed");
  });

// Promise states
// - Pending: initial state
// - Fulfilled: operation completed successfully
// - Rejected: operation failed

// Promise.all - wait for all promises
const promise1 = Promise.resolve(1);
const promise2 = Promise.resolve(2);
const promise3 = Promise.resolve(3);

Promise.all([promise1, promise2, promise3])
  .then(results => {
    console.log("All results:", results); // [1, 2, 3]
  });

// Promise.race - wait for first to complete
Promise.race([
  new Promise(resolve => setTimeout(() => resolve("fast"), 100)),
  new Promise(resolve => setTimeout(() => resolve("slow"), 500))
])
  .then(result => {
    console.log("Winner:", result); // "fast"
  });

// Promise.allSettled - wait for all, regardless of outcome
Promise.allSettled([
  Promise.resolve(1),
  Promise.reject("error"),
  Promise.resolve(3)
])
  .then(results => {
    console.log("All settled:", results);
    // [
    //   { status: "fulfilled", value: 1 },
    //   { status: "rejected", reason: "error" },
    //   { status: "fulfilled", value: 3 }
    // ]
  });

// Promise.any - wait for first successful
Promise.any([
  Promise.reject("error1"),
  Promise.resolve("success"),
  Promise.reject("error2")
])
  .then(result => {
    console.log("First success:", result); // "success"
  });

// ========================================
// 3. ASYNC/AWAIT
// ========================================

// Async function returns a Promise
async function getUserData(userId) {
  return { id: userId, name: "John" };
}

// Await pauses execution until Promise resolves
async function fetchUserAndPosts() {
  try {
    // Sequential execution
    const user = await fetchData("/user/1");
    const posts = await fetchData(`/user/${user.id}/posts`);
    
    console.log("User:", user);
    console.log("Posts:", posts);
    
    return { user, posts };
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
}

// Parallel execution with async/await
async function fetchMultipleData() {
  try {
    // Execute in parallel
    const [users, posts, comments] = await Promise.all([
      fetchData("/users"),
      fetchData("/posts"),
      fetchData("/comments")
    ]);
    
    return { users, posts, comments };
  } catch (error) {
    console.error("Error:", error);
  }
}

// Error handling with async/await
async function safeDataFetch() {
  try {
    const data = await fetchData("/api/data");
    return data;
  } catch (error) {
    console.error("Failed to fetch:", error);
    return null;
  } finally {
    console.log("Fetch attempt completed");
  }
}

// ========================================
// 4. PRACTICAL EXAMPLES
// ========================================

// Example 1: Retry logic
async function fetchWithRetry(url, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetchData(url);
      return response;
    } catch (error) {
      console.log(`Attempt ${i + 1} failed`);
      
      if (i === maxRetries - 1) {
        throw error;
      }
      
      // Wait before retry
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
    }
  }
}

// Example 2: Timeout
function timeout(ms) {
  return new Promise((_, reject) => {
    setTimeout(() => reject(new Error("Timeout")), ms);
  });
}

async function fetchWithTimeout(url, ms = 5000) {
  try {
    const result = await Promise.race([
      fetchData(url),
      timeout(ms)
    ]);
    return result;
  } catch (error) {
    console.error("Request timeout or failed:", error);
    throw error;
  }
}

// Example 3: Sequential processing
async function processItemsSequentially(items) {
  const results = [];
  
  for (const item of items) {
    const result = await processItem(item);
    results.push(result);
  }
  
  return results;
}

// Example 4: Parallel processing with limit
async function processItemsInBatches(items, batchSize = 3) {
  const results = [];
  
  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);
    const batchResults = await Promise.all(
      batch.map(item => processItem(item))
    );
    results.push(...batchResults);
  }
  
  return results;
}

// ========================================
// 5. FETCH API
// ========================================

// Basic GET request
async function fetchUsers() {
  try {
    const response = await fetch("https://api.example.com/users");
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const users = await response.json();
    return users;
  } catch (error) {
    console.error("Fetch error:", error);
    throw error;
  }
}

// POST request
async function createUser(userData) {
  try {
    const response = await fetch("https://api.example.com/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer token123"
      },
      body: JSON.stringify(userData)
    });
    
    const newUser = await response.json();
    return newUser;
  } catch (error) {
    console.error("Create user error:", error);
    throw error;
  }
}

// PUT request
async function updateUser(userId, updates) {
  const response = await fetch(`https://api.example.com/users/${userId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates)
  });
  
  return response.json();
}

// DELETE request
async function deleteUser(userId) {
  const response = await fetch(`https://api.example.com/users/${userId}`, {
    method: "DELETE"
  });
  
  return response.ok;
}

// ========================================
// 6. TIMERS
// ========================================

// setTimeout - execute once after delay
const timeoutId = setTimeout(() => {
  console.log("Executed after 2 seconds");
}, 2000);

// Cancel timeout
clearTimeout(timeoutId);

// setInterval - execute repeatedly
const intervalId = setInterval(() => {
  console.log("Executed every 1 second");
}, 1000);

// Cancel interval
clearInterval(intervalId);

// Promisified setTimeout
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function delayedLog() {
  console.log("Start");
  await delay(2000);
  console.log("After 2 seconds");
}

// ========================================
// 7. EVENT LOOP (Conceptual)
// ========================================

/*
JavaScript Event Loop:

1. Call Stack - executes synchronous code
2. Web APIs - handle async operations (setTimeout, fetch, etc.)
3. Callback Queue - stores callbacks from completed async operations
4. Microtask Queue - stores Promise callbacks (higher priority)
5. Event Loop - moves callbacks from queues to call stack

Execution order:
1. Synchronous code
2. Microtasks (Promises)
3. Macrotasks (setTimeout, setInterval)
*/

console.log("1 - Sync");

setTimeout(() => {
  console.log("4 - Timeout (macrotask)");
}, 0);

Promise.resolve().then(() => {
  console.log("3 - Promise (microtask)");
});

console.log("2 - Sync");

// Output:
// 1 - Sync
// 2 - Sync
// 3 - Promise (microtask)
// 4 - Timeout (macrotask)

// ========================================
// 8. ERROR HANDLING PATTERNS
// ========================================

// Pattern 1: Try-catch with async/await
async function safeOperation() {
  try {
    const result = await riskyOperation();
    return result;
  } catch (error) {
    console.error("Operation failed:", error);
    return null;
  }
}

// Pattern 2: Promise catch
function promiseOperation() {
  return riskyOperation()
    .catch(error => {
      console.error("Operation failed:", error);
      return null;
    });
}

// Pattern 3: Error wrapping
class NetworkError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = "NetworkError";
    this.statusCode = statusCode;
  }
}

async function fetchWithCustomError(url) {
  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new NetworkError(
        "Request failed",
        response.status
      );
    }
    
    return response.json();
  } catch (error) {
    if (error instanceof NetworkError) {
      console.error(`Network error ${error.statusCode}:`, error.message);
    } else {
      console.error("Unknown error:", error);
    }
    throw error;
  }
}

// ========================================
// 9. COMMON PATTERNS
// ========================================

// Debounce - delay execution until after delay
function debounce(func, delay) {
  let timeoutId;
  
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

const debouncedSearch = debounce((query) => {
  console.log("Searching for:", query);
}, 500);

// Throttle - limit execution rate
function throttle(func, limit) {
  let inThrottle;
  
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

const throttledScroll = throttle(() => {
  console.log("Scroll handler");
}, 1000);

// Memoization - cache results
function memoize(func) {
  const cache = new Map();
  
  return function(...args) {
    const key = JSON.stringify(args);
    
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    const result = func.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

const memoizedFibonacci = memoize((n) => {
  if (n <= 1) return n;
  return memoizedFibonacci(n - 1) + memoizedFibonacci(n - 2);
});

// ========================================
// INTERVIEW QUESTIONS
// ========================================

/*
Q1: What is a Promise?
A: An object representing the eventual completion or failure of an
   asynchronous operation. Has three states: pending, fulfilled, rejected.

Q2: What's the difference between Promise.all and Promise.allSettled?
A:
- Promise.all: Rejects if any promise rejects, resolves when all resolve
- Promise.allSettled: Always resolves with array of results (fulfilled/rejected)

Q3: How does async/await work?
A: Syntactic sugar over Promises. 'async' function returns Promise,
   'await' pauses execution until Promise resolves.

Q4: What is the Event Loop?
A: Mechanism that handles async operations by managing call stack,
   callback queue, and microtask queue.

Q5: What's the difference between microtasks and macrotasks?
A:
- Microtasks: Promise callbacks, process.nextTick (higher priority)
- Macrotasks: setTimeout, setInterval, I/O operations

Q6: How to handle errors in async/await?
A: Use try-catch blocks or .catch() on returned Promise

Q7: What is callback hell and how to avoid it?
A: Deeply nested callbacks causing hard-to-read code.
   Solutions: Promises, async/await, proper function decomposition
*/

console.log("\n✅ Module 0.2 - Async Programming completed!");

// Helper function stubs for examples
function processItem(item) {
  return Promise.resolve(item);
}

function fetchUserPosts(userId, callback) {
  setTimeout(() => callback(null, [{ id: 1 }]), 100);
}

function fetchPostComments(postId, callback) {
  setTimeout(() => callback(null, [{ text: "comment" }]), 100);
}

function riskyOperation() {
  return Promise.resolve("success");
}

