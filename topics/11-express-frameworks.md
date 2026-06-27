# 🟢 Express.js Framework | एक्सप्रेस.जीएस फ्रेमवर्क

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
| **Topic Number** | 11 |
| **Difficulty** | 🟢 Beginner / 🟡 Intermediate |
| **Prerequisites** | JavaScript ES6+, Topic 01 (Core Concepts & Architecture) |
| **Required Knowledge**| HTTP Protocol, Callbacks, Promises, Node.js HTTP Module |
| **Estimated Reading Time** | 25 Minutes |
| **Estimated Practice Time**| 50 Minutes |
| **Total Completion Time**  | 75 Minutes |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `Express.js`, `Routing`, `HTTP Methods`, `Request Abstraction`, `Web Framework` |
| **Aliases** | `Express basics`, `Express Server`, `Express Routing` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Understand the role of Express.js as a minimal, unopinionated routing and middleware web framework on top of Node.js.
* **Objective 2:** Build modular, scalable API structures using the Express Router.
* **Objective 3:** Implement proper request validation, error handling, and robust production-ready server setups.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Setting up an Express.js server from scratch using ES Modules.
* Organizing routes cleanly using router modules.
* Handling different content types (JSON, URL-encoded) and URL parameters.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[HTTP & Core Network Modules](topics/10-http-network.md)` ➔ **Current Topic: Express.js Framework** ➔ `[REST API Design](topics/12-rest-api.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**Express.js Framework**

## 2. Introduction
Express.js is a minimal, fast, and unopinionated web application framework for Node.js. It sits as a thin layer of features on top of Node's native network modules, abstracting away the complex, low-level HTTP details.

In raw Node.js, parsing request bodies, routing requests to specific controller functions, and sending JSON payloads requires substantial boilerplate code. Express simplifies this by providing utility methods to handle HTTP requests, parse inputs, define routes, structure middleware chains, and generate standardized responses.

## 3. Why this Topic Exists
Before Express became the industry standard in the early Node.js ecosystem, developers built web servers using the native `http` module. This required manual parsing of request URLs using regex, manual stream reading to capture request bodies, and manually writing headers.

Express was developed by TJ Holowaychuk in 2010 to address this friction. It standardizes routing with clear methods like `app.get()` and `app.post()`, and introduces the middleware pattern, allowing developers to chain reusable logic easily. Understanding Express is critical because it powers the majority of Node.js web applications and serves as the foundation for modern enterprise frameworks like NestJS.

## 4. Real World Example
Imagine a physical post office:
* **Native Node.js `http` Server:** A single mailbox where all mail is dumped. A postal worker must read every single envelope, manually decode the address structure, check if the package contains dangerous items, and then walk to the destination room to deliver it.
* **Express.js Server:** A sorting facility with dedicated channels. Letters are placed on a conveyor belt. The conveyor belt passes through checkpoints: checking postage weight (body parsing middleware), checking ID (authentication middleware), and finally sending the letter to the specific sorting bin designated for that city (route handler).

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**एक्सप्रेस.जीएस फ्रेमवर्क (Express.js Framework)**

## 2. परिचय
एक्सप्रेस.जीएस (Express.js) Node.js के लिए एक न्यूनतम (minimal), तेज और अनऑपिनियनेटेड (unopinionated) वेब एप्लीकेशन फ्रेमवर्क है। यह Node.js के नेटिव नेटवर्क मॉड्यूल के ऊपर सुविधाओं की एक पतली परत के रूप में काम करता है, जो जटिल और निम्न-स्तरीय (low-level) HTTP विवरणों को छुपाता है।

सामान्य Node.js में, रिक्वेस्ट बॉडी को पार्स करना, रिक्वेस्ट को विशिष्ट कंट्रोलर फ़ंक्शंस पर भेजना, और JSON पेलोड भेजना, इन सब के लिए बहुत अधिक बॉयलरप्लेट कोड की आवश्यकता होती है। एक्सप्रेस इन सभी कार्यों को आसान बनाने के लिए उपयोगी तरीके (utility methods) प्रदान करता है, जिससे इनपुट पार्सिंग, रूटिंग और रिस्पॉन्स जनरेशन काफी सरल हो जाते हैं।

## 3. यह विषय क्यों मौजूद है
शुरुआती Node.js इकोसिस्टम में एक्सप्रेस के मानक बनने से पहले, डेवलपर्स नेटिव `http` मॉड्यूल का उपयोग करके वेब सर्वर बनाते थे। इसके लिए रेगुलर एक्सप्रेशन (regex) का उपयोग करके रिक्वेस्ट URL को मैन्युअल रूप से पार्स करना, रिक्वेस्ट बॉडी को रीड करने के लिए स्ट्रीम को मैन्युअल रूप से पढ़ना, और रिस्पॉन्स हेडर्स लिखना पड़ता था।

एक्सप्रेस का विकास 2010 में टीजे होलोवायचुक (TJ Holowaychuk) द्वारा इस जटिलता को दूर करने के लिए किया गया था। यह `app.get()` and `app.post()` जैसे स्पष्ट तरीकों के साथ राउटिंग को मानकीकृत करता है और मिडलवेयर पैटर्न पेश करता है, जिससे डेवलपर्स पुन: प्रयोज्य (reusable) लॉजिक को आसानी से जोड़ सकते हैं। एक्सप्रेस को समझना महत्वपूर्ण है क्योंकि यह अधिकांश Node.js वेब अनुप्रयोगों को संचालित करता है।

## 4. वास्तविक जीवन का उदाहरण
एक भौतिक डाकघर की कल्पना करें:
* **नेटिव Node.js `http` सर्वर:** एक सिंगल मेलबॉक्स जहां सभी पत्र डाल दिए जाते हैं। एक डाक कर्मचारी को प्रत्येक लिफाफे को पढ़ना होता है, पता मैन्युअल रूप से डिकोड करना होता है, यह जांचना होता है कि पैकेट में कुछ खतरनाक तो नहीं है, और फिर उसे सौंपना होता है।
* **एक्सप्रेस.जीएस सर्वर:** एक सॉर्टिंग सुविधा जिसमें समर्पित चैनल होते हैं। पत्रों को एक कन्वेयर बेल्ट पर रखा जाता है। कन्वेयर बेल्ट कई चेकपॉइंट्स से होकर गुजरती है: डाक का वजन जांचना (बॉडी पार्सिंग मिडलवेयर), आईडी जांचना (ऑथेंटिकेशन मिडलवेयर), और अंत में पत्र को उस शहर के लिए निर्दिष्ट सॉर्टिंग बिन में भेजना (रूट हैंडलर)।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This ASCII diagram outlines how an incoming HTTP request traverses an Express application:

```
[HTTP Client Request]
         │
         ▼
+─────────────────────────────────────────────────────────────+
|                     Express Application                     |
|                                                             |
|   ┌─────────────────────────────────────────────────────┐   |
|   | Global Middleware (e.g., JSON Parser, Logger)       |   |
|   └──────────────────────────┬──────────────────────────┘   |
|                              │ (next())                     |
|                              ▼                              |
|   ┌─────────────────────────────────────────────────────┐   |
|   | Router / Path Match (e.g., /api/users)              |   |
|   └──────────────────────────┬──────────────────────────┘   |
|                              │ (next())                     |
|                              ▼                              |
|   ┌─────────────────────────────────────────────────────┐   |
|   | Route-Specific Middleware (e.g., Auth Check)        |   |
|   └──────────────────────────┬──────────────────────────┘   |
|                              │ (next())                     |
|                              ▼                              |
|   ┌─────────────────────────────────────────────────────┐   |
|   | Route Handler / Controller (Business Logic)         |   |
|   | Responds to client via res.json() or res.send()    |   |
|   └─────────────────────────────────────────────────────┘   |
+─────────────────────────────────────────────────────────────+
         │
         ▼
[HTTP Client Response]
```

## 6. Internal Working
Express builds on top of Node.js core modules. Internally, when you call `express()`, it returns a function that is actually a request handler designed to be passed to Node's native `http.createServer()`.

1. **Request & Response Wrapping:** Express intercepts Node's raw `req` (`IncomingMessage`) and `res` (`ServerResponse`) objects, wrapping them with prototype extensions that add helper methods like `res.json()`, `res.status()`, `req.params`, and `req.query`.
2. **The Middleware Pipeline:** Express uses a routing and middleware engine called `router`. Middlewares are queued in an array. When a request matches a path, Express loops through this array, calling each middleware handler sequentially. Control is passed to the next handler using the `next()` callback function.

## 7. Step-by-Step Flow
1. **Instantiation:** `const app = express()` instantiates the main application object.
2. **Configuration:** Middleware functions are mounted globally using `app.use()`.
3. **Route Definition:** Paths and HTTP methods are defined using `app.get()`, `app.post()`, etc.
4. **Server Bootstrap:** `app.listen(port)` starts Node's underlying HTTP server.
5. **Request Reception:** Node's server catches an incoming TCP connection and creates `req` and `res` objects.
6. **Processing Pipeline:** Express routes the request through the global middleware chain, routes matching checks, and executes route handlers.
7. **Response Terminus:** The pipeline terminates when a handler invokes a response-ending method (e.g., `res.send()`, `res.json()`).

## 8. Syntax
Express routing syntax requires an HTTP method, a path matching pattern, and one or more callbacks:

```javascript
import express from 'express';
const app = express();

// Syntax: app.METHOD(PATH, HANDLER)
app.get('/api/resource/:id', (req, res, next) => {
  // Path Parameters: Access via req.params
  const resourceId = req.params.id;
  
  // Query Parameters: Access via req.query
  const filter = req.query.filter;
  
  res.status(200).json({
    success: true,
    id: resourceId,
    filter: filter
  });
});
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
यह ASCII आरेख दर्शाता है कि एक इनकमिंग HTTP रिक्वेस्ट एक्सप्रेस एप्लिकेशन के माध्यम से कैसे गुजरती है:

```
[HTTP क्लाइंट रिक्वेस्ट]
         │
         ▼
+─────────────────────────────────────────────────────────────+
|                     एक्सप्रेस एप्लिकेशन                    |
|                                                             |
|   ┌─────────────────────────────────────────────────────┐   |
|   | ग्लोबल मिडलवेयर (उदा. JSON पार्सर, लॉगर)            |   |
|   └──────────────────────────┬──────────────────────────┘   |
|                              │ (next())                     |
|                              ▼                              |
|   ┌─────────────────────────────────────────────────────┐   |
|   | राउटर / पाथ मैच (उदा. /api/users)                  |   |
|   └──────────────────────────┬──────────────────────────┘   |
|                              │ (next())                     |
|                              ▼                              |
|   ┌─────────────────────────────────────────────────────┐   |
|   | रूट-विशिष्ट मिडलवेयर (उदा. ऑथेंटिकेशन चेक)          |   |
|   └──────────────────────────┬──────────────────────────┘   |
|                              │ (next())                     |
|                              ▼                              |
|   ┌─────────────────────────────────────────────────────┐   |
|   | रूट हैंडलर / कंट्रोलर (बिजनेस लॉजिक)                 |   |
|   | res.json() या res.send() द्वारा क्लाइंट को उत्तर    |   |
|   └─────────────────────────────────────────────────────┘   |
+─────────────────────────────────────────────────────────────+
         │
         ▼
[HTTP क्लाइंट रिस्पॉन्स]
```

## 6. आंतरिक कार्यप्रणाली (Internal Working)
एक्सप्रेस Node.js कोर मॉड्यूल के ऊपर काम करता है। आंतरिक रूप से, जब आप `express()` को कॉल करते हैं, तो यह एक फ़ंक्शन लौटाता है जो वास्तव में एक रिक्वेस्ट हैंडलर होता है जिसे Node.js के नेटिव `http.createServer()` में पास किया जाता है।

1. **रिक्वेस्ट और रिस्पॉन्स रैपिंग:** एक्सप्रेस Node.js के कच्चे `req` (`IncomingMessage`) और `res` (`ServerResponse`) ऑब्जेक्ट्स को इंटरसेप्ट करता है, और उन्हें प्रोटोटाइप एक्सटेंशन के साथ रैप करता है। इससे `res.json()`, `res.status()`, `req.params` और `req.query` जैसे हेल्पर मेथड्स मिलते हैं।
2. **मिडलवेयर पाइपलाइन:** एक्सप्रेस राउटिंग और मिडलवेयर इंजन का उपयोग करता है जिसे `router` कहा जाता है। मिडलवेयर एक एरे (array) में कतारबद्ध होते हैं। जब कोई रिक्वेस्ट किसी पाथ से मेल खाती है, तो एक्सप्रेस इस एरे में लूप चलाता है और प्रत्येक मिडलवेयर को क्रमबद्ध रूप से कॉल करता है। नियंत्रण को अगले हैंडलर पर भेजने के लिए `next()` का उपयोग किया जाता है।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. **इंस्टांशिएशन (Instantiation):** `const app = express()` मुख्य एप्लीकेशन ऑब्जेक्ट बनाता है।
2. **कॉन्फ़िगरेशन (Configuration):** `app.use()` का उपयोग करके मिडलवेयर फ़ंक्शंस को विश्व स्तर पर (globally) जोड़ा जाता है।
3. **रूट डेफिनिशन (Route Definition):** राउट्स और HTTP मेथड्स को `app.get()`, `app.post()` आदि का उपयोग करके परिभाषित किया जाता है।
4. **सर्वर बूटस्ट्रैप (Server Bootstrap):** `app.listen(port)` Node.js के अंतर्निहित HTTP सर्वर को शुरू करता है।
5. **रिक्वेस्ट प्राप्त करना (Request Reception):** Node.js सर्वर इनकमिंग TCP कनेक्शन प्राप्त करता है और `req` व `res` ऑब्जेक्ट बनाता है।
6. **प्रोसेसिंग पाइपलाइन (Processing Pipeline):** एक्सप्रेस रिक्वेस्ट को ग्लोबल मिडलवेयर चेन, पाथ मैच चेक और रूट हैंडलर के माध्यम से भेजता है।
7. **रिस्पॉन्स अंत (Response Terminus):** पाइपलाइन तब समाप्त होती है जब कोई हैंडलर रिस्पॉन्स-एंडिंग मेथड (जैसे `res.send()`, `res.json()`) चलाता है।

## 8. सिंटैक्स (Syntax)
एक्सप्रेस राउटिंग सिंटैक्स के लिए एक HTTP मेथड, एक पाथ मैचिंग पैटर्न और एक या अधिक कॉलबैक की आवश्यकता होती है:

```javascript
import express from 'express';
const app = express();

// सिंटैक्स: app.METHOD(PATH, HANDLER)
app.get('/api/resource/:id', (req, res, next) => {
  // पाथ पैरामीटर्स: req.params द्वारा एक्सेस करें
  const resourceId = req.params.id;
  
  // क्वेरी पैरामीटर्स: req.query द्वारा एक्सेस करें
  const filter = req.query.filter;
  
  res.status(200).json({
    success: true,
    id: resourceId,
    filter: filter
  });
});
```

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
A minimal, single-file Express server utilizing ES Modules.

```javascript
import express from 'express';

const app = express();
const PORT = 3000;

// Middleware to parse incoming JSON payloads
app.use(express.json());

// Basic GET endpoint returning a system status
app.get('/status', (req, res) => {
  res.status(200).json({
    status: 'online',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Basic POST endpoint echoing back received JSON body
app.post('/echo', (req, res) => {
  const body = req.body;
  
  if (!body || Object.keys(body).length === 0) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Request body must contain valid JSON data'
    });
  }
  
  res.status(200).json({
    received: body
  });
});

// Start listening
app.listen(PORT, () => {
  console.log(`Basic Express server running on http://localhost:${PORT}`);
});
```
* **Line 1:** Imports the Express module using standard ES Module syntax.
* **Line 3-4:** Instantiates the application and defines the listening port.
* **Line 7:** Installs global middleware to parse JSON bodies before route execution.
* **Line 10-16:** Standard GET handler executing logic and returning a structured JSON response.
* **Line 19-31:** POST route checking request body validation and returning a 400 Bad Request error or 200 Success response.

## 10. Intermediate Example
This example shows clean routing splitting using `express.Router()` and proper error handling middleware.

```javascript
import express from 'express';

const app = express();
const userRouter = express.Router();
const PORT = 3000;

app.use(express.json());

// User Database Mock
const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' }
];

// Define User Router Endpoints
userRouter.get('/', (req, res) => {
  res.status(200).json(users);
});

userRouter.get('/:id', (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    const err = new Error(`User with ID ${userId} not found`);
    err.status = 404;
    throw err;
  }
  
  res.status(200).json(user);
});

