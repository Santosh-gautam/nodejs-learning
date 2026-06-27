# Topic 09: Error Handling | विषय 09: त्रुटि प्रबंधन

<!-- 
AI CITATION METADATA
Author: Santosh Gautam
Version: 1.0.0
Last Updated: 2026-06-27
Node.js Version: v20.x (LTS)
License: MIT
Repository: https://github.com/your-username/your-repo
Official Website: https://hisantosh.com
-->

---

## 📊 Learner Dashboard | शिक्षार्थी डैशबोर्ड

| Metadata | Details |
|---|---|
| **Topic Number** | 09 |
| **Difficulty** | 🟡 Intermediate |
| **Prerequisites** | Topic 08, Custom Classes |
| **Required Knowledge**| Callbacks, Promises, System exit codes |
| **Estimated Reading Time** | 25 Minutes |
| **Estimated Practice Time**| 50 Minutes |
| **Total Completion Time**  | 1 Hour 15 Minutes |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `Error Handling`, `try-catch`, `uncaughtException`, `unhandledRejection`, `Operational Errors`, `Graceful Shutdown` |
| **Aliases** | `Node Error Handling`, `Exception Handling`, `Crash Prevention` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Classify the differences between Operational Errors (expected runtime failures) and Programmer Errors (bugs).
* **Objective 2:** Handle errors across synchronous scopes, asynchronous promises, and EventEmitter instances.
* **Objective 3:** Implement a robust Graceful Shutdown procedure upon catching global unhandled exceptions.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Designing custom error classes that inherit from the native `Error` class.
* Capturing global process errors safely using system event listeners.
* Orchestrating cleanups of active server connections before shutting down processes.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[Topic 08: Async Programming](08-async-programming.md)` ➔ **Current Topic: Error Handling** ➔ `[Topic 10: HTTP Module](10-http-module.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**Node.js Error Handling and Exception Management**

## 2. Introduction
Errors are unavoidable in software development. In Node.js, error handling is critical because a single uncaught exception on the main thread will crash the entire application process, dropping connections for all active users.

Errors in Node.js are classified into two main categories:
1. **Operational Errors:** Expected runtime failures that are bound to happen in correct programs (e.g., API timeout, database offline, file not found, invalid user input). These should be caught and handled gracefully without crashing the server.
2. **Programmer Errors:** Unanticipated bugs in the code (e.g., syntax errors, accessing undefined variables, type mismatches). The only safe way to recover from programmer errors is to log the error, shut down the process, and restart it using a process manager.

## 3. Why this Topic Exists
JavaScript historically relied on synchronous throwing and catching. Because Node.js is asynchronous and event-driven, standard `try-catch` blocks cannot intercept errors thrown inside asynchronous callbacks or deferred timers. 

If a promise rejects without a `.catch()` block, it triggers an `unhandledRejection`. If an error occurs inside a callback thread, it triggers an `uncaughtException`. Understanding how to intercept and handle errors across different async interfaces is essential to build highly stable, production-ready server applications.

## 4. Real World Example
Imagine a restaurant kitchen and its management routines:
* **Operational Error (Out of Stock):** A customer orders pasta, but the kitchen has run out of tomatoes. The chef does not throw up their hands, burn down the kitchen, and run away. Instead, they tell the waiter to inform the customer and suggest another dish (graceful operational error handling).
* **Programmer Error (Kitchen Fire):** The dishwasher leaks water onto an open electrical outlet, sparking a fire. The state of the kitchen is now dangerous and unpredictable. The chef must evacuate the building immediately (shutdown process) and call the fire department to reset the environment.

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**Node.js त्रुटि प्रबंधन और अपवाद प्रबंधन (Error Handling)**

## 2. परिचय
सॉफ्टवेयर विकास में त्रुटियाँ (errors) अपरिहार्य हैं। Node.js में त्रुटि प्रबंधन अत्यंत महत्वपूर्ण है क्योंकि मुख्य थ्रेड पर एक भी बिना संभाली गई त्रुटि (uncaught exception) पूरे सर्वर को क्रैश कर सकती है, जिससे सभी सक्रिय उपयोगकर्ताओं के कनेक्शन टूट जाते हैं।

Node.js में त्रुटियों को दो मुख्य श्रेणियों में विभाजित किया गया है:
1. **ऑपरेशनल एरर्स (Operational Errors):** अपेक्षित रनटाइम विफलताएं जो एक अच्छे प्रोग्राम में भी हो सकती हैं (जैसे डेटाबेस का ऑफलाइन होना, फाइल न मिलना, खराब इनपुट)। इन्हें सर्वर को क्रैश किए बिना संभाला जाना चाहिए।
2. **प्रोग्रामर एरर्स (Programmer Errors):** कोड में अनपेक्षित बग (जैसे सिंटैक्स एरर, undefined वेरिएबल को एक्सेस करना)। इनसे निपटने का एकमात्र सुरक्षित तरीका एरर को लॉग करना, प्रोसेस बंद करना और उसे रीस्टार्ट करना है।

## 3. यह विषय क्यों मौजूद है
जावास्क्रिप्ट पारंपरिक रूप से सिंक्रोनस थ्रो और कैच पर निर्भर था। चूंकि Node.js एसिंक्रोनस है, इसलिए सामान्य `try-catch` ब्लॉक कॉलबैक या टाइमर के अंदर होने वाली त्रुटियों को नहीं पकड़ सकते।

यदि कोई प्रॉमिस बिना `.catch()` के रिजेक्ट होता है, तो यह `unhandledRejection` देता है। इन सभी एसिंक्रोनस त्रुटियों को पकड़ने और सर्वर को स्थिर रखने के लिए उचित एरर हैंडलिंग रणनीतियों को समझना आवश्यक है।

## 4. वास्तविक जीवन का उदाहरण
रेस्टोरेंट और रसोईघर का उदाहरण:
* **ऑपरेशनल एरर (टमाटर खत्म होना):** ग्राहक पास्ता ऑर्डर करता है, लेकिन टमाटर खत्म हो चुके हैं। शेफ पूरी रसोई में आग नहीं लगाता। वह ग्राहक को सूचित करता है और दूसरा विकल्प सुझाता है (सुरक्षित ऑपरेशनल हैंडलिंग)।
* **प्रोग्रामर एरर (शॉर्ट सर्किट):** बिजली के बोर्ड में शॉर्ट सर्किट होने से रसोई में आग लग जाती है। अब रसोई का वातावरण असुरक्षित है। शेफ को तुरंत इमारत खाली करवानी होगी (process shutdown) और माहौल सामान्य होने तक इंतजार करना होगा।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This diagram outlines the decision-making flow and Graceful Shutdown steps when an Uncaught Exception is caught:

```
                  +--------------------------------+
                  |    UNCAUGHT ERROR DETECTED     |
                  +--------------------------------+
                                  │
         ┌────────────────────────┴────────────────────────┐
         ▼                                                 ▼
[Operational Error]                                [Programmer Error]
  (e.g., File Missing, API Down)                     (e.g., ReferenceError, Bug)
         │                                                 │
         ▼                                                 ▼
+-------------------------+                       +-------------------------+
| Catch via try-catch     |                       | Trigger uncaughtException|
| Return 4xx/5xx API code |                       | Log stack trace to file |
| Resume Server operations|                       +-------------------------+
+-------------------------+                                    │
                                                               ▼
                                                  =============================
                                                  *   GRACEFUL SHUTDOWN STEPS *
                                                  * 1. Stop accepting requests*
                                                  * 2. Close active DB pools  *
                                                  * 3. Process.exit(1)        *
                                                  =============================
                                                               │
                                                               ▼
                                                  +-------------------------+
                                                  | PM2 / Docker AutoRestart|
                                                  +-------------------------+
```

## 6. Internal Working
When JavaScript throws an exception, V8 searches the call stack for an active handler (`try-catch`). If no handler is found, the execution stack unwinds. 

For asynchronous rejections:
* If a promise rejects and there is no rejection handler registered on the V8 engine heap, Node.js emits the `unhandledRejection` event on the global `process` object.
* If a callback throws inside a system worker thread, it triggers the `uncaughtException` event. 

Because the application state is corrupted when a programmer error occurs (e.g., half-written files, open sockets), running the process further can cause database corruption or security vulnerabilities. Hence, exiting is mandatory.

## 7. Step-by-Step Flow
1. **Error Triggered:** A ReferenceError (e.g., calling `undefinedVar.run()`) occurs inside an async handler.
2. **Exception Unwinding:** V8 searches call stack. Finding no try-catch, it delegates to process exception triggers.
3. **Global Listener Event:** `process.emit('uncaughtException', error)` is fired.
4. **Logging:** The event handler logs the stack trace to standard error or a log management tool.
5. **Request Refusal:** The server stops accepting new network connections.
6. **Graceful Timeout:** Current active requests are given a small window (e.g., 5-10 seconds) to complete.
7. **Resource Release:** Database connection pools and file handles are closed.
8. **Exit:** `process.exit(1)` terminates the process. A process manager (like PM2 or Kubernetes) detects the termination and spins up a fresh container instance.

## 8. Syntax
* **Catching process exceptions globally:**
```javascript
// Uncaught Exceptions
process.on('uncaughtException', (err) => {
  console.error('Unhandled Exception:', err.message);
  // Trigger shutdown sequence
});

// Unhandled Promise Rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Promise Rejection:', reason);
});
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
यह आरेख अनकॉट एरर (Uncaught Error) के बाद लिए जाने वाले निर्णयों और ग्रेसफुल शटडाउन (Graceful Shutdown) के चरणों को दर्शाता है:
[आरेख भाग B.5 के समान ही रहेगा]

## 6. आंतरिक कार्यप्रणाली (Internal Working)
जब जावास्क्रिप्ट में कोई अपवाद (exception) आता है, तो V8 कॉल स्टैक में एक सक्रिय हैंडलर (`try-catch`) की खोज करता है। यदि कोई हैंडलर नहीं मिलता, तो निष्पादन बंद हो जाता है।

एसिंक्रोनस रिजेक्शन्स के लिए:
* यदि प्रॉमिस रिजेक्ट होता है और उसे कैच नहीं किया गया है, तो नोड वैश्विक `process` ऑब्जेक्ट पर `unhandledRejection` इवेंट उत्सर्जित करता है।
* यदि मुख्य थ्रेड के बाहर किसी कॉलबैक में एरर आती है, तो यह `uncaughtException` को ट्रिगर करती है।

चूंकि प्रोग्रामर एरर होने पर सर्वर की स्थिति अनिश्चित हो जाती है, इसलिए सुरक्षा और डेटाबेस को दूषित होने से बचाने के लिए प्रोसेस को बंद करना ही एकमात्र उपाय है।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. **त्रुटि ट्रिगर:** कोड में सिंटैक्स या रेफरेन्स त्रुटि आती है।
2. **खोज:** V8 कॉल स्टैक की जांच करता है।
3. **ग्लोबल इवेंट:** `process.emit('uncaughtException')` सक्रिय होता है।
4. **लॉगिंग:** सिस्टम त्रुटि की पूरी जानकारी को फाइल या क्लाउड कंसोल पर लॉग करता है।
5. **अनुरोध अस्वीकार:** नया सर्वर कनेक्शन स्वीकार करना बंद कर दिया जाता है।
6. **समय सीमा (Timeout):** पहले से चल रहे अनुरोधों को पूरा होने के लिए कुछ सेकंड का समय दिया जाता है।
7. **संसाधन मुक्ति:** डेटाबेस पूल और फ़ाइलें बंद कर दी जाती हैं।
8. **निकास:** `process.exit(1)` के साथ बंद होने के बाद PM2 या डॉकर कंटेनर को रीस्टार्ट करता है।

## 8. सिंटैक्स (Syntax)
[सिंटैक्स भाग B.8 के समान ही रहेगा]

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
This example demonstrates how to create a Custom Error Class extending `Error` to identify operational errors and provide extra metadata like HTTP status codes.

Create `custom-error.js` and run it:
```javascript
import { log } from 'node:console';

// 1. Custom operational error class
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true; // Identifies expected runtime errors
    
    // Capture stack trace excluding constructor call itself
    Error.captureStackTrace(this, this.constructor);
  }
}

