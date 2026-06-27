# 🟢 REST API Design | रेस्ट एपीआई डिजाइन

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
| **Topic Number** | 12 |
| **Difficulty** | 🟢 Beginner / 🟡 Intermediate |
| **Prerequisites** | Topic 11 (Express.js Framework), HTTP Protocol knowledge |
| **Required Knowledge**| JSON, HTTP Methods, Status Codes, Request/Response cycle |
| **Estimated Reading Time** | 25 Minutes |
| **Estimated Practice Time**| 45 Minutes |
| **Total Completion Time**  | 70 Minutes |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `REST`, `API`, `HTTP Methods`, `Status Codes`, `Idempotency`, `Statelessness` |
| **Aliases** | `REST API`, `RESTful APIs`, `RESTful Web Services` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Define the core architectural constraints of REST (Representational State Transfer).
* **Objective 2:** Design clean, resource-oriented endpoint structures using proper HTTP methods and status codes.
* **Objective 3:** Construct safe, idempotent RESTful route logic inside Node.js and Express servers.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Formatting API routes following standard RESTful naming conventions.
* Parsing dynamic URL parameters and query strings safely.
* Structuring standardized, bilingually readable JSON responses.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[Express.js Framework](topics/11-express-frameworks.md)` ➔ **Current Topic: REST API Design** ➔ `[Middleware Architecture](topics/13-middleware.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**REST API Design**

## 2. Introduction
REST (Representational State Transfer) is an architectural style designed for network-based applications. It relies on a stateless, client-server, cacheable communications protocol—typically HTTP.

A REST API allows different software programs to talk to one another by exposing "resources" (objects, data, or services) via standardized URLs. Instead of calling arbitrary actions (like `/getUserData` or `/updateBalance`), REST maps actions to standard HTTP methods (GET, POST, PUT, DELETE) executed on noun-based paths representing resources (like `/users` or `/accounts`).

## 3. Why this Topic Exists
Before REST gained prominence, web integrations relied heavily on complex protocols like SOAP (Simple Object Access Protocol) or RPC (Remote Procedure Call). These protocols used rigid, heavily formatted XML schemas and often required custom client drivers. They were hard to scale and debug.

REST, formalized by Roy Fielding in his 2000 doctoral dissertation, simplifies web services by reusing the existing infrastructure of the HTTP protocol. By using plain JSON, descriptive URLs, standard response headers, and stateless caching, REST became the architectural engine of the modern web, microservices, and mobile-backend communications.

## 4. Real World Example
Imagine a library catalog system:
* **RPC (Old approach):** You call specialized functions: `/findBookByTitle?name=Hamlet`, `/addNewBookToShelf`, `/removeBookFromSystem?id=12`.
* **REST (Modern approach):** You interact with a "book resource" at a uniform URL `/books` using standard HTTP actions:
  * `GET /books` retrieves the list of books.
  * `GET /books/12` retrieves the specific book with ID 12.
  * `POST /books` creates a new book in the catalog.
  * `DELETE /books/12` removes the book from the shelf.

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**रेस्ट एपीआई डिजाइन (REST API Design)**

## 2. परिचय
REST (Representational State Transfer) एक आर्किटेक्चरल शैली है जिसे नेटवर्क-आधारित अनुप्रयोगों के लिए डिज़ाइन किया गया है। यह मुख्य रूप से एक स्टेटलेस (stateless), क्लाइंट-सर्वर (client-server), और कैश करने योग्य (cacheable) संचार प्रोटोकॉल—आमतौर पर HTTP पर निर्भर करता है।

एक REST API विभिन्न सॉफ्टवेयर प्रोग्रामों को मानकीकृत URLs के माध्यम से "संसाधनों (resources)" (जैसे ऑब्जेक्ट्स, डेटा या सेवाएं) प्रदर्शित करके एक दूसरे से बात करने की अनुमति देता है। मनमाने कार्यों (जैसे `/getUserData` या `/updateBalance`) को कॉल करने के बजाय, REST क्रियाओं को मानक HTTP विधियों (GET, POST, PUT, DELETE) के साथ मैप करता है जो संसाधनों का प्रतिनिधित्व करने वाले संज्ञा-आधारित (noun-based) पाथ्स (जैसे `/users` या `/accounts`) पर निष्पादित होती हैं।

## 3. यह विषय क्यों मौजूद है
REST के लोकप्रिय होने से पहले, वेब इंटीग्रेशन मुख्य रूप से SOAP (Simple Object Access Protocol) या RPC (Remote Procedure Call) जैसे जटिल प्रोटोकॉल पर निर्भर करते थे। इन प्रोटोकॉल में बहुत ही जटिल XML स्कीमा की आवश्यकता होती थी, जिन्हें स्केल करना और डीबग करना कठिन होता था।

रॉय फील्डिंग (Roy Fielding) द्वारा वर्ष 2000 में अपने डॉक्टरेट शोध प्रबंध में औपचारिक रूप दिए गए REST ने HTTP प्रोटोकॉल के मौजूदा बुनियादी ढांचे का पुनः उपयोग करके वेब सेवाओं को सरल बना दिया। सरल JSON, वर्णनात्मक (descriptive) URLs, मानक रिस्पॉन्स हेडर्स और स्टेटलेस कैशिंग का उपयोग करके, REST आधुनिक वेब और माइक्रोसर्विसेज का मुख्य इंजन बन गया।

## 4. वास्तविक जीवन का उदाहरण
एक लाइब्रेरी कैटलॉग सिस्टम की कल्पना करें:
* **RPC (पुराना तरीका):** आप विशिष्ट कार्यों को कॉल करते हैं: `/findBookByTitle?name=Hamlet`, `/addNewBookToShelf`, `/removeBookFromSystem?id=12`।
* **REST (आधुनिक तरीका):** आप एक ही URL `/books` पर मानक HTTP क्रियाओं का उपयोग करके "पुस्तक संसाधन (book resource)" के साथ बातचीत करते हैं:
  * `GET /books` पुस्तकों की सूची प्राप्त करता है।
  * `GET /books/12` आईडी 12 वाली विशिष्ट पुस्तक प्राप्त करता है।
  * `POST /books` कैटलॉग में एक नई पुस्तक बनाता है।
  * `DELETE /books/12` शेल्फ से पुस्तक को हटाता है।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This ASCII flow chart diagrams the interaction of REST HTTP methods, URIs, and HTTP status codes:

```
[ Client Request ]
       │
       ├─► GET    /api/items     (Read All)  ──► [Server] ──► 200 OK (JSON Array)
       ├─► GET    /api/items/42  (Read One)  ──► [Server] ──► 200 OK or 404 Not Found
       ├─► POST   /api/items     (Create)    ──► [Server] ──► 201 Created (New Object)
       ├─► PUT    /api/items/42  (Replace)   ──► [Server] ──► 200 OK or 204 No Content
       └─► DELETE /api/items/42  (Delete)    ──► [Server] ──► 200 OK or 204 No Content
```

## 6. Internal Working
When building REST APIs in Express.js:
1. **Routing Resolution:** The Express Router parses incoming URL strings, matches them against path regexes, and populates `req.params` (e.g., matching `/items/:id` extract the ID value).
2. **Idempotency & Safety:** REST systems assume specific methods behave predictably:
   * **Safe Methods:** `GET` and `HEAD` must not modify resource state. They can be called repeatedly without side effects.
   * **Idempotent Methods:** `GET`, `PUT`, and `DELETE` must produce the same server-side resource state regardless of whether they are run once or multiple times.
   * **Non-Idempotent Methods:** `POST` and `PATCH` modify state sequentially. Sending three duplicate `POST` requests creates three distinct records.

## 7. Step-by-Step Flow
1. **Endpoint Design:** Define plural nouns for resources (e.g., `/api/v1/orders`).
2. **HTTP Method Binding:** Map database actions (CRUD) to HTTP verbs.
3. **Request Parsing:** Server receives the request, extracts route parameters, parses JSON body payload, and checks query parameters (for sorting/filtering).
4. **Validation:** Checks if incoming fields meet formatting criteria.
5. **State Execution:** Performs database operations.
6. **Status Mapping:** Sends response using exact REST codes (201 for creation, 400 for bad input, 404 for missing resources).

## 8. Syntax
A template routing signature expressing standard REST concepts in Node/Express:

```javascript
import express from 'express';
const router = express.Router();

// REST Collection Endpoint
router.route('/items')
  .get((req, res) => {
    // GET: Fetch list of items, handle query string parsing
    const search = req.query.q;
    res.status(200).json({ data: [] });
  })
  .post((req, res) => {
    // POST: Create resource
    const newPayload = req.body;
    res.status(201).json({ created: newPayload });
  });

// REST Individual Resource Endpoint
router.route('/items/:id')
  .get((req, res) => {
    const id = req.params.id;
    res.status(200).json({ id, status: 'found' });
  })
  .put((req, res) => {
    const id = req.params.id;
    res.status(200).json({ id, status: 'updated/replaced' });
  })
  .delete((req, res) => {
    const id = req.params.id;
    res.status(204).send(); // 204 No Content
  });
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
यह ASCII प्रवाह चार्ट रेस्ट HTTP विधियों, URIs और HTTP स्टेटस कोड की बातचीत को दर्शाता है:

```
[ क्लाइंट रिक्वेस्ट ]
       │
       ├─► GET    /api/items     (सभी पढ़ें)   ──► [सर्वर] ──► 200 OK (JSON एरे)
       ├─► GET    /api/items/42  (एक पढ़ें)    ──► [सर्वर] ──► 200 OK या 404 Not Found
       ├─► POST   /api/items     (बनाएं)     ──► [सर्वर] ──► 201 Created (नया ऑब्जेक्ट)
       ├─► PUT    /api/items/42  (बदलें)     ──► [सर्वर] ──► 200 OK या 204 No Content
       └─► DELETE /api/items/42  (हटाएं)     ──► [सर्वर] ──► 200 OK या 204 No Content
```

## 6. आंतरिक कार्यप्रणाली (Internal Working)
Express.js में REST APIs बनाते समय:
1. **राउटिंग रिज़ॉल्यूशन (Routing Resolution):** एक्सप्रेस राउटर आने वाले URL को पार्स करता है, उसे पाथ रेगुलर एक्सप्रेशंस से मैच करता है, और `req.params` को भरता है (उदा. `/items/:id` से आईडी निकालना)।
2. **आइडम्पोटेंसी और सुरक्षा (Idempotency & Safety):** रेस्ट सिस्टम्स में कुछ विशिष्ट विधियां पूर्वानुमेय (predictably) रूप से कार्य करती हैं:
   * **सुरक्षित विधियाँ (Safe Methods):** `GET` और `HEAD` को संसाधन की स्थिति में बदलाव नहीं करना चाहिए।
   * **आइडम्पोटेंट विधियाँ (Idempotent Methods):** `GET`, `PUT`, और `DELETE` का परिणाम हमेशा समान होना चाहिए, चाहे उन्हें एक बार चलाया जाए या कई बार।
   * **नॉन-आइडम्पोटेंट विधियाँ (Non-Idempotent Methods):** `POST` और `PATCH` सर्वर की स्थिति में बदलाव करते हैं। तीन डुप्लिकेट `POST` रिक्वेस्ट भेजने से तीन अलग रिकॉर्ड बनेंगे।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. **एंडपॉइंट डिजाइन:** संसाधनों के लिए बहुवचन संज्ञाएं (plural nouns) निर्धारित करें (जैसे `/api/v1/orders`)।
2. **HTTP मेथड बाइंडिंग:** डेटाबेस ऑपरेशन्स (CRUD) को HTTP वर्ब्स के साथ जोड़ें।
3. **रिक्वेस्ट पार्सिंग:** सर्वर रिक्वेस्ट प्राप्त करता है, पैरामीटर्स निकालता है, JSON पेलोड पार्स करता है, और क्वेरी पैरामीटर्स की जांच करता है।
4. **सत्यापन (Validation):** जाँचता है कि इनपुट फ़ील्ड्स मान्य हैं या नहीं।
5. **डेटाबेस निष्पादन:** डेटाबेस में बदलाव लागू करता है।
6. **स्टेटस मैपिंग:** सटीक रेस्ट कोड (जैसे क्रिएशन के लिए 201, इनपुट त्रुटि के लिए 400, गायब रिसोर्स के लिए 404) के साथ रिस्पॉन्स भेजता है।

## 8. सिंटैक्स (Syntax)
एक्सप्रेस राउटर में मानक REST अवधारणाओं को दर्शाने वाला सिंटैक्स:

*(सिंटैक्स कोड ऊपर इंग्लिश भाग B अनुभाग 8 के समान रहेगा)*

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
A standard RESTful CRUD route setup representing an inventory system.

```javascript
import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

let products = [
  { id: 1, name: 'Laptop', price: 999 },
  { id: 2, name: 'Phone', price: 499 }
];

// GET: Retrieve all products
app.get('/api/products', (req, res) => {
  res.status(200).json(products);
});

// POST: Create a new product
app.post('/api/products', (req, res) => {
  const { name, price } = req.body;
  
  if (!name || !price) {
    return res.status(400).json({ error: 'Name and price are required' });
  }

  const newProduct = {
    id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
    name,
    price: Number(price)
  };

  products.push(newProduct);
  res.status(201).json(newProduct); // 201 Created
});

// DELETE: Remove a product (Idempotent)
app.delete('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  products = products.filter(p => p.id !== id);
  res.status(204).send(); // 204 No Content
});

