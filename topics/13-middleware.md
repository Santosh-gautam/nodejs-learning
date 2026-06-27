# 🟢 Middleware Architecture | मिडलवेयर वास्तुकला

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
| **Topic Number** | 13 |
| **Difficulty** | 🟢 Beginner / 🟡 Intermediate |
| **Prerequisites** | Topic 11 (Express.js Framework), Topic 12 (REST API Design) |
| **Required Knowledge**| Callbacks, Higher-order Functions, HTTP Requests, Express Routing |
| **Estimated Reading Time** | 20 Minutes |
| **Estimated Practice Time**| 40 Minutes |
| **Total Completion Time**  | 60 Minutes |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `Middleware`, `Express`, `Request-Response Cycle`, `next()`, `Error Handling` |
| **Aliases** | `Express Middleware`, `Middleware Chain`, `Interceptors` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Define how Express executes middleware functions sequentially during the request-response cycle.
* **Objective 2:** Write custom middleware to intercept, modify, validate, and authorize web requests.
* **Objective 3:** Implement centralized error-handling middleware to intercept runtime failures gracefully.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Writing modular, reusable custom middleware functions.
* Controlling request flows using the `next()` callback.
* Utilizing built-in and third-party middleware packages safely.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[REST API Design](topics/12-rest-api.md)` ➔ **Current Topic: Middleware Architecture** ➔ `[Authentication & Security](topics/14-authentication.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**Middleware Architecture**

## 2. Introduction
In Node.js web frameworks like Express, middleware refers to functions that execute sequentially during the lifetime of an incoming HTTP request. These functions have direct access to the Request object (`req`), the Response object (`res`), and the next middleware function in the execution queue, typically named `next`.

Middleware functions sit in the middle, between the network sockets listening to client requests and the final route handlers returning responses. They can run code, modify request and response properties, terminate the request-response cycle, or pass control to subsequent functions using `next()`.

## 3. Why this Topic Exists
In simple web servers, logic like authenticating users, parsing request bodies, validating inputs, logging metadata, and handling errors would have to be written inside every single route callback. This creates massive code duplication and violates the DRY (Don't Repeat Yourself) design principle.

Middleware solves this by introducing a pipeline pattern (also known as the Chain of Responsibility). By writing security, parsing, or logging logic once as a middleware function, developers can mount it globally or on specific routes. This results in clean, decoupled, and modular backend codebases.

## 4. Real World Example
Imagine a physical airport security terminal:
* **The Request:** A passenger trying to board a plane.
* **The Response:** The passenger successfully boarding.
* **The Middlewares (Checkpoints):**
  1. **Checkpoint 1 (Body Scanner / Parsing):** Inspects luggage size and contents (JSON Parser middleware).
  2. **Checkpoint 2 (Ticket Counter):** Verifies the passenger has a ticket (Authentication middleware).
  3. **Checkpoint 3 (Passport Control):** Confirms they have permission to travel (Authorization middleware).
  
If any checkpoint finds an issue (e.g., no ticket), the passenger is blocked immediately, and the check-in stops. Only when a checkpoint passes (calls `next()`) does the passenger move to the next step.

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**मिडलवेयर वास्तुकला (Middleware Architecture)**

## 2. परिचय
Express जैसे Node.js वेब फ्रेमवर्क में, मिडलवेयर (middleware) उन फ़ंक्शंस को संदर्भित करता है जो एक इनकमिंग HTTP रिक्वेस्ट के लाइफसाइकिल के दौरान क्रमबद्ध रूप से निष्पादित होते हैं। इन फ़ंक्शंस के पास सीधे रिक्वेस्ट ऑब्जेक्ट (`req`), रिस्पॉन्स ऑब्जेक्ट (`res`), और निष्पादन कतार (execution queue) में अगले मिडलवेयर फ़ंक्शन तक पहुंच होती है, जिसे आमतौर पर `next` नाम दिया जाता है।

मिडलवेयर फ़ंक्शन बीच में बैठते हैं—क्लाइंट रिक्वेस्ट सुनने वाले नेटवर्क सॉकेट और रिस्पॉन्स लौटाने वाले अंतिम राउट हैंडलर के बीच। वे कोड चला सकते हैं, रिक्वेस्ट और रिस्पॉन्स के गुणों में बदलाव कर सकते हैं, रिक्वेस्ट-रिस्पॉन्स चक्र को समाप्त कर सकते हैं, या `next()` का उपयोग करके नियंत्रण को बाद के फ़ंक्शंस को सौंप सकते हैं।

## 3. यह विषय क्यों मौजूद है
साधारण वेब सर्वर में, उपयोगकर्ताओं को प्रमाणित (authenticating) करने, रिक्वेस्ट बॉडी को पार्स करने, इनपुट को मान्य (validate) करने, मेटाडेटा लॉग करने और त्रुटियों को संभालने जैसे लॉजिक को प्रत्येक रूट कॉलबैक के अंदर लिखना पड़ता था। इससे कोड का दोहराव होता है और यह DRY (Don't Repeat Yourself) डिज़ाइन सिद्धांत का उल्लंघन करता है।

मिडलवेयर पाइपलाइन पैटर्न (जिसे Chain of Responsibility भी कहा जाता है) पेश करके इसे हल करता है। सुरक्षा, पार्सिंग या लॉगिंग लॉजिक को एक बार मिडलवेयर फ़ंक्शन के रूप में लिखकर, डेवलपर्स इसे विश्व स्तर पर (globally) या विशिष्ट राउट्स पर माउंट कर सकते हैं।

## 4. वास्तविक जीवन का उदाहरण
एक भौतिक हवाई अड्डे के सुरक्षा टर्मिनल की कल्पना करें:
* **रिक्वेस्ट (Request):** विमान में सवार होने का प्रयास कर रहा यात्री।
* **रिस्पॉन्स (Response):** यात्री का सफलतापूर्वक विमान में चढ़ना।
* **मिडलवेयर (चेकपॉइंट्स):**
  1. **चेकपॉइंट 1 (लगेज स्कैनर / पार्सिंग):** सामान के आकार और सामग्री का निरीक्षण करता है (JSON पार्सर मिडलवेयर)।
  2. **चेकपॉइंट 2 (टिकट काउंटर):** सत्यापित करता है कि यात्री के पास टिकट है (ऑथेंटिकेशन मिडलवेयर)।
  3. **चेकपॉइंट 3 (पासपोर्ट नियंत्रण):** पुष्टि करता है कि उन्हें यात्रा करने की अनुमति है (ऑथराइजेशन मिडलवेयर)।
  
यदि किसी भी चेकपॉइंट पर कोई समस्या पाई जाती है, तो यात्री को तुरंत रोक दिया जाता है। केवल जब कोई चेकपॉइंट पास होता है (`next()` कॉल करता है), तभी यात्री अगले चरण पर जाता है।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This ASCII diagram models the linear middleware chain execution:

```
Incoming Request
       │
       ▼
 ┌───────────┐      next()      ┌───────────┐      next()      ┌───────────┐
 │Middleware │ ───────────────► │Middleware │ ───────────────► │Route      │
 │    #1     │                  │    #2     │                  │Handler    │
 └─────┬─────┘                  └─────┬─────┘                  └─────┬─────┘
       │                              │                              │
       │ (Blocks flow if error)       │ (Blocks flow if error)       │ (Sends HTTP)
       ▼                              ▼                              ▼
 ┌───────────┐                  ┌───────────┐                  ┌───────────┐
 │ res.send()│                  │ res.send()│                  │ res.json()│
 └───────────┘                  └───────────┘                  └───────────┘
```

## 6. Internal Working
Express maintains an internal array of middleware functions (called the stack) matched to path configurations.
1. **The Pointer Control:** The function `next()` is a reference to the next middleware in the router stack. When executed, Express advances its internal index pointer and fires the matching handler.
2. **Context Passing:** The objects `req` and `res` are passed by reference through the entire chain. This allows middlewares to mutate them (e.g., setting `req.user = decodedToken`), passing valuable contextual data down the line.
3. **Double Response Guards:** If a middleware calls `res.send()` or `res.end()` and then accidentally calls `next()`, the request continues to propagate down the chain. If another handler tries to respond, Express throws the "Cannot set headers after they are sent to the client" runtime error.

## 7. Step-by-Step Flow
1. **Client Sends Request:** Raw HTTP packages hit the Node listener.
2. **Mount Matching:** Express matches the request URI against registered application-level and router-level middleware routes.
3. **Execution 1:** The first matching middleware runs. It inspects parameters or headers.
4. **Flow Transition:** The middleware calls `next()`, shifting the execution context to the next array item in the stack.
5. **State Modification:** Middleware 2 appends new properties to `req`.
6. **Execution 3:** The Route Handler finishes the execution by rendering a view or responding with JSON, resolving the connection.

## 8. Syntax
The syntax signatures for standard and error-handling middleware:

```javascript
// 1. Standard Middleware Syntax
const customMiddleware = (req, res, next) => {
  // Read headers/body
  const authHeader = req.headers.authorization;
  
  // Call next to pass control
  next();
};

// 2. Error-Handling Middleware Syntax (Must have exactly 4 arguments)
const errorHandlerMiddleware = (err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ error: err.message });
};
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
यह ASCII आरेख रेखीय मिडलवेयर चेन निष्पादन (linear middleware chain execution) को दर्शाता है:

```
आने वाली रिक्वेस्ट (Incoming Request)
       │
       ▼
 ┌───────────┐      next()      ┌───────────┐      next()      ┌───────────┐
 │ मिडलवेयर  │ ───────────────► │ मिडलवेयर  │ ───────────────► │   राउट    │
 │    #1     │                  │    #2     │                  │  हैंडलर   │
 └─────┬─────┘                  └─────┬─────┘                  └─────┬─────┘
       │                              │                              │
       │ (त्रुटि होने पर ब्लॉक)       │ (त्रुटि होने पर ब्लॉक)       │ (HTTP भेजता है)
       ▼                              ▼                              ▼
 ┌───────────┐                  ┌───────────┐                  ┌───────────┐
 │ res.send()│                  │ res.send()│                  │ res.json()│
 └───────────┘                  └───────────┘                  └───────────┘
```

## 6. आंतरिक कार्यप्रणाली (Internal Working)
एक्सप्रेस पाथ कॉन्फ़िगरेशन से मेल खाने वाले मिडलवेयर फ़ंक्शंस की एक आंतरिक एरे (stack) रखता है।
1. **पॉइंटर कंट्रोल:** फ़ंक्शन `next()` राउटर स्टैक में अगले मिडलवेयर का संदर्भ (reference) है। जब इसे चलाया जाता है, तो एक्सप्रेस अपने आंतरिक इंडेक्स पॉइंटर को आगे बढ़ाता है और अगले हैंडलर को कॉल करता है।
2. **कांटेक्स्ट पासिंग (Context Passing):** `req` और `res` ऑब्जेक्ट्स पूरी चेन में संदर्भ (by reference) द्वारा पास किए जाते हैं। यह मिडलवेयर को उनमें बदलाव करने की अनुमति देता है (जैसे `req.user = decodedToken`), जिससे महत्वपूर्ण डेटा आगे बढ़ता रहता है।
3. **डबल रिस्पॉन्स गार्ड:** यदि कोई मिडलवेयर `res.send()` कॉल करता है और फिर गलती से `next()` कॉल कर देता है, तो रिक्वेस्ट आगे बढ़ती रहती है। यदि अगला हैंडलर भी जवाब देने की कोशिश करता है, तो एक्सप्रेस "Cannot set headers after they are sent to the client" एरर थ्रो करता है।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. **क्लाइंट रिक्वेस्ट भेजता है:** कच्चे HTTP पैकेट्स Node.js लिसनर तक पहुंचते हैं।
2. **माउंट मैचिंग:** एक्सप्रेस रिक्वेस्ट URI को रजिस्टर किए गए ग्लोबल और राउटर-लेवल मिडलवेयर पाथ्स से मैच करता है।
3. **निष्पादन 1:** पहला मैचिंग मिडलवेयर चलता है। यह हेडर्स या बॉडी का निरीक्षण करता है।
4. **प्रवाह संक्रमण:** मिडलवेयर `next()` को कॉल करता है, जिससे नियंत्रण स्टैक में अगले मिडलवेयर पर चला जाता है।
5. **डेटा मॉडिफिकेशन:** मिडलवेयर 2 `req` ऑब्जेक्ट में नए गुण जोड़ता है।
6. **निष्पादन 3:** राउट हैंडलर व्यू रेंडर करके या JSON भेजकर रिस्पॉन्स पूरा करता है, जिससे कनेक्शन समाप्त होता है।

## 8. सिंटैक्स (Syntax)
मानक और एरर-हैंडलिंग मिडलवेयर के लिए सिंटैक्स सिग्नेचर:

*(सिंटैक्स कोड ऊपर इंग्लिश भाग B अनुभाग 8 के समान रहेगा)*

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
A simple request logging middleware that records the execution duration.

```javascript
import express from 'express';

const app = express();
const PORT = 3000;

// Custom logging middleware
const requestLogger = (req, res, next) => {
  const startTime = Date.now();
  const method = req.method;
  const url = req.url;

  // Listen to response finish event to calculate elapsed time
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    console.log(`[Log]: ${method} ${url} completed in ${duration}ms`);
  });

  next(); // Pass control to the next middleware/route
};

// Mount the logger middleware globally
app.use(requestLogger);

app.get('/api/resource', (req, res) => {
  res.status(200).json({ message: 'Success' });
});

app.listen(PORT, () => {
  console.log(`Basic middleware server running on http://localhost:${PORT}`);
});
```
* **Line 7:** Declares the custom `requestLogger` with the `(req, res, next)` arguments.
* **Line 12:** Registers an event listener on the response stream `res.on('finish')` to print logs post-response.
* **Line 17:** Invokes `next()` to ensure the routing engine does not stall.

## 10. Intermediate Example
A route-specific request validation and schema check middleware.

```javascript
import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

// Validation Middleware
const validateUserPayload = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'A valid email address is required' });
  }

  if (!password || password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters long' });
  }

  // Sanitize input properties
  req.body.email = email.toLowerCase().trim();
  
  next(); // Passed verification checks
};