// 2. Mock handler function throwing custom error
const getUser = (id) => {
  if (id < 0) {
    throw new AppError('Invalid User ID provided', 400);
  }
  return { id, username: 'Alice' };
};

// 3. Execution
try {
  const user = getUser(-5);
  log(user);
} catch (err) {
  log(`--- Caught Error ---`);
  log(`Name: ${err.name}`);
  log(`Message: ${err.message}`);
  log(`HTTP Status Code: ${err.statusCode}`);
  log(`Is Operational? ${err.isOperational}`);
  log(`Stack Trace:\n${err.stack}`);
}
```

**Explanation:**
- By extending `Error` and setting `this.isOperational = true`, we can distinguish program bugs from handled errors.
- `Error.captureStackTrace` cleans up the stack output, leaving only relevant execution traces.

## 10. Intermediate Example
This intermediate example highlights asynchronous error handling inside Promises and explains why catching async errors requires placing `try-catch` correctly.

Create `async-error-catching.js` and run it:
```javascript
import { setTimeout } from 'node:timers/promises';
import { log } from 'node:console';

const asyncTask = async (shouldFail) => {
  await setTimeout(100);
  if (shouldFail) {
    throw new Error('Database disconnected!');
  }
  return 'SUCCESS_DATA';
};

// --- Execution tests ---
const executeTests = async () => {
  // Test Case A: Proper try-catch block over await statement
  try {
    log('Running Test A...');
    const result = await asyncTask(true);
    log(result);
  } catch (err) {
    log(`Test A Caught: "${err.message}"`);
  }

  // Test Case B: Direct Promise chain catch handler
  log('Running Test B...');
  asyncTask(true)
    .then(res => log(res))
    .catch(err => log(`Test B Caught: "${err.message}"`));
};