app.listen(PORT, () => {
  console.log(`REST API running on http://localhost:${PORT}`);
});
```
* **Line 14:** `GET /api/products` returns the current resource state with a 200 OK status code.
* **Line 19:** `POST /api/products` accepts input and returns 201 Created on successful execution.
* **Line 35:** `DELETE /api/products/:id` updates state and responds with 204 No Content.

## 10. Intermediate Example
REST API featuring route validation, dynamic query filtering, pagination, and unified error responses.

```javascript
import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

const users = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  role: i % 2 === 0 ? 'admin' : 'member'
}));

// GET /api/users with pagination and filter query parameters
app.get('/api/users', (req, res, next) => {
  try {
    const { role, page = 1, limit = 5 } = req.query;
    
    let filteredUsers = users;
    if (role) {
      filteredUsers = users.filter(u => u.role === role.toLowerCase());
    }

    const startIndex = (Number(page) - 1) * Number(limit);
    const endIndex = startIndex + Number(limit);
    const paginatedResult = filteredUsers.slice(startIndex, endIndex);

    res.status(200).json({
      success: true,
      meta: {
        totalItems: filteredUsers.length,
        currentPage: Number(page),
        totalPages: Math.ceil(filteredUsers.length / Number(limit))
      },
      data: paginatedResult
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/users/:id - Fetch single resource with type safety validation
app.get('/api/users/:id', (req, res, next) => {
  const userId = Number(req.params.id);
  if (isNaN(userId)) {
    return res.status(400).json({ error: 'User ID must be a valid integer' });
  }

  const user = users.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ error: `User with ID ${userId} not found` });
  }

  res.status(200).json(user);
});

// Centralized error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`Intermediate REST API running on http://localhost:${PORT}`);
});
```
* **Line 16:** Utilizes destructuring to read query filters (`role`), and pagination bounds (`page`, `limit`).
* **Line 41:** Performs path validation to prevent processing queries with illegal characters or NaN keys.
* **Line 46:** Validates resource existence, returning a clean 404 response to signal missing entity status.

## 11. Advanced Example
An enterprise-grade REST API utilizing HTTP header negotiations, PATCH partial updates, ETag caching, and rate limiting headers.

```javascript
import express from 'express';
import crypto from 'crypto';