// Route using the validation middleware locally
app.post('/api/register', validateUserPayload, (req, res) => {
  res.status(201).json({
    message: 'User validated successfully',
    email: req.body.email
  });
});

app.listen(PORT, () => {
  console.log(`Intermediate server running on http://localhost:${PORT}`);
});
```
* **Line 8:** Validates inputs before database transactions or encryption occur.
* **Line 11:** Aborts execution early by returning a 400 response, preventing `next()` from firing.
* **Line 20:** Mutates the request payload properties by sanitizing raw emails.
* **Line 26:** Passes the validator middleware as a parameter to specific route hooks.

## 11. Advanced Example
An enterprise system featuring centralized asynchronous error handling, structural error classes, and CORS configurations.

```javascript
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

// Custom Application Error class
class AppError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
    Error.captureStackTrace(this, this.constructor);
  }
}

app.use(cors());
app.use(express.json());

// Simulating database helper
const fetchFromDatabase = async (id) => {
  if (id === 'error') {
    throw new Error('Database connection failed');
  }
  if (id === '404') {
    return null;
  }
  return { id, name: 'Sample Item' };
};

// Asynchronous Route Handler
app.get('/api/items/:id', async (req, res, next) => {
  try {
    const id = req.params.id;
    const item = await fetchFromDatabase(id);

    if (!item) {
      // Throw formatted application error
      throw new AppError('Item not found', 404);
    }

    res.status(200).json(item);
  } catch (error) {
    // Asynchronous exceptions MUST be forwarded to next()
    next(error);
  }
});

