# Module 0: JavaScript Basics

## 📚 Overview

Цей модуль охоплює основи JavaScript, необхідні перед вивченням TypeScript. Якщо ти вже знаєш JavaScript, можеш пропустити цей модуль або використовувати його як довідник.

---

## 📖 Теми

### 0.1 Fundamentals (Основи)
**Файл:** `01-fundamentals.js`

**Що вивчиш:**
- Змінні (let, const, var)
- Типи даних (string, number, boolean, null, undefined)
- Оператори (arithmetic, comparison, logical)
- Умовні конструкції (if-else, switch, ternary)
- Цикли (for, while, for...of, for...in)
- Функції (declaration, expression, arrow functions)
- Масиви та методи
- Об'єкти та деструктуризація
- ES6+ features (template literals, spread, rest)

**Час на вивчення:** 3-4 години

---

### 0.2 Async Programming (Асинхронне програмування)
**Файл:** `02-async-programming.js`

**Що вивчиш:**
- Callbacks та callback hell
- Promises (resolve, reject, then, catch)
- Async/Await syntax
- Promise methods (all, race, allSettled, any)
- Error handling patterns
- Fetch API для HTTP запитів
- Event Loop concept
- Timers (setTimeout, setInterval)
- Common patterns (retry, timeout, debounce, throttle)

**Час на вивчення:** 4-5 годин

---

### 0.3 DOM and Events (DOM та Події)
**Файл:** `03-dom-and-events.js`

**Що вивчиш:**
- DOM selection (querySelector, getElementById)
- DOM manipulation (createElement, appendChild, remove)
- Element properties (textContent, innerHTML, classList)
- Event handling (addEventListener, event object)
- Event delegation
- Form handling and validation
- Local/Session Storage
- Browser APIs (Geolocation, Notifications, Clipboard)
- Common patterns (modals, toasts, smooth scroll)

**Час на вивчення:** 4-5 годин

**Note:** Цей модуль містить браузер-специфічний код. Запускай в browser console або з jsdom.

---

## 🚀 Як використовувати

### Варіант 1: Читання та аналіз коду

```bash
# Відкрий файли у VS Code та читай з коментарями
code module-0-javascript-basics/01-fundamentals.js
```

### Варіант 2: Запуск в Node.js

```bash
# Запусти файл напряму
node module-0-javascript-basics/01-fundamentals.js
node module-0-javascript-basics/02-async-programming.js

# Для DOM файлу потрібен браузер або jsdom
```

### Варіант 3: Browser Console

```javascript
// Скопіюй код у browser console (F12)
// Особливо корисно для 03-dom-and-events.js
```

### Варіант 4: Online IDE

- [JavaScript Playground](https://playcode.io/)
- [JSFiddle](https://jsfiddle.net/)
- [CodePen](https://codepen.io/)

---

## 📝 Навчальний план

### День 1: JavaScript Fundamentals
- [ ] Прочитай `01-fundamentals.js` (2 години)
- [ ] Запусти приклади в Node.js або browser console
- [ ] Поекспериментуй зі змінними та функціями
- [ ] Спробуй змінити приклади

**Практика:**
```javascript
// Створи функцію, яка фільтрує парні числа
const numbers = [1, 2, 3, 4, 5, 6];
// Твій код тут

// Створи об'єкт користувача з методами
const user = {
  // Твій код тут
};
```

### День 2: Async Programming
- [ ] Прочитай `02-async-programming.js` (2 години)
- [ ] Розбери різницю між callbacks, promises, async/await
- [ ] Запусти приклади з Promises
- [ ] Створи власні async функції

**Практика:**
```javascript
// Створи функцію з retry logic
async function fetchWithRetry(url, retries = 3) {
  // Твій код тут
}

// Зроби паралельні запити
async function fetchMultiple() {
  // Твій код тут
}
```

### День 3: DOM and Events
- [ ] Прочитай `03-dom-and-events.js` (2 години)
- [ ] Створи HTML сторінку для тестування
- [ ] Попрактикуй DOM manipulation
- [ ] Додай event listeners

**Практика:**
```html
<!-- Створи просту todo app -->
<!DOCTYPE html>
<html>
<body>
  <input id="taskInput" type="text">
  <button id="addBtn">Add</button>
  <ul id="taskList"></ul>
  
  <script>
    // Твій код тут
    // - Додавання tasks
    // - Видалення tasks
    // - Mark as completed
  </script>
</body>
</html>
```

---

## ✅ Перевірка знань

Після вивчення модуля, перевір себе:

### JavaScript Fundamentals
- [ ] Розумію різницю між let, const, var
- [ ] Можу створювати та використовувати функції
- [ ] Знаю методи масивів (map, filter, reduce)
- [ ] Розумію деструктуризацію
- [ ] Можу працювати з об'єктами

### Async Programming
- [ ] Розумію, що таке Promise
- [ ] Можу використовувати async/await
- [ ] Знаю різницю між Promise.all та Promise.race
- [ ] Вмію обробляти помилки в async коді
- [ ] Розумію Event Loop концепцію

### DOM and Events
- [ ] Можу вибирати елементи (querySelector)
- [ ] Вмію створювати та змінювати DOM
- [ ] Розумію event handling
- [ ] Знаю, що таке event delegation
- [ ] Можу працювати з формами

---

## 🎯 Міні-проекти

### Проект 1: Calculator
```javascript
// Створи калькулятор з:
// - Основними операціями (+, -, *, /)
// - Історією обчислень
// - Очищенням
```

### Проект 2: Todo List
```javascript
// Створи todo app з:
// - Додаванням задач
// - Видаленням задач
// - Mark as completed
// - Фільтрацією (all/active/completed)
// - LocalStorage persistence
```

### Проект 3: Weather App
```javascript
// Створи погодний додаток з:
// - Fetch API для отримання даних
// - Відображенням поточної погоди
// - Прогнозом на 5 днів
// - Пошуком по місту
```

---

## 🔗 Корисні ресурси

### Documentation
- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [JavaScript.info](https://javascript.info/)
- [Eloquent JavaScript](https://eloquentjavascript.net/)

### Practice
- [JavaScript30](https://javascript30.com/)
- [FreeCodeCamp](https://www.freecodecamp.org/)
- [Codewars](https://www.codewars.com/)

### Videos
- [Traversy Media](https://www.youtube.com/user/TechGuyWeb)
- [Web Dev Simplified](https://www.youtube.com/c/WebDevSimplified)
- [JavaScript Mastery](https://www.youtube.com/c/JavaScriptMastery)

---

## ❓ Поширені питання

**Q: Чи обов'язково вивчати цей модуль?**
A: Якщо ти вже знаєш JavaScript - можеш пропустити. Якщо новачок - обов'язково вивчи.

**Q: Скільки часу займе?**
A: 3-5 днів при 2-3 години на день.

**Q: Чи потрібно знати все назубок?**
A: Ні, головне розуміння концепцій. Деталі можна перевіряти в документації.

**Q: Чи можу я одразу почати з TypeScript?**
A: Краще спочатку вивчити JavaScript, бо TypeScript - це надбудова над JS.

---

## ➡️ Що далі?

Після завершення цього модуля переходь до:

📘 **Module 1: TypeScript Basics**
- [01-types-and-interfaces.ts](../module-1-typescript-basics/01-types-and-interfaces.ts)

Або подивись:
- [Main README](../README.md) - Огляд курсу
- [Quick Start](../QUICK_START.md) - Швидкий старт
- [Study Plan](../STUDY_PLAN.md) - Повний план навчання

---

**Успіхів у вивченні JavaScript! 🚀**