const app = express();
const PORT = 3000;

app.use(express.json());

// In-Memory Database
const orders = new Map([
  [1, { id: 1, item: 'Keyboard', status: 'pending', price: 150 }]
]);

// Helper to generate hash ETag
const generateETag = (data) => {
  return crypto.createHash('md5').update(JSON.stringify(data)).digest('hex');
};

// GET /api/orders/:id with HTTP ETag validation
app.get('/api/orders/:id', (req, res) => {
  const id = Number(req.params.id);
  const order = orders.get(id);

  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  const etag = generateETag(order);
  
  // Set headers
  res.setHeader('ETag', etag);
  res.setHeader('Cache-Control', 'public, max-age=60');

  // Check if-none-match header for caching
  if (req.headers['if-none-match'] === etag) {
    return res.status(304).end(); // 304 Not Modified
  }

  res.status(200).json(order);
});

// PATCH /api/orders/:id (Partial Update)
app.patch('/api/orders/:id', (req, res) => {
  const id = Number(req.params.id);
  const order = orders.get(id);

  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  // Selective update logic
  const updates = req.body;
  const updatedOrder = { ...order, ...updates };
  
  // Save changes
  orders.set(id, updatedOrder);

  // Return updated entity
  res.status(200).json(updatedOrder);
});