// Centralized Error Handler (4 arguments)
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';

  console.error(`[Error Log]: Status ${status} - ${message}`);

  res.status(status).json({
    success: false,
    error: {
      status,
      message
    }
  });
});

app.listen(PORT, () => {
  console.log(`Advanced server running on http://localhost:${PORT}`);
});
```
* **Line 8:** Creates a specialized `AppError` class inheriting from the native JS `Error` object.
* **Line 37:** Resolves asynchronous database promises inside route handler try-catch structures, safely passing exceptions to `next(error)`.
* **Line 46-59:** Creates the terminal centralized error processing middleware. It catches database crashes (status 500) and missing items (status 404) in one clean location.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
एक साधारण रिक्वेस्ट लॉगिंग मिडलवेयर जो निष्पादन की अवधि (duration) रिकॉर्ड करता है।

*(कोड ब्लॉक ऊपर इंग्लिश भाग C अनुभाग 9 के समान रहेगा)*

* **लाइन 7:** `(req, res, next)` तर्कों के साथ कस्टम `requestLogger` घोषित करता है।
* **लाइन 12:** लॉग प्रिंट करने के लिए रिस्पॉन्स स्ट्रीम पर एक इवेंट लिसनर `res.on('finish')` रजिस्टर करता है।
* **लाइन 17:** यह सुनिश्चित करने के लिए `next()` को कॉल करता है कि राउटिंग इंजन रुक न जाए।

## 10. मध्यम स्तर का उदाहरण
रूट-विशिष्ट (route-specific) रिक्वेस्ट वैलिडेशन और स्कीमा चेक मिडलवेयर।

*(कोड ब्लॉक ऊपर इंग्लिश भाग C अनुभाग 10 के समान रहेगा)*

* **लाइन 8:** डेटाबेस ऑपरेशन्स से पहले इनपुट को वैलिडेट करता है।
* **लाइन 11:** `next()` को कॉल किए बिना ही 400 रिस्पॉन्स देकर प्रक्रिया को पहले ही रोक देता है।
* **लाइन 20:** कच्चे ईमेल को सैनिटाइज (sanitize) करके रिक्वेस्ट पेलोड में बदलाव करता है।
* **लाइन 26:** विशिष्ट रूट्स पर पैरामीटर के रूप में वैलिडेटर मिडलवेयर पास करता है।

## 11. उन्नत स्तर का उदाहरण
केंद्रीकृत एसिंक्रोनस एरर हैंडलिंग, कस्टम एरर क्लासेस और CORS कॉन्फ़िगरेशन वाला एंटरप्राइज सिस्टम।

*(कोड ब्लॉक ऊपर इंग्लिश भाग C अनुभाग 11 के समान रहेगा)*

* **लाइन 8:** एक विशिष्ट `AppError` क्लास बनाता है जो जावास्क्रिप्ट के मूल `Error` ऑब्जेक्ट से इनहेरिट करती है।
* **लाइन 37:** एसिंक्रोनस डेटाबेस प्रॉमिस विफलताओं को `try-catch` ब्लॉक में पकड़कर सुरक्षित रूप से `next(error)` पर भेजता है।
* **लाइन 46-59:** एक केंद्रीकृत एरर हैंडलिंग मिडलवेयर बनाता है। यह डेटाबेस क्रैश और इनवैलिड आईडी त्रुटियों को एक ही स्थान पर संभालता है।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What happens if you forget to call `next()` in a middleware function?
  * **Answer:** The request-response cycle hangs. The client request stays open, and the connection eventually times out, as Express will not pass control to subsequent handlers.
* **Medium:** Why must error-handling middleware have exactly four parameters?
  * **Answer:** Express inspects the number of arguments declared in the middleware function using `Function.prototype.length`. Functions with exactly four arguments `(err, req, res, next)` are classified as error handlers; otherwise, Express skips them during error propagation.
* **Hard:** If a route throws an error inside an asynchronous callback (e.g., `setTimeout`), will a standard Express 4 error-handling middleware catch it? How do you solve this?
  * **Answer:** No. Express 4's internal routing engine runs inside synchronous contexts. Errors thrown in asynchronous callbacks bypass Express catch blocks and crash the process or leak memory. To fix this, catch the error inside the callback and pass it manually to `next(err)`.
* **FAANG Level:** Explain the architectural flow of how Express manages middleware using the "Chain of Responsibility" design pattern. What is the execution complexity?
  * **Answer:** Express maintains middleware layers as objects inside an internal router queue. Each layer contains a route path, HTTP method matching logic, and a handler callback. When a request arrives, Express iterates linearly through matching routes. Execution complexity is $O(N)$ where $N$ is the number of mounted middleware paths, requiring developer discipline to keep active middleware chains minimal.
* **Scenario Based:** You mount a middleware globally to parse cookies. However, one specific static file route `/assets` does not need cookies. How do you bypass cookie parsing for that specific path?
  * **Answer:** Mount the static route *before* the global cookie parser middleware in `app.js`, or write conditional execution logic inside the custom middleware: `if (req.path.startsWith('/assets')) return next();`.

## 13. Coding Challenge
* **Easy:** Write a middleware that adds a custom header `X-Server-Time` containing the current server ISO string to every HTTP response.
* **Medium:** Create a request authentication middleware. If the header `Authorization` is missing or is not equal to `Bearer token123`, respond with status 401 Unauthorized; otherwise, continue.
* **Hard:** Create an asynchronous error handler utility function `asyncHandler(fn)` that wraps Express route handlers, automatically catching exceptions and forwarding them to the global error middleware without needing manual try-catch loops in every route.

## 14. Common Mistakes
Accidentally calling `next()` after responding is a common source of bugs:
```javascript
// BAD PRACTICE: Next is executed after response is sent
app.get('/data', (req, res, next) => {
  res.status(200).send('Done');
  next(); // Executing next will call the next middleware, which might attempt to write headers again.
});

