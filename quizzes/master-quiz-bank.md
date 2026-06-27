# Node.js Master Quiz Bank | नोड.जीएस क्विज़ बैंक

A self-assessment quiz library to test your knowledge of Node.js runtime internals and web engineering.

---

## 🟢 Core Architecture Quiz

### 1. Which module is responsible for the Event Loop implementation in Node.js?
- A) V8 Engine
- B) libuv
- C) Chrome Console
- D) Express.js
- **Answer: B (libuv)** - libuv is a multi-platform support library written in C that handles the event loop and asynchronous capabilities in Node.js.

### 2. True or False: `process.nextTick()` callbacks are executed after `setTimeout(fn, 0)` callbacks.
- **Answer: False** - `process.nextTick()` has the highest priority and resolves immediately after the current operation finishes, before moving to the next Event Loop phase (where timers are evaluated).

---

## 🟡 Intermediate Backend Quiz

### 3. Which HTTP header must be configured to secure sessions from cookie theft (XSS)?
- A) SameSite=Strict
- B) HttpOnly
- C) Secure
- D) Cache-Control
- **Answer: B (HttpOnly)** - `HttpOnly` cookie flags prevent client-side JavaScript from accessing cookies, securing them from Cross-Site Scripting (XSS) extraction.

### 4. What happens when the call stack overflows in Node.js?
- A) Node automatically scales to another thread
- B) The process terminates with a "Maximum call stack size exceeded" error
- C) The request is put on hold inside the Event Loop
- D) The V8 engine performs memory swapping
- **Answer: B** - Infinite recursions exceed V8's call stack boundaries, throwing an error and terminating execution.