app.listen(PORT, () => {
  console.log(`Enterprise REST API running on http://localhost:${PORT}`);
});
```
* **Line 14:** MDN hashing routine producing an ETag payload identifier based on the resource properties.
* **Line 31-33:** Implements client-side HTTP cache validation using `if-none-match` headers. Returns status code 304 Not Modified to bypass JSON payload transfer when the resource is unchanged.
* **Line 39:** Implements the `PATCH` verb which handles partial mutations of properties without replacing the whole resource.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
एक इन्वेंट्री सिस्टम का प्रतिनिधित्व करने वाला मानक RESTful CRUD रूट सेटअप।

*(कोड ब्लॉक ऊपर इंग्लिश भाग C अनुभाग 9 के समान रहेगा)*

* **लाइन 14:** `GET /api/products` वर्तमान रिसोर्स की स्थिति को 200 OK स्टेटस कोड के साथ लौटाता है।
* **लाइन 19:** `POST /api/products` इनपुट स्वीकार करता है और सफल निर्माण पर 201 Created लौटाता है।
* **लाइन 35:** `DELETE /api/products/:id` डेटा को अपडेट करता है और 204 No Content रिस्पॉन्स लौटाता है।

## 10. मध्यम स्तर का उदाहरण
रूट वैलिडेशन, डायनेमिक क्वेरी फ़िल्टरिंग, पेजिनेशन और केंद्रीकृत त्रुटि रिस्पॉन्स वाला REST API।

*(कोड ब्लॉक ऊपर इंग्लिश भाग C अनुभाग 10 के समान रहेगा)*

* **लाइन 16:** क्वेरी फ़िल्टर (`role`) और पेजिनेशन सीमाओं (`page`, `limit`) को पढ़ने के लिए डिस्ट्रक्चरिंग का उपयोग करता है।
* **लाइन 41:** इनवैलिड आईडी की जांच करने के लिए पाथ वैलिडेशन (path validation) लागू करता है।
* **लाइन 46:** रिसोर्स की उपस्थिति सत्यापित करता है, और न मिलने पर 404 रिस्पॉन्स लौटाता है।

## 11. उन्नत स्तर का उदाहरण
HTTP हेडर नेगोशिएशन, PATCH आंशिक अपडेट, ETag कैशिंग और रेट लिमिटिंग हेडर्स के साथ एक एंटरप्राइज-ग्रेड REST API।

*(कोड ब्लॉक ऊपर इंग्लिश भाग C अनुभाग 11 के समान रहेगा)*

* **लाइन 14:** रिसोर्स के आधार पर ETag जेनरेट करने के लिए MD5 हैशिंग रूटीन का उपयोग करता है।
* **लाइन 31-33:** `if-none-match` हेडर का उपयोग करके कैश वैलिडेशन लागू करता है। रिसोर्स न बदलने पर 304 Not Modified भेजता है ताकि बैंडविड्थ बचे।
* **लाइन 39:** आंशिक बदलाव के लिए `PATCH` वर्ब को लागू करता है।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What are the key properties of the HTTP GET method?
  * **Answer:** HTTP GET is **safe** (it must not modify resource state) and **idempotent** (requesting it multiple times returns the same result and state without extra effects).
* **Medium:** What is the difference between PUT and PATCH in a REST API?
  * **Answer:** `PUT` replaces the entire resource. If some optional parameters are missing in the request, the database record updates to null or default values. `PATCH` is for partial updates, changing only the fields provided in the body.
* **Hard:** How do you handle database transaction failures under high concurrency for POST requests in an idempotent manner?
  * **Answer:** Introduce idempotency keys (typically UUIDs sent in headers like `Idempotency-Key`). Keep a registry of keys in Redis with short TTLs. If the key exists, return the cached result of the original transaction; otherwise, execute the transaction.
* **FAANG Level:** Explain how REST leverages HTTP Cache-Control and ETags to minimize latency and server CPU loads.
  * **Answer:** The server returns an `ETag` (a hash of the resource data) and `Cache-Control: max-age` in response headers. On subsequent requests, the browser sends the hash in `If-None-Match`. The server calculates the database hash; if it matches, it aborts execution early and responds with 304 Not Modified, preventing full serialization and payload transport.
* **Scenario Based:** You need to design an endpoint where users can purchase items. Is `POST /items/1/purchase` RESTful? If not, how do you fix it?
  * **Answer:** It is not RESTful because "purchase" is a verb. Instead, treat the action as creating a new resource, e.g., `POST /orders` or `POST /transactions` with a body pointing to item 1.

## 13. Coding Challenge
* **Easy:** Create an Express router that returns a list of items on `GET /api/v1/items` with a status code of 200.
* **Medium:** Design a route `GET /api/v1/search` that reads query parameters `query` and `category` and returns a 400 Bad Request if `query` is missing.
* **Hard:** Build a route `POST /api/v1/jobs` that accepts a JSON payload. Implement an idempotency check: if the client passes an `x-idempotency-key` header that has been used in the last 60 seconds, reject the request with 409 Conflict.

## 14. Common Mistakes
Using verbs instead of nouns in URI paths is a classic mistake:
```javascript
// BAD PRACTICE: RPC style masquerading as REST
app.post('/api/deleteUser/:id', (req, res) => { ... });

