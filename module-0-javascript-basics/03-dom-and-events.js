/**
 * Module 0: JavaScript Basics - DOM and Events
 * 
 * Topics covered:
 * - DOM manipulation
 * - Event handling
 * - Event delegation
 * - Browser APIs
 * - Local storage
 * - Fetch API
 * 
 * Note: This file contains browser-specific code
 * Run in browser console or with jsdom for testing
 */

// ========================================
// 1. DOM SELECTION
// ========================================

// Old methods (still work)
const elementById = document.getElementById("myId");
const elementsByClass = document.getElementsByClassName("myClass");
const elementsByTag = document.getElementsByTagName("div");

// Modern methods (recommended)
const singleElement = document.querySelector(".myClass");
const allElements = document.querySelectorAll(".myClass");

// Selection examples
const header = document.querySelector("h1");
const buttons = document.querySelectorAll("button");
const firstButton = document.querySelector("button");
const allLinks = document.querySelectorAll("a");

// Parent, child, sibling navigation
const parent = element.parentElement;
const children = element.children;
const firstChild = element.firstElementChild;
const lastChild = element.lastElementChild;
const nextSibling = element.nextElementSibling;
const previousSibling = element.previousElementSibling;

// ========================================
// 2. DOM MANIPULATION
// ========================================

// Creating elements
const newDiv = document.createElement("div");
const newParagraph = document.createElement("p");
const textNode = document.createTextNode("Hello World");

// Setting content
newDiv.textContent = "Simple text";
newDiv.innerHTML = "<strong>HTML content</strong>";
newDiv.innerText = "Visible text only";

// Attributes
newDiv.setAttribute("id", "myDiv");
newDiv.setAttribute("data-value", "123");
const id = newDiv.getAttribute("id");
newDiv.removeAttribute("id");

// Direct property access
newDiv.id = "myDiv";
newDiv.className = "container";
newDiv.classList.add("active");
newDiv.classList.remove("inactive");
newDiv.classList.toggle("visible");
newDiv.classList.contains("active"); // true/false

// Styles
newDiv.style.color = "red";
newDiv.style.backgroundColor = "blue";
newDiv.style.fontSize = "16px";

// CSS custom properties
document.documentElement.style.setProperty("--main-color", "blue");
const mainColor = getComputedStyle(document.documentElement)
  .getPropertyValue("--main-color");

// Adding to DOM
const container = document.querySelector("#container");
container.appendChild(newDiv);
container.prepend(newDiv);          // Add as first child
container.append(newDiv);           // Add as last child
container.insertBefore(newDiv, referenceNode);

// Modern insertion methods
container.insertAdjacentHTML("beforebegin", "<div>Before</div>");
container.insertAdjacentHTML("afterbegin", "<div>First child</div>");
container.insertAdjacentHTML("beforeend", "<div>Last child</div>");
container.insertAdjacentHTML("afterend", "<div>After</div>");

// Removing elements
newDiv.remove();
container.removeChild(newDiv);

// Replacing elements
container.replaceChild(newDiv, oldDiv);

// Cloning elements
const clone = newDiv.cloneNode(true); // true = deep clone with children

// ========================================
// 3. EVENT HANDLING
// ========================================

// Adding event listeners
const button = document.querySelector("button");

// Method 1: addEventListener (recommended)
button.addEventListener("click", function(event) {
  console.log("Button clicked!");
  console.log("Event:", event);
});

// Method 2: Property assignment (not recommended)
button.onclick = function() {
  console.log("Button clicked!");
};

// Event object properties
button.addEventListener("click", (e) => {
  console.log("Target:", e.target);           // Element that triggered event
  console.log("Current target:", e.currentTarget); // Element with listener
  console.log("Type:", e.type);               // Event type
  console.log("Timestamp:", e.timeStamp);     // When event occurred
  
  e.preventDefault();  // Prevent default action
  e.stopPropagation(); // Stop event bubbling
});

// Common events
element.addEventListener("click", handler);
element.addEventListener("dblclick", handler);
element.addEventListener("mousedown", handler);
element.addEventListener("mouseup", handler);
element.addEventListener("mousemove", handler);
element.addEventListener("mouseenter", handler);
element.addEventListener("mouseleave", handler);
element.addEventListener("mouseover", handler);
element.addEventListener("mouseout", handler);

