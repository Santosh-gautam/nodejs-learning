# 🟡 Topic 23: Testing | विषय 23: टेस्टिंग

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
| **Topic Number** | 23 |
| **Difficulty** | 🟡 Intermediate |
| **Prerequisites** | Topic 10 (HTTP Module), Topic 12 (REST API) |
| **Required Knowledge**| JavaScript ES6+, Asynchronous Programming, Assertions, Mocking |
| **Estimated Reading Time** | 20 Minutes |
| **Estimated Practice Time**| 40 Minutes |
| **Total Completion Time**  | 1 Hour |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `Testing`, `node:test`, `node:assert`, `Unit Testing`, `Integration Testing`, `Mocking`, `Test Runner` |
| **Aliases** | `Node.js Unit Testing`, `Native Test Runner` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Understand the testing pyramid and the differences between Unit, Integration, and End-to-End (E2E) testing.
* **Objective 2:** Build robust test suites using the native Node.js `node:test` runner and `node:assert` library.
* **Objective 3:** Implement mock functions, mock methods, and handle setup/teardown lifecycles for clean test execution.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Writing synchronous and asynchronous unit tests utilizing `node:assert`'s strict validation modes.
* Mocking database queries and external HTTP endpoints using native test runner spies.
* Orchestrating integration testing pipelines with test servers and database cleanups using hooks.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[Message Queues](22-message-queues.md)` ➔ **Current Topic: Testing** ➔ `[Security](24-security.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**Native Software Testing in Node.js**

## 2. Introduction
Software testing is the process of evaluating an application to ensure it behaves correctly under various conditions. 

Testing is divided into three major categories:
* **Unit Testing:** Validating individual functions or modules in isolation.
* **Integration Testing:** Ensuring that multiple components (e.g., database, services, APIs) interact correctly together.
* **End-to-End (E2E) Testing:** Testing the entire flow of the application from the user's perspective.

In modern Node.js, developers do not need third-party libraries (like Jest or Mocha) to run tests. Node.js features a built-in, stable test runner (`node:test`) and a strict assertion library (`node:assert`), allowing you to write fast, secure, zero-dependency test suites.

## 3. Why this Topic Exists
Historically, testing JavaScript codebases was complex. Developers had to install, configure, and maintain bulky third-party tools (like Babel, Jest, and ts-node) just to run a basic assertion. These frameworks slowed down startup times, increased `node_modules` size, and introduced security risks.

To address this, Node.js introduced the native `node:test` module in v18, which became fully stable in v20. It executes tests natively as standard ES modules, boots instantly, provides built-in code coverage, supports test isolation via sub-processes, and handles asynchronous code out of the box with zero configuration.

## 4. Real World Example
Imagine manufacturing a car:
* **Unit Testing:** Testing the spark plugs, headlights, and battery individually on a workbench to verify they function in isolation.
* **Integration Testing:** Installing the spark plugs into the engine block, connecting the battery, and checking if turning the ignition successfully fires the pistons.
* **End-to-End Testing:** Sitting in the finished car, turning the key, driving it on the road, and checking if the speedometer, air conditioning, and brakes work together as expected.

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**Node.js में नेटिव सॉफ्टवेयर टेस्टिंग (Native Software Testing)**

## 2. परिचय
सॉफ्टवेयर टेस्टिंग (Software testing) विभिन्न परिस्थितियों में यह जांचने की प्रक्रिया है कि हमारा कोड सही ढंग से काम कर रहा है या नहीं।

टेस्टिंग को मुख्य रूप से तीन श्रेणियों में विभाजित किया गया है:
* **यूनिट टेस्टिंग (Unit Testing):** अलग-अलग फ़ंक्शंस या मॉड्यूल की स्वतंत्र रूप से जांच करना।
* **इंटीग्रेशन टेस्टिंग (Integration Testing):** यह देखना कि कई घटक (जैसे डेटाबेस और एपीआई) एक साथ सही काम कर रहे हैं।
* **एंड-टू-एंड टेस्टिंग (E2E Testing):** उपयोगकर्ता के दृष्टिकोण से पूरे सिस्टम का परीक्षण करना।

Node.js में अब टेस्ट चलाने के लिए बाहरी लाइब्रेरीज़ (जैसे Jest या Mocha) की आवश्यकता नहीं है। इसमें एक इन-बिल्ट टेस्ट रनर (`node:test`) और असर्शन लाइब्रेरी (`node:assert`) शामिल है।

## 3. यह विषय क्यों मौजूद है
पहले, जावास्क्रिप्ट कोड का परीक्षण करने के लिए भारी-भरकम बाहरी उपकरणों को इंस्टॉल और कॉन्फ़िगर करना पड़ता था। इससे प्रोजेक्ट का आकार (node_modules) बढ़ता था और स्टार्टअप समय धीमा हो जाता था।

इस समस्या को हल करने के लिए Node.js ने अपने कोर में ही नेटिव `node:test` मॉड्यूल पेश किया। यह बिना किसी बाहरी सेटिंग के तुरंत काम करता है, कोड कवरेज (coverage) रिपोर्ट देता है, और एसिंक्रोनस कोड को बहुत तेजी से प्रोसेस करता है।

## 4. वास्तविक जीवन का उदाहरण
कार बनाने की कल्पना करें:
* **यूनिट टेस्टिंग:** हेडलाइट्स, स्पार्क प्लग और कार की बैटरी को अलग से टेबल पर टेस्ट करना कि वे चालू हैं या नहीं।
* **इंटीग्रेशन टेस्टिंग:** इन पुर्जों को इंजन के साथ जोड़ना और यह जांचना कि चाबी घुमाने पर बैटरी स्पार्क प्लग को करंट दे रही है या नहीं।
* **एंड-टू-एंड टेस्टिंग:** पूरी कार बनने के बाद उसे सड़क पर चलाकर देखना कि ब्रेक, एसी और स्टीयरिंग सब मिलकर सही काम कर रहे हैं या नहीं।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This diagram illustrates the testing pyramid and the execution flow of the native Node.js test runner:

```
          [Testing Pyramid]
                / \
               /   \
              / E2E \  <-- User flow tests (Slowest, Expensive)
             /-------\
            /  Inte-  \
           /  gration  \ <-- Multiple modules, DB calls
          /-------------\
         /    Unit       \ <-- Single functions, isolated mocks (Fastest)
        /_________________\

          [Runner Lifecycle]
    Run command: "node --test"
                │
                ▼ (Spawns Child Processes)
   ┌──────────────────────────────────────────────┐
   │             Before Suite Hook                │ (Setup DB connection)
   ├──────────────────────────────────────────────┤
   │  ┌────────────────────────────────────────┐  │
   │  │           Before Each Hook             │  │ (Clean database table)
   │  ├────────────────────────────────────────┤  │
   │  │   Test Execution & Assert Checks       │  │ (Assert strictEqual)
   │  ├────────────────────────────────────────┤  │
   │  │            After Each Hook             │  │ (Free memory context)
   │  └────────────────────────────────────────┘  │
   ├──────────────────────────────────────────────┤
   │              After Suite Hook                │ (Close TCP/DB connections)
   └──────────────────────────────────────────────┘
```

## 6. Internal Working
When you execute `node --test`, Node.js internally performs the following steps:
1. **File Scanning:** The runner scans the directory tree matching patterns like `*.test.js`, `*.spec.js`, or files within `/test` folders.
2. **Process Isolation:** The test runner spawns separate child processes for each test file. This prevents test files from sharing state or leaking memory into each other.
3. **Assertion Interception:** The assertion library `node:assert` checks conditions. If a check fails, it throws an `AssertionError` inheriting from `Error`. The runner intercepts these errors and logs them in TAP (Test Anything Protocol) or spec report format.
4. **Mocking Subsystem:** The native `mock` object hooks into V8's function execution engine, wrapping target methods inside spy proxies to count calls and record arguments.

## 7. Step-by-Step Flow
1. **Scan & Spawn:** The test runner searches for test files and runs them as child processes.
2. **Setup Hooks:** The engine executes the global `before` hooks (e.g., establishing a database pool).
3. **Loop Run:** For each `test()` block:
   - Run `beforeEach` hook.
   - Run test function logic.
   - Check assertions (e.g., `assert.strictEqual(result, expected)`). If an assertion fails, log it immediately.
   - Run `afterEach` hook.
4. **Teardown Hooks:** Execute the global `after` hook to release system resources.
5. **Console Reporting:** Aggregate outcomes, print success counts, fail details, and execution times to the stdout.

## 8. Syntax
Basic Native Testing imports and syntax:
```javascript
import test, { describe, it } from 'node:test';
import assert from 'node:assert/strict'; // Always use strict mode

// Define a test suite group
describe('Math Utilities Group', () => {
  
  // Define an individual test case
  it('should add numbers correctly', () => {
    const sum = 2 + 3;
    assert.strictEqual(sum, 5); // Throws AssertionError if false
  });
  
});
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
यह चित्र टेस्टिंग पिरामिड और नेटिव टेस्ट रनर के लाइफसाइकिल फ्लो को दर्शाता है:
[विजुअल आरेख ऊपर भाग B.5 के समान ही है]

## 6. आंतरिक कार्यप्रणाली (Internal Working)
जब आप `node --test` रन करते हैं, तो पृष्ठभूमि (background) में ये काम होते हैं:
1. **फ़ाइल खोज:** रनर फोल्डर में `.test.js` या `.spec.js` नाम की फ़ाइलों को खोजता है।
2. **प्रोसेस अलगाव (Process Isolation):** हर टेस्ट फ़ाइल को एक स्वतंत्र चाइल्ड प्रोसेस में चलाया जाता है ताकि कोई भी फाइल दूसरी फाइल के वेरिएबल्स या स्टेट को प्रभावित न करे।
3. **असर्शन इंटरसेप्शन:** जब `assert` फेल होता है, तो वह `AssertionError` थ्रो करता है। रनर इसे पकड़कर फॉर्मेट करता है।
4. **मॉकिंग (Mocking):** नेटिव `mock` मॉड्यूल जावास्क्रिप्ट के फंक्शन्स पर नज़र रखता है कि वे कितनी बार और किन इनपुट के साथ कॉल हुए।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. **खोज और निष्पादन:** रनर टेस्ट फ़ाइलों को ढूंढता है और चाइल्ड प्रोसेस के रूप में बूट करता है।
2. **सेटअप हुक्स:** ग्लोबल `before` हुक चलते हैं (जैसे डेटाबेस लोड करना)।
3. **लूप निष्पादन:** प्रत्येक `test()` ब्लॉक के लिए:
   - `beforeEach` हुक चलाएं।
   - मुख्य टेस्ट कोड रन करें।
   - असर्शन (assert) जांचें।
   - `afterEach` हुक चलाएं।
4. **क्लीनअप हुक्स:** अंत में `after` हुक चलता है ताकि कनेक्शन बंद किए जा सकें।
5. **रिपोर्टिंग:** टर्मिनल पर पास/फेल काउंट और टाइमिंग रिपोर्ट दिखाता है।

## 8. सिंटैक्स (Syntax)
जावास्क्रिप्ट में नेटिव टेस्टिंग का बुनियादी ढांचा:
[कोड विनिर्देश ऊपर भाग B.8 के समान ही है]

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
This example tests a simple calculator utility function. It validates synchronous calculation outcomes and tests error handling using the native `node:test` runner.

```javascript
import test from 'node:test';
import assert from 'node:assert/strict';

// 1. Target function to be tested
function divide(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Inputs must be numbers');
  }
  if (b === 0) {
    throw new Error('Division by zero is not allowed');
  }
  return a / b;
}