// GOOD PRACTICE: Proper REST endpoint structure
app.delete('/api/users/:id', (req, res) => { ... });
```

## 15. Best Practices
* **Use Plural Nouns:** Keep resource URIs plural (e.g., `/users` instead of `/user`).
* **Handle API Versioning:** Embed versioning in the URL path (e.g., `/api/v1/products`) to prevent breaking legacy client applications.
* **Utilize Correct Status Codes:** Do not return 200 OK for everything. Use 201 for creations, 204 for deletions, and 404 for missing routes.

## 16. Performance Tips
* **Implement Pagination:** Never return an unbounded dataset. Default to a small limit (e.g., 20 items per page) to save DB and network processing resources.
* **Support Header Caching:** Set Cache-Control flags for resources that do not change frequently (like static product configurations).

## 17. Security Considerations
* **Input Sanitization:** Always validate and sanitize parameters (params, query, body) to prevent SQL or NoSQL Injection.
* **Rate Limiting:** Protect your endpoints with rate limiting to prevent DDoS attempts or brute-force API calls.

## 18. Advantages
* **Decoupled Client-Server:** Clients do not need to know the database structure; they interact only with the resource paths.
* **Statelessness:** Scale servers horizontally since no sessions are saved on individual application servers.

## 19. Disadvantages
* **Over-fetching / Under-fetching:** REST returns predefined resource shapes, which might send too much data (over-fetching) or require multiple client calls (under-fetching).
* **Chained Calls:** Retrieving nested structures requires multiple sequential GET requests (e.g., fetching users, then orders, then order items).

## 20. When to Use
* **Public Web APIs:** E-commerce integrations, payment gateways, public resource indexes.
* **Microservice Communications:** Simple, stateless REST connections between services.

## 21. When NOT to Use
* **Highly Dynamic Real-time Data:** Live chat applications or multiplayer gaming dashboards (use WebSockets or gRPC instead).
* **Highly Connected Graph Data:** Apps with complex recursive relations (GraphQL is a better fit here).

## 22. Comparison Table
| Feature / Tech | REST API | GraphQL | gRPC |
|---|---|---|---|
| **Protocol** | HTTP/1.1 or HTTP/2 | HTTP/1.1 or HTTP/2 | HTTP/2 |
| **Data Format** | JSON (commonly) | JSON | Protocol Buffers (Binary) |
| **Over-fetching** | Yes (returns all fields) | No (queries specific fields) | No (payload strict definition) |
| **State** | Stateless | Stateless | Stateless / Streaming |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
* **आसान:** HTTP GET मेथड के मुख्य गुण क्या हैं?
  * **उत्तर:** HTTP GET **सुरक्षित (safe)** है (यह डेटा नहीं बदलता) और **आइडम्पोटेंट (idempotent)** है (इसे बार-बार चलाने से समान परिणाम मिलता है)।
* **मध्यम:** REST API में PUT और PATCH में क्या अंतर है?
  * **उत्तर:** `PUT` पूरे रिसोर्स को बदल देता है। यदि कोई पैरामीटर रिक्वेस्ट में गायब है, तो वह नल (null) हो जाता है। `PATCH` आंशिक अपडेट (partial update) के लिए है, जो केवल भेजे गए फ़ील्ड को बदलता है।
* **कठिन:** उच्च समवर्तीता (high concurrency) के तहत POST अनुरोधों को आइडम्पोटेंट बनाने के लिए आप क्या करेंगे?
  * **उत्तर:** आईडीempotency कीज़ (जैसे `Idempotency-Key` हेडर में UUID) का उपयोग करें। इसे Redis में शॉर्ट TTL के साथ सेव करें। यदि वही की फिर से आती है, तो पुराना कैश्ड परिणाम लौटाएं।
* **FAANG स्तर:** REST कैसे HTTP Cache-Control और ETags का लाभ उठाता है?
  * **उत्तर:** सर्वर रिस्पॉन्स में `ETag` (डेटा का हैश) और `Cache-Control` हेडर भेजता है। अगली बार, ब्राउज़र `If-None-Match` में हैश भेजता है। यदि हैश समान है, तो सर्वर डेटाबेस का पूरा पेलोड भेजने के बजाय 304 Not Modified लौटाता है।
* **परिदृश्य आधारित:** क्या `POST /items/1/purchase` रेस्टफुल है? यदि नहीं, तो कैसे सुधारें?
  * **उत्तर:** यह रेस्टफुल नहीं है क्योंकि "purchase" एक क्रिया (verb) है। इसके बजाय, एक नया ऑर्डर रिसोर्स बनाने का तरीका अपनाएं, जैसे: `POST /orders` जिसमें पेलोड में आइटम 1 हो।

## 13. कोडिंग चुनौती (Coding Challenge)
* **आसान:** एक एक्सप्रेस राउटर बनाएं जो `GET /api/v1/items` पर 200 स्टेटस के साथ आइटम्स की लिस्ट लौटाए।
* **मध्यम:** `GET /api/v1/search` रूट बनाएं जो `query` और `category` को पढ़े और `query` गायब होने पर 400 Bad Request लौटाए।
* **कठिन:** एक `POST /api/v1/jobs` रूट बनाएं जो JSON पेलोड स्वीकार करे। एक `x-idempotency-key` हेडर जोड़ें। यदि वह कुंजी पिछले 60 सेकंड में उपयोग की गई है, तो 409 Conflict एरर लौटाएं।

## 14. सामान्य गलतियाँ (Common Mistakes)
URI पाथ में संज्ञाओं (nouns) के स्थान पर क्रियाओं (verbs) का उपयोग करना एक सामान्य गलती है:

*(कोड उदाहरण ऊपर इंग्लिश भाग D अनुभाग 14 के समान रहेगा)*

## 15. सर्वोत्तम अभ्यास (Best Practices)
* **बहुवचन संज्ञाओं का उपयोग करें:** रिसोर्स मार्ग हमेशा बहुवचन में रखें (जैसे `/users`)।
* **API वर्ज़निंग:** पाथ में वर्ज़न डालें (जैसे `/api/v1/products`) ताकि पुराने ऐप्स क्रैश न हों।
* **सटीक स्टेटस कोड:** हमेशा 200 OK न भेजें। 201 (बनाने के लिए), 204 (हटाने के लिए) और 404 (गायब रिसोर्स के लिए) का उपयोग करें।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
* **पेजिनेशन:** कभी भी एक बार में पूरा डेटा न लौटाएं। कम लिमिट सेट करें (उदा. 20) ताकि डेटाबेस लोड कम हो।
* **हेडर कैशिंग:** उन संसाधनों के लिए `Cache-Control` सेट करें जो बार-बार नहीं बदलते।

## 17. सुरक्षा विचार (Security Considerations)
* **इनपुट सैनिटाइजेशन:** SQL या NoSQL इंजेक्शन से बचने के लिए सभी पैरामीटर्स को वैलिडेट और सैनिटाइज करें।
* **रेट लिमिटिंग:** अपने एंडपॉइंट्स को सुरक्षित करने के लिए रेट लिमिटर लगाएं ताकि रोबोटिक या अनधिकृत रिक्वेस्ट रोकी जा सकें।

## 18. लाभ (Advantages)
* **क्लाइंट-सर्वर का अलगाव:** क्लाइंट को डेटाबेस की आंतरिक संरचना जानने की आवश्यकता नहीं होती।
* **स्टेटलेसनेस:** सर्वर पर कोई सत्र (session) सहेजा नहीं जाता, जिससे इसे आसानी से स्केल किया जा सकता है।

## 19. कमियां (Disadvantages)
* **ओवर-फ़ेचिंग (Over-fetching):** आवश्यकता से अधिक डेटा मिलना।
* **मल्टीपल कॉल्स:** संबंधित डेटा प्राप्त करने के लिए बार-बार अलग-अलग GET कॉल करनी पड़ती हैं।

## 20. कब उपयोग करें (When to Use)
* **सार्वजनिक वेब APIs:** जैसे ई-कॉमर्स साइट्स, पेमेंट गेटवे या सामान्य डेटा इंडेक्स।
* **माइक्रोसर्विसेज संचार:** सेवाओं के बीच सरल और स्टेटलेस संचार के लिए।

## 21. कब उपयोग न करें (When NOT to Use)
* **रीयल-टाइम ऐप्स:** लाइव चैट या गेमिंग ऐप्स में रेस्ट के बजाय WebSockets का उपयोग करें।
* **कनेक्टेड ग्राफ डेटा:** जटिल संबंधों वाले डेटा के लिए GraphQL अधिक उपयोगी है।

## 22. तुलना तालिका (Comparison Table)
*(तुलना तालिका ऊपर इंग्लिश भाग D अनुभाग 22 के समान रहेगा)*

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1:** Should REST endpoints end with a trailing slash (e.g., `/users/`)?
  * **Answer:** Standard API design patterns recommend omitting trailing slashes, as they can cause redirection overhead or create duplicate index patterns.
* **FAQ 2:** Is JSON the only allowed data format in REST?
  * **Answer:** No. REST is format-independent. You can use XML, YAML, HTML, or even plain text, though JSON is the de facto standard.

## 24. Summary
REST APIs model web interactions around resource-based nouns (URIs) combined with standardized HTTP verbs (GET, POST, PUT, DELETE, PATCH). REST enforces stateless communication, meaning every request must contain all context needed to execute.

## 25. Revision Notes
* **Resource Mapping:** Nouns in URIs, verbs in HTTP methods.
* **Status Rules:** 200 OK, 201 Created, 204 No Content, 400 Bad Request, 404 Not Found, 500 Internal Error.
* **Method Safety:** GET must never modify database state.
* **State Management:** Stateless servers enable easy horizontal scaling.

## 26. Cheat Sheet
```javascript
// REST conventions cheatsheet
// GET    /api/v1/posts      -> Get all posts
// POST   /api/v1/posts      -> Create a post
// GET    /api/v1/posts/:id  -> Get post by id
// PUT    /api/v1/posts/:id  -> Replace post
// DELETE /api/v1/posts/:id  -> Delete post
```

## 27. Mind Map
```
                     ┌────────── REST API ──────────┐
                     │                              │
        ┌────────────┴────────────┐    ┌────────────┴────────────┐
        ▼                         ▼    ▼                         ▼
   Constraints                HTTP Verbs  Status Codes        Payload Info
 (Stateless, Client-Server,   (GET, POST, (2xx success,       (Headers, JSON,
  Cacheable, Uniform URI)      PUT, PATCH) 4xx client error)   Params, Query)