// GOOD PRACTICE: Short-circuit execution explicitly
app.get('/data', (req, res, next) => {
  return res.status(200).send('Done'); // return halts block propagation
});
```

## 15. Best Practices
* **Define Error Handlers Last:** Mount the global centralized error-handling middleware at the very bottom of the middleware chain in `app.js`.
* **Limit Global Middleware Scope:** Only mount parsing and security configurations globally. Specific routes should mount logic locally.
* **Do Not Mutate Objects Arbitrarily:** Document any modifications you make to `req` (like appending `req.user`) to keep properties clear.

## 16. Performance Tips
* **Avoid Nested Iterations:** Never execute nested loops inside middleware layers; this introduces performance bottlenecks on every HTTP request.
* **Position Wisely:** Place fast middleware (like validation checks) before slow ones (like database access checks) to fail requests early.

## 17. Security Considerations
* **Always Set Payload Limits:** Limit the size of incoming JSON bodies to prevent RAM exhaustion.
* **Rate Limiting:** Protect your endpoints with rate limiting to prevent DDoS attempts or brute-force API calls.

## 18. Advantages
* **Decoupled Architecture:** Reusable modules keep code bases DRY.
* **Granular Flow Control:** Enables developers to audit and intercept requests cleanly.
* **Scalable Routing:** Flexible router mounts simplify structural modifications.

## 19. Disadvantages
* **Debugging Complexity:** Finding where a property was mutated on `req` can be difficult in deep middleware stacks.
* **Order Dependence:** Placing middleware in the wrong order can break routing logic (e.g., placing route handlers before body parsers).

## 20. When to Use
* **Cross-Cutting Concerns:** Auditing request payloads, logging, authentication, compression, header manipulations.

## 21. When NOT to Use
* **Complex Business Logic:** Do not write domain business calculations inside middleware; isolate them inside controller modules instead.

## 22. Comparison Table
| Middleware Type | Application-level | Router-level | Error-handling | Built-in |
|---|---|---|---|---|
| **Mount Function** | `app.use()` | `router.use()` | `app.use((err, req, res, next) => {})` | `express.json()` |
| **Execution Phase** | Every matching request | Sub-routes group | Only when error occurs | Input processing |
| **Arguments Count** | 3 | 3 | 4 | 3 |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
* **आसान:** यदि आप मिडलवेयर फ़ंक्शन में `next()` को कॉल करना भूल जाते हैं तो क्या होगा?
  * **उत्तर:** रिक्वेस्ट-रिस्पॉन्स चक्र रुक (hang) जाएगा। क्लाइंट का कनेक्शन खुला रहेगा और अंततः टाइमआउट हो जाएगा।
* **मध्यम:** एरर-हैंडलिंग मिडलवेयर में ठीक चार पैरामीटर क्यों होने चाहिए?
  * **उत्तर:** एक्सप्रेस फंक्शन के पैरामीटर की लंबाई (`Function.prototype.length`) की जांच करता है। ठीक चार आर्गुमेंट `(err, req, res, next)` वाले फ़ंक्शंस को ही एरर हैंडलर माना जाता है।
* **कठिन:** यदि कोई रूट एसिंक्रोनस कॉलबैक (जैसे `setTimeout`) के भीतर एरर थ्रो करता है, तो क्या एक्सप्रेस 4 का एरर हैंडलर उसे पकड़ पाएगा?
  * **उत्तर:** नहीं, एक्सप्रेस 4 का इंटरनल इंजन सिंक्रोनस होता है। एसिंक्रोनस कॉलबैक के अंदर होने वाली त्रुटियों को मैन्युअल रूप से `next(err)` पर भेजना पड़ता है, अन्यथा ऐप क्रैश हो सकता है।
* **FAANG स्तर:** एक्सप्रेस "Chain of Responsibility" पैटर्न का उपयोग करके मिडलवेयर को कैसे प्रबंधित करता है? इसकी जटिलता क्या है?
  * **उत्तर:** एक्सप्रेस मिडलवेयर को राउटर कतार (stack) में स्टोर करता है। अनुरोध आने पर एक्सप्रेस कतार में रैखिक (linearly) रूप से मैचिंग राउट्स पर चलता है। इसकी समय जटिलता $O(N)$ है, जहां $N$ माउंट किए गए मिडलवेयर की संख्या है।
* **परिदृश्य आधारित:** आपके पास कुकीज़ पार्स करने वाला एक ग्लोबल मिडलवेयर है। लेकिन `/assets` राउट पर कुकी चेक की ज़रूरत नहीं है। इसे कैसे बाईपास करेंगे?
  * **उत्तर:** कुकी पार्सर मिडलवेयर से पहले `/assets` राउट को माउंट करें, या मिडलवेयर के अंदर जांचें: `if (req.path.startsWith('/assets')) return next();`।

## 13. कोडिंग चुनौती (Coding Challenge)
* **आसान:** एक मिडलवेयर लिखें जो प्रत्येक HTTP रिस्पॉन्स में सर्वर का वर्तमान समय `X-Server-Time` हेडर में जोड़ता हो।
* **मध्यम:** एक ऑथेंटिकेशन मिडलवेयर बनाएं। यदि `Authorization` हेडर गायब है या `Bearer token123` के बराबर नहीं है, तो 401 अनधिकृत लौटाएं; अन्यथा आगे बढ़ें।
* **कठिन:** एक एसिंक्रोनस एरर हैंडलर रैपर `asyncHandler(fn)` बनाएं जो एक्सप्रेस राउट्स को रैप करे, ताकि मैन्युअल try-catch के बिना एरर्स स्वतः ग्लोबल हैंडलर तक पहुंच सकें।

## 14. सामान्य गलतियाँ (Common Mistakes)
रिस्पॉन्स भेजने के बाद गलती से `next()` को कॉल करना एक बड़ी समस्या है:

*(कोड उदाहरण ऊपर इंग्लिश भाग D अनुभाग 14 के समान रहेगा)*

## 15. सर्वोत्तम अभ्यास (Best Practices)
* **एरर हैंडलर को अंत में रखें:** ग्लोबल एरर-हैंडलिंग मिडलवेयर को हमेशा `app.js` में सबसे नीचे माउंट करें।
* **ग्लोबल मिडलवेयर का सीमित उपयोग:** केवल सामान्य पार्सिंग और सुरक्षा लॉजिक ही ग्लोबल रखें।
* **ऑब्जेक्ट्स को बिना वजह न बदलें:** `req` ऑब्जेक्ट में किए गए बदलावों (जैसे `req.user`) को कोड में स्पष्ट रूप से कमेंट करें।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
* **नेस्टेड लूप्स से बचें:** मिडलवेयर में भारी कैलकुलेशन या नेस्टेड लूप्स से बचें, क्योंकि यह हर इनकमिंग रिक्वेस्ट पर कॉल स्टैक को ब्लॉक कर देगा।
* **क्रम का ध्यान रखें:** तेज़ मिडलवेयर (जैसे वैलिडेशन) को धीमे मिडलवेयर (जैसे डेटाबेस फेच) से पहले रखें।

## 17. सुरक्षा विचार (Security Considerations)
* **पेलोड लिमिट्स:** हमेशा आने वाले पेलोड का साइज लिमिट तय करें ताकि सर्वर मेमोरी खत्म होने से बचा जा सके।
* **दर सीमित करना (Rate Limiting):** संवेदनशील एंडपॉइंट्स पर दर सीमित करने वाले मिडलवेयर लगाएं।

## 18. लाभ (Advantages)
* **डिकपल्ड वास्तुकला:** कोडबेस में दोहराव कम होता है और वह व्यवस्थित रहता है।
* **फ्लो कंट्रोल:** हर रिक्वेस्ट को चेक और इंटरसेप्ट करना आसान हो जाता है।

## 19. कमियां (Disadvantages)
* **डीबगिंग जटिलता:** कई सारे मिडलवेयर होने पर यह पता लगाना कठिन हो सकता है कि `req` ऑब्जेक्ट को किसने और कहाँ बदला।
* **क्रम पर निर्भरता:** गलत क्रम में माउंट करने से राउटिंग फेल हो सकती है।

## 20. कब उपयोग करें (When to Use)
* **क्रॉस-कटिंग कंसर्न्स:** जैसे लॉगिंग, सुरक्षा हेडर्स, ऑथेंटिकेशन, पेलोड पार्सिंग।

## 21. कब उपयोग न करें (When NOT to Use)
* **बिज़नेस लॉजिक:** डोमेन बिज़नेस कैलकुलेशन को मिडलवेयर में न लिखें; उन्हें कंट्रोलर में रखें।

## 22. तुलना तालिका (Comparison Table)
*(तुलना तालिका ऊपर इंग्लिश भाग D अनुभाग 22 के समान रहेगा)*

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1:** Can a middleware stop request execution?
  * **Answer:** Yes. A middleware can send a response (e.g. `res.status(400).send()`) and omit calling `next()`. This stops the pipeline immediately.
* **FAQ 2:** Are third-party middleware packages built into Express?
  * **Answer:** Starting from Express 4, almost all middleware (except `static`) was extracted into separate npm modules to keep the core light. You must install packages like `cors` or `cookie-parser` separately.

## 24. Summary
Middleware architecture in Express leverages a chain execution pattern. Every request flows through sequential blocks of logic until a response is sent or an error is caught by the centralized error boundary handler.

## 25. Revision Notes
* **Standard Args:** `(req, res, next)`.
* **Error Args:** `(err, req, res, next)`.
* **Flow Rule:** Call `next()` or return a response.
* **Positioning:** Global errors must be placed last; static routes and body parsers first.

## 26. Cheat Sheet
```javascript
// Express middleware cheatsheet
app.use((req, res, next) => {
  // Execute code
  next();
});

