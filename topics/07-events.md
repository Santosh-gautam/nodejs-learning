# Topic 07: Events | विषय 07: इवेंट्स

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
| **Topic Number** | 07 |
| **Difficulty** | 🟢 Beginner |
| **Prerequisites** | Topic 01, Callbacks |
| **Required Knowledge**| JavaScript class inheritance, Functions |
| **Estimated Reading Time** | 20 Minutes |
| **Estimated Practice Time**| 40 Minutes |
| **Total Completion Time**  | 1 Hour |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `EventEmitter`, `Events`, `on`, `emit`, `once`, `Memory Leaks`, `listener` |
| **Aliases** | `Node Events`, `Event Emitter`, `Observer Pattern` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Understand the role of the `EventEmitter` class in Node's event-driven architecture.
* **Objective 2:** Demystify the synchronous execution model of event listeners.
* **Objective 3:** Implement custom event emitters safely, avoiding memory leaks and process-crashing unhandled `'error'` events.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Extending standard classes to support custom event emissions.
* Registering, triggering, and removing event listeners properly.
* Managing error events securely to prevent backend server shutdowns.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[Topic 06: Buffers](06-buffers.md)` ➔ **Current Topic: Events** ➔ `[Topic 08: Async Programming](08-async-programming.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**Node.js EventEmitter and Event-Driven Architecture**

## 2. Introduction
Node.js is built around an event-driven architecture. Many of its core modules, such as streams, HTTP servers, and sockets, are built on top of a central class called **`EventEmitter`** from the native `node:events` module.

The `EventEmitter` class implements the Observer design pattern. It maintains an internal registry of named events and their corresponding listener functions. When an event is triggered (emitted), the EventEmitter executes all registered callbacks associated with that event name.

## 3. Why this Topic Exists
In traditional linear programming, code flows from top to bottom. In a network server, you do not know when a client will send data, close a connection, or trigger a system error. 

EventEmitters provide a clean, decoupled way to handle asynchronous system occurrences. By emitting events, a module can notify the rest of the application that something occurred without needing to know which parts of the application are listening or how they will respond.

## 4. Real World Example
Imagine a school bell system:
* **The EventEmitter (Bell System):** The physical school bell. It does not know who is in the school or what they are doing. It just rings (emits) at a set time.
* **The Event (The Ring):** The sound of the bell ringing.
* **The Listeners (Students & Teachers):** People who listen for the bell.
  - Student listener: Packs bag and leaves classroom.
  - Teacher listener: Stops talking and sits down.
  - Security guard listener: Locks the main gates.
  Each listener reacts differently to the same single event, without the bell system knowing about their existence.

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**Node.js इवेंट-संचालित वास्तुकला (EventEmitter)**

## 2. परिचय
Node.js एक इवेंट-संचालित वास्तुकला (event-driven architecture) के चारों ओर बनाया गया है। इसके कई मुख्य मॉड्यूल, जैसे स्ट्रीम, HTTP सर्वर और सॉकेट, `node:events` मॉड्यूल के **`EventEmitter`** क्लास पर बने हैं।

`EventEmitter` क्लास ऑब्जर्वर (Observer) डिज़ाइन पैटर्न को लागू करती है। यह घटनाओं (events) के नामों और उनके संबंधित लिस्नर फ़ंक्शंस (callbacks) की एक आंतरिक सूची बनाए रखती है। जब कोई घटना ट्रिगर (emit) होती है, तो यह उससे जुड़े सभी फ़ंक्शंस को चला देती है।

## 3. यह विषय क्यों मौजूद है
पारंपरिक लीनियर प्रोग्रामिंग में कोड ऊपर से नीचे की ओर बहता है। लेकिन सर्वर में आपको यह पता नहीं होता कि कब कोई यूजर डेटा भेजेगा, कनेक्शन बंद करेगा या एरर आएगी।

इवेंट एमिटर्स इन घटनाओं को संभालने का एक साफ तरीका प्रदान करते हैं। इवेंट उत्सर्जित (emit) करके, एक मॉड्यूल एप्लिकेशन के अन्य हिस्सों को सूचित कर सकता है कि कुछ घटित हुआ है, बिना यह जाने कि कौन सा हिस्सा सुन रहा है।

## 4. वास्तविक जीवन का उदाहरण
स्कूल की घंटी की प्रणाली की कल्पना करें:
* **EventEmitter (घंटी प्रणाली):** स्कूल की घंटी। यह नहीं जानती कि कौन क्लास में है। यह बस निश्चित समय पर बजती (emit) है।
* **इवेंट (घंटी बजना):** घंटी बजने की घटना।
* **लिस्नर्स (छात्र और शिक्षक):** जो घंटी की आवाज सुनते हैं।
  - छात्र: बस्ता पैक करता है और चला जाता है।
  - शिक्षक: बोलना बंद कर देता है।
  - सुरक्षा गार्ड: मुख्य द्वार बंद कर देता है।
  घंटी की प्रणाली को जाने बिना, हर कोई एक ही घंटी पर अलग-अलग प्रतिक्रिया देता है।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This diagram shows how an EventEmitter registry looks internally and how event handlers are executed:

```
EventEmitter Internal Registry
Event Name ──────> Array of Callbacks (Listeners)
+──────────+       +───────────────────────────────────────────────+
| 'start'  | ─────>| [ Function A,  Function B,  Function C ]      |
+──────────+       +───────────────────────────────────────────────+
| 'error'  | ─────>| [ HandleErrorFunction ]                       |
+──────────+       +───────────────────────────────────────────────+

Execution Flow: emitter.emit('start', data)
1. Call Stack empties (if async) or execution reaches emission line.
2. V8 looks up 'start' key in the Registry.
3. V8 executes:
   Call Stack ──> Push Function A ──> Run ──> Pop
   Call Stack ──> Push Function B ──> Run ──> Pop
   Call Stack ──> Push Function C ──> Run ──> Pop
   (Execution is SYNCHRONOUS!)
```

## 6. Internal Working
A common misconception is that EventEmitters execute asynchronously. **They do not.** By default, when you call `emit()`, the EventEmitter iterates through the array of registered listeners and executes them **synchronously** in the order they were registered. 

To run a listener asynchronously, you must wrap its contents inside `setImmediate` or `process.nextTick`.

Furthermore, if an `'error'` event is emitted and the emitter has no listeners registered for the `'error'` key, Node.js throws the error to the top-level process. This results in the printing of a stack trace and an immediate process crash.

## 7. Step-by-Step Flow
1. **Instantiation:** Create an instance of `EventEmitter` or a class extending it.
2. **Subscription:** Add listeners using `.on(eventName, callback)` or `.once(eventName, callback)`.
3. **Registry Store:** The callback function reference is added to the internal array mapping for that event key.
4. **Trigger Event:** Call `.emit(eventName, ...args)`.
5. **Sequential Execution:** The emitter fetches the array of listeners and loops through them synchronously on the Call Stack.
6. **Cleanup:** If registered via `.once()`, the listener is removed from the array before execution.

## 8. Syntax
* **Registering listeners:**
```javascript
import { EventEmitter } from 'node:events';
const emitter = new EventEmitter();

// Listen continuously
emitter.on('ping', () => console.log('Pong'));

// Listen once
emitter.once('login', (user) => console.log(`${user} logged in`));
```
* **Emitting events:**
```javascript
emitter.emit('ping');
emitter.emit('login', 'Alice');
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
यह आरेख दिखाता है कि इवेंट एमिटर रजिस्ट्री आंतरिक रूप से कैसी दिखती है:
[आरेख भाग B.5 के समान ही रहेगा]

## 6. आंतरिक कार्यप्रणाली (Internal Working)
एक आम गलतफहमी यह है कि इवेंट एमिटर्स एसिंक्रोनस रूप से चलते हैं। **ऐसा नहीं है।** डिफ़ॉल्ट रूप से, जब आप `emit()` को कॉल करते हैं, तो इवेंट एमिटर सभी लिस्नर्स पर लूप चलाता है और उन्हें कॉल स्टैक पर **सिंक्रोनस** रूप से चलाता है।

यदि आप किसी लिस्नर को एसिंक्रोनस बनाना चाहते हैं, तो आपको उसके कोड को `setImmediate` या `process.nextTick` में लपेटना होगा।

इसके अतिरिक्त, यदि कोई `'error'` इवेंट एमिट किया जाता है और उस एमिटर पर कोई एरर लिस्नर नहीं है, तो Node.js प्रोसेस को तुरंत क्रैश कर देता है।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. **इंस्टेंस बनाना:** `EventEmitter` का इंस्टेंस या उसे एक्सटेंड करने वाली क्लास बनाएं।
2. **सब्स्क्रिप्शन:** `.on` या `.once` का उपयोग करके लिस्नर जोड़ें।
3. **स्टोरेज:** फ़ंक्शन संदर्भ को आंतरिक एरे में सहेजा जाता है।
4. **ट्रिगर:** `.emit()` को कॉल करें।
5. **निष्पादन:** कतार में मौजूद सभी कॉलबैक सिंक्रोनस रूप से चलते हैं।
6. **हटाना:** यदि `.once()` का उपयोग किया गया है, तो चलाने के बाद लिस्नर को एरे से हटा दिया जाता है।

## 8. सिंटैक्स (Syntax)
[सिंटैक्स भाग B.8 के समान ही रहेगा]

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
This example shows how to instantiate an `EventEmitter`, pass arguments through events, use continuous and single-use listeners, and handle clean removal of listeners.

Create `basic-emitter.js` and run it:
```javascript
import { EventEmitter } from 'node:events';
import { log } from 'node:console';

const myEmitter = new EventEmitter();

// 1. Setup continuous listener
const onMessageReceived = (sender, text) => {
  log(`[Message] From: ${sender} | Content: "${text}"`);
};
myEmitter.on('message', onMessageReceived);

// 2. Setup single-use listener
myEmitter.once('welcome', (username) => {
  log(`Welcome to the server, ${username}!`);
});

// 3. Emit events
myEmitter.emit('welcome', 'Alice');
myEmitter.emit('welcome', 'Bob'); // Will not trigger once listener again!

myEmitter.emit('message', 'Alice', 'Hello world');
myEmitter.emit('message', 'Charlie', 'Good morning');

// 4. Remove listener and emit again
log('Removing message listener...');
myEmitter.off('message', onMessageReceived);
myEmitter.emit('message', 'Alice', 'This will not be logged.');
```

**Explanation:**
- `on('message', ...)` stays active until removed.
- `once('welcome', ...)` automatically unsubscribes itself after being called once (hence Bob's welcome is not printed).
- `off(eventName, callback)` removes the listener. Emitting `'message'` after this does nothing.

## 10. Intermediate Example
This example demonstrates custom classes extending `EventEmitter`. It simulates a database connection state manager that emits status changes and handles errors safely.

Create `db-manager.js` and run it:
```javascript
import { EventEmitter } from 'node:events';
import { log } from 'node:console';

class DatabaseConnection extends EventEmitter {
  constructor(dbName) {
    super(); // Must call super() to inherit EventEmitter properties
    this.dbName = dbName;
  }

  connect() {
    log(`Initializing connection to database: ${this.dbName}...`);
    
    // Simulate async connection
    setTimeout(() => {
      const isSuccess = Math.random() > 0.3; // 70% success rate

      if (isSuccess) {
        this.emit('connected', { host: 'localhost', port: 5432 });
      } else {
        // Emit error event
        this.emit('error', new Error(`Connection to database "${this.dbName}" failed!`));
      }
    }, 500);
  }
}

// --- Test Implementation ---
const db = new DatabaseConnection('production_db');

// Handle success
db.on('connected', (details) => {
  log(`✅ Database successfully connected at postgres://${details.host}:${details.port}`);
});

// CRITICAL: Handle error event to prevent crash
db.on('error', (err) => {
  console.error(`❌ Connection Failure Caught: ${err.message}`);
});

db.connect();
```

**Explanation:**
- `DatabaseConnection` extends `EventEmitter` and inherits all properties (like `.emit()` and `.on()`).
- Listening for the `'error'` event is mandatory. If `isSuccess` fails, the error event is caught gracefully instead of crashing the Node.js process.

## 11. Advanced Example
This advanced example demonstrates the danger of Memory Leaks with EventEmitters, showing how retaining listener references inside closures prevents garbage collection, and how to fix it.

Create `memory-leak-demo.js` and run it:
```javascript
import { EventEmitter } from 'node:events';
import { log } from 'node:console';

const centralEmitter = new EventEmitter();

// Simulate a temporary request object
class RequestTracker {
  constructor(requestId) {
    this.requestId = requestId;
    this.heavyPayload = new Array(1_000_000).fill('MEMORY_LEAK'); // Allocates large memory block

    // Bug: Listen to global emitter but never remove listener when finished
    centralEmitter.on('shutdown', () => {
      this.cleanup();
    });
  }

  cleanup() {
    log(`Cleaning up resources for request ${this.requestId}`);
  }
}

const runLeakSim = () => {
  log('Starting leak simulation...');
  
  // Create 5 temporary request trackers
  for (let i = 1; i <= 5; i++) {
    new RequestTracker(i);
  }

  // Check count of listeners on global emitter
  log(`Total 'shutdown' listeners: ${centralEmitter.listenerCount('shutdown')}`);
  log('Note: Even if RequestTracker variables go out of scope, they remain in memory!');
  log('This is because the global centralEmitter holds a reference to their callbacks.');
};

runLeakSim();
```

**Explanation:**
- Because `centralEmitter` is a long-lived object, its internal listeners array holds references to the callback methods of the `RequestTracker` instances.
- V8's Garbage Collector cannot free the memory occupied by `RequestTracker` (including the 1,000,000 element array) because they are still reachable via the global `centralEmitter` listeners registry.
- **Fix:** Inside the `RequestTracker` lifecycle, when a request completes, you must call `centralEmitter.off('shutdown', callback)` to break the reference chain and allow V8 to garbage collect the memory.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
यह बुनियादी उदाहरण दर्शाता है कि कैसे `EventEmitter` बनाया जाता है, डेटा पास किया जाता है और लिस्नर्स को हटाया जाता है।
[कोड भाग C.9 के समान ही रहेगा]

**व्याख्या:**
- `on('message', ...)` लगातार चालू रहता है जब तक हटाया न जाए।
- `once('welcome', ...)` एक बार चलने के बाद खुद को अनसब्सक्राइब कर लेता है।
- `off()` इवेंट लिस्नर को हटाता है।

## 10. मध्यम स्तर का उदाहरण
यह उदाहरण कस्टम क्लास में `EventEmitter` को इनहेरिट (inherit) करना और त्रुटियों को सुरक्षित रूप से संभालना दिखाता है।
[कोड भाग C.10 के समान ही रहेगा]

**व्याख्या:**
- `DatabaseConnection` क्लास `EventEmitter` को इनहेरिट करती है।
- `'error'` इवेंट को हैंडल करना महत्वपूर्ण है। यदि एरर हैंडलर नहीं होगा तो रैंडम फेलियर पर पूरा नोड ऐप क्रैश हो जाएगा।

## 11. उन्नत स्तर का उदाहरण
यह उदाहरण दिखाता है कि कैसे ग्लोबल इवेंट लिस्नर्स को न हटाने से मेमोरी लीक (Memory Leak) होती है और गार्बेज कलेक्टर काम नहीं कर पाता।
[कोड भाग C.11 के समान ही रहेगा]

**व्याख्या:**
- `RequestTracker` आब्जेक्ट्स के समाप्त होने के बाद भी ग्लोबल `centralEmitter` उनके फंक्शन्स का रेफरेन्स बनाए रखता है।
- इसके कारण बड़ी मात्रा में मेमोरी रैम में फंसी रह जाती है।
- **समाधान:** काम पूरा होने पर हमेशा `centralEmitter.off()` कॉल करके रेफरेन्स चेन तोड़ें।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What is the function of `emitter.once()`?
  * *Answer:* It registers a listener that triggers at most once. After the event is emitted, the listener is removed and then invoked.
* **Medium:** Are events in Node.js processed synchronously or asynchronously?
  * *Answer:* They are processed synchronously by default. When `.emit()` is called, all listener callbacks are pushed onto the Call Stack and executed sequentially.
* **Hard:** What happens if an `error` event is emitted on an EventEmitter, but there are no listeners registered for it?
  * *Answer:* Node.js throws the error to the top-level process. If there is no global `process.on('uncaughtException')` handler, Node.js prints the stack trace to stderr and terminates the process with code 1.
* **FAANG Level:** How does the `events` module prevent infinite recursions when a listener emits the same event it listens to?
  * *Answer:* If a listener emits the same event it is listening to, it can cause stack overflows. Node.js prevents index shifts during emission by copying the array of listeners before executing them, though you can still cause infinite loops if the emission occurs synchronously within the callback.
* **Scenario Based:** You see a warning: `MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 connection listeners added`. How do you resolve this?
  * *Answer:* The warning is triggered because by default, Node.js flags when more than 10 listeners are added to a single event key. If this is intentional, increase the limit using `emitter.setMaxListeners(n)`. If it is unintentional, find where you are adding listeners inside loops or repeated request cycles without removing them.

## 13. Coding Challenge
* **Easy:** Create an emitter that broadcasts a system heartbeat every second, and a listener that counts total heartbeats.
* **Medium:** Write a class `FileMonitor` that extends `EventEmitter` and emits `fileCreated` or `fileUpdated` events upon filesystem changes.
* **Hard:** Build a custom pub-sub broker that implements topics, allowing clients to subscribe to wildcards (e.g. `'user.*'`) and receive matching events.

## 14. Common Mistakes
* **Not Handling Error Events:** Crashing production applications.
```javascript
// BAD: If error is emitted, process crashes!
const engine = new EventEmitter();
engine.emit('error', new Error('Fail'));

// GOOD: Error is caught safely
const engine = new EventEmitter();
engine.on('error', (err) => console.log(err.message));
engine.emit('error', new Error('Fail'));
```

## 15. Best Practices
* **Always register error handlers:** Never write custom EventEmitters without listening for the `'error'` key.
* **Remove listeners on cleanup:** Unsubscribe from global emitters to avoid memory leaks.

## 16. Performance Tips
* **Keep Listener Arrays small:** Iterating through dozens of listeners synchronously blocks the main Call Stack.

## 17. Security Considerations
* **Unbounded Listener allocation:** If client actions dynamically register event listeners without boundaries, they can consume all system memory, causing a DoS crash.

## 18. Advantages
* **Decoupled Architecture:** Modules do not need to import each other to communicate status changes.
* **Observer Pattern Consistency:** Clean standard for reactive server design.

## 19. Disadvantages
* **Obscured Code flow:** Difficult to trace execution paths compared to standard function calls or Promises.

## 20. When to Use
* Managing web sockets, background task status queues, HTTP request log streams, and modular plugin systems.

## 21. When NOT to Use
* Simple step-by-step calculations or basic synchronous utility libraries where linear flows are clearer.

## 22. Comparison Table
| Feature / Tech | EventEmitters | Promises (Async/Await) | Callbacks |
|---|---|---|---|
| **Data flow** | One-to-many (Broadcast) | One-to-one (Response) | One-to-one |
| **Execution times** | Multiple times | Only once | Once or multiple |
| **Error Propagation** | Throws if unhandled | Catch blocks | First argument check |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
* **आसान:** `emitter.once()` का क्या कार्य है?
  * *उत्तर:* यह एक ऐसा लिस्नर पंजीकृत करता है जो केवल एक बार चलता है और उसके बाद अपने आप हट जाता है।
* **मध्यम:** क्या इवेंट्स सिंक्रोनस होते हैं या एसिंक्रोनस?
  * *उत्तर:* डिफ़ॉल्ट रूप से ये सिंक्रोनस होते हैं और कॉल स्टैक पर एक के बाद एक तुरंत चलते हैं।
* **कठिन:** यदि बिना लिस्नर के `'error'` इवेंट उत्सर्जित किया जाए तो क्या होगा?
  * *उत्तर:* नोड.जीएस एरर को थ्रो करता है और पूरी प्रक्रिया (process) को क्रैश कर देता है।
* **FAANG स्तर:** यदि एक लिस्नर उसी इवेंट को एमिट करे जिसे वह सुन रहा है तो क्या होगा?
  * *उत्तर:* यह अनंत लूप या स्टैक ओवरफ़्लो का कारण बन सकता है। नोड.जीएस निष्पादन से पहले लिस्नर एरे की कॉपी बना लेता है ताकि इंडेक्स शिफ्ट न हो।
* **परिदृश्य आधारित:** `MaxListenersExceededWarning` चेतावनी का क्या अर्थ है और इसे कैसे हल करें?
  * *उत्तर:* यह चेतावनी तब आती है जब एक ही इवेंट पर 10 से अधिक लिस्नर्स जुड़ जाते हैं। इसे `emitter.setMaxListeners(n)` से बढ़ाया जा सकता है, या लूप में लगे अतिरिक्त लिस्नर्स को हटाया जा सकता है।

## 13. कोडिंग चुनौती (Coding Challenge)
- हार्टबीट एमिटर और पब-सब ब्रोकर की चुनौतियों का विवरण हिंदी में दिया गया है।

## 14. सामान्य गलतियाँ (Common Mistakes)
- एरर इवेंट्स को हैंडल न करना: बिना लिस्नर के `'error'` एमिट करने से सर्वर बंद हो जाता है।

## 15. सर्वोत्तम अभ्यास (Best Practices)
- हमेशा एरर हैंडलर जोड़ें और अनुपयोगी होने पर लिस्नर्स को हटाना (off) न भूलें।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
- लिस्नर्स की संख्या सीमित रखें क्योंकि अधिक लिस्नर्स मुख्य थ्रेड को ब्लॉक कर सकते हैं।

## 17. सुरक्षा विचार (Security Considerations)
- यूजर्स के अनुरोधों पर डायनामिक लिस्नर्स न बनाएं अन्यथा वे मेमोरी भर सकते हैं (DoS)।

## 18. लाभ (Advantages)
- मॉड्यूल के बीच सीधा संपर्क हटाकर कोड को साफ रखता है।

## 19. कमियां (Disadvantages)
- कोड के प्रवाह को समझना और डिबग करना थोड़ा कठिन हो जाता है।

## 20. कब उपयोग करें (When to Use)
- सॉकेट्स, लॉग स्ट्रीमिंग और माइक्रोसर्विसेज के आपसी संदेशों में।

## 21. कब उपयोग न करें (When NOT to Use)
- सामान्य रेखीय (linear) गणितीय गणनाओं में।

## 22. तुलना तालिका (Comparison Table)
[तुलना विवरण अंग्रेजी भाग D.22 के समान है]

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1:** How do I check all registered event names on an emitter?
  * *Answer:* Use `emitter.eventNames()`.
* **FAQ 2:** Can I prepend a listener to execute before others?
  * *Answer:* Yes, use `emitter.prependListener(eventName, callback)`.

## 24. Summary
EventEmitters decouple communication inside Node.js. Listeners run synchronously on the call stack. Proper cleanups via `.off()` and handling the `'error'` event prevent memory leaks and crashes.

## 25. Revision Notes
* EventEmitters are synchronous by default.
* Unhandled `'error'` events crash the process immediately.
* Maximum default listener warning threshold is 10.
* Use `.off()` or `.removeListener()` to free references.

## 26. Cheat Sheet
```javascript
// Base EventEmitter template
import { EventEmitter } from 'events';
const tracker = new EventEmitter();
tracker.on('error', (err) => console.error(err));
tracker.on('event', () => console.log('Emitted'));
tracker.emit('event');
```

## 27. Mind Map
```
                  [EventEmitter]
                        │
         ┌──────────────┼──────────────┐
         ▼              ▼              ▼
   [Subscription]   [Emission]     [Cleanup]
    (on / once)       (emit)      (off / once)
```

## 28. Practice Assignment
Build an event-driven system monitor that tracks CPU changes, emitting custom events if resource usage exceeds 80%, with proper logging and alert listeners.

## 29. Interview Notes
Ensure you highlight that events are synchronous by default. Explain the memory leak scenario if you register a listener on a global event from a temporary object.

## 30. Resources
* [Node.js Events API Guide](https://nodejs.org/api/events.html)
* [Observer Pattern in JS](https://refactoring.guru/design-patterns/observer)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **प्रश्न 1:** मैं एमिटर पर सभी पंजीकृत इवेंट नामों की जांच कैसे करूँ?
  * *उत्तर:* `emitter.eventNames()` का उपयोग करें।
* **प्रश्न 2:** क्या मैं किसी लिस्नर को दूसरों से पहले चलाने के लिए सेट कर सकता हूँ?
  * *उत्तर:* हाँ, `emitter.prependListener(eventName, callback)` का उपयोग करें।

## 24. सारांश (Summary)
इवेंट एमिटर्स मॉड्यूल को स्वतंत्र रूप से संवाद करने की अनुमति देते हैं। सुरक्षा के लिए हमेशा एरर हैंडलिंग सुनिश्चित करें और मेमोरी लीक से बचें।

## 25. रिवीजन नोट्स (Revision Notes)
* इवेंट लिस्नर्स डिफ़ॉल्ट रूप से सिंक्रोनस चलते हैं।
* बिना लिस्नर वाली त्रुटियां सर्वर क्रैश कर देती हैं।
* 10 से अधिक लिस्नर्स होने पर चेतावनी मिलती है।

## 26. चीट शीट (Cheat Sheet)
[चीट शीट अंग्रेजी भाग E.26 के समान है]

## 27. माइंड मैप (Mind Map)
[आरेख अंग्रेजी भाग E.27 के समान है]

## 28. अभ्यास असाइनमेंट (Practice Assignment)
एक इवेंट-संचालित सिस्टम मॉनिटर बनाएं जो सीपीयू लोड बढ़ने पर कस्टम अलर्ट जारी करे।

## 29. इंटरव्यू नोट्स (Interview Notes)
हमेशा याद रखें कि इवेंट्स सिंक्रोनस होते हैं। साक्षात्कार में यह बहुत पूछा जाता है।

## 30. संसाधन (Resources)
* [Node.js इवेंट्स आधिकारिक प्रलेखन](https://nodejs.org/api/events.html)

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
Practice writing custom inheritance classes from EventEmitter on the fly, explaining constructor super chains.

## 32. Common Bugs & Debugging
Do not forget to pass the exact callback reference to `.off()`. Passing an anonymous function or a duplicate reference will silently fail to remove the listener.

## 33. Performance Notes
Avoid heavy computation inside listener loops. Offload complex parsing to microtask queues inside callbacks if needed.

## 34. Production Use Cases
Notification brokers or chat system gateways use local EventEmitter instances to decouple incoming client socket events from internal database updates.

## 35. Knowledge Check Quiz
1. **Question 1 (MCQ):** What is the default limit of listeners that can be added to a single event before Node.js issues a memory leak warning?
   * A) 5
   * B) 10
   * C) 20
   * D) Unlimited
   * *Answer: B* - 10 listeners is the default warning threshold.
2. **True/False:** `EventEmitter` callbacks run asynchronously in the microtask queue.
   * *Answer: False* - They run synchronously on the call stack during the emit call.

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
कस्टम क्लास इनहेरिटेंस के कोड को अच्छी तरह से दोहराएं, खासकर कंस्ट्रक्टर में `super()` के उपयोग को।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
लिस्नर हटाते समय हमेशा सही कॉलबैक रेफरेन्स का उपयोग करें। अनॉनिमस (anonymous) फ़ंक्शंस को हटाने की कोशिश विफल हो जाएगी।

## 33. प्रदर्शन नोट्स (Performance Notes)
लिस्नर्स के भीतर भारी प्रोसेसिंग न रखें, अन्यथा कॉल स्टैक खाली नहीं होगा।

## 34. प्रोडक्शन उपयोग के मामले (Production Use Cases)
चैट एप्लिकेशन्स और नोटिफिकेशन ब्रोकर local इवेंट एमिटर्स का उपयोग संदेशों को रूट करने के लिए करते हैं।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
1. **प्रश्न 1 (MCQ):** चेतावनी मिलने से पहले एक ही इवेंट पर अधिकतम कितने लिस्नर्स जोड़े जा सकते हैं?
   * A) 5
   * B) 10
   * C) 20
   * D) असीमित
   * *उत्तर: B* - 10 लिस्नर्स डिफ़ॉल्ट सीमा है।
2. **सही/गलत:** `EventEmitter` कॉलबैक माइक्रोटास्क कतार में एसिंक्रोनस रूप से चलते हैं।
   * *उत्तर: गलत*

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Previous Topic](06-buffers.md)**
* **→ [Next Topic](08-async-programming.md)**