// 2. Unit Test Suite using native test runner
test('Divide Utility Tests', async (t) => {
  
  await t.test('should divide positive integers correctly', () => {
    const result = divide(10, 2);
    assert.strictEqual(result, 5);
  });

  await t.test('should return decimal values correctly', () => {
    const result = divide(5, 2);
    assert.strictEqual(result, 2.5);
  });

  await t.test('should throw an error when dividing by zero', () => {
    assert.throws(
      () => divide(10, 0),
      /Division by zero/ // Verify error message matching regex
    );
  });

  await t.test('should throw a TypeError for non-numeric inputs', () => {
    assert.throws(
      () => divide('10', 2),
      TypeError
    );
  });
});
```
**Explanation:**
* `assert.strictEqual` evaluates strict equality (`===`), preventing type coercion bugs.
* `assert.throws` verifies that the target function throws an error, validating the type of error or message content.
* `t.test()` defines nested subtests within a main test group, making output reports cleaner.

## 10. Intermediate Example
This example simulates testing an asynchronous UserService. We use the native `mock` utility to stub out database query delays and spy on function calls without hitting a real database.

```javascript
import test from 'node:test';
import assert from 'node:assert/strict';

// Mock Database Module
class Database {
  async findUserById(id) {
    // Simulate real database I/O latency
    return new Promise((resolve) => setTimeout(() => resolve({ id, name: 'John Doe' }), 100));
  }
}