// Keyboard events
element.addEventListener("keydown", (e) => {
  console.log("Key:", e.key);
  console.log("Code:", e.code);
  console.log("Ctrl:", e.ctrlKey);
  console.log("Shift:", e.shiftKey);
  console.log("Alt:", e.altKey);
});

element.addEventListener("keyup", handler);
element.addEventListener("keypress", handler); // Deprecated

// Form events
form.addEventListener("submit", (e) => {
  e.preventDefault(); // Prevent form submission
  const formData = new FormData(e.target);
  console.log("Form data:", Object.fromEntries(formData));
});

input.addEventListener("input", handler);   // Any input change
input.addEventListener("change", handler);  // Value change and blur
input.addEventListener("focus", handler);
input.addEventListener("blur", handler);

// Document events
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM fully loaded");
});

window.addEventListener("load", () => {
  console.log("Page fully loaded (including images)");
});

window.addEventListener("resize", () => {
  console.log("Window resized");
});

window.addEventListener("scroll", () => {
  console.log("Page scrolled");
});

// Removing event listeners
function handleClick() {
  console.log("Clicked!");
}

button.addEventListener("click", handleClick);
button.removeEventListener("click", handleClick);

// ========================================
// 4. EVENT DELEGATION
// ========================================

// Instead of adding listener to each item
const items = document.querySelectorAll(".item");
items.forEach(item => {
  item.addEventListener("click", handleItemClick);
}); // ❌ Inefficient for many items

// Use event delegation (add listener to parent)
const list = document.querySelector(".list");
list.addEventListener("click", (e) => {
  if (e.target.classList.contains("item")) {
    handleItemClick(e);
  }
}); // ✅ More efficient

// Example: Dynamic list
const ul = document.querySelector("ul");

ul.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("completed");
  }
  
  if (e.target.classList.contains("delete-btn")) {
    e.target.closest("li").remove();
  }
});

// ========================================
// 5. FORMS AND VALIDATION
// ========================================

const loginForm = document.querySelector("#loginForm");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  // Get form values
  const username = document.querySelector("#username").value;
  const password = document.querySelector("#password").value;
  
  // Validation
  if (!username || !password) {
    showError("All fields are required");
    return;
  }
  
  if (password.length < 8) {
    showError("Password must be at least 8 characters");
    return;
  }
  
  // Submit data
  submitLogin({ username, password });
});

// FormData API
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData);
  
  console.log("Form data:", data);
});

// Input validation
const emailInput = document.querySelector("#email");

emailInput.addEventListener("input", (e) => {
  const email = e.target.value;
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  
  if (isValid) {
    emailInput.classList.remove("invalid");
    emailInput.classList.add("valid");
  } else {
    emailInput.classList.remove("valid");
    emailInput.classList.add("invalid");
  }
});

// ========================================
// 6. LOCAL STORAGE
// ========================================

// Storing data
localStorage.setItem("username", "John");
localStorage.setItem("user", JSON.stringify({
  name: "John",
  age: 30
}));

// Retrieving data
const username = localStorage.getItem("username");
const user = JSON.parse(localStorage.getItem("user"));

// Removing data
localStorage.removeItem("username");

// Clear all
localStorage.clear();

// Session storage (cleared when browser closes)
sessionStorage.setItem("tempData", "value");
sessionStorage.getItem("tempData");

// Storage event (listen for changes in other tabs)
window.addEventListener("storage", (e) => {
  console.log("Key changed:", e.key);
  console.log("Old value:", e.oldValue);
  console.log("New value:", e.newValue);
});

// ========================================
// 7. BROWSER APIS
// ========================================

// Geolocation
if ("geolocation" in navigator) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      console.log("Latitude:", position.coords.latitude);
      console.log("Longitude:", position.coords.longitude);
    },
    (error) => {
      console.error("Error:", error.message);
    }
  );
}