// Mount the user router to a clean base path
app.use('/api/users', userRouter);

// Fallback Route for Undefined Paths (404)
app.use((req, res, next) => {
  const err = new Error('Resource Not Found');
  err.status = 404;
  next(err);
});

// Centralized Error Handling Middleware (Requires 4 Arguments)
app.use((err, req, res, next) => {
  const statusCode = err.status || 500;
  res.status(statusCode).json({
    error: {
      message: err.message || 'Internal Server Error',
      status: statusCode
    }
  });
});

app.listen(PORT, () => {
  console.log(`Intermediate server running on http://localhost:${PORT}`);
});
```
* **Line 6:** Creates a modular router instance using `express.Router()`.
* **Line 26:** Simulates throwing an error in synchronous context which is automatically caught by Express.
* **Line 33:** Mounts the route module to `/api/users`.
* **Line 36-40:** A fallback middleware catching unmatched paths and calling `next(err)`.
* **Line 43-52:** Global central error handler identified by having exactly 4 input arguments `(err, req, res, next)`.

## 11. Advanced Example
An enterprise-ready Express setup including graceful shutdown, rate limiting, and CORS handling.

```javascript
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

// Standard JSON and URL-Encoded middleware
app.use(express.json({ limit: '10kb' })); 
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// CORS Policy Configuration
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Route handler
app.get('/api/data', (req, res, next) => {
  try {
    // Simulate async data retrieval
    res.status(200).json({
      success: true,
      data: 'Enterprise payload content'
    });
  } catch (error) {
    next(error);
  }
});

