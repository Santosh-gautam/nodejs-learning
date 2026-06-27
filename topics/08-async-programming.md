# Topic 08: Async Programming | विषय 08: एसिंक्रोनस प्रोग्रामिंग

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
| **Topic Number** | 08 |
| **Difficulty** | 🟡 Intermediate |
| **Prerequisites** | Topic 02, JavaScript ES6 syntax |
| **Required Knowledge**| Callbacks, Execution stacks, Error handling |
| **Estimated Reading Time** | 25 Minutes |
| **Estimated Practice Time**| 50 Minutes |
| **Total Completion Time**  | 1 Hour 15 Minutes |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `Promises`, `Async Await`, `Callbacks`, `Promise.all`, `util.promisify`, `Concurrency` |
| **Aliases** | `Asynchronous JS`, `Async flow control`, `Promises API` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Comprehend the evolution of Node.js asynchronous flow control from Callbacks to Promises and Async/Await.
* **Objective 2:** Handle concurrency effectively using Promise combinators (`Promise.all`, `Promise.allSettled`, `Promise.any`, `Promise.race`).
* **Objective 3:** Implement modern asynchronous patterns including promisified legacy methods and native timing promises.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Designing clean asynchronous execution chains without callback nested hierarchies.
* Coordinating parallel database/API queries without slowing down response flows.
* Safely catching asynchronous rejection errors using robust try-catch structures.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[Topic 07: Events](07-events.md)` ➔ **Current Topic: Async Programming** ➔ `[Topic 09: Error Handling](09-error-handling.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**Asynchronous Programming Patterns in Node.js**

## 2. Introduction
Node.js uses a single-threaded event loop architecture, making asynchronous programming a core part of its design. Asynchronous programming allows long-running operations (like network requests or database queries) to execute in the background, freeing up the main execution thread to handle other tasks in the meantime.

The control of asynchronous code in Node.js has evolved through three major phases:
1. **Callbacks:** Functions passed as arguments to execute when a task is completed.
2. **Promises:** Standardized wrapper objects representing the eventual completion (or failure) of an asynchronous operation.
3. **Async/Await:** A modern syntactic layer built on top of Promises, allowing developers to write asynchronous code that looks and behaves like synchronous code.

## 3. Why this Topic Exists
In traditional multi-threaded languages, you write blocking, sequential code, and the OS handles concurrency by running code on multiple threads. In Node's single-threaded model, blocking code freezes the whole server. 

Understanding how to control asynchronous execution flows, handle errors in promises, and run operations in parallel is vital. Writing poor async code leads to race conditions, silent errors, and nested callback hierarchies (known as "Callback Hell") that are incredibly hard to maintain.

## 4. Real World Example
Imagine ordering coffee at a busy cafe:
* **Blocking Synchronous:** You order coffee. You must stand at the register, blocking the line, while the barista grinds beans, brews the coffee, and hands it to you. Nobody else can order until you get your cup.
* **Asynchronous Callback:** You order. The cashier hands you a pager (the callback reference) and serves the next customer. When your coffee is ready, the pager buzzes (invokes callback). You return to pick up the coffee.
* **Asynchronous Promises (Async/Await):** You place the order and receive a receipt (Promise). You wait at a table. The code equivalent of `await coffeeReceipt` pauses your actions, but does not block other customers from placing orders at the counter.

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**Node.js में एसिंक्रोनस प्रोग्रामिंग पैटर्न (Async Programming)**

## 2. परिचय
Node.js एक सिंगल-थ्रेडेड इवेंट लूप आर्किटेक्चर का उपयोग करता है, जिससे एसिंक्रोनस प्रोग्रामिंग इसकी डिज़ाइन का एक मुख्य हिस्सा बन जाती है। एसिंक्रोनस प्रोग्रामिंग लंबी ऑपरेशन्स (जैसे नेटवर्क अनुरोध या डेटाबेस क्वेरी) को पृष्ठभूमि (background) में निष्पादित करने की अनुमति देती है, जिससे मुख्य थ्रेड अन्य कार्यों को संभालने के लिए स्वतंत्र रहता है।

Node.js में एसिंक्रोनस प्रवाह नियंत्रण (flow control) तीन चरणों से गुजरा है:
1. **कॉलबैक (Callbacks):** फ़ंक्शन जो किसी कार्य के पूरा होने पर निष्पादित होने के लिए तर्क (arguments) के रूप में पारित किए जाते हैं।
2. **प्रॉमिस (Promises):** किसी एसिंक्रोनस ऑपरेशन के पूरा होने (या विफल होने) को दर्शाने वाले मानक ऑब्जेक्ट्स।
3. **Async/Await:** प्रॉमिस पर बना एक आधुनिक सिंटैक्स, जो एसिंक्रोनस कोड को सिंक्रोनस की तरह साफ लिखने की अनुमति देता है।

## 3. यह विषय क्यों मौजूद है
पारंपरिक मल्टी-थ्रेडेड भाषाओं में, आप ब्लॉकिंग कोड लिखते हैं और ओएस थ्रेड्स बनाकर समवर्ती (concurrency) संभालता है। नोड में, यदि आप ब्लॉकिंग कोड लिखेंगे, तो पूरा सर्वर रुक जाएगा।

इसलिए, एसिंक्रोनस प्रवाह को समझना, त्रुटियों को संभालना और समानांतर (parallel) ऑपरेशन्स चलाना आवश्यक है। खराब एसिंक्रोनस कोड लिखने से रेस कंडीशंस, अनहैंडल्ड एरर और जटिल नेस्टेड कॉलबैक (Callback Hell) जैसी समस्याएं आती हैं।

## 4. वास्तविक जीवन का उदाहरण
कॉफ़ी शॉप का उदाहरण:
* **ब्लॉकिंग सिंक्रोनस:** आप ऑर्डर देते हैं। जब तक कॉफ़ी नहीं बन जाती, आप काउंटर पर खड़े रहते हैं। बाकी लोग लाइन में इंतजार करते हैं।
* **एसिंक्रोनस कॉलबैक:** आप ऑर्डर देते हैं। कैशियर आपको एक बीपर (कॉलबैक) देता है और अगले व्यक्ति का ऑर्डर लेता है। जब कॉफ़ी तैयार होती है, बीपर बजता है और आप कॉफ़ी ले लेते हैं।
* **प्रॉमिस (Async/Await):** आप ऑर्डर देते हैं और रसीद (Promise) प्राप्त करते हैं। आप टेबल पर बैठते हैं। रसीद पर नज़र रखना (await) आपको रोक सकता है, लेकिन बाकी ग्राहक काउंटर पर ऑर्डर दे सकते हैं।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This diagram contrasts the execution flow of nested callbacks against clean Promise-based Async/Await chains:

```
Callback Hell Structure (Nested & Decoupled)
┌────────────────────────────────────────────────────────┐
│ getUser(id, (err, user) => {                           │
│   getOrders(user, (err, orders) => {                   │
│     getLogistics(orders, (err, logistics) => {          │
│       // Code pushed deep inside nested bracket scope  │
│     });                                                │
│   });                                                  │
│ });                                                    │
└────────────────────────────────────────────────────────┘

Promise/Async-Await Structure (Linear & Sequential)
V8 Call Stack                libuv Thread Pool / OS
┌──────────────────────┐     ┌──────────────────────┐
│ await getUser(id)    │ ──> │ Fetch user record    │
└──────────────────────┘     └──────────────────────┘
          │ (Pauses execution line, releases Stack control)
          ▼
┌──────────────────────┐     ┌──────────────────────┐
│ await getOrders(usr) │ ──> │ Fetch orders         │
└──────────────────────┘     └──────────────────────┘
          │
          ▼
┌──────────────────────┐     ┌──────────────────────┐
│ await getLogistics() │ ──> │ Fetch details        │
└──────────────────────┘     └──────────────────────┘
```

## 6. Internal Working
When an `async` function is called, it immediately returns a `Promise` pending resolution. When the execution engine hits an `await` statement, V8 suspends the execution context of that specific async function. The values are wrapped, and V8 registers a microtask callback associated with the promise resolution.

V8 then returns control to the Call Stack to execute other synchronous work. Once the awaited Promise resolves, the callback enters the Microtask Queue. The Event Loop checks the Call Stack, and if it is empty, V8 resumes the suspended execution context of the async function from the exact line it paused.

## 7. Step-by-Step Flow
1. **Invocation:** An `async` function is invoked. V8 builds a new promise wrapper.
2. **First Await:** The engine encounters `await asyncTask()`. V8 yields control.
3. **Task Offloading:** `asyncTask` executes in the background (via libuv or external OS channels).
4. **Context Suspension:** V8 saves local variables and pauses function progress.
5. **Microtask Queue:** Once `asyncTask` resolves, its resumption callback is placed in the Microtask Queue.
6. **Execution Resume:** Once Call Stack is clear, the callback executes, V8 restores context, and code continues to the next statement.

## 8. Syntax
* **Error-first callback syntax:**
```javascript
functionTask(arg, (err, result) => {
  if (err) return handle(err);
  // Process result
});
```
* **Async/Await Syntax:**
```javascript
async function getDetails() {
  try {
    const data = await promiseTask();
    return data;
  } catch (err) {
    console.error(err);
  }
}
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
यह आरेख कॉलबैक हेल (Callback Hell) और प्रॉमिस आधारित रैखिक प्रवाह (linear flow) के बीच के अंतर को दर्शाता है:
[आरेख भाग B.5 के समान ही रहेगा]

## 6. आंतरिक कार्यप्रणाली (Internal Working)
जब एक `async` फ़ंक्शन कॉल किया जाता है, तो यह तुरंत एक `Promise` लौटाता है। जब इंजन `await` कथन पर पहुँचता है, तो V8 उस विशिष्ट फ़ंक्शन के निष्पादन संदर्भ (execution context) को रोक (suspend) देता है।

इसके बाद V8 अन्य सिंक्रोनस काम पूरा करने के लिए कॉल स्टैक को नियंत्रण वापस कर देता है। जब प्रतीक्षित (awaited) प्रॉमिस हल हो जाता है, तो उसका कॉलबैक माइक्रोटास्क कतार (Microtask Queue) में चला जाता है। जब कॉल स्टैक खाली होता है, तो इवेंट लूप फ़ंक्शन के रोके गए हिस्से को वहीं से दोबारा शुरू करता है।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. **कॉल:** `async` फ़ंक्शन शुरू होता है।
2. ** yield:** इंजन `await` पर पहुँचकर नियंत्रण छोड़ता है।
3. **ऑफलोडिंग:** कार्य बैकग्राउंड में चलता है।
4. **सस्पेंशन:** V8 लोकल वेरिएबल्स को सहेजता है और काम रोकता है।
5. **माइक्रोटास्क कतार:** काम पूरा होने पर कॉलबैक माइक्रोटास्क कतार में आता है।
6. **पुनः आरंभ:** कॉल स्टैक खाली होने पर, फ़ंक्शन बाकी बचे कोड को चलाता है।

## 8. सिंटैक्स (Syntax)
[सिंटैक्स भाग B.8 के समान ही रहेगा]

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
This basic example demonstrates converting a legacy callback-style function to a Promise-based function using Node's utility helper, and highlights error handling in `async/await`.

Create `promisify-basic.js` and run it:
```javascript
import { promisify } from 'node:util';
import { log } from 'node:console';

// 1. Legacy function using error-first callback pattern
const legacyFetchUser = (userId, callback) => {
  setTimeout(() => {
    if (userId === 99) {
      callback(new Error('User not found'), null);
    } else {
      callback(null, { id: userId, name: 'Alice' });
    }
  }, 200);
};

// 2. Convert callback style to Promise style using promisify
const fetchUserPromise = promisify(legacyFetchUser);

// 3. Execute using Async/Await with proper try-catch
const run = async () => {
  try {
    log('Fetching user 1...');
    const user1 = await fetchUserPromise(1);
    log(`User 1 retrieved: ${user1.name}`);

    log('Fetching user 99...');
    const user2 = await fetchUserPromise(99); // Will throw error
    log(`User 99 retrieved: ${user2.name}`);

  } catch (err) {
    console.error(`Error Caught: ${err.message}`);
  }
};

run();
```

**Explanation:**
- `promisify` wraps a callback function (that expects an `(err, value)` callback as its final argument) and makes it return a standard Promise.
- `try-catch` structures cleanly intercept any rejections thrown by the awaited promise.

## 10. Intermediate Example
This example handles concurrent operations, demonstrating the differences between `Promise.all` and `Promise.allSettled` when making multiple parallel asynchronous tasks.

Create `concurrency.js` and run it:
```javascript
import { setTimeout } from 'node:timers/promises';
import { log } from 'node:console';

// Simulate a database fetch task
const fetchDatabaseStats = async (sourceId, duration, shouldFail = false) => {
  await setTimeout(duration); // Non-blocking sleep
  if (shouldFail) {
    throw new Error(`Connection to source ${sourceId} timed out`);
  }
  return { sourceId, status: 'Online', latency: `${duration}ms` };
};

const runComparison = async () => {
  log('--- Scenario 1: Promise.all (Fail-fast behavior) ---');
  try {
    // Promise.all rejects immediately if any promise rejects
    await Promise.all([
      fetchDatabaseStats(1, 100),
      fetchDatabaseStats(2, 200, true), // Fails
      fetchDatabaseStats(3, 300)
    ]);
  } catch (err) {
    log(`Promise.all rejected with error: "${err.message}"`);
  }

  log('\n--- Scenario 2: Promise.allSettled (Collects all results) ---');
  // Promise.allSettled waits for all promises to resolve or reject, never throwing a rejection
  const results = await Promise.allSettled([
    fetchDatabaseStats(1, 100),
    fetchDatabaseStats(2, 200, true), // Fails
    fetchDatabaseStats(3, 300)
  ]);

  results.forEach((res, index) => {
    if (res.status === 'fulfilled') {
      log(`Task ${index + 1} Succeeded:`, res.value);
    } else {
      log(`Task ${index + 1} Failed: "${res.reason.message}"`);
    }
  });
};

runComparison();
```

**Explanation:**
- `Promise.all` runs tasks in parallel. However, if any single task fails, it instantly rejects, throwing away successful results (fail-fast).
- `Promise.allSettled` is safer when tasks are independent. It returns an array of objects detailing status (`fulfilled` or `rejected`) and values/reasons for every task.

## 11. Advanced Example
This advanced script demonstrates an asynchronous worker queue that throttles parallel request limits (semaphores) using modern async structures.

Create `async-throttler.js` and run it:
```javascript
import { setTimeout } from 'node:timers/promises';
import { log } from 'node:console';

// Simple parallel execution throttler class
class AsyncQueueThrottler {
  constructor(concurrencyLimit) {
    this.concurrencyLimit = concurrencyLimit;
    this.activeCount = 0;
    this.waitingQueue = [];
  }

  // Wraps a task function inside a controlled execution scope
  async runTask(taskFunc) {
    if (this.activeCount >= this.concurrencyLimit) {
      // If busy, wait for slot. Store resolve function in array queue
      await new Promise(resolve => this.waitingQueue.push(resolve));
    }

    this.activeCount++;
    try {
      return await taskFunc();
    } finally {
      this.activeCount--;
      if (this.waitingQueue.length > 0) {
        // Retrieve resolve function from queue and call it to release block
        const nextInLine = this.waitingQueue.shift();
        nextInLine();
      }
    }
  }
}

// --- Test setup ---
const startSimulation = async () => {
  const throttler = new AsyncQueueThrottler(2); // Limit to 2 concurrent tasks
  
  const generateTask = (id, duration) => async () => {
    log(`[Task Started] ID: ${id} | Active Slots: ${throttler.activeCount + 1}`);
    await setTimeout(duration);
    log(`[Task Completed] ID: ${id}`);
    return `Task ${id} Result`;
  };

  log('Queueing 5 tasks (Concurrency limit: 2)...');
  
  const promises = [
    throttler.runTask(generateTask(1, 400)),
    throttler.runTask(generateTask(2, 200)),
    throttler.runTask(generateTask(3, 100)),
    throttler.runTask(generateTask(4, 300)),
    throttler.runTask(generateTask(5, 150))
  ];

  const results = await Promise.all(promises);
  log('Simulation Finished. Results:', results);
};

startSimulation();
```

**Explanation:**
- By managing a custom queue, we control concurrency dynamically.
- Pushing `resolve` functions onto the `waitingQueue` allows tasks to "block" execution at the `await new Promise` line until a slot becomes free.
- The `finally` block ensures that next tasks are triggered even if the current task throws an error, avoiding slots locking up permanently.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
यह बुनियादी उदाहरण दिखाता है कि कॉलबैक-शैली के फ़ंक्शन को प्रॉमिस में कैसे बदला जाता है और `async/await` के साथ त्रुटियों को कैसे संभाला जाता है।
[कोड भाग C.9 के समान ही रहेगा]

**व्याख्या:**
- `promisify` फ़ंक्शन (final callback style) को प्रॉमिस में बदलता है।
- `try-catch` ब्लॉक का उपयोग प्रॉमिस रिजेक्शन त्रुटियों को आसानी से पकड़ने के लिए किया जाता है।

## 10. मध्यम स्तर का उदाहरण
यह मध्यम स्तर का उदाहरण दिखाता है कि `Promise.all` और `Promise.allSettled` समानांतर कार्यों को कैसे अलग-अलग तरह से संभालते हैं।
[कोड भाग C.10 के समान ही रहेगा]

**व्याख्या:**
- `Promise.all` किसी भी एक प्रॉमिस के विफल होने पर तुरंत बाहर आ जाता है।
- `Promise.allSettled` सभी प्रॉमिसों के पूरा होने या विफल होने तक इंतजार करता है और सभी का परिणाम देता है।

## 11. उन्नत स्तर का उदाहरण
यह उन्नत उदाहरण एक ऐसा एसिंक्रोनस वर्कर कतार (worker queue) दिखाता है जो समानांतर चल रहे कार्यों की सीमा (concurrency limit) को नियंत्रित करता है।
[कोड भाग C.11 के समान ही रहेगा]

**व्याख्या:**
- यदि सक्रिय स्लॉट सीमा से अधिक हैं, तो `new Promise` के resolve को कतार में जोड़कर कार्य को रोक दिया जाता है।
- `finally` ब्लॉक सुनिश्चित करता है कि कार्य पूरा होने पर अगला स्लॉट खाली हो और कतार आगे बढ़े।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What is the callback hell problem and how does async/await solve it?
  * *Answer:* Callback hell occurs when nesting multiple asynchronous callbacks inside each other, creating unmaintainable, nested code. Async/await flattens the hierarchy, making asynchronous code read linearly like synchronous code.
* **Medium:** What is the difference between `Promise.all` and `Promise.allSettled`?
  * *Answer:* `Promise.all` is fail-fast; it rejects immediately if any input promise rejects. `Promise.allSettled` waits for all input promises to settle (either resolve or reject) and returns an array of status objects for each promise.
* **Hard:** Explain the internal mechanics of V8 when it encounters an `await` keyword.
  * *Answer:* When V8 hits `await`, it suspends the execution context of the enclosing async function, saving variables and call state. It wraps the awaited value in a promise (if it isn't one already) and attaches a handler that puts the resumption callback in V8's microtask queue upon completion. It then returns stack execution control to the main thread.
* **FAANG Level:** Why can top-level await lead to deadlocks in modular ES applications, and how does the engine resolve this?
  * *Answer:* Top-level await blocks the evaluation phase of a module until the awaited promise settles. If circular dependencies are present, two modules could await imports from each other, causing a deadlock. Node.js resolves this by statically parsing dependency graphs beforehand to detect cyclical references.
* **Scenario Based:** You run three independent API queries inside an async function using sequential `await` calls. How does this affect performance and how do you optimize it?
  * *Answer:* Running them sequentially creates a waterfall latency bottleneck, where each query waits for the previous one to finish. Since they are independent, optimize it by wrapping them in `Promise.all` to query all three in parallel, reducing total latency to the duration of the slowest query.

## 13. Coding Challenge
* **Easy:** Write a promisified version of `fs.stat` without using `util.promisify` (using raw Promise constructor).
* **Medium:** Create a function `delay(ms)` that uses `setTimeout` to return a promise that resolves after `ms` milliseconds.
* **Hard:** Implement a retry logic helper `retry(taskFunc, retries)` that runs an asynchronous task function, retrying it up to `retries` times with exponential backoff delay before failing.

## 14. Common Mistakes
* **Using sequential await for independent tasks:** Causing unnecessary delays.
```javascript
// BAD: Sequential waterfalls
const user = await getUser();
const logs = await getLogs(); // Waits for user check needlessly

// GOOD: Parallel execution
const [user, logs] = await Promise.all([getUser(), getLogs()]);
```

## 15. Best Practices
* **Always handle rejections:** Never leave a promise chain without a `catch` handler or a wrapping `try-catch` scope.
* **Return Promises explicitly:** In helper APIs, return the promise rather than wrapping it in redundant async/await structures unless you are catching local errors.

## 16. Performance Tips
* **Avoid microtask queue starvation:** Infinite async recursive loops (using nextTick or resolve loops) can block the event loop macro-task queue, freezing I/O connections.

## 17. Security Considerations
* **Uncontrolled Async Loops:** Loops waiting for unresolved promises indefinitely can leak system resources. Always enforce timeouts on external API fetch promises.

## 18. Advantages
* **Optimized I/O concurrency:** Non-blocking operations maximize single-threaded throughput.
* **Clean Code Structure:** Linear readability with async/await.

## 19. Disadvantages
* **Trace difficulty:** Async stack traces can occasionally lose context, making debugging more difficult.

## 20. When to Use
* Web servers, database transactions, network calls, and reading local configuration paths.

## 21. When NOT to Use
* Heavy CPU-bound calculations where threads must wait on synchronous calculations anyway.

## 22. Comparison Table
| Feature | Callbacks | Promises | Async / Await |
|---|---|---|---|
| **Syntactic style** | Nested callbacks | Method chaining (`.then`) | Linear |
| **Error Handling** | Error-first argument | `.catch()` method | try-catch blocks |
| **Readability** | Low (Callback Hell) | Medium | High |
| **Concurrency support** | Difficult manual logic | Combinator methods | Combinator methods |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
* **आसान:** कॉलबैक हेल क्या है और async/await इसे कैसे हल करता है?
  * *उत्तर:* कॉलबैक हेल तब होता है जब एक कॉलबैक के भीतर दूसरा कॉलबैक लिखते चले जाते हैं। Async/await कोड को सपाट (flat) बनाता है, जिससे यह आसानी से पढ़ने योग्य हो जाता है।
* **मध्यम:** `Promise.all` और `Promise.allSettled` में क्या अंतर है?
  * *उत्तर:* `Promise.all` किसी भी एक फेलियर पर तुरंत बाहर निकल जाता है। `Promise.allSettled` सभी प्रॉमिसों के पूरा होने या फेल होने तक प्रतीक्षा करता है।
* **कठिन:** जब V8 को `await` मिलता है तो क्या होता है?
  * *उत्तर:* V8 फ़ंक्शन के निष्पादन को सस्पेंड (suspend) कर देता है, नियंत्रण इवेंट लूप को वापस कर देता है, और प्रॉमिस के पूरा होने पर उसे वापस चलाता है।
* **FAANG स्तर:** टॉप-लेवल अवायट से डेडलॉक (deadlock) कैसे हो सकता है?
  * *उत्तर:* यह मॉड्यूल के मूल्यांकन को रोक देता है। यदि दो मॉड्यूल आपस में एक-दूसरे का इंतजार कर रहे हों तो डेडलॉक उत्पन्न होता है, जिसे हल करने के लिए नोड स्टेटिक ग्राफ का उपयोग करता है।
* **परिदृश्य आधारित:** तीन स्वतंत्र एपीआई कॉल को एक-एक करके अवायट (await) करने पर क्या प्रभाव पड़ता है?
  * *उत्तर:* इससे लेटेंसी बढ़ती है क्योंकि हर काम पिछले पर निर्भर हो जाता है। इसे दूर करने के लिए `Promise.all` का उपयोग करके तीनों को समानांतर में चलाएं।

## 13. कोडिंग चुनौती (Coding Challenge)
- प्रॉमिस-आधारित डिले फ़ंक्शन और एक्सपोनेंशियल बैकऑफ़ के साथ रिट्राई (retry) लॉजिक की कोडिंग चुनौतियां हिंदी में विवरणित हैं।

## 14. सामान्य गलतियाँ (Common Mistakes)
- स्वतंत्र कार्यों को एक-एक करके (sequentially) अवायट करना, जिससे समय अधिक लगता है। इसके बजाय `Promise.all` का उपयोग करें।

## 15. सर्वोत्तम अभ्यास (Best Practices)
- हमेशा रिजेक्शन्स को संभालें और try-catch का उपयोग करना न भूलें।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
- अनियंत्रित लूप से बचें जो माइक्रोटास्क कतार को लगातार भरते रहें, अन्यथा इवेंट लूप रुक जाएगा।

## 17. सुरक्षा विचार (Security Considerations)
- बाहरी एपीआई रिक्वेस्ट पर हमेशा टाइमआउट (timeout) सीमा निर्धारित करें ताकि प्रॉमिस अनिश्चितकाल तक पेंडिंग न रहे।

## 18. लाभ (Advantages)
- नॉन-ब्लॉकिंग I/O क्षमता और सुंदर कोड संरचना।

## 19. कमियां (Disadvantages)
- लंबी डिबग ट्रेस (asynchronous stack trace) को ट्रैक करना कठिन हो सकता है।

## 20. कब उपयोग करें (When to Use)
- डेटाबेस ऑपरेशन्स, एपीआई रिक्वेस्ट और एसिंक्रोनस फ़ाइल रीडिंग में।

## 21. कब उपयोग न करें (When NOT to Use)
- जटिल गणितीय एल्गोरिदम में जहाँ बैकग्राउंड थ्रेड्स की समरूपता (concurrency) का लाभ नहीं मिलता।

## 22. तुलना तालिका (Comparison Table)
[तुलना विवरण अंग्रेजी भाग D.22 के समान है]

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1:** Can you await any value?
  * *Answer:* Yes, you can await non-promise values. V8 wraps them in `Promise.resolve(value)` automatically.
* **FAQ 2:** Does await run in parallel if used inside an array `.map()`?
  * *Answer:* No, `.map(async x => ...)` returns an array of Promises immediately. You must wrap this array in `Promise.all` to await their execution in parallel.

## 24. Summary
Asynchronous patterns avoid main thread blocking in Node.js. Developers should replace legacy callbacks with Promises via `promisify`. Use parallel combinators like `Promise.all` to optimize execution speeds.

## 25. Revision Notes
* Async functions always return a Promise.
* Sequential await leads to execution waterfalls.
* `Promise.allSettled` is safer than `Promise.all` for independent arrays.
* Await yields call stack control back to the Event Loop.

## 26. Cheat Sheet
```javascript
// Parallel mapping template
const ids = [1, 2, 3];
const promises = ids.map(async (id) => fetchRecord(id));
const records = await Promise.all(promises);
```

## 27. Mind Map
```
               [Asynchronous JS]
                       │
         ┌─────────────┼─────────────┐
         ▼             ▼             ▼
    [Callbacks]    [Promises]  [Async/Await]
   (Error-first)    (all/any)     (try/catch)
```

## 28. Practice Assignment
Create a program that fetches data from three different public mock APIs in parallel, validates each payload, and handles connection timeout rejections cleanly.

## 29. Interview Notes
Explain why `Promise.all` fails-fast and why V8 context suspension is different from blocking threads.

## 30. Resources
* [Node.js Async Guide](https://nodejs.org/en/learn/asynchronous-work/understanding-asynchronous-javascript)
* [MDN Promises Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **प्रश्न 1:** क्या आप किसी भी मान (non-promise value) को अवायट कर सकते हैं?
  * *उत्तर:* हाँ, V8 उसे अपने आप `Promise.resolve` में लपेट देता है।
* **प्रश्न 2:** क्या सरणी `.map()` के अंदर await समानांतर में चलता है?
  * *उत्तर:* नहीं, `.map()` केवल वादे (promises) लौटाता है। उन्हें समानांतर में चलाने के लिए `Promise.all` का उपयोग करें।

## 24. सारांश (Summary)
एसिंक्रोनस पैटर्न सर्वर को ब्लॉकिंग से बचाते हैं। बेहतर कोड संरचना के लिए promises और async/await का उपयोग करें।

## 25. रिवीजन नोट्स (Revision Notes)
* Async फ़ंक्शन हमेशा एक प्रॉमिस देता है।
* समानांतर कार्यों के लिए sequential await का उपयोग लेटेंसी बढ़ाता है।
* `Promise.all` और `Promise.allSettled` में से आवश्यकतानुसार चयन करें।

## 26. चीट शीट (Cheat Sheet)
[चीट शीट अंग्रेजी भाग E.26 के समान है]

## 27. माइंड मैप (Mind Map)
[आरेख अंग्रेजी भाग E.27 के समान है]

## 28. अभ्यास असाइनमेंट (Practice Assignment)
एक ऐसा स्क्रिप्ट बनाएं जो 3 अलग-अलग फेक एपीआई से डेटा मंगाए और त्रुटियों को कुशलतापूर्वक संभाले।

## 29. इंटरव्यू नोट्स (Interview Notes)
प्रॉमिस रिजेक्शन और समानांतर संकलन के महत्व को अच्छी तरह याद रखें।

## 30. संसाधन (Resources)
* [Node.js एसिंक्रोनस कार्य आधिकारिक गाइड](https://nodejs.org/en/learn/asynchronous-work/understanding-asynchronous-javascript)

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
Be ready to sketch a custom debounce or rate-limiting promise pattern on a whiteboard under pressure.

## 32. Common Bugs & Debugging
Uncaught Promise Rejections are dangerous. Ensure you attach catcher routines or run nodes with `--unhandled-rejections=strict` to locate failures.

## 33. Performance Notes
Throttling concurrency using semaphore-style classes keeps database connection pools from exhaustion under burst traffic.

## 34. Production Use Cases
Large-scale integration architectures fetch external inventory catalog lists using parallel `Promise.allSettled` to prevent single failure point failures.

## 35. Knowledge Check Quiz
1. **Question 1 (MCQ):** Which Promise combinator will reject immediately if any input promise rejects?
   * A) Promise.allSettled
   * B) Promise.any
   * C) Promise.all
   * D) Promise.race
   * *Answer: C* - `Promise.all` fails-fast upon any rejection.
2. **True/False:** An async function always returns a Promise, even if it returns a synchronous value.
   * *Answer: True* - The value is wrapped in a resolved promise automatically.

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
डेबाउंस (debounce) या रिट्राई पैटर्न्स के प्रॉमिस-आधारित कोड को लिखने का अभ्यास करें।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
अनहैंडल्ड प्रॉमिस रिजेक्शन्स से बचें। हमेशा `--unhandled-rejections=strict` फ़्लैग के साथ विकास (development) में जाँच करें।

## 33. प्रदर्शन नोट्स (Performance Notes)
अत्यधिक ट्रैफ़िक के दौरान डेटाबेस कनेक्शन पूल को फटने से बचाने के लिए कंकरेंसी थ्रॉटलिंग का उपयोग करें।

## 34. प्रोडक्शन उपयोग के मामले (Production Use Cases)
उत्पादन (production) वातावरण में कई एपीआई से डेटा लाने के लिए `Promise.allSettled` का अधिक उपयोग होता है ताकि कोई एक सर्वर बंद होने पर पूरी सेवा ठप न हो।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
1. **प्रश्न 1 (MCQ):** यदि कोई एक प्रॉमिस विफल हो जाए, तो कौन सा कॉम्बिनेटर तुरंत अस्वीकृत (reject) हो जाता है?
   * A) Promise.allSettled
   * B) Promise.any
   * C) Promise.all
   * D) Promise.race
   * *उत्तर: C*
2. **सही/गलत:** एक async फ़ंक्शन हमेशा प्रॉमिस लौटाता है, भले ही वह सामान्य सिंक्रोनस मान ही क्यों न लौटाए।
   * *उत्तर: सही*

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Previous Topic](07-events.md)**
* **→ [Next Topic](09-error-handling.md)**