app.use((err, req, res, next) => {
  res.status(500).send('Error occurred');
});
```

## 27. Mind Map
```
                    ┌─────── Middleware System ───────┐
                    │                                 │
         ┌──────────┴──────────┐           ┌──────────┴──────────┐
         ▼                     ▼           ▼                     ▼
    Pipeline Flow           Types       Execution rules      Error Boundary
  (req -> res -> next)   (App, Router,  (Order matters,      (4 parameters,
                          Error, Built)  Must call next())    Must be at end)
```

## 28. Practice Assignment
Build an API with middleware requirements:
1. Custom `auth` middleware reading `Authorization` header.
2. Custom validator ensuring `req.body.id` is a number.
3. Centrally catch validation and authentication failures and output formatted JSON logs.

## 29. Interview Notes
* Emphasize the importance of `fn.length` for error-handler identification.
* Explain how middleware handles reference-based properties on `req` and `res`.

## 30. Resources
* [Express.js Middleware Guide](https://expressjs.com/en/guide/using-middleware.html)
* [Node.js Connect Middleware Repository](https://github.com/senchalabs/connect)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **FAQ 1:** क्या मिडलवेयर रिक्वेस्ट निष्पादन को रोक सकता है?
  * **उत्तर:** हाँ। मिडलवेयर `next()` को कॉल किए बिना स्वयं ही रिस्पॉन्स (जैसे `res.send()`) भेज सकता है, जिससे रिक्वेस्ट वहीं समाप्त हो जाती है।
* **FAQ 2:** क्या थर्ड-पार्टी मिडलवेयर एक्सप्रेस में इन-बिल्ट होते हैं?
  * **उत्तर:** एक्सप्रेस 4 के बाद से कोर को हल्का रखने के लिए केवल `static` को छोड़कर अधिकांश मिडलवेयर्स को अलग npm पैकेजेस में ट्रांसफर कर दिया गया है।

## 24. सारांश (Summary)
एक्सप्रेस में मिडलवेयर आर्किटेक्चर चेन निष्पादन (chain execution) पर आधारित है। सभी रिक्वेस्ट तब तक मिडलवेयर्स की श्रृंखला से होकर गुज़रती हैं जब तक रिस्पॉन्स नहीं चला जाता या कोई एरर नहीं आ जाता।

## 25. रिवीजन नोट्स (Revision Notes)
* **सामान्य आर्गुमेंट्स:** `(req, res, next)`।
* **त्रुटि आर्गुमेंट्स:** `(err, req, res, next)`।
* **नियम:** हमेशा `next()` चलाएं या रिस्पॉन्स सेंड करें।
* **क्रम:** त्रुटि हैंडलर हमेशा अंत में, और बॉडी पार्सर सबसे पहले।

## 26. चीट शीट (Cheat Sheet)
*(चीट शीट कोड ऊपर इंग्लिश भाग E अनुभाग 26 के समान रहेगा)*

## 27. माइंड मैप (Mind Map)
*(माइंड मैप ऊपर इंग्लिश भाग E अनुभाग 27 के समान रहेगा)*

## 28. अभ्यास असाइनमेंट (Practice Assignment)
निम्नलिखित मिडलवेयर्स के साथ एक API बनाएं:
1. `auth` मिडलवेयर जो `Authorization` हेडर की जांच करे।
2. वैलिडेटर मिडलवेयर जो जाँचे कि `req.body.id` एक संख्या है।
3. केंद्रीकृत एरर हैंडलर लागू करें।

## 29. इंटरव्यू नोट्स (Interview Notes)
* एरर हैंडलर की पहचान के लिए `fn.length` के महत्त्व को याद रखें।
* मिडलवेयर्स में `req` और `res` ऑब्जेक्ट्स में होने वाले बदलावों को समझाएं।

## 30. संसाधन (Resources)
* [एक्सप्रेस.जीएस मिडलवेयर गाइड](https://expressjs.com/en/guide/using-middleware.html)
* [कनेक्ट मिडलवेयर गिटहब](https://github.com/senchalabs/connect)

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
* Focus on explaining the event-driven non-blocking context of Node and how middleware scales.
* Practice sketching visual flow diagrams representing routing chains.

## 32. Common Bugs & Debugging
* **Bug:** Request hangs, showing a loading indicator indefinitely in the browser.
  * **RCA:** A middleware path execution was triggered, but forgot to call `next()`, and did not send a response.
  * **Fix:** Trace middleware code paths and verify `next()` is called under all condition branches.

## 33. Performance Notes
Keep track of synchronous third-party libraries (e.g. using slow synchronous encryption within route validation steps) which block execution queues.

## 34. Production Use Cases
Middleware pipelines are standard in production for API Gateways, request authentication, header security, and centralized analytics logging.

## 35. Knowledge Check Quiz
1. **Question 1 (MCQ):** What is the result of executing `next('route')` inside a router middleware block?
   - A. Express will exit the current application process
   - B. Express will skip the remaining middleware functions in the current router instance
   - C. Express will jump to the next matching route in the router stack
   - D. Express will throw a compilation error
   - **Answer:** C. Express will jump to the next matching route in the router stack. It allows skipping remaining middleware blocks within a single route path.
2. **True/False:** An Express application-level middleware can modify the request payload and make it available in the subsequent route handlers.
   - **Answer:** True. Since the request object is passed by reference, any mutations or property assignments are visible down the execution chain.

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
* नोड के नॉन-ब्लॉकिंग आर्किटेक्चर के संदर्भ में समझाएं कि मिडलवेयर्स कैसे स्केल होते हैं।
* चेन राउटिंग को दर्शाने वाले प्रवाह चित्रों का अभ्यास करें।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
* **त्रुटि:** रिक्वेस्ट लटकी (hang) रहती है और ब्राउज़र में लोडिंग दिखाई देती है।
  * **मूल कारण (RCA):** मिडलवेयर शुरू हुआ लेकिन `next()` कॉल नहीं हुआ और रिस्पॉन्स भी नहीं भेजा गया।
  * **समाधान:** सभी कंडीशनल स्टेटमेंट्स में `next()` कॉल होना सुनिश्चित करें।

## 33. प्रदर्शन नोट्स (Performance Notes)
धीमी सिंक्रोनस लाइब्रेरीज़ का उपयोग न करें क्योंकि वे सभी समानांतर (concurrent) कॉल्स को रोक देंगी।

## 34. प्रोडक्शन उपयोग के मामले (Production Use Cases)
प्रोडक्शन में माइक्रोसर्विसेज गेटवे, टोकन ऑथेंटिकेशन और सुरक्षा हेडर्स जोड़ने के लिए मिडलवेयर्स का व्यापक उपयोग होता है।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
1. **प्रश्न 1 (MCQ):** राउटर मिडलवेयर ब्लॉक के अंदर `next('route')` चलाने का क्या परिणाम होता है?
   - A. एक्सप्रेस वर्तमान प्रक्रिया को बंद कर देगा
   - B. एक्सप्रेस राउटर से बाहर निकल जाएगा
   - C. एक्सप्रेस राउटर स्टैक में अगले मैचिंग राउट पर चला जाएगा
   - D. कंपाइलेशन एरर आएगी
   - **उत्तर:** C. एक्सप्रेस राउटर स्टैक में अगले मैचिंग राउट पर चला जाएगा। यह उसी राउट पाथ के अन्य मिडलवेयर्स को स्किप करने की सुविधा देता है।
2. **सही/गलत:** एक एक्सप्रेस मिडलवेयर रिक्वेस्ट पेलोड को संशोधित कर सकता है और इसे अगले राउट्स में उपलब्ध करा सकता है।
   - **उत्तर:** सही। चूंकि रिक्वेस्ट ऑब्जेक्ट रिफरेंस द्वारा पास होता है, इसलिए कोई भी बदलाव आगे के हैंडलर्स को दिखाई देता है।

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Previous Topic](12-rest-api.md)**
* **→ [Next Topic](14-authentication.md)**