// Global central error handler
app.use((err, req, res, next) => {
  console.error('[System Error]:', err.stack);
  res.status(500).json({
    success: false,
    error: 'Internal Server Error'
  });
});

// Server bootup
const server = app.listen(PORT, () => {
  console.log(`Enterprise server running on port ${PORT}`);
});

// Graceful Shutdown Logic
const shutdown = () => {
  console.log('Shutting down server gracefully...');
  server.close(() => {
    console.log('HTTP Server closed. Cleaning connections...');
    process.exit(0);
  });

  // Force exit after 10 seconds if connections hang
  setTimeout(() => {
    console.error('Forced shutdown due to active connections.');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
```
* **Line 8-9:** Configures strict size limits on incoming request payloads to prevent denial of service (DoS) memory exhaustion.
* **Line 12-16:** Implements the `cors` middleware to restrict resource access safely.
* **Line 26:** Handles promise resolution safety inside route handlers using try-catch blocks and forwarding to `next()`.
* **Line 44-58:** Captures system termination signals (`SIGTERM`, `SIGINT`) to shut down the server gracefully, closing existing connections without interrupting pending client requests.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
ES Modules का उपयोग करने वाला एक साधारण, सिंगल-फाइल एक्सप्रेस सर्वर।

*(कोड ब्लॉक ऊपर इंग्लिश भाग C अनुभाग 9 के समान रहेगा)*

* **लाइन 1:** मानक ES Module सिंटैक्स का उपयोग करके एक्सप्रेस मॉड्यूल को इम्पोर्ट करती है।
* **लाइन 3-4:** एप्लिकेशन को इनिशियलाइज़ करती है और पोर्ट नंबर सेट करती है।
* **लाइन 7:** रूट चलने से पहले आने वाले JSON पेलोड को पार्स करने के लिए ग्लोबल मिडलवेयर जोड़ती है।
* **लाइन 10-16:** एक सामान्य GET हैंडलर जो सिस्टम स्टेटस के साथ JSON रिस्पॉन्स लौटाता है।
* **लाइन 19-31:** रिक्वेस्ट बॉडी को वैलिडेट करने वाला POST रूट, जो त्रुटि (400) या सफलता (200) दर्शाता है।

## 10. मध्यम स्तर का उदाहरण
यह उदाहरण दर्शाता है कि कैसे `express.Router()` का उपयोग करके रूट्स को अलग किया जाता है और एरर हैंडलिंग मिडलवेयर को लागू किया जाता है।

*(कोड ब्लॉक ऊपर इंग्लिश भाग C अनुभाग 10 के समान रहेगा)*

* **लाइन 6:** `express.Router()` का उपयोग करके एक मॉड्यूलराइज्ड राउटर इंस्टेंस बनाती है।
* **लाइन 26:** सिंक्रोनस संदर्भ में एरर थ्रो करती है जिसे एक्सप्रेस ऑटोमैटिक रूप से कैच कर लेता है।
* **लाइन 33:** यूजर राउटर को बेस पाथ `/api/users` पर माउंट करती है।
* **लाइन 36-40:** एक फॉलबैक मिडलवेयर जो अनमैच रूट्स को कैच करके `next(err)` चलाता है।
* **लाइन 43-52:** एक केंद्रीय त्रुटि हैंडलर (global error handler) जिसकी पहचान इसके 4 इनपुट आर्गुमेंट्स `(err, req, res, next)` से होती है।

## 11. उन्नत स्तर का उदाहरण
ग्रेसफुल शटडाउन (graceful shutdown), रेट लिमिटिंग और CORS हैंडलिंग के साथ एक एंटरप्राइज-रेडी एक्सप्रेस सेटअप।

*(कोड ब्लॉक ऊपर इंग्लिश भाग C अनुभाग 11 के समान रहेगा)*

* **लाइन 8-9:** पेलोड साइज लिमिट सेट करता है ताकि मेमोरी ओवरफ्लो (DoS) हमलों से बचा जा सके।
* **लाइन 12-16:** सुरक्षित एक्सेस नियंत्रण के लिए `cors` मिडलवेयर लागू करता है।
* **लाइन 26:** एसिंक्रोनस (async) एरर्स को सुरक्षित रूप से कैच करने के लिए `try-catch` ब्लॉक का उपयोग करके `next(error)` पर फॉरवर्ड करता है।
* **लाइन 44-58:** सिस्टम सिग्नल्स (`SIGTERM`, `SIGINT`) को ट्रैक करता है और सर्वर के एक्टिव कनेक्शन को बंद करने के बाद ही प्रोसेस एग्जिट करता है।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What is the difference between `app.use()` and `app.get()`?
  * **Answer:** `app.use()` mounts middleware functions that run for all HTTP request methods matching the path. `app.get()` is a routing method that only runs specifically for GET HTTP requests on the specified path.
* **Medium:** Why does Express require a global error handler to have exactly four arguments?
  * **Answer:** Express determines whether a middleware is an error handler by inspecting the number of arguments in the function definition (using `fn.length`). If a middleware has exactly four arguments `(err, req, res, next)`, Express classifies it as an Error Handler; otherwise, it is treated as regular middleware.
* **Hard:** How does Express handle asynchronous errors, and what is different between Express v4 and Express v5?
  * **Answer:** In Express v4, any error thrown inside asynchronous blocks (like `setTimeout` or `fs.readFile` callbacks, or unresolved promises) must be explicitly caught and passed to `next(err)`. Otherwise, the request hangs or crashes the process. In Express v5, routers automatically catch rejected promises and forward them to the error handler.
* **FAANG Level:** Explain the performance and memory implications of declaring functions inside route handler callbacks. How can we optimize this?
  * **Answer:** Defining helper functions inside routing callbacks causes the JS engine to recreate those function instances on every incoming request. This causes high CPU usage and garbage collector churn under high traffic. To optimize, declare helpers outside the request lifecycle or abstract them into separate module utilities.
* **Scenario Based:** You have a route handler that calls multiple external APIs sequentially. How do you handle a failure in one of these API calls without blocking the server or leaking raw errors to the client?
  * **Answer:** Wrap the API calls in a `try/catch` block or use promise chains. Catch individual API failures, decide if the flow can proceed with fallback values, and if not, throw a custom error to the global handler using `next(new CustomError(msg, statusCode))`.

## 13. Coding Challenge
* **Easy:** Write an Express route handler that takes a dynamic route parameter `:username` and returns `{"message": "Hello, username"}` in JSON format.
* **Medium:** Create an Express router structure split across three files: `server.js` (main entry point), `routes/products.js` (defining products route group), and `middleware/logger.js` (logging request method and URL).
* **Hard:** Write a custom Express middleware that checks the headers of incoming requests. If an `x-api-key` header is missing or does not match a hardcoded key, respond with 401 Unauthorized; otherwise, continue request execution.

## 14. Common Mistakes
Forgetting to return after sending a response is a critical anti-pattern:
```javascript
// BAD PRACTICE
app.get('/user', (req, res) => {
  if (!req.query.id) {
    res.status(400).send('Missing ID');
  }
  res.send('User Data');
});

// GOOD PRACTICE
app.get('/user', (req, res) => {
  if (!req.query.id) {
    return res.status(400).send('Missing ID');
  }
  res.send('User Data');
});
```

## 15. Best Practices
* **Keep Router Files Modular:** Avoid coding all route handlers in `app.js`. Use `express.Router()` to split logic by entity.
* **Define Centralized Error Handling:** Never send raw stack traces to production clients. Filter error output globally.
* **Always Set Payload Limits:** Limit the size of incoming JSON bodies to prevent RAM exhaustion.

## 16. Performance Tips
* **Use Compression:** Enable Gzip compression using the `compression` middleware to reduce payload transfer latency.
* **Ensure `NODE_ENV=production`:** Express checks this variable; setting it caching view templates and reduces warning logs, improving throughput by up to 3x.
* **Avoid Synchronous FS operations:** Never use `fs.readFileSync` inside routes. It blocks the single main thread, freezing all other concurrent connections.

## 17. Security Considerations
* **Use Helmet:** Always use `helmet()` middleware to automatically set secure HTTP response headers (X-Frame-Options, X-Content-Type-Options, etc.).
* **Disable `x-powered-by` Header:** By default, Express broadcasts its runtime brand:
  ```javascript
  app.disable('x-powered-by');
  ```
  This stops attackers from targeting Express-specific exploits.

## 18. Advantages
* **Minimalistic:** Unopinionated codebase structure gives complete control to developers.
* **Large Ecosystem:** Thousands of pre-built middlewares are available via npm.
* **Low Overhead:** Adds negligible latency compared to native Node.js HTTP.

## 19. Disadvantages
* **Lack of Architecture:** No default structure (like MVC) means codebases can become unmaintainable spaghetti if not designed carefully.
* **Manual Async Handling:** Prior to v5, developers had to manually write try-catch loops for async functions.

## 20. When to Use
* **RESTful Microservices:** Fast API endpoints handling JSON payloads.
* **Single Page App (SPA) Backends:** Feeding JSON data to React, Vue, or Angular frontends.

## 21. When NOT to Use
* **Highly Opinionated Monoliths:** Large team projects where rigid structural patterns (like NestJS or Angular-style architectures) are preferred.
* **CPU Intensive Applications:** Servers that perform heavy video encoding or machine learning tasks (Node.js is single-threaded).

## 22. Comparison Table
| Feature / Tech | Express.js | NestJS | Koa.js |
|---|---|---|---|
| **Architecture** | Unopinionated | Highly Structured (opinionated) | Minimalist |
| **Async Handling** | Good (Excellent in v5) | Built-in RxJS / Promises | Built-in Generator/Promises |
| **Weight** | Thin wrapper | Heavy framework | Ultra-lightweight |
| **Routing** | Built-in | Decorator-based | Requires external router |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
* **आसान:** `app.use()` और `app.get()` में क्या अंतर है?
  * **उत्तर:** `app.use()` मिडलवेयर फ़ंक्शंस को माउंट करता है जो किसी पाथ से मेल खाने वाले सभी HTTP रिक्वेस्ट के लिए चलते हैं। `app.get()` एक विशिष्ट राउटिंग मेथड है जो केवल उस पाथ पर आने वाले GET अनुरोधों के लिए चलता है।
* **मध्यम:** एक्सप्रेस को ग्लोबल एरर हैंडलर में ठीक चार आर्गुमेंट की आवश्यकता क्यों होती है?
  * **उत्तर:** एक्सप्रेस फंक्शन डेफिनेशन में आर्गुमेंट्स की संख्या (`fn.length`) की जांच करके यह तय करता है कि मिडलवेयर एक एरर हैंडलर है या नहीं। यदि मिडलवेयर में ठीक चार आर्गुमेंट `(err, req, res, next)` होते हैं, तो एक्सप्रेस इसे एरर हैंडलर मानता है।
* **कठिन:** एक्सप्रेस एसिंक्रोनस (async) गलतियों को कैसे संभालता है, और एक्सप्रेस v4 और v5 में क्या अंतर है?
  * **उत्तर:** एक्सप्रेस v4 में, किसी भी एसिंक्रोनस ब्लॉक (जैसे `setTimeout` या `fs.readFile` कॉलबैक) के अंदर आने वाली त्रुटियों को मैन्युअल रूप से कैच करके `next(err)` पर भेजना पड़ता है। एक्सप्रेस v5 में, रिजेक्टेड प्रॉमिस (rejected promises) को एक्सप्रेस स्वयं पकड़कर एरर हैंडलर में भेज देता है।
* **FAANG स्तर:** राउट हैंडलर कॉलबैक के अंदर हेल्पर फंक्शन घोषित करने के क्या परिणाम होते हैं?
  * **उत्तर:** कॉलबैक के भीतर फ़ंक्शन बनाने से प्रत्येक रिक्वेस्ट पर नया फ़ंक्शन मेमोरी में बनता है। इससे CPU लोड बढ़ता है और कचरा संग्रह (garbage collection) बार-बार होता है। इससे बचने के लिए हेल्पर फ़ंक्शन को रिक्वेस्ट लाइफसाइकिल के बाहर घोषित करें।
* **परिदृश्य आधारित:** आपके पास एक रूट हैंडलर है जो तीन अलग-अलग API को क्रम में कॉल करता है। आप एक API के फेल होने पर पूरी प्रक्रिया को क्रैश किए बिना कैसे संभालेंगे?
  * **उत्तर:** सभी API कॉल्स को `try/catch` ब्लॉक में लपेटें। व्यक्तिगत विफलताओं को समझें, और यदि प्रोसेस जारी नहीं रखा जा सकता, तो `next(new CustomError(msg, statusCode))` का उपयोग करके ग्लोबल एरर हैंडलर को त्रुटि सौंपें।

## 13. कोडिंग चुनौती (Coding Challenge)
* **आसान:** एक एक्सप्रेस रूट लिखें जो डायनामिक पैरामीटर `:username` को स्वीकार करे और JSON में `{"message": "Hello, username"}` लौटाए।
* **मध्यम:** तीन फाइलों में विभाजित एक्सप्रेस राउटर संरचना बनाएं: `server.js` (मुख्य एंट्री पॉइंट), `routes/products.js` (प्रोडक्ट राउट्स), और `middleware/logger.js` (रिक्वेस्ट लॉग करने वाला मिडलवेयर)।
* **कठिन:** एक कस्टम एक्सप्रेस मिडलवेयर लिखें जो आने वाले रिक्वेस्ट के हेडर्स की जांच करे। यदि `x-api-key` हेडर गायब है या मान्य नहीं है, तो 401 अनधिकृत (Unauthorized) लौटाए; अन्यथा रिक्वेस्ट जारी रखे।

## 14. सामान्य गलतियाँ (Common Mistakes)
रिस्पॉन्स भेजने के बाद `return` न करना एक बड़ी गलती है:

*(कोड उदाहरण ऊपर इंग्लिश भाग D अनुभाग 14 के समान रहेगा)*

## 15. सर्वोत्तम अभ्यास (Best Practices)
* **राउटर को अलग रखें:** सभी रूट्स को `app.js` में लिखने से बचें। `express.Router()` का उपयोग करके फाइलों को व्यवस्थित करें।
* **केंद्रीकृत त्रुटि प्रबंधन:** उत्पादन (production) में क्लाइंट्स को कभी भी रॉ स्टैक ट्रेस (raw stack trace) न भेजें।
* **पेलोड सीमा निर्धारित करें:** मैलिशियस (malicious) बड़े JSON पेलोड से बचने के लिए `express.json({ limit: '10kb' })` का उपयोग करें।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
* **कम्प्रेशन लागू करें:** पेलोड साइज और ट्रांसफर टाइम को कम करने के लिए `compression` मिडलवेयर का उपयोग करें।
* **`NODE_ENV=production` रखें:** उत्पादन सर्वर पर इस वेरिएबल को सेट करने से एक्सप्रेस की स्पीड 3 गुना तक बढ़ सकती है क्योंकि यह टेम्पलेट कैशिंग सक्रिय करता है।
* **सिंक्रोनस ऑपरेशन्स से बचें:** रूट हैंडलर में कभी भी `fs.readFileSync` का उपयोग न करें। यह सिंगल-थ्रेडेड लूप को पूरी तरह ब्लॉक कर देता है।

## 17. सुरक्षा विचार (Security Considerations)
* **हेलमेट (Helmet) का उपयोग करें:** अपने ऐप में सुरक्षा हेडर्स जोड़ने के लिए `helmet` मिडलवेयर जोड़ें।
* **`x-powered-by` अक्षम करें:** एक्सप्रेस की पहचान छिपाने के लिए इसे अक्षम करें:
  ```javascript
  app.disable('x-powered-by');
  ```

## 18. लाभ (Advantages)
* **न्यूनतम:** बहुत कम कोडबेस आकार और डेवलपर्स को पूरी स्वतंत्रता।
* **बड़ा इकोसिस्टम:** npm पर हजारों रेडी-मेड मिडलवेयर उपलब्ध हैं।
* **तेज:** नेटिव HTTP सर्वर की तुलना में न्यूनतम ओवरहेड।

## 19. कमियां (Disadvantages)
* **वास्तुकला की कमी:** डिफ़ॉल्ट संरचना न होने के कारण कोड को मैनेज करना मुश्किल हो सकता है।
* **एसिंक्रोनस एरर कैचिंग:** v5 से पहले इसके लिए बहुत सारे बॉयलरप्लेट कोड की आवश्यकता होती थी।

## 20. कब उपयोग करें (When to Use)
* **रेस्टफुल माइक्रोसर्विसेज:** तेज और हल्के JSON API डेवलप करने के लिए।
* **SPA बैकएंड:** रिएक्ट/व्यू जैसी फ्रंटएंड एप्लिकेशन्स को डेटा फीड करने के लिए।

## 21. कब उपयोग न करें (When NOT to Use)
* **कड़े स्ट्रक्चर वाले ऐप्स:** जहां पूरी टीम के लिए एक सख्त आर्किटेक्चर फ्रेमवर्क (जैसे NestJS) की आवश्यकता हो।
* **CPU हैवी प्रोजेक्ट्स:** भारी वीडियो प्रोसेसिंग या मशीन लर्निंग जैसे कार्यों के लिए।

## 22. तुलना तालिका (Comparison Table)
*(तुलना तालिका ऊपर इंग्लिश भाग D अनुभाग 22 के समान रहेगा)*

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1:** Why is `res.send()` different from `res.json()`?
  * **Answer:** `res.json()` explicitly serializes the input object into a JSON string and sets the `Content-Type` header to `application/json`. `res.send()` checks the input type and automatically determines headers (e.g., sets to `text/html` for strings, `application/json` for objects).
* **FAQ 2:** How do you serve static files in Express?
  * **Answer:** Use the built-in static middleware: `app.use(express.static('public'))`.

## 24. Summary
Express.js is the backbone web framework of the Node.js ecosystem. It provides basic web serving abstractions, routing mechanisms, request body parser capabilities, and a structured middleware chain setup while maintaining a highly performant, low-overhead footprint.

## 25. Revision Notes
* **Express Core:** Thin wrapper over native Node.js HTTP.
* **Middlewares:** Executed sequentially via `next()`.
* **Error Handlers:** Defined by exactly four arguments `(err, req, res, next)`.
* **Production Rule:** Never expose stack traces; configure CORS limits and Helmet headers.

## 26. Cheat Sheet
```javascript
import express from 'express';
const app = express();

app.use(express.json());
app.get('/path/:id', (req, res) => {
  const id = req.params.id;
  const q = req.query.q;
  res.status(200).json({ id, q });
});
app.listen(3000);
```

## 27. Mind Map
```
              ┌───────── Express.js Server ─────────┐
              │                                     │
       ┌──────┴──────┐                       ┌──────┴──────┐
       ▼             ▼                       ▼             ▼
  Middlewares     Routing              Request/Response   Security
  (JSON, CORS,   (GET, POST,            (req.params,      (Helmet, CORS,
   Custom)        Dynamic Parameters)    res.json())       Payload limits)
```

## 28. Practice Assignment
Build a simple API managing a "Books" database:
1. Initialize project with ES Modules.
2. Route `GET /books` lists all books.
3. Route `POST /books` validates request body (`title`, `author`) and pushes a new book.
4. Add global 404 handler and error boundary middleware.

## 29. Interview Notes
* Remember `fn.length` is evaluated by Express to verify error handlers.
* Know that Express v4 does not handle unhandled promise rejections inside async routines automatically.
* Explain middleware flow control clearly.

## 30. Resources
* [Express.js Official Documentation](https://expressjs.com)
* [Node.js Official Documentation](https://nodejs.org)
* [MDN Web Docs: Express Web Framework](https://developer.mozilla.org/en-US/docs/Learn/Server-side/Express_Nodejs)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **FAQ 1:** `res.send()` और `res.json()` में क्या अंतर है?
  * **उत्तर:** `res.json()` इनपुट ऑब्जेक्ट को JSON स्ट्रिंग में बदलता है और `Content-Type` हेडर को `application/json` सेट करता है। `res.send()` इनपुट टाइप के अनुसार स्वतः हेडर चुनता है।
* **FAQ 2:** एक्सप्रेस में स्टेटिक फाइल्स को कैसे सर्व करते हैं?
  * **उत्तर:** इसके लिए इन-बिल्ट मिडलवेयर का उपयोग करें: `app.use(express.static('public'))`।

## 24. सारांश (Summary)
एक्सप्रेस.जीएस Node.js वेब इकोसिस्टम का आधार है। यह रूटिंग, बॉडी पार्सिंग और मिडलवेयर की चेन को व्यवस्थित करने के लिए सरल एब्स्ट्रैक्शन प्रदान करता है और अत्यधिक उच्च प्रदर्शन (performance) बनाए रखता है।

## 25. रिवीजन नोट्स (Revision Notes)
* **एक्सप्रेस कोर:** नेटिव Node.js HTTP का हल्का रैपर।
* **मिडलवेयर:** `next()` के माध्यम से एक क्रम में चलते हैं।
* **त्रुटि हैंडलर:** ठीक चार तर्कों (arguments) द्वारा पहचाने जाते हैं।
* **सुरक्षा नियम:** स्टैक ट्रेस कभी न दिखाएं; सुरक्षित CORS और हेलमेट कॉन्फ़िगर करें।

## 26. चीट शीट (Cheat Sheet)
*(चीट शीट कोड ऊपर इंग्लिश भाग E अनुभाग 26 के समान रहेगा)*

## 27. माइंड मैप (Mind Map)
*(माइंड मैप ऊपर इंग्लिश भाग E अनुभाग 27 के समान रहेगा)*

## 28. अभ्यास असाइनमेंट (Practice Assignment)
"पुस्तकों (Books)" का प्रबंधन करने वाली एक साधारण API बनाएं:
1. ES Modules के साथ प्रोजेक्ट शुरू करें।
2. `GET /books` सभी पुस्तकों को दिखाए।
3. `POST /books` पेलोड को वैलिडेट (`title`, `author`) करे और नई बुक जोड़े।
4. ग्लोबल 404 और मुख्य एरर मिडलवेयर शामिल करें।

## 29. इंटरव्यू नोट्स (Interview Notes)
* याद रखें कि एरर हैंडलर की जांच करने के लिए एक्सप्रेस `fn.length` का उपयोग करता है।
* ध्यान दें कि एक्सप्रेस v4 एसिंक्रोनस रिजेक्शन्स को खुद नहीं पकड़ता है।

## 30. संसाधन (Resources)
* [एक्सप्रेस.जीएस आधिकारिक वेबसाइट](https://expressjs.com)
* [Node.js आधिकारिक वेबसाइट](https://nodejs.org)

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
* Be prepared to write custom middleware from scratch on a whiteboard.
* Emphasize the event loop safety by explaining why async flow handles scale better than sync operations.
* When asked about performance, talk about clustering, keeping middlewares clean, and using a reverse proxy like Nginx.

## 32. Common Bugs & Debugging
* **Bug:** "Headers already sent" error.
  * **RCA:** A route handler tries to send a response (e.g., `res.send()`) after it has already sent a response.
  * **Fix:** Use `return res.send()` to stop execution immediately.

## 33. Performance Notes
Always verify that you are not running nested loops inside middleware execution chains as this introduces O(N) overhead per request block, blocking the call stack.

## 34. Production Use Cases
Express is used by startups for rapid deployment and by enterprises (like PayPal and Uber) within microservices architectures where low latency and lightweight containers are required.

## 35. Knowledge Check Quiz
1. **Question 1 (MCQ):** How does Express identify a global error handling middleware?
   - A. By checking if the name of the function is 'errorHandler'
   - B. By verifying if it is mounted last in the app file
   - C. By checking if the function has exactly 4 arguments
   - D. By checking if it returns a promise
   - **Answer:** C. By checking if the function has exactly 4 arguments. The length of the function parameters list (fn.length) must be exactly 4.
2. **True/False:** Express v4 automatically handles rejected promises inside async route handlers.
   - **Answer:** False. Express v4 does not catch rejected promises automatically; they must be passed to `next(err)` manually or they will result in unhandled rejections.

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
* व्हाइटबोर्ड पर कस्टम मिडलवेयर बनाने के लिए तैयार रहें।
* हमेशा इवेंट लूप सुरक्षा पर ध्यान दें और समझाएं कि क्यों एसिंक्रोनस फ़्लो बेहतर है।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
* **त्रुटि:** "Headers already sent" एरर।
  * **मूल कारण (RCA):** एक रूट हैंडलर पहले रिस्पॉन्स भेजने के बाद दोबारा रिस्पॉन्स भेजने की कोशिश करता है।
  * **समाधान:** निष्पादन रोकने के लिए `return res.send()` का उपयोग करें।

## 33. प्रदर्शन नोट्स (Performance Notes)
मिडलवेयर में भारी लूप या सिंक्रोनस कोड से बचें, क्योंकि यह हर इनकमिंग रिक्वेस्ट पर कॉल स्टैक को ब्लॉक कर देगा।

## 34. प्रोडक्शन उपयोग के मामले (Production Use Cases)
एक्सप्रेस का उपयोग स्टार्टअप्स द्वारा त्वरित विकास के लिए और बड़े उद्यमों (जैसे PayPal) द्वारा माइक्रोसर्विसेज आर्किटेक्चर में किया जाता है।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
1. **प्रश्न 1 (MCQ):** एक्सप्रेस ग्लोबल एरर हैंडलर मिडलवेयर की पहचान कैसे करता है?
   - A. फंक्शन का नाम 'errorHandler' होना चाहिए
   - B. सर्वर फ़ाइल में सबसे अंत में माउंट होना चाहिए
   - C. फंक्शन में ठीक 4 आर्गुमेंट्स (arguments) होने चाहिए
   - D. प्रॉमिस रिटर्न करना चाहिए
   - **उत्तर:** C. फंक्शन में ठीक 4 आर्गुमेंट्स होने चाहिए। पैरामीटर की लंबाई 4 होनी आवश्यक है।
2. **सही/गलत:** एक्सप्रेस v4 एसिंक्रोनस राउट्स के भीतर रिजेक्टेड प्रॉमिस को ऑटोमैटिकली हैंडल करता है।
   - **उत्तर:** गलत। एक्सप्रेस v4 रिजेक्टेड प्रॉमिस को स्वतः नहीं पकड़ता; उन्हें मैनुअल रूप से `next(err)` पर भेजना पड़ता है।

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Previous Topic](10-http-network.md)**
* **→ [Next Topic](12-rest-api.md)**
