# 🔴 Topic 35: Design Patterns | विषय 35: डिजाइन पैटर्न (Design Patterns)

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
| **Topic Number** | 35 |
| **Difficulty** | 🔴 Expert |
| **Prerequisites** | Topic 03 (Modules), Topic 06 (Events), Topic 07 (Async Programming) |
| **Required Knowledge**| Object-Oriented JS, Higher-Order Functions, EventEmitters, Callbacks |
| **Estimated Reading Time** | 25 Minutes |
| **Estimated Practice Time**| 60 Minutes |
| **Total Completion Time**  | 1.4 Hours |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `Design Patterns`, `Singleton`, `Factory`, `Observer`, `Middleware`, `Dependency Injection`, `Strategy` |
| **Aliases** | `Node.js Design Patterns`, `Software Patterns`, `Singleton in Node` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Recognize and apply classical software design patterns (Singleton, Factory, Observer) adapted to Node.js runtime environment.
* **Objective 2:** Build decoupled, testable systems utilizing Dependency Injection and the Strategy pattern.
* **Objective 3:** Implement extensible pipelines using the Middleware and Chain of Responsibility patterns.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Structuring thread-safe shared database connection modules natively using ES Module caching.
* Implementing Dependency Injection containers for isolated unit testing.
* Crafting custom HTTP-style asynchronous middleware processing queues.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[Docker & Deployment](34-docker-deployment.md)` ➔ **Current Topic: Design Patterns** ➔ `[Home](../README.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**Software Design Patterns and Architectural Best Practices in Node.js**

## 2. Introduction
Design patterns are reusable, conceptual templates designed to solve recurring software design problems. They are not direct code snippets that can be copy-pasted; rather, they serve as structured blueprints showing how to organize classes, objects, and functions to create robust, flexible, and testable codebases.

In Node.js, design patterns are influenced by JavaScript's dynamic typing, first-class functions, closures, and the single-threaded Event Loop. These features allow developers to implement classical patterns (like Singleton and Factory) with less boilerplate compared to traditional, strictly typed languages like Java or C#.

## 3. Why this Topic Exists
As Node.js backend codebases grow, a lack of clear architectural design leads to "spaghetti code"—where modules are tightly coupled, database logic is mixed with route handlers, and dependencies are hardcoded. This makes writing unit tests difficult, slows down development, and leads to runtime bugs.

Understanding Node.js design patterns helps developers create clear boundaries between system components. For instance, **Dependency Injection** decouples service execution from resource allocation, making testing simple. The **Observer** pattern enables event-driven communication without tight coupling. The **Middleware** pattern allows developers to build pluggable request processing pipelines.

## 4. Real World Example
Imagine a home construction site:
* Building a house without architectural blueprints leads to chaos—installing pipes through walls randomly, putting outlets where they block doors, and creating unstable structures.
* Blueprints are the **Design Patterns** of architecture. They define standard templates: plumbing follows a flow loop, doors use a hinge pattern, and structures follow load-bearing rules. The builder adapts these templates to construct houses of different styles, ensuring safety and ease of maintenance.

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**Node.js में सॉफ्टवेयर डिजाइन पैटर्न और वास्तुकला (Software Design Patterns)**

## 2. परिचय
डिजाइन पैटर्न (Design Patterns) सॉफ्टवेयर विकास के दौरान बार-बार सामने आने वाली समस्याओं को हल करने के लिए उपयोग किए जाने वाले ब्लूप्रिंट होते हैं। ये सीधे कॉपी-पेस्ट किए जाने वाले कोड ब्लॉक नहीं हैं, बल्कि यह एक मार्गदर्शिका है जो बताती है कि लचीला और परीक्षण योग्य कोड बनाने के लिए क्लास, ऑब्जेक्ट्स और फ़ंक्शंस को कैसे व्यवस्थित किया जाए।

Node.js में, जावास्क्रिप्ट के गतिशील व्यवहार (dynamic typing) और फर्स्ट-क्लास फ़ंक्शंस के कारण क्लासिकल डिज़ाइन पैटर्न को पारंपरिक भारी ऑब्जेक्ट-ओरिएंटेड भाषाओं (जैसे Java या C#) की तुलना में बहुत आसानी से और कम कोड में लागू किया जा सकता है।

## 3. यह विषय क्यों मौजूद है
जैसे-जैसे बैकएंड कोडबेस बढ़ता है, एक स्पष्ट वास्तुकला (architecture) के अभाव में कोड आपस में उलझ जाता है (spaghetti code)। ऐसे में डेटाबेस लॉजिक रूट हैंडलर के साथ मिश्रित हो जाता है, जिससे यूनिट टेस्ट लिखना असंभव हो जाता है और रनटाइम बग्स बढ़ जाते हैं।

डिजाइन पैटर्न का ज्ञान सिस्टम घटकों के बीच स्पष्ट सीमाएं बनाने में मदद करता है। उदाहरण के लिए, **डिपेंडेंसी इंजेक्शन (Dependency Injection)** घटक के निष्पादन को उसके संसाधनों से अलग करता है। **ऑब्जर्वर (Observer)** पैटर्न इवेंट-ड्रिवन संचार को सक्षम बनाता है। **मिडलवेयर (Middleware)** पैटर्न प्रसंस्करण पाइपलाइनों (processing pipelines) का निर्माण आसान बनाता है।

## 4. वास्तविक जीवन का उदाहरण
एक घर के निर्माण की कल्पना करें:
* यदि कोई बिल्डर बिना किसी ब्लू-प्रिंट के सीधे घर बनाना शुरू कर दे, तो पाइपलाइनों और बिजली के तारों का आपस में उलझना तय है, और घर असुरक्षित हो जाएगा।
* आर्किटेक्चरल ब्लू-प्रिंट वास्तव में **डिजाइन पैटर्न** की तरह काम करते हैं। वे तय करते हैं कि प्लंबिंग के लिए किस पाइप लूप का उपयोग करना है, और बिजली के तार कैसे बिछाने हैं। बिल्डर इन्हीं ब्लूप्रिंट्स को अपनाकर सुरक्षित घर बनाता है।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This diagram contrasts the Singleton Pattern (cached module instantiation) with the Dependency Injection Pattern (external dependency mapping):

```
1. Module Singleton Pattern (Native ES Module Caching)
+───────────────────────+          +────────────────────────+
|   Client Module A     |          |    Client Module B     |
|   import db from 'db' |          |   import db from 'db'  |
+───────────┬───────────+          +───────────┬────────────+
            │                                  │
            │  Loads cached exports            │ Loads cached exports
            └──────────────────┬───────────────┘
                               ▼
            +──────────────────────────────────+
            |      Module Registry Cache       |
            |      [ Singleton instance ]      |
            |   (Ensures single connection)    |
            +──────────────────────────────────+

2. Dependency Injection Pattern (Decoupled Architecture)
+───────────────────────────────────────────────────────────+
|               Dependency Injection Container              |
|  - Instantiates DatabaseInstance                          |
|  - Passes DatabaseInstance into UserService constructor   |
+──────────────────────────────┬────────────────────────────+
                               ▼
+───────────────────────────────────────────────────────────+
|                    UserService Module                     |
|  - constructor(database) { this.db = database }           |
|  - Does not know database configuration or details        |
+───────────────────────────────────────────────────────────+
```

## 6. Internal Working
1. **ESM Module Cache:** When Node.js loads a file via `import`, it reads and compiles the code once. The output configuration is cached in the internal module map. Subsequent import statements return the cached reference, creating a native **Singleton** pattern.
2. **Dependency Injection (DI):** Instead of a service importing and instantiating its database pool internally, the database instance is passed (injected) to the service constructor externally. This isolates the service, allowing developers to inject a mocked database instance during unit tests, ensuring tests run fast and without side effects.
3. **Strategy Pattern Execution:** Defines a family of algorithms, encapsulates each one, and makes them interchangeable. At runtime, the hosting class accepts a strategy object and executes its interface, allowing behaviors to switch dynamically.
4. **Observer and Event Emitter:** Built using `node:events`. The publisher maintains a list of listeners (observers) and notifies them by emitting events.

## 7. Step-by-Step Flow
1. **Application boots** and initializes database connections.
2. **Dependency Injection container** maps connections to service classes.
3. **Factory methods** construct instances dynamically based on config files.
4. **Request arrives**, entering the Middleware chain.
5. **Middleware functions** execute sequentially, validating sessions.
6. **Controller executes** business logic using the Strategy pattern to select the output format (JSON or XML).
7. **Observer triggers** event logging asynchronously.

## 8. Syntax
Constructor Injection and Strategy patterns:

```javascript
// Dependency Injection (Constructor Injection)
class UserService {
  constructor(databaseConnection) {
    this.db = databaseConnection; // Injected dependency
  }
}

// Strategy Pattern Signature
class Context {
  setStrategy(strategy) {
    this.strategy = strategy;
  }
  execute(data) {
    return this.strategy.process(data);
  }
}
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
सिंगलटन (Singleton) मॉड्यूल कैशिंग और डिपेंडेंसी इंजेक्शन (Dependency Injection) के अलग-अलग फ्लोचार्ट्स ऊपर अंग्रेजी अनुभाग (Section 5) में प्रदर्शित हैं।

## 6. आंतरिक कार्यप्रणाली (Internal Working)
1. **ESM मॉड्यूल कैश:** जब Node.js किसी फ़ाइल को आयात (import) करता है, तो यह उसे केवल एक बार निष्पादित करता है और निर्यात (exports) को कैश में सहेज लेता है। बाद के सभी आयात इसी कैश किए गए मान को प्राप्त करते हैं, जो वास्तव में एक नेटिव **सिंगलटन** है।
2. **डिपेंडेंसी इंजेक्शन (DI):** सर्विस के अंदर डेटाबेस कनेक्शन को सीधे इम्पोर्ट करने के बजाय, डेटाबेस ऑब्जेक्ट को क्लास के कंस्ट्रक्टर में पास किया जाता है। इससे परीक्षण (testing) के दौरान असली डेटाबेस की जगह 'मॉक' (mock) डेटाबेस भेजना बहुत आसान हो जाता है।
3. **स्ट्रेटेजी पैटर्न (Strategy Pattern):** यह कई एल्गोरिदम को परिभाषित करता है और उन्हें रनटाइम पर बदलने की अनुमति देता है।
4. **ऑब्जर्वर (Observer):** `node:events` पर आधारित इवेंट-ड्रिवन प्रणाली है।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. ऐप बूट होता है और डेटाबेस कनेक्शन स्थापित करता है।
2. DI कंटेनर डेटाबेस कनेक्शन को सर्विस क्लास में इंजेक्ट करता है।
3. फैक्ट्री (Factory) आवश्यकतानुसार नए ऑब्जेक्ट्स का निर्माण करती है।
4. आने वाले अनुरोध मिडलवेयर पाइपलाइन से गुज़रते हैं।
5. स्ट्रेटेजी पैटर्न रनटाइम पर आउटपुट प्रारूप तय करता है।
6. इवेंट्स उत्सर्जित होने पर ऑब्जर्वर लॉग्स को रिकॉर्ड करते हैं।

## 8. सिंटैक्स (Syntax)
कंस्ट्रक्टर इंजेक्शन और स्ट्रेटेजी पैटर्न के सिंटैक्स विवरण ऊपर अंग्रेजी अनुभाग (Section 8) में दिए गए हैं।

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
Demonstrating how Node.js's ES module caching mechanism naturally implements the Singleton pattern:

```javascript
// -- dbConnection.js (Simulated Database Module) --
class DatabaseConnection {
  constructor() {
    this.connectionId = Math.round(Math.random() * 100000);
    console.log(`[Database] Connection established. ID: ${this.connectionId}`);
  }

  query(sql) {
    console.log(`Executing SQL on ${this.connectionId}: ${sql}`);
  }
}

// Instantiate and export the instance directly
const dbInstance = new DatabaseConnection();
export default dbInstance;
```

```javascript
// -- app.js (Consumer Module) --
import db1 from './dbConnection.js';
import db2 from './dbConnection.js';

function runSingletonVerification() {
  console.log('--- Singleton Verification ---');
  console.log(`db1 ID: ${db1.connectionId}`);
  console.log(`db2 ID: ${db2.connectionId}`);
  
  // Verify both references point to the exact same memory instance
  const isIdentical = (db1 === db2);
  console.log(`Are both instances identical in memory? ${isIdentical ? 'YES' : 'NO'}`);
  
  db1.query('SELECT * FROM users');
}

runSingletonVerification();
```

### Explanation of the Basic Example:
1. In `dbConnection.js`, we export an instantiated object (`new DatabaseConnection()`) instead of the class itself.
2. In `app.js`, we import this connection twice (`db1` and `db2`).
3. Due to Node.js's ES module caching, the constructor is executed only once. Both imports receive the exact same reference, verifying the Singleton pattern natively.

## 10. Intermediate Example
Implementing the Dependency Injection (DI) and Factory patterns to make code decoupled and testable:

```javascript
// Dependency Interfaces (Simulated Payment Gateways)
class StripePaymentGateway {
  charge(amount) {
    console.log(`[Stripe] Charging credit card for $${amount}`);
    return { success: true, txnId: 'str_102948' };
  }
}

class PayPalPaymentGateway {
  charge(amount) {
    console.log(`[PayPal] Redirecting user and charging $${amount}`);
    return { success: true, txnId: 'py_902847' };
  }
}

// Factory Pattern: Dynamically instantiates the correct dependency
class PaymentGatewayFactory {
  static create(type) {
    if (type === 'stripe') return new StripePaymentGateway();
    if (type === 'paypal') return new PayPalPaymentGateway();
    throw new Error(`Unsupported gateway type: ${type}`);
  }
}

// Dependency Injection: Receives gateway dependency externally
class OrderProcessor {
  constructor(paymentGateway) {
    this.gateway = paymentGateway; // Injected dependency
  }

  processOrder(orderId, amount) {
    console.log(`Processing Order: ${orderId}...`);
    const transaction = this.gateway.charge(amount);
    return {
      orderId,
      status: transaction.success ? 'Paid' : 'Failed',
      transactionId: transaction.txnId
    };
  }
}

// Execution flow
function runPaymentPipeline() {
  // 1. Factory creates the gateway instance
  const gateway = PaymentGatewayFactory.create('stripe');
  
  // 2. Injected into the OrderProcessor (Dependency Injection)
  const processor = new OrderProcessor(gateway);
  
  const result = processor.processOrder('ord_8892', 150.00);
  console.log('Result:', result);

  // Mocking tests becomes trivial
  const mockGateway = {
    charge: (amt) => ({ success: true, txnId: 'mock_test_123' })
  };
  const testProcessor = new OrderProcessor(mockGateway);
  console.log('Test Mock Run:', testProcessor.processOrder('test_1', 10.0));
}

runPaymentPipeline();
```

### Explanation of the Intermediate Example:
1. `StripePaymentGateway` and `PayPalPaymentGateway` conform to a common interface structure (exposing a `.charge()` method).
2. `PaymentGatewayFactory` abstracts instantiation logic, returning the requested gateway dynamically.
3. `OrderProcessor` does not hardcode its gateway type. Instead, it accepts the gateway as a constructor argument. This decouples the class, making it easy to swap gateways at runtime or inject a mock object for isolated unit testing.

## 11. Advanced Example
Combining the Strategy and Middleware patterns to build an extensible request processing pipeline:

```javascript
// Middleware Pattern: Processes data in pipeline steps
class Pipeline {
  constructor() {
    this.middlewares = [];
  }

  use(fn) {
    this.middlewares.push(fn);
  }

  async run(context) {
    let index = 0;
    
    const next = async () => {
      if (index < this.middlewares.length) {
        const middleware = this.middlewares[index++];
        await middleware(context, next);
      }
    };
    
    await next();
  }
}

// Strategy Pattern: Defines interchangeable formatting behaviors
const jsonFormatterStrategy = {
  format: (data) => JSON.stringify({ status: 'Processed', output: data })
};

const xmlFormatterStrategy = {
  format: (data) => `<response><status>Processed</status><output>${data}</output></response>`
};

class ResponseContext {
  constructor(data, formatterStrategy) {
    this.data = data;
    this.formatter = formatterStrategy;
    this.payload = null;
  }

  serialize() {
    this.payload = this.formatter.format(this.data);
  }
}

// Execution and verification
async function executeAdvancedPipeline() {
  const pipeline = new Pipeline();

  // Middleware 1: Logging request metadata
  pipeline.use(async (ctx, next) => {
    console.log('[Middleware 1] Request logging initiated.');
    ctx.data = ctx.data.trim(); // Sanitize data
    await next();
    console.log('[Middleware 1] Response output generated.');
  });

  // Middleware 2: Authentication simulation
  pipeline.use(async (ctx, next) => {
    console.log('[Middleware 2] Checking session permissions...');
    ctx.authenticated = true;
    await next();
  });

  // Init context with raw input and a JSON Strategy
  const context = new ResponseContext('   user_payload_data_string   ', jsonFormatterStrategy);

  // Run the pipeline
  await pipeline.run(context);

  // Apply Strategy serialization
  context.serialize();
  console.log('JSON Strategy Output:', context.payload);

  // Dynamically swap strategy at runtime to XML
  context.formatter = xmlFormatterStrategy;
  context.serialize();
  console.log('XML Strategy Output:', context.payload);
}

await executeAdvancedPipeline();
```

### Explanation of the Advanced Example:
1. `Pipeline` implements the **Middleware** pattern (similar to Express). Middleware functions run sequentially using a recursive `next()` callback, letting developers inject pre-processing and post-processing logic easily.
2. `jsonFormatterStrategy` and `xmlFormatterStrategy` represent interchangeable algorithms under the **Strategy** pattern.
3. `ResponseContext` holds state. By switching the active strategy at runtime, we alter how the output is formatted without modifying the pipeline execution code.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
बुनियादी उदाहरण (Section 9 का कोड) दिखाता है कि कैसे Node.js का ES मॉड्यूल कैशिंग सिस्टम स्वाभाविक रूप से सिंगलटन पैटर्न को लागू करता है:
* `dbConnection.js` सीधे क्लास का ऑब्जेक्ट निर्यात करता है।
* `app.js` में जब इसे दो बार आयात किया जाता है, तो दोनों वेरिएबल एक ही ऑब्जेक्ट की ओर इशारा करते हैं, यह पुष्टि करते हुए कि ऑब्जेक्ट मेमोरी में दोबारा नहीं बनाया गया है।

## 10. मध्यम स्तर का उदाहरण
मध्यम स्तर का उदाहरण (Section 10 का कोड) डिपेंडेंसी इंजेक्शन (DI) और फैक्ट्री (Factory) पैटर्न का संयोजन है:
* **फैक्ट्री पैटर्न:** `PaymentGatewayFactory` गतिशील रूप से पेमेंट गेटवे चुनता है।
* **कंस्ट्रक्टर इंजेक्शन:** `OrderProcessor` भुगतान गेटवे को बाहरी रूप से प्राप्त करता है। यह कोडिंग शैली वास्तविक डेटाबेस और बाहरी सेवाओं के बिना यूनिट टेस्ट लिखना सरल बनाती है।

## 11. उन्नत स्तर का उदाहरण
उन्नत स्तर का उदाहरण (Section 11 का कोड) मिडलवेयर (Middleware) और स्ट्रेटेजी (Strategy) पैटर्न का उपयोग करता है:
* **मिडलवेयर पाइपलाइन:** यह `next()` कॉलबैक का उपयोग करके क्रमिक रूप से कार्यों को निष्पादित करता है (जैसे लॉगिंग, प्रमाणीकरण)।
* **स्ट्रेटेजी पैटर्न:** यह क्लाइंट की आवश्यकता के अनुसार रनटाइम पर रिस्पॉन्स फॉर्मेट (JSON या XML) को स्विच करने की सुविधा प्रदान करता है।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What is the Singleton pattern, and how does Node.js implement it natively?
  * **Answer:** The Singleton pattern restricts a class from creating more than one instance, sharing that single instance globally. Node.js implements this natively through its module caching mechanism: when you export an instantiated object from an ES module, Node.js caches the export and returns the same instance on all subsequent imports.
* **Medium:** How does Dependency Injection improve unit testing?
  * **Answer:** Dependency Injection separates a class's execution logic from its dependency creation. By passing dependencies (like database connections or HTTP clients) to the constructor externally, you can easily inject mocked dependencies during tests, isolating the class and avoiding actual database queries or network requests.
* **Hard:** Explain the Middleware pattern in Node.js. How does the recursive `next()` function control execution flow?
  * **Answer:** The Middleware pattern executes a queue of asynchronous functions sequentially. Each middleware receives a `next` callback. When called, `next()` returns a promise that resolves when the subsequent middleware finishes. This creates an onion-like execution flow, allowing code to run both before and after the downstream handlers execute.
* **FAANG Level:** How would you design a Dependency Injection container in Node.js that manages circular dependencies between services during startup?
  * **Answer:** A DI container can resolve circular dependencies using two main approaches. First, enforce **Property Injection** (or Setter Injection) instead of Constructor Injection, instantiating classes first and then injecting references. Second, use **JS Proxies** to delay dependency resolution, loading the actual dependency object only when a property is accessed at runtime.
* **Scenario Based:** You are using the Observer pattern with a global EventEmitter. Over time, the server crashes with a memory leak. What happened, and how do you prevent this?
  * **Answer:** This is a classic listener memory leak. Every time a module registers an observer using `.on()`, the EventEmitter adds a reference to that module's scope. If the module is discarded but the listener is never removed, the Garbage Collector cannot clean it up. To prevent this, always call `.off()` or `.removeListener()` when the observer scope is destroyed, or use `.once()` for one-time events.

## 13. Coding Challenge
* **Easy:** Create a simple Singleton Logger class that keeps track of the total number of log entries written.
* **Medium:** Write a class that implements the Factory pattern to create different notification senders (Email, SMS) based on user configurations.
* **Hard:** Implement a simple asynchronous Middleware runner class from scratch, supporting both success and error propagation flows.

## 14. Common Mistakes
* **Over-engineering Simple Tasks:** Applying complex design patterns (like Abstract Factories) to small scripts, adding unnecessary abstraction layers and making code hard to read.
* **Mutating Singleton States:** Modifying shared properties on a singleton instance from one module, causing unexpected side effects in other modules that import the same instance.
* **Leaking Event Listeners:** Forgetting to clear registered event listeners on long-lived objects.

## 15. Best Practices
* **Design for Testability:** Always inject database or network connections externally instead of hardcoding imports inside classes.
* **Prefer Composition over Inheritance:** Build complex behaviors by combining modular strategy objects instead of creating deep class inheritance trees.
* **Keep Code DRY (Don't Repeat Yourself):** Extract repetitive request processing steps into clean middleware functions.

## 16. Performance Tips
* Avoid deep middleware chains (e.g. 50+ steps) as they add stack frames and slightly increase callback latency.
* Cache factory instantiations if creating new object instances frequently causes CPU churn.

## 17. Security Considerations
* **Untrusted Injection:** Avoid dynamically loading modules based on user inputs (e.g. `import(req.body.strategyPath)`), as this allows attackers to execute arbitrary code.
* **Singleton State Pollutions:** Secure shared singletons from modifications using `Object.freeze()`.

## 18. Advantages
* High code maintainability and modular structure.
* Easy unit testing using mocked dependencies.
* Clear separation of concerns (SOLID principles).

## 19. Disadvantages
* Added initial setup complexity and abstraction.
* Steeper learning curve for developers unfamiliar with architectural patterns.
* Over-engineering can make simple codebases difficult to navigate.

## 20. When to Use
* Large, enterprise-grade backend systems.
* Complex applications requiring automated test suites and high maintainability.

## 21. When NOT to Use
* Small, single-use CLI scripts or prototype setups where speed is prioritized over architecture.

## 22. Comparison Table
| Pattern | Primary Use Case | Node.js Implementation | Decoupling Level |
|---|---|---|---|
| **Singleton** | Share a single resource state globally | Module export caching | Low (shared state dependency) |
| **Factory** | Abstract object instantiation logic | Static creator classes | Medium (decouples constructor logic) |
| **Dependency Injection** | Improve testability and isolate modules | Constructor parameter passing | High (removes direct class imports) |
| **Strategy** | Switch algorithms at runtime | Interchangeable strategy objects | High (isolates algorithm code) |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
विस्तृत प्रश्न और उत्तर ऊपर अंग्रेजी अनुभाग (Section 12) में शामिल किए गए हैं। मुख्य निष्कर्ष:
* **सिंगलटन और Node.js:** Node.js अपने ES मॉड्यूल कैशिंग के माध्यम से स्वाभाविक रूप से सिंगलटन लागू करता है।
* **इवेंट लिस्नर मेमोरी लीक:** ऑब्जर्वर पैटर्न में समय पर लिस्नर्स को `.off()` या `.removeListener()` से न हटाने पर मेमोरी लीक हो जाता है।

## 13. कोडिंग चुनौती (Coding Challenge)
* **आसान:** लिखे गए लॉग्स की संख्या ट्रैक करने वाला एक सिंगलटन लॉगर बनाएं।
* **मध्यम:** यूजर कॉन्फ़िगरेशन के आधार पर ईमेल या एसएमएस सेंडर बनाने वाली फैक्ट्री क्लास लिखें।
* **कठिन:** कस्टम एसिंक्रोनस मिडलवेयर रनर क्लास डिज़ाइन करें।

## 14. सामान्य गलतियाँ (Common Mistakes)
* **अति-अभियांत्रिकी (Over-engineering):** छोटे और सरल कोड में जटिल पैटर्न लागू करना जिससे पठनीयता कम हो जाती है।
* **सिंगलटन पोल्यूशन (Pollution):** वैश्विक सिंगलटन के स्टेट को कई जगह से संशोधित करना जिससे अप्रत्याशित व्यवहार (bugs) उत्पन्न होते हैं।

## 15. सर्वोत्तम अभ्यास (Best Practices)
* परीक्षण योग्यता में सुधार के लिए हमेशा डिपेंडेंसी इंजेक्शन का उपयोग करें।
* क्लास इनहेरिटेंस (inheritance) के स्थान पर संरचना (composition) और स्ट्रेटेजी पैटर्न को प्राथमिकता दें।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
* बहुत लंबी मिडलवेयर श्रृंखलाओं (chains) से बचें क्योंकि वे निष्पादन समय को थोड़ा बढ़ा सकती हैं।

## 17. सुरक्षा विचार (Security Considerations)
* उपयोगकर्ता के इनपुट के आधार पर रनटाइम पर फाइलों को सीधे इंपोर्ट (dynamic import) न करें, क्योंकि यह मनमाना कोड निष्पादन (Remote Code Execution) हमले का कारण बन सकता है।

## 18. लाभ (Advantages)
* कोड व्यवस्थित और आसानी से विस्तार करने योग्य (extensible) हो जाता है।
* बिना किसी समस्या के मजबूत स्वचालित परीक्षण (unit tests) लिखना।

## 19. कमियां (Disadvantages)
* कोड में अतिरिक्त परतें और जटिलता आ जाती है।

## 20. कब उपयोग करें (When to Use)
* बड़े एंटरप्राइज-ग्रेड एप्लिकेशन्स और टीम प्रोजेक्ट्स में।

## 21. कब उपयोग न करें (When NOT to Use)
* एक बार उपयोग होने वाले छोटे स्क्रिप्ट्स और प्रोटोटाइप में।

## 22. तुलना तालिका (Comparison Table)
तुलना तालिका विवरण ऊपर अंग्रेजी अनुभाग (Section 22) में दिया गया है।

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1:** Can a class be both a Singleton and a Factory?
  * **Answer:** Yes, a factory helper class is often implemented as a Singleton instance to manage creation states centrally.
* **FAQ 2:** Does Node.js have a built-in Dependency Injection container?
  * **Answer:** No. Node.js relies on standard JavaScript parameters or third-party containers (like Awilix or InversifyJS).

## 24. Summary
Design patterns provide structured templates for solving common backend architecture issues. Leveraging patterns like Singleton, Factory, Dependency Injection, Strategy, and Middleware ensures Node.js codebases are clean, secure, and testable.

## 25. Revision Notes
* **Singleton:** Export instance directly to leverage Node's module cache.
* **DI:** Inject dependencies through constructors to keep code testable.
* **Observer:** Always clean up event listeners to prevent memory leaks.

## 26. Cheat Sheet
```javascript
// Quick Dependency Injection Template
export class Service {
  constructor(db) { this.db = db; }
}
// Usage: const service = new Service(databaseInstance);
```

## 27. Mind Map
```
                Design Patterns
                       │
       ┌───────────────┼───────────────┐
       ▼               ▼               ▼
   Creational     Behavioral      Structural
  - Singleton     - Strategy     - Middleware
  - Factory       - Observer     - DI Proxy
```

## 28. Practice Assignment
Build an Express API router utilizing the Strategy pattern to select the database store (PostgreSQL or Memory Array) dynamically based on environment variables. Inject the store dependency into the router controller.

## 29. Interview Notes
Highlight:
* That Node's module registry ensures files are parsed only once.
* Decoupling using DI is essential for enterprise testing strategies.

## 30. Resources
* [Gang of Four Design Patterns Book](https://en.wikipedia.org/wiki/Design_Patterns)
* [Node.js Design Patterns book by Mario Casciaro](https://www.nodejsdesignpatterns.com)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **FAQ 1:** क्या Node.js में इन-बिल्ट DI कंटेनर है?
  * **उत्तर:** नहीं, नोड पैरामीटर पासिंग का उपयोग करता है या इसके लिए `Awilix` जैसी बाहरी लाइब्रेरी का उपयोग किया जाता है।

## 24. सारांश (Summary)
डिजाइन पैटर्न डेवलपर को मजबूत बैकएंड बनाने के लिए सिद्ध मार्ग प्रदान करते हैं। सिंगलटन, डीआई और स्ट्रेटेजी का उपयोग कोड को बनाए रखने योग्य बनाता है।

## 25. रिवीजन नोट्स (Revision Notes)
* **डीआई:** हमेशा कंस्ट्रक्टर के ज़रिए वेरिएबल्स पास करें।
* **क्लीनअप:** लिस्नर्स को डी-रजिस्टर करना न भूलें।

## 26. चीट शीट (Cheat Sheet)
सिंपल डीआई टेम्पलेट ऊपर अंग्रेजी अनुभाग (Section 26) में प्रदर्शित है।

## 27. माइंड मैप (Mind Map)
माइंड मैप आरेख ऊपर अंग्रेजी अनुभाग (Section 27) में प्रदर्शित किया गया है।

## 28. अभ्यास असाइनमेंट (Practice Assignment)
एक एक्सप्रेस एपीआई बनाएं जो स्ट्रेटेजी पैटर्न का उपयोग करके पर्यावरण चरों के आधार पर डेटाबेस स्टोर (PostgreSQL या इन-मेमोरी) चुने।

## 29. इंटरव्यू नोट्स (Interview Notes)
साक्षात्कारकर्ता को समझाएं कि मॉड्यूल कैशिंग कैसे काम करती है और क्यों यूनिट टेस्टिंग के लिए डीआई एक अनिवार्य कोडिंग अभ्यास है।

## 30. संसाधन (Resources)
संसाधन विवरण ऊपर अंग्रेजी अनुभाग (Section 30) में दिए गए हैं।

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
* Sketch class dependency graphs for interviewers. Highlight why class properties should be frozen to protect configurations.

## 32. Common Bugs & Debugging
* **Bug:** Memory footprint increases continuously due to uncleared events.
* **Fix:** Use `.once()` or call `.off()` during cleanups.

## 33. Performance Notes
* Minimize creation of dynamic strategies inside loops to avoid Garbage Collection churn.

## 34. Production Use Cases
* Highly scaled microservice gateways use Middleware pipelines to process authentication and rate-limiting limits.

## 35. Knowledge Check Quiz
1. **Question 1 (MCQ):** Which mechanism in Node.js enables the Singleton pattern natively?
   * A) Process Forking
   * B) V8 Engine Garbage Collection
   * C) Module Registry Caching
   * D) Event Loop Call Stack
   * **Answer:** [C] with explanation: When a module is loaded, Node.js caches the exports, returning the identical cached instance on all subsequent imports.
2. **True/False:** The Observer pattern should always use strong references, and cleanups are not necessary for memory safety.
   * **Answer:** False. Forgetting to clean up event listeners creates references that prevent garbage collection, leading to memory leaks.

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
* ऑब्जेक्ट ओरिएंटेड डिज़ाइन और SOLID सिद्धांतों पर केंद्रित बातचीत के लिए तैयार रहें।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
* **त्रुटि:** इवेंट लिस्नर लीक होना।
* **समाधान:** इवेंट उपयोग समाप्त होते ही `.off()` से अन-रजिस्टर करें।

## 33. प्रदर्शन नोट्स (Performance Notes)
* लूप के अंदर नए ऑब्जेक्ट्स बनाने से बचें ताकि गारबेज कलेक्शन पर अतिरिक्त लोड न पड़े।

## 34. प्रोडक्शन उपयोग के मामले (Production Use Cases)
* बड़े एपीआई गेटवे (API Gateways) मिडलवेयर चेन का उपयोग करके पूरे ट्रैफ़िक को संभालते हैं।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
* बहुविकल्पीय प्रश्न और सत्य-असत्य प्रश्न उनके उत्तरों के साथ ऊपर अंग्रेजी अनुभाग में उपलब्ध हैं।

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Docker & Deployment](34-docker-deployment.md)**
* **→ [Home](../README.md)**