// Service to be tested
class UserService {
  constructor(db) {
    this.db = db;
  }
  async getUserGreeting(id) {
    const user = await this.db.findUserById(id);
    if (!user) throw new Error('User not found');
    return `Hello, ${user.name}!`;
  }
}

// Tests utilizing native mocking features
test('UserService Asynchronous Mocking Tests', async (t) => {
  const dbInstance = new Database();
  
  // Create a mock method on the database instance
  t.mock.method(dbInstance, 'findUserById', async (id) => {
    // Return dummy data immediately, avoiding network latency
    return { id, name: 'Alice Test' };
  });

  const service = new UserService(dbInstance);

  await t.test('should return formatted greeting using mock data', async () => {
    const greeting = await service.getUserGreeting(42);
    
    assert.strictEqual(greeting, 'Hello, Alice Test!');
    
    // Verify that the mock function was called exactly once
    assert.strictEqual(dbInstance.findUserById.mock.calls.length, 1);
    
    // Verify the argument passed to the mock
    const firstCall = dbInstance.findUserById.mock.calls[0];
    assert.strictEqual(firstCall.arguments[0], 42);
  });
});
```
**Explanation:**
* `t.mock.method(object, 'methodName', implementation)` stubs the target method for the duration of the test file.
* `mock.calls.length` allows verifying how many times a dependency was invoked (spying).
* `mock.calls[0].arguments[0]` verifies that correct parameters were passed down to the database client.

## 11. Advanced Example
An integration test suite for an Express.js API. It runs a test HTTP server, uses lifecycle hooks to spin up and tear down resources, and mock external API responses.

```javascript
import test, { before, after, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';

// 1. Simple API server implementation
const PORT = 5001;
const apiServer = http.createServer((req, res) => {
  if (req.url === '/health' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'UP' }));
  } else if (req.url === '/data' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      const data = JSON.parse(body);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ received: true, id: data.id }));
    });
  } else {
    res.writeHead(404).end();
  }
});