```

## 28. Practice Assignment
Create a REST API managing "Employees":
1. Implement `GET /employees` supporting `limit` and `department` queries.
2. Implement `POST /employees` validating emails.
3. Implement `PUT /employees/:id` and `DELETE /employees/:id`.
4. Run locally and verify response headers.

## 29. Interview Notes
* Be clear about the difference between safe and idempotent methods.
* Focus on how to structure resource-nested routes (e.g., `/users/:userId/orders`).
* Emphasize status codes correctly.

## 30. Resources
* [Roy Fielding's Dissertation on REST](https://www.ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm)
* [HTTP Status Code Registry (IANA)](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **FAQ 1:** क्या REST एंडपॉइंट्स के अंत में ट्रेलिंग स्लैश (जैसे `/users/`) होना चाहिए?
  * **उत्तर:** एपीआई डिज़ाइन मानकों के अनुसार इसे छोड़ देना बेहतर है, क्योंकि यह रीडायरेक्शन ओवरहेड पैदा कर सकता है।
* **FAQ 2:** क्या REST में केवल JSON ही डेटा फॉर्मेट उपयोग किया जा सकता है?
  * **उत्तर:** नहीं, REST स्वतंत्र है। आप XML या YAML का उपयोग भी कर सकते हैं, लेकिन JSON सबसे लोकप्रिय मानक है।

## 24. सारांश (Summary)
REST APIs रिसोर्स-आधारित संज्ञाओं (URIs) और मानक HTTP क्रियाओं (GET, POST, PUT, DELETE, PATCH) के इर्द-गिर्द केंद्रित होते हैं। यह स्टेटलेस संचार सुनिश्चित करते हैं।

## 25. रिवीजन नोट्स (Revision Notes)
* **रिसोर्स मैपिंग:** संज्ञाएं URLs में, क्रियाएं HTTP मेथड्स में।
* **स्टेटस कोड्स:** 200 OK, 201 Created, 204 No Content, 400 Bad Request, 404 Not Found, 500 Internal Error।
* **सुरक्षित तरीके:** GET को कभी भी डेटाबेस अपडेट नहीं करना चाहिए।

## 26. चीट शीट (Cheat Sheet)
*(चीट शीट कोड ऊपर इंग्लिश भाग E अनुभाग 26 के समान रहेगा)*

## 27. माइंड मैप (Mind Map)
*(माइंड मैप ऊपर इंग्लिश भाग E अनुभाग 27 के समान रहेगा)*

## 28. अभ्यास असाइनमेंट (Practice Assignment)
"कर्मचारियों (Employees)" का प्रबंधन करने वाली एक REST API बनाएं:
1. `GET /employees` जो `limit` और `department` को स्वीकार करे।
2. `POST /employees` जो ईमेल वैलिडेशन की जांच करे।
3. `PUT /employees/:id` और `DELETE /employees/:id` लागू करें।

## 29. इंटरव्यू नोट्स (Interview Notes)
* सुरक्षित (safe) और आइडम्पोटेंट (idempotent) विधियों के बीच अंतर स्पष्ट रखें।
* नेस्टेड रूट्स को व्यवस्थित करने के तरीकों पर ध्यान दें (जैसे `/users/:userId/orders`)।

## 30. संसाधन (Resources)
* [रॉय फील्डिंग का मूल शोध प्रबंध](https://www.ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm)
* [HTTP स्टेटस कोड्स सूची (IANA)](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml)

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
* Never refer to actions inside the URI when describing REST API endpoints.
* Explain the difference between PATCH and PUT clearly by using DB write metaphors.
* Be ready to discuss versioning strategies (e.g., Header Versioning vs URL Versioning).

## 32. Common Bugs & Debugging
* **Bug:** A GET request performs database writes (e.g., `/api/user?incrementViews=true`).
  * **RCA:** Violates HTTP safety constraints. If a web crawler indexer crawls the link, it triggers state changes unintendedly.
  * **Fix:** Convert structural modifications to `POST` or `PATCH` methods.

## 33. Performance Notes
Always track serialization latency. Generating extremely large JSON structures blocks Node's single thread during JSON formatting.

## 34. Production Use Cases
REST APIs power services globally from simple mobile app backends to complex AWS management APIs.

## 35. Knowledge Check Quiz
1. **Question 1 (MCQ):** Which HTTP method is safe but not idempotent?
   - A. POST
   - B. GET
   - C. PUT
   - D. None of the above
   - **Answer:** D. None of the above. By definition, safe methods (like GET, HEAD) must be idempotent. POST is neither safe nor idempotent.
2. **True/False:** Returning HTTP Status Code 200 for a resource deletion is invalid under REST conventions.
   - **Answer:** False. You can return 200 OK along with a confirmation message body, or 204 No Content with no body. Both are valid.

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
* रेस्ट API एंडपॉइंट्स का वर्णन करते समय कभी भी URI में क्रियाओं (actions) का उल्लेख न करें।
* डेटाबेस राइट्स का उदाहरण देकर PATCH और PUT के अंतर को समझाएं।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
* **त्रुटि:** एक GET रिक्वेस्ट डेटाबेस में डेटा राइट करती है।
  * **मूल कारण (RCA):** यह सुरक्षा सीमा का उल्लंघन है। यदि कोई सर्च इंजन क्रॉलर लिंक को स्कैन करता है, तो डेटा अपने आप बदल जाता है।
  * **समाधान:** सभी डेटा बदलने वाले कार्यों के लिए `POST` या `PATCH` का उपयोग करें।

## 33. प्रदर्शन नोट्स (Performance Notes)
सीरियलाइजेशन ओवरहेड को ट्रैक करें। बहुत बड़े JSON डेटा को फॉर्मेट करने से Node.js का सिंगल थ्रेड ब्लॉक हो सकता है।

## 34. प्रोडक्शन उपयोग के मामले (Production Use Cases)
REST APIs साधारण ऐप्स से लेकर अमेज़न वेब सर्विसेज (AWS) के मैनेजमेंट टूल्स तक पूरे इंटरनेट को संचालित करते हैं।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
1. **प्रश्न 1 (MCQ):** कौन सी HTTP विधि सुरक्षित है लेकिन आइडम्पोटेंट नहीं है?
   - A. POST
   - B. GET
   - C. PUT
   - D. उपरोक्त में से कोई नहीं
   - **उत्तर:** D. उपरोक्त में से कोई नहीं। सुरक्षित विधियों (जैसे GET) को परिभाषा के अनुसार आइडम्पोटेंट होना ही चाहिए। POST न तो सुरक्षित है और न ही आइडम्पोटेंट।
2. **सही/गलत:** रिसोर्स डिलीट होने पर HTTP स्टेटस कोड 200 लौटाना REST नियमों के तहत अमान्य है।
   - **उत्तर:** गलत। आप डेटा डिलीट होने पर 200 OK (मैसेज बॉडी के साथ) या 204 No Content (बिना बॉडी के) दोनों में से कुछ भी भेज सकते हैं। दोनों ही मान्य हैं।

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Previous Topic](11-express-frameworks.md)**
* **→ [Next Topic](13-middleware.md)**