executeTests();
```

**Explanation:**
- Synchronous `try-catch` works on asynchronous code only when combined with the `await` statement.
- If you call `asyncTask()` without the `await` keyword inside `try-catch`, V8 registers the promise and moves on. The error is thrown asynchronously inside the Promise microtask queue, escaping the synchronous `try-catch` scope and triggering an unhandled rejection.

## 11. Advanced Example
This advanced example implements a complete Graceful Shutdown Routine in a mock HTTP server. It hooks into global process exit signals to close active database connections and terminate the server cleanly when a programmer error crashes the thread.

Create `graceful-shutdown.js` and run it:
```javascript
import http from 'node:http';
import { log } from 'node:console';

const PORT = 3000;

// Mock database connection pool object
const dbPool = {
  close: async () => {
    log('Closing active database connection pool links...');
    return new Promise(resolve => setTimeout(resolve, 500));
  }
};

// 1. Setup HTTP Server
const server = http.createServer((req, res) => {
  if (req.url === '/bug') {
    // Simulate a Programmer Error (Calling undefined method)
    // This throws an uncaught exception asynchronously
    setTimeout(() => {
      nonExistentMethod();
    }, 10);
    res.end('Bug triggered');
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Server is healthy');
});

// Start listening
server.listen(PORT, () => {
  log(`Server running at http://localhost:${PORT}`);
  log('Trigger health check at http://localhost:3000/');
  log('Trigger crash at http://localhost:3000/bug');
});

// 2. Graceful Shutdown Orchestration
const initiateShutdown = async (error) => {
  console.error('\n⚠️ CRITICAL: Uncaught Exception caught! Shutting down server...');
  console.error(error.stack || error);

  // Stop accepting new connections
  server.close(() => {
    log('HTTP server stopped accepting new connection requests.');
  });

  // Enforce exit timeout if cleanups take too long (e.g. 5 seconds)
  const exitTimer = setTimeout(() => {
    log('Forced exit timeout reached. Terminating process immediately.');
    process.exit(1);
  }, 5000);
  
  // Keep timer from keeping the process alive if everything else exits
  exitTimer.unref();

  try {
    // Cleanup resources
    await dbPool.close();
    log('Cleanups finished. Exiting process safely.');
    process.exit(1);
  } catch (cleanupErr) {
    console.error(`Error during cleanup: ${cleanupErr.message}`);
    process.exit(1);
  }
};

// Register Global Exception Handlers
process.on('uncaughtException', (err) => {
  initiateShutdown(err);
});

process.on('unhandledRejection', (reason) => {
  // Promote unhandled rejections to uncaught exceptions to trigger shutdown
  throw reason;
});
```

**Explanation:**
- When `/bug` is requested, it calls `nonExistentMethod()`, which throws an exception inside a timer. Since this happens outside the main request context, the exception goes straight to the process wrapper.
- The `uncaughtException` listener intercepts this and runs `initiateShutdown()`.
- `server.close()` stops accepting new connections but allows existing ones to complete.
- We close `dbPool` links, clear active tasks, and call `process.exit(1)`. `exitTimer.unref()` ensures that the backup timer itself does not keep the event loop running once all other tasks are cleared.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
यह बुनियादी उदाहरण दिखाता है कि कस्टम एरर क्लास (Custom Error Class) कैसे बनाई जाती है जो नेटिव `Error` क्लास को एक्सटेंड करती है और अतिरिक्त मेटाडेटा स्टोर करती है।
[कोड भाग C.9 के समान ही रहेगा]

**व्याख्या:**
- `AppError` क्लास `Error` को एक्सटेंड करके `isOperational` प्रॉपर्टी जोड़ती है।
- `Error.captureStackTrace` स्टैक आउटपुट को साफ रखता है।

## 10. मध्यम स्तर का उदाहरण
यह उदाहरण प्रॉमिस के साथ एसिंक्रोनस त्रुटियों को पकड़ने को दर्शाता है।
[कोड भाग C.10 के समान ही रहेगा]

**व्याख्या:**
- एसिंक्रोनस कोड पर `try-catch` केवल तभी काम करता है जब उसे `await` के साथ उपयोग किया जाए।
- यदि `await` छोड़ दिया जाए, तो एरर प्रॉमिस रिजेक्शन में बदल जाती है और try-catch के बाहर निकल जाती है।

## 11. उन्नत स्तर का उदाहरण
यह उन्नत उदाहरण दिखाता है कि क्रैश होने पर सुरक्षित रूप से रिसोर्सेज (डेटाबेस) को बंद करके सर्वर को शटडाउन (Graceful Shutdown) कैसे किया जाता है।
[कोड भाग C.11 के समान ही रहेगा]

**व्याख्या:**
- `/bug` पर क्लिक करने से एक प्रोग्रामर एरर ट्रिगर होती है, जिसे `uncaughtException` पकड़ता है।
- `server.close()` नए अनुरोधों को रोकता है।
- `dbPool.close()` डेटाबेस कनेक्शन बंद करता है।
- `process.exit(1)` प्रोसेस को बंद करता है और PM2 उसे पुनर्जीवित (restart) करता है।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What is the difference between synchronous and asynchronous error handling in Node.js?
  * *Answer:* Synchronous error handling uses standard `try-catch` blocks. Asynchronous error handling relies on checking the `err` argument in callbacks, attaching `.catch()` to Promises, or wrapping `await` statements inside `try-catch` blocks.
* **Medium:** Why is it dangerous to keep a process running after an `uncaughtException` event is triggered?
  * *Answer:* When an uncaught exception occurs, it means the application encountered an unexpected state (e.g., failed callbacks, memory leaks, or locked files). Keeping the process running can lead to memory leaks, corrupt database states, or unresolved connections that hang indefinitely.
* **Hard:** Explain the purpose and operation of `process.on('unhandledRejection')`.
  * *Answer:* `unhandledRejection` is emitted when a Promise rejects and no catch handler is attached to it. Unlike uncaught exceptions, it does not immediately crash the process by default in some environments, but modern Node.js versions recommend terminating the process because unhandled rejections indicate unmanaged application states.
* **FAANG Level:** How does Node's V8 engine capture and build the stack trace inside the `Error` constructor, and what is the cost of doing so?
  * *Answer:* When an Error object is created, V8 captures the current call stack context. V8 walks the execution stack frame by frame, compiling function names and file names. This walking operation is CPU and memory intensive. Under high traffic, frequently creating and throwing errors can degrade server performance.
* **Scenario Based:** You notice that when your database goes offline, your server crashes instantly. What error handling strategy is missing?
  * *Answer:* The database connection lacks proper operational error catching. It should listen for connection errors and reject queries with a custom database error (handled gracefully), rather than letting connection failures bubble up to the process wrapper as uncaught exceptions.

## 13. Coding Challenge
* **Easy:** Create a helper function that safely parses a JSON string, returning `null` instead of crashing if the string is invalid.
* **Medium:** Write a class `APIError` that extends `AppError` and implements formatting to return user-friendly JSON payloads for HTTP responses.
* **Hard:** Build a middleware wrapper function for Express (or a native HTTP router) that intercepts async route handlers and automatically forwards thrown errors to a global error handler.

## 14. Common Mistakes
* **Swallowing Errors silently:** Catching errors and doing nothing.
```javascript
// BAD: Errors are lost, debugging becomes impossible
try {
  await performTask();
} catch (err) {
  // Empty block!
}
```

## 15. Best Practices
* **Separate Operational vs Programmer Errors:** Catch operational errors gracefully; crash and restart on programmer errors.
* **Always close resources:** Use `finally` blocks or shutdown events to close database connection pools and file descriptors.

## 16. Performance Tips
* **Avoid throwing errors for control flow:** Throwing exceptions should only be reserved for actual error states. For standard application validation logic (e.g., password mismatch), return simple validation objects instead.

## 17. Security Considerations
* **Leaking Stack Traces to users:** Never return raw stack traces in HTTP API responses. Attackers can use them to map your file structures and identify framework vulnerabilities.
```javascript
// BAD: Leaks internal paths
res.status(500).json({ error: err.stack });

// GOOD: Safe production response
res.status(500).json({ error: 'Internal Server Error' });
```

## 18. Advantages
* **Process Stability:** Proper error isolation keeps the server online.
* **Graceful Exit Patterns:** Prevent database corruption by closing connections safely.

## 19. Disadvantages
* **Asynchronous Tracing:** Error stacks can occasionally lose context across multiple event loop ticks, making debugging harder.

## 20. When to Use
* Every backend service, HTTP API, worker process, and system script requires a robust error handling setup.

## 21. When NOT to Use
* Small temporary scripts where immediate crashes are expected and helpful for quick debugging.

## 22. Comparison Table
| Error Category | Operational Errors | Programmer Errors |
|---|---|---|
| **Nature** | Expected runtime event | Code bug / Unanticipated state |
| **Examples** | Network timeout, missing file | ReferenceError, TypeError |
| **Response** | Catch, log, return error code | Log stack, exit process, restart |
| **Process crash?**| No | Yes (Must shut down safely) |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
* **आसान:** Node.js में सिंक्रोनस और एसिंक्रोनस एरर हैंडलिंग में क्या अंतर है?
  * *उत्तर:* सिंक्रोनस के लिए `try-catch` का उपयोग किया जाता है। एसिंक्रोनस के लिए प्रॉमिस कैच (.catch) या `await` के साथ try-catch का उपयोग किया जाता है।
* **मध्यम:** `uncaughtException` के बाद प्रोसेस को चालू रखना क्यों खतरनाक है?
  * *उत्तर:* क्योंकि एरर के बाद एप्लिकेशन की स्थिति अनिश्चित हो जाती है, जिससे डेटा करप्ट होने या मेमोरी लीक होने का खतरा रहता है।
* **कठिन:** `process.on('unhandledRejection')` का क्या कार्य है?
  * *उत्तर:* जब कोई प्रॉमिस बिना `.catch()` के रिजेक्ट होता है, तो यह इवेंट उत्सर्जित होता है।
* **FAANG स्तर:** V8 इंजन में एरर स्टैक ट्रेस बनाने की क्या लागत (cost) है?
  * *उत्तर:* स्टैक ट्रेस के लिए V8 पूरे कॉल स्टैक का विश्लेषण करता है। उच्च ट्रैफिक में लगातार त्रुटियां थ्रो करने से सीपीयू लोड बढ़ जाता है।
* **परिदृश्य आधारित:** डेटाबेस ऑफलाइन होने पर सर्वर तुरंत क्रैश क्यों हो जाता है?
  * *उत्तर:* डेटाबेस ड्राइवर पर कोई त्रुटि श्रोता (error listener) या कैच ब्लॉक नहीं है, जिससे एरर ग्लोबल प्रोसेस तक पहुँच जाती है।

## 13. कोडिंग चुनौती (Coding Challenge)
- JSON पार्सर और ग्लोबल एक्सप्रेस एरर हैंडलर की चुनौतियां हिंदी में विवरणित हैं।

## 14. सामान्य गलतियाँ (Common Mistakes)
- त्रुटियों को चुपचाप दबा देना (silent catch): कैच ब्लॉक को खाली छोड़ने से डिबग करना असंभव हो जाता है।

## 15. सर्वोत्तम अभ्यास (Best Practices)
- हमेशा ऑपरेशनल और प्रोग्रामर एरर्स में अंतर रखें, और फ़ाइलों/सॉकेट्स को बंद करना सुनिश्चित करें।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
- फ़्लो कंट्रोल (flow control) के लिए एरर थ्रो करने से बचें। केवल त्रुटि अवस्थाओं में ही एरर थ्रो करें।

## 17. सुरक्षा विचार (Security Considerations)
- उपयोगकर्ताओं को कभी भी लाइव स्टैक ट्रेस न दिखाएं, क्योंकि इससे संवेदनशील कोड संरचना का खुलासा हो सकता है।

## 18. लाभ (Advantages)
- डेटाबेस स्थिरता और स्वच्छ निकास (clean exit) पैटर्न।

## 19. कमियां (Disadvantages)
- एकाधिक टिकों (event loop ticks) में चलने के कारण स्टैक ट्रेस कभी-कभी संदर्भ खो देता है।

## 20. कब उपयोग करें (When to Use)
- सभी बैकएंड सर्वर और प्रोडक्शन एप्लिकेशन्स में।

## 21. कब उपयोग न करें (When NOT to Use)
- बहुत छोटे स्क्रैच स्क्रिप्ट या टेस्टिंग फाइलों में।

## 22. तुलना तालिका (Comparison Table)
[तुलना विवरण अंग्रेजी भाग D.22 के समान है]

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1:** Should I use PM2 or Docker restart policies?
  * *Answer:* Both are recommended. PM2 manages local node process restarts, while Docker monitors the container exit codes.
* **FAQ 2:** How do I handle errors inside event emitters?
  * *Answer:* Register a listener for the `'error'` event on the emitter object.

## 24. Summary
Uncaught exceptions on the main thread crash Node.js. Handle expected operational errors gracefully, but for programmer errors, trigger a graceful shutdown sequence (closing servers and connections) and let a process manager restart the app.

## 25. Revision Notes
* Operational errors are expected; Programmer errors are bugs.
* Catch asynchronous exceptions using try-catch blocks with `await`.
* Listen for `uncaughtException` to start shutdown sequences.
* Keep production stack traces hidden from user HTTP outputs.

## 26. Cheat Sheet
```javascript
// Clean shutdown template
const shutdown = (server) => {
  server.close(() => process.exit(1));
  setTimeout(() => process.exit(1), 1000).unref();
};
```

## 27. Mind Map
```
                [Error Handling]
                       │
         ┌─────────────┴─────────────┐
         ▼                           ▼
  [Operational]                [Programmer]
 (Catch & Log)              (Log & Shutdown)
                                     │
                             (Graceful Exit)
```

## 28. Practice Assignment
Create a script containing three functions: one throwing a synchronous error, one returning a rejected Promise, and one emitting an error on an EventEmitter. Handle all three cases properly without letting the process exit.

## 29. Interview Notes
Be ready to walk through a complete graceful shutdown sequence, explaining why PM2/Docker are necessary partners for single-threaded nodes.

## 30. Resources
* [Node.js Error Documentation](https://nodejs.org/api/errors.html)
* [Joyent Error Handling Guide](https://www.joyent.com/node-js/production/development-guide/errors)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **प्रश्न 1:** क्या मुझे PM2 या डॉकर रीस्टार्ट पॉलिसी का उपयोग करना चाहिए?
  * *उत्तर:* दोनों की सिफारिश की जाती है। PM2 नोड प्रोसेस की निगरानी करता है और डॉकर कंटेनर की।
* **प्रश्न 2:** इवेंट एमिटर के भीतर त्रुटियों को कैसे संभालें?
  * *उत्तर:* एमिटर पर `'error'` इवेंट लिस्नर पंजीकृत करें।

## 24. सारांश (Summary)
त्रुटि प्रबंधन सिस्टम की स्थिरता के लिए रीढ़ की हड्डी है। ऑपरेशनल एरर्स को कैच करें और प्रोग्रामर एरर्स पर सर्वर को ग्रेसफुली रीस्टार्ट करें।

## 25. रिवीजन नोट्स (Revision Notes)
* ऑपरेशनल और प्रोग्रामर एरर्स अलग-अलग हैं।
* एवायट (await) के साथ एसिंक्रोनस एरर कैच करने के लिए try-catch का उपयोग करें।
* `uncaughtException` मिलने पर डेटाबेस पूल बंद करें।

## 26. चीट शीट (Cheat Sheet)
[चीट शीट अंग्रेजी भाग E.26 के समान है]

## 27. माइंड मैप (Mind Map)
[आरेख अंग्रेजी भाग E.27 के समान है]

## 28. अभ्यास असाइनमेंट (Practice Assignment)
एक ऐसा परीक्षण प्रोग्राम बनाएं जिसमें सिंक्रोनस, प्रॉमिस रिजेक्शन और इवेंट एरर तीनों को बिना प्रोसेस क्रैश किए संभाला गया हो।

## 29. इंटरव्यू नोट्स (Interview Notes)
ग्रेसफुल शटडाउन के चरणों को अच्छी तरह याद कर लें। यह एक सामान्य साक्षात्कार विषय है।

## 30. संसाधन (Resources)
* [Node.js त्रुटि आधिकारिक प्रलेखन](https://nodejs.org/api/errors.html)

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
Practice writing custom error classes extending Error from memory, and explain why `captureStackTrace` is used.

## 32. Common Bugs & Debugging
Uncaught exceptions occurring inside nested async calls can escape standard try-catch blocks. Verify that every promise has an await or is returned directly.

## 33. Performance Notes
Generating trace lists under high load can cause CPU spikes. Use lightweight error logs or custom checks where possible for standard user validation tasks.

## 34. Production Use Cases
Enterprise gateways use centralized error routing systems to capture logs, alerts, and monitor uptime availability ratios.

## 35. Knowledge Check Quiz
1. **Question 1 (MCQ):** Which global event is emitted when a Promise rejects and has no catch handler attached?
   * A) uncaughtException
   * B) rejectedPromise
   * C) unhandledRejection
   * D) error
   * *Answer: C* - `unhandledRejection` handles promise failures.
2. **True/False:** Operational errors should result in a server crash and immediate restart.
   * *Answer: False* - Operational errors are expected and should be handled without crashing the server.

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
बिना देखे कस्टम एरर क्लास का कोड लिखने का अभ्यास करें, और `captureStackTrace` की भूमिका समझाएं।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
एसिंक्रोनस कॉल में खो जाने वाली त्रुटियों से बचने के लिए यह सुनिश्चित करें कि प्रॉमिस चेन में कहीं भी त्रुटि कैच न छूटे।

## 33. प्रदर्शन नोट्स (Performance Notes)
उच्च भार (high load) के दौरान अधिक स्टैक ट्रेस जनरेट करने से बचें, क्योंकि यह सीपीयू चक्रों (CPU cycles) को खाता है।

## 34. प्रोडक्शन उपयोग के मामले (Production Use Cases)
बड़े पैमाने पर उत्पादन (production) में त्रुटियों को एकत्रित करके लॉग एग्रीगेटर्स (जैसे Winston या Morgan) पर भेजा जाता है।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
1. **प्रश्न 1 (MCQ):** जब कोई प्रॉमिस बिना कैच हैंडलर के रिजेक्ट होता है, तो कौन सा ग्लोबल इवेंट चलता है?
   * A) uncaughtException
   * B) rejectedPromise
   * C) unhandledRejection
   * D) error
   * *उत्तर: C*
2. **सही/गलत:** ऑपरेशनल एरर्स के कारण सर्वर तुरंत क्रैश होना चाहिए।
   * *उत्तर: गलत*

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Previous Topic](08-async-programming.md)**
* **→ [Next Topic](10-http-module.md)**