// Helper to make request promises
const makeHttpRequest = (options, postData = null) => {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ statusCode: res.statusCode, body: JSON.parse(data || '{}') }));
    });
    req.on('error', reject);
    if (postData) req.write(JSON.stringify(postData));
    req.end();
  });
};

// 2. Integration Test Suite
test('API Integration Tests', async (t) => {

  // Runs once before the entire test suite starts
  before(() => {
    return new Promise((resolve) => {
      apiServer.listen(PORT, () => {
        console.log(`Integration test server started on port ${PORT}`);
        resolve();
      });
    });
  });

  // Runs once after the entire test suite finishes
  after(() => {
    return new Promise((resolve) => {
      apiServer.close(() => {
        console.log('Integration test server shut down.');
        resolve();
      });
    });
  });

  // Run before each test
  beforeEach(() => {
    // Useful for database transaction seeds or cache resets
  });

  // Run after each test
  afterEach(() => {
    t.mock.restoreAll(); // Reset all mocks to prevent state pollution
  });

  await t.test('GET /health should return 200 UP status', async () => {
    const res = await makeHttpRequest({
      hostname: 'localhost',
      port: PORT,
      path: '/health',
      method: 'GET'
    });

    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.body.status, 'UP');
  });

  await t.test('POST /data should return 201 with body echoes', async () => {
    const res = await makeHttpRequest({
      hostname: 'localhost',
      port: PORT,
      path: '/data',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, { id: 999 });

    assert.strictEqual(res.statusCode, 201);
    assert.strictEqual(res.body.id, 999);
    assert.strictEqual(res.body.received, true);
  });
});
```
**Explanation:**
* `before` and `after` manage the server's lifecycle, ensuring it is active during tests and closed afterwards to free the port.
* `t.mock.restoreAll()` runs in `afterEach` to clear function stubs, preventing mock contamination across test files.
* Test execution processes stream requests cleanly, mimicking real production client payloads.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
यह उदाहरण एक बुनियादी कैलकुलेटर फ़ंक्शन की जांच करता है। यह सिंक्रोनस ऑपरेशन्स और एरर थ्रोइंग दोनों को नेटिव रूप से टेस्ट करता है।

इसे `math.test.js` के रूप में सहेजें और `node --test math.test.js` चलाएं:
[कोड भाग C.9 के समान ही रहेगा]

**व्याख्या:**
* `assert.strictEqual` मान और प्रकार (type) दोनों की सख्त तुलना करता है।
* `assert.throws` जांचता है कि यदि गलत इनपुट दिया जाए तो फ़ंक्शन एरर थ्रो कर रहा है या नहीं।

## 10. मध्यम स्तर का उदाहरण
यह उदाहरण एक एसिंक्रोनस UserService का परीक्षण करता है। हम V8 फ़ंक्शंस को स्टब (stub) करने और कॉल पर नज़र रखने के लिए `t.mock.method` का उपयोग करते हैं।

[कोड भाग C.10 के समान ही रहेगा]

**व्याख्या:**
* `t.mock.method` का उपयोग करके हम बिना डेटाबेस को वास्तव में कॉल किए नकली (dummy) डेटा प्राप्त कर लेते हैं।
* `calls.length` और `arguments[0]` की मदद से हम यह सत्यापित करते हैं कि डेटाबेस को सही इनपुट के साथ ठीक एक बार कॉल किया गया है।

## 11. उन्नत स्तर का उदाहरण
यह एक्सप्रेस-स्टाइल एपीआई का इंटीग्रेशन टेस्ट है जो एक अस्थाई सर्वर शुरू करता है, उसके एंडपॉइंट्स पर कॉल करता है और लाइफसाइकिल हुक्स (`before`, `after`) के साथ सर्वर को बंद करता है।

[कोड भाग C.11 के समान ही रहेगा]

**व्याख्या:**
* `before` और `after` हुक यह सुनिश्चित करते हैं कि सर्वर केवल टेस्ट के दौरान चले और टेस्ट समाप्त होने पर पोर्ट खाली करने के लिए बंद हो जाए।
* `t.mock.restoreAll()` हर टेस्ट के बाद सभी मॉक्स को क्लीन करता है ताकि किसी अन्य फाइल पर इसका प्रभाव न पड़े।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What is the difference between `assert.equal()` and `assert.strictEqual()`?
  * *Answer:* `assert.equal` uses loose equality (`==`) which performs implicit type coercion (e.g., comparing `'5'` and `5` passes). `assert.strictEqual` uses strict equality (`===`) which evaluates both value and type, preventing type coercion bugs.
* **Medium:** How do you test asynchronous code that returns Promises using `node:test`?
  * *Answer:* You can either make the test callback `async` and use `await` inside the test body, or return a Promise from the test callback. Node's test runner automatically waits for unresolved promises before completing the test.
* **Hard:** How does Node.js's native test runner handle execution isolation, and why is it important?
  * *Answer:* The native test runner executes each test file in a separate child process. This provides isolation: global variable pollution, V8 heap modifications, or uncaught exceptions in one test file cannot crash or affect the outcomes of other test suites.
* **FAANG Level:** Explain how you would implement mock database models and stub external network APIs in a CI/CD pipeline to guarantee tests run fast and with zero external dependencies.
  * *Answer:* Use the Dependency Injection (DI) pattern to pass database clients into services. In tests, inject mock clients stubbed using `t.mock.method()`. For external APIs, mock the HTTP client level (e.g., mock Node's global `fetch` or use nock/MSW equivalents) to intercept requests and return static mock JSONs, ensuring tests are deterministic and offline-capable.
* **Scenario Based:** You have 500 integration tests that talk to a real PostgreSQL database. They take 10 minutes to run and fail randomly. How do you resolve this?
  * *Answer:* The failures are likely caused by shared-state pollution (tests writing to the same tables concurrently). Resolve this by:
    1. Running tests inside transactional rollbacks (wrap test queries in a transaction and rollback after the test).
    2. Mocking heavy data layers for unit tests, running database integration tests only for critical paths.
    3. Spinning up clean database instances in containers (e.g. Testcontainers) per test run to guarantee isolation.

## 13. Coding Challenge
* **Easy:** Write a unit test for a utility function `isEmailValid(email)` that checks 5 different valid and invalid email structures.
* **Medium:** Mock the global `fetch` method using Node's native test mock engine to return a stubbed JSON response `{ id: 1, title: 'Mock Post' }` when `fetch('https://api.com/posts/1')` is called.
* **Hard:** Write a test helper that checks for database connection uptime, skips the entire test suite dynamically using `t.skip()` if the database is unreachable, and runs them normally if active.

## 14. Common Mistakes
* **Mistake:** Mixing strict and loose assertions. Always prefer importing from `node:assert/strict` rather than standard `node:assert`.
* **Mistake:** Forgetting to clear/restore mocks after tests, leading to side effects where mock implementations pollute other test runs.
* **Mistake:** Failing to return async assertions. If you assert a promise rejects, you must `await` the rejection test.

```javascript
// BAD: Missing await on rejection assert
test('async fail test', () => {
  assert.rejects(asyncCall()); // Will complete before promise rejects!
});