// Notifications
if ("Notification" in window) {
  Notification.requestPermission().then(permission => {
    if (permission === "granted") {
      new Notification("Hello!", {
        body: "This is a notification",
        icon: "/icon.png"
      });
    }
  });
}

// Clipboard API
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    console.log("Copied to clipboard");
  } catch (error) {
    console.error("Failed to copy:", error);
  }
}

async function readFromClipboard() {
  try {
    const text = await navigator.clipboard.readText();
    console.log("Clipboard content:", text);
  } catch (error) {
    console.error("Failed to read:", error);
  }
}

// Intersection Observer (lazy loading, infinite scroll)
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      console.log("Element is visible:", entry.target);
      entry.target.classList.add("visible");
    }
  });
});

document.querySelectorAll(".lazy-load").forEach(el => {
  observer.observe(el);
});

// Mutation Observer (watch for DOM changes)
const mutationObserver = new MutationObserver((mutations) => {
  mutations.forEach(mutation => {
    console.log("DOM changed:", mutation.type);
  });
});

mutationObserver.observe(document.body, {
  childList: true,
  subtree: true,
  attributes: true
});

// ========================================
// 8. COMMON PATTERNS
// ========================================

// Show/Hide elements
function show(element) {
  element.style.display = "block";
}

function hide(element) {
  element.style.display = "none";
}

function toggle(element) {
  if (element.style.display === "none") {
    show(element);
  } else {
    hide(element);
  }
}

// Fade in/out with CSS transition
function fadeIn(element, duration = 300) {
  element.style.opacity = 0;
  element.style.display = "block";
  
  let start = null;
  
  function animate(timestamp) {
    if (!start) start = timestamp;
    const progress = timestamp - start;
    
    element.style.opacity = Math.min(progress / duration, 1);
    
    if (progress < duration) {
      requestAnimationFrame(animate);
    }
  }
  
  requestAnimationFrame(animate);
}

// Smooth scroll
function smoothScroll(target) {
  const element = document.querySelector(target);
  element.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

// Debounced search
const searchInput = document.querySelector("#search");
let searchTimeout;

searchInput.addEventListener("input", (e) => {
  clearTimeout(searchTimeout);
  
  searchTimeout = setTimeout(() => {
    performSearch(e.target.value);
  }, 500);
});

// Modal
function openModal(modalId) {
  const modal = document.querySelector(`#${modalId}`);
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal(modalId) {
  const modal = document.querySelector(`#${modalId}`);
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

// Toast notification
function showToast(message, duration = 3000) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.add("show");
  }, 10);
  
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ========================================
// INTERVIEW QUESTIONS
// ========================================

/*
Q1: What's the difference between textContent, innerHTML, and innerText?
A:
- textContent: Returns all text content including hidden elements
- innerHTML: Returns/sets HTML markup as string
- innerText: Returns only visible text (respects CSS)

Q2: What is event bubbling and capturing?
A:
- Bubbling: Event propagates from target up to root (default)
- Capturing: Event propagates from root down to target
Use addEventListener's 3rd parameter to control

Q3: What is event delegation and why use it?
A: Attaching event listener to parent instead of each child
Benefits: Better performance, works with dynamic elements

Q4: What's the difference between localStorage and sessionStorage?
A:
- localStorage: Persists until explicitly cleared
- sessionStorage: Cleared when tab/browser closes

Q5: How to prevent default behavior and stop propagation?
A:
- e.preventDefault(): Prevents default action (form submit, link click)
- e.stopPropagation(): Stops event from bubbling up

Q6: What is the difference between DOMContentLoaded and load events?
A:
- DOMContentLoaded: HTML parsed, DOM ready (doesn't wait for images)
- load: Everything loaded including images, stylesheets

Q7: How to create and dispatch custom events?
A:
const event = new CustomEvent('myEvent', { detail: { data: 'value' } });
element.dispatchEvent(event);
*/

console.log("\n✅ Module 0.3 - DOM and Events completed!");

// Helper function stubs
function handleItemClick(e) {
  console.log("Item clicked:", e.target);
}

function showError(message) {
  console.error(message);
}

function submitLogin(credentials) {
  console.log("Logging in:", credentials);
}

function performSearch(query) {
  console.log("Searching for:", query);
}