// GOOD: Proper async assertion
test('async fail test', async () => {
  await assert.rejects(asyncCall());
});
```

## 15. Best Practices
* **Use Strict Assertion:** Always import `node:assert/strict`.
* **Clean Test States:** Reset all mock configurations using `t.mock.restoreAll()` inside `afterEach` or `after` teardown events.
* **Descriptive Test Names:** Write test descriptions that clearly state the input condition, action, and expected output (e.g., "should throw validation error if age is less than 18").

## 16. Performance Tips
* **Parallel Execution:** Run tests concurrently by passing the `--test-concurrency` flag (e.g. `node --test --test-concurrency=4`).
* **Avoid Nested Mocks:** Keep mock structures flat; nested mock stubs increase memory retention on V8 heap.
* **Run Selective Tests:** Use `t.only` or pass patterns (e.g., `node --test --test-name-pattern="Divide"`) to execute only relevant test blocks.

## 17. Security Considerations
* **Never use production credentials:** Always load mock secrets (e.g. `JWT_SECRET=test-key`) in test environments.
* **Validate Mock Data Security:** Ensure mock JSON payloads do not leak real user data or corporate PII (Personally Identifiable Information).
* **Sanitize Output Logs:** Prevent test runner reports from dumping secret environment variables in standard logs during failed assertion traces.

## 18. Advantages
* **Zero Dependencies:** No extra packages required, shrinking `node_modules` size.
* **Instant Boot Times:** Runs directly on V8, making test execution faster than Jest.
* **Child Process Isolation:** Guarantees no cross-file test contamination.

## 19. Disadvantages
* **Smaller Ecosystem:** Fewer custom matchers out-of-box compared to Jest's `expect` ecosystem.
* **No Built-in UI:** Lacks interactive terminal UI dashboards (Vitest/Jest have superior watch-mode UIs).
* **Lacks Automatic JSDOM:** Requires manual setup for front-end browser DOM components.

## 20. When to Use
* Testing pure backend Node.js APIs, microservices, and server CLI engines.
* Zero-dependency microservices aiming for minimal bundle sizes.
* Projects running on Node.js v20+ looking for long-term stability and fast execution.

## 21. When NOT to Use
* Full-stack projects that require browser environments (JSDOM) or complex component rendering (e.g., React component unit tests where Vitest is better).
* Legacy systems locked on older Node.js versions (< v18).

## 22. Comparison Table

| Feature / Tech | node:test (Native) | Jest | Vitest |
|---|---|---|---|
| **Zero Setup** | Yes | No (requires configs) | No (requires runner setup) |
| **Startup Speed** | Instant | Slow (high bootstrapping) | Fast |
| **Assertion Library** | Included (`node:assert`) | Included (`expect`) | Included (`chai`/`expect`) |
| **Mocking Engine** | Built-in (simple) | Built-in (rich) | Built-in (rich) |
| **Execution Context** | Child Processes | VM Sandbox / Workers | Worker Pools / Vite |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
* **प्रश्न: `equal` और `strictEqual` में क्या अंतर है?**
  * *उत्तर:* `equal` वैल्यू की ढीली तुलना (`==`) करता है जिससे डेटा टाइप बदल सकता है। `strictEqual` सख्त तुलना (`===`) करता है।
* **प्रश्न: क्या Node.js टेस्ट्स समानांतर (parallel) में चल सकते हैं?**
  * *उत्तर:* हाँ, `node --test` प्रत्येक फ़ाइल को अलग चाइल्ड प्रोसेस में चलाता है, और हम फ़ाइल स्तर पर `--test-concurrency` फ़्लैग से समानांतर निष्पादन बढ़ा सकते हैं।

## 13. कोडिंग चुनौती (Coding Challenge)
* **आसान चुनौती:** एक ईमेल वैलिडेटर फ़ंक्शन के लिए टेस्ट लिखें जो 5 सही और गलत ईमेल को परखे।
* **मध्यम चुनौती:** ग्लोबल `fetch` को मॉक करें ताकि एक निश्चित URL पर कॉल करने पर वह टेस्ट JSON रिटर्न करे।

## 14. सामान्य गलतियाँ (Common Mistakes)
* **गलती: Asynchronous दावों (assertions) में await का उपयोग न करना।** इससे टेस्ट पूरा होने से पहले ही समाप्त मान लिया जाता है।
* **गलती: मॉक्स को रीसेट न करना।** `t.mock.restoreAll()` को कॉल न करने से टेस्ट डेटा आपस में मिल सकता है।

## 15. सर्वोत्तम अभ्यास (Best Practices)
* **असर्शन मोड:** हमेशा `node:assert/strict` का ही उपयोग करें।
* **स्पष्ट नाम:** टेस्ट के नाम स्पष्ट होने चाहिए जैसे: "should calculate tax correctly for active user"।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
* **चयनित टेस्ट चलाएं:** केवल आवश्यक टेस्ट चलाने के लिए `node --test --test-name-pattern="Divide"` का उपयोग करें।

## 17. सुरक्षा विचार (Security Considerations)
* **परीक्षण पर्यावरण:** कभी भी टेस्ट चलाने के लिए उत्पादन डेटाबेस (production database) या वास्तविक क्रेडेंशियल्स का उपयोग न करें।

## 18. लाभ (Advantages)
* **शून्य निर्भरता (Zero Dependency):** बाहरी लाइब्रेरीज़ डाउनलोड करने की आवश्यकता नहीं होती।
* **अत्यधिक तीव्र:** V8 पर सीधे चलने के कारण इसके बूट होने में शून्य समय लगता है।

## 19. कमियां (Disadvantages)
* **छोटा इकोसिस्टम:** Jest की तुलना में कम सहायक मैचर्स (helpers) उपलब्ध हैं।

## 22. Comparison Table
[तुलना तालिका का विवरण ऊपर भाग D.22 के समान ही है]

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1: How do I run coverage reports?**
  * Use the built-in experimental coverage flag: `node --test --experimental-test-coverage`.
* **FAQ 2: Can I use Sinon or other mock libraries with native test?**
  * Yes, `node:test` is fully compatible with any third-party assertion or mocking libraries.

## 24. Summary
Node.js native test runner and assertion library provide a lightweight, high-performance, and secure testing framework. Eliminating heavy dependency configuration, this native tool executes tests in isolated processes and provides robust mock mechanics for professional backend development pipelines.

## 25. Revision Notes
* **Command:** Run `node --test` in root directory.
* **Assert Import:** Always prefer `node:assert/strict`.
* **Hooks:** `before`, `after`, `beforeEach`, `afterEach`.
* **Isolation:** Built-in child process sandboxing per file.

## 26. Cheat Sheet
```javascript
// Quick Assert checklist
assert.strictEqual(val, expected);
assert.deepStrictEqual(obj, expectedObj); // Compare object values nestedly
await assert.rejects(asyncFn, Error);     // Verify promise rejects
```

## 27. Mind Map
```
                  [Node.js Test Runner]
                            │
         ┌──────────────────┼──────────────────┐
         ▼                  ▼                  ▼
    [Test Structure]     [Mocks]          [Lifecycle]
    - test()             - mock.fn()      - before() / after()
    - describe() / it()  - mock.method()  - beforeEach()
    - assert/strict      - restoreAll()   - afterEach()
```

## 28. Practice Assignment
**Text Sanitizer Test Suite:**
Build a text sanitizer utility (`sanitizeText(input)`) that trims spaces, converts HTML tags to safe characters (e.g. `<` to `&lt;`), and limits text length to 100 characters. Write a full test suite containing unit tests, error bounds check, and mock inputs using `node:test` and `node:assert/strict`.

## 29. Interview Notes
* **Core Highlight:** Native tests run in separate child processes, preventing cross-test pollution and ensuring reliable test runs.

## 30. Resources
* [Node.js Official Test Runner Documentation](https://nodejs.org/api/test.html)
* [Node.js Assert Documentation](https://nodejs.org/api/assert.html)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **प्रश्न: कोड कवरेज रिपोर्ट कैसे देखें?**
  * *उत्तर:* इसके लिए `node --test --experimental-test-coverage` फ़्लैग चलाएं।
* **प्रश्न: क्या हम इसे किसी अन्य लाइब्रेरी के साथ मिला सकते हैं?**
  * *उत्तर:* हाँ, यह सभी सामान्य जावास्क्रिप्ट टूल्स के साथ काम करता है।

## 24. सारांश (Summary)
Node.js का इन-बिल्ट टेस्टिंग आर्किटेक्चर डेवलपर्स को तेज, सुरक्षित और बिना किसी बाहरी लाइब्रेरी के व्यावसायिक स्तर के टेस्ट सूट लिखने की अनुमति देता है।

## 25. रिवीजन नोट्स (Revision Notes)
* **असर्शन:** गहरी तुलना के लिए `deepStrictEqual` का उपयोग करें।
* **अलग रन:** प्रत्येक फाइल अपने अलग चाइल्ड प्रोसेस में चलती है।

## 26. चीट शीट (Cheat Sheet)
[कोड और फ़ंक्शंस विवरण ऊपर चीट शीट के समान ही हैं]

## 27. माइंड मैप (Mind Map)
[माइंड मैप संरचना ऊपर दिए गए माइंड मैप के समान ही है]

## 28. अभ्यास असाइनमेंट (Practice Assignment)
एक टेक्स्ट सैनिटाइज़र यूटिलिटी बनाएं और उसके लिए यूनिट टेस्ट का सेट तैयार करें जो अमान्य इनपुट्स पर एरर थ्रोइंग और स्ट्रिंग क्लीनिंग की पुष्टि करे।

## 29. इंटरव्यू नोट्स (Interview Notes)
* मुख्य बिंदु: नेटिव टेस्ट बिना किसी बूटस्ट्रैप ओवरहेड के तुरंत V8 इंजन पर चलते हैं।

## 30. संसाधन (Resources)
[संसाधन ऊपर दिए गए लिंक्स के समान हैं]

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
* Highlight that native testing eliminates the execution speed limitations of Jest's VM sandbox.
* Explain that you always use `node:assert/strict` rather than loose assertions to guarantee type-safety in tests.

## 32. Common Bugs & Debugging
* **Bug: Tests passing despite assertions failing inside async callbacks.**
  * *RCA:* The callback runs after the test function finishes, so the runner doesn't catch the error.
  * *Fix:* Wrap async execution in Promises or use `async`/`await` pattern correctly inside test blocks.

## 33. Performance Notes
* Running tests inside Docker containers can be optimized by setting `--test-concurrency` to match the exact container CPU cores.
* Mock heavy I/O operations (like writing logs or sending network requests) to speed up test execution.

## 34. Production Use Cases
* Continuous Integration (CI) test checks.
* Light API services running on edge servers or Lambda functions.

## 35. Knowledge Check Quiz
1. **Which module provides the native assertion methods in Node.js?**
   * A) node:test / B) node:assert / C) node:mock / D) node:util. **Answer: B**
2. **True or False:** Node.js native test runner runs each test file in a separate child process.
   * **Answer: True**

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
* यदि साक्षात्कारकर्ता पूछे कि Jest छोड़कर नेटिव पर क्यों जाएं, तो प्रोजेक्ट का आकार (node_modules) घटाने और तुरंत बूट होने के लाभों को समझाएं।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
* **त्रुटि: असिंक्रोनस कोड में गलतियां होने पर भी टेस्ट का पास होना।**
  * *मूल कारण:* कॉलबैक का मुख्य टेस्ट ब्लॉक समाप्त होने के बाद चलना।
  * *समाधान:* कोड में हमेशा Promises का उपयोग करें या `async/await` का सही ढंग से उपयोग करें।

## 33. प्रदर्शन नोट्स (Performance Notes)
* भारी फाइल सिस्टम (I/O) या एपीआई कॉल्स को हमेशा मॉक करें ताकि टेस्ट कुछ ही मिलीसेकंड में पूरे हो जाएं।

## 34. Production Use Cases
* सीआई/सीडी पाइपलाइन्स में त्वरित ऑटोमेटेड टेस्ट रन करने के लिए।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
1. **Node.js में नेटिव असर्शन प्रदान करने वाला मॉड्यूल कौन सा है?**
   * उत्तर: node:assert
2. **सही या गलत:** Node.js प्रत्येक टेस्ट फ़ाइल को अलग चाइल्ड प्रोसेस में पृथक (isolate) करके चलाता है।
   * उत्तर: सही

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Previous Topic](22-message-queues.md)**
* **→ [Next Topic](24-security.md)**
