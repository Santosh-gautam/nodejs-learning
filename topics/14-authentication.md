# 🟢 Authentication & Security | प्रमाणीकरण और सुरक्षा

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
| **Topic Number** | 14 |
| **Difficulty** | 🟡 Intermediate / 🟠 Advanced |
| **Prerequisites** | Topic 11 (Express.js Framework), Topic 13 (Middleware Architecture) |
| **Required Knowledge**| Crypto Basics, Cookies, LocalStorage, HTTP Authorization Headers |
| **Estimated Reading Time** | 25 Minutes |
| **Estimated Practice Time**| 55 Minutes |
| **Total Completion Time**  | 80 Minutes |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `Authentication`, `JWT`, `bcrypt`, `Passwords`, `Cookies`, `Security` |
| **Aliases** | `Auth0`, `JSON Web Token`, `Password Hashing` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Differentiate between Authentication (identifying users) and Authorization (verifying permissions).
* **Objective 2:** Implement secure password storage using `bcrypt` hashing algorithms.
* **Objective 3:** Construct stateless API token guards using JSON Web Tokens (JWT) and secure cookie mechanisms.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Signing, verifying, and decoding JWT payloads securely.
* Creating route guard middlewares to intercept unauthenticated requests.
* Managing secure, HttpOnly, and SameSite cookie configurations.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[Middleware Architecture](topics/13-middleware.md)` ➔ **Current Topic: Authentication & Security** ➔ `[Database Integration](topics/15-database.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**Authentication & Security**

## 2. Introduction
Authentication is the process of verifying who a user is (credentials validation), whereas Authorization determines what actions an authenticated user is allowed to perform (access control).

In Node.js applications, security starts with storing passwords safely. Passwords must never be stored in plain text. Instead, they are hashed using one-way cryptographic algorithms with unique random values called "salts" (using libraries like `bcrypt`). Once a user logs in, we must track their status. This is achieved either through stateful **Session-Cookie** tracking (stored on the server) or stateless **JSON Web Tokens (JWT)** (stored on the client and verified mathematically by the server).

## 3. Why this Topic Exists
In early web systems, databases stored plain-text passwords. When these databases were hacked, millions of users had their credentials leaked. Additionally, early web systems relied solely on stateful sessions. In large-scale systems with millions of active users, session state filled up server memory, making horizontal scaling complex and expensive.

Modern hashing algorithms and stateless token systems solve this. Cryptographic libraries like `bcrypt` make password cracking computationally unfeasible. JWTs allow servers to authenticate requests without storing session files, making it easy to scale backend services horizontally across multiple cloud instances.

## 4. Real World Example
Imagine a high-security office building:
* **Password Hashing:** Your password is like a key card. To prevent duplication, the building doesn't store a mold of your key; it stores a fingerprint scanner profile (hash). When you present your finger, the system calculates your print's hash and matches it against the stored value.
* **Authentication & JWT:** When you check in at the reception, they verify your ID (Authentication). Instead of having security guards remember you (Stateful Session), the receptionist hands you a badge containing a cryptographically signed signature (JWT). Every time you pass a door, the lock verifies the signature on the badge (Authorization) without calling reception.

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**प्रमाणीकरण और सुरक्षा (Authentication & Security)**

## 2. परिचय
प्रमाणीकरण (Authentication) यह सत्यापित करने की प्रक्रिया है कि उपयोगकर्ता कौन है (क्रेडेंशियल सत्यापन), जबकि प्राधिकरण (Authorization) यह तय करता है कि एक प्रमाणित उपयोगकर्ता को कौन से कार्य करने की अनुमति है (पहुंच नियंत्रण)।

Node.js अनुप्रयोगों में, सुरक्षा की शुरुआत पासवर्ड को सुरक्षित रूप से सहेजने से होती है। पासवर्ड को कभी भी प्लेन टेक्स्ट में स्टोर नहीं किया जाना चाहिए। इसके बजाय, उन्हें "साल्ट्स (salts)" (अद्वितीय रैंडम मान) के साथ एकतरफा क्रिप्टोग्राफिक एल्गोरिदम (bcrypt जैसी लाइब्रेरीज़) का उपयोग करके हैश (hash) किया जाता है। एक बार जब कोई उपयोगकर्ता लॉगिन कर लेता है, तो हम उनके स्टेटस को ट्रैक करते हैं। यह या तो स्टेटफुल **सेशन-कुकी** ट्रैकिंग (सर्वर पर स्टोर) या स्टेटलेस **JSON वेब टोकन (JWT)** (क्लाइंट पर स्टोर और सर्वर द्वारा सत्यापित) के माध्यम से किया जाता है।

## 3. यह विषय क्यों मौजूद है
शुरुआती वेब प्रणालियों में, डेटाबेस प्लेन-टेक्स्ट पासवर्ड स्टोर करते थे। जब ये डेटाबेस हैक होते थे, तो लाखों यूजर्स के क्रेडेंशियल लीक हो जाते थे। इसके अलावा, पुराने सिस्टम पूरी तरह से स्टेटफुल सेशन्स पर निर्भर थे। बड़े पैमाने के सिस्टम में सत्रों (sessions) को स्टोर करने से सर्वर की मेमोरी भर जाती थी, जिससे सर्वर को स्केल करना कठिन हो जाता था।

आधुनिक हैशिंग एल्गोरिदम और स्टेटलेस टोकन सिस्टम इसे हल करते हैं। `bcrypt` जैसी लाइब्रेरीज़ पासवर्ड क्रैकिंग को लगभग असंभव बना देती हैं। JWT सर्वर को बिना सेशन फाइल स्टोर किए रिक्वेस्ट को प्रमाणित करने की अनुमति देता है, जिससे बैकएंड सर्विसेज को स्केल करना आसान हो जाता है।

## 4. वास्तविक जीवन का उदाहरण
एक उच्च सुरक्षा वाले कार्यालय भवन की कल्पना करें:
* **पासवर्ड हैशिंग (Password Hashing):** आपका पासवर्ड एक की-कार्ड की तरह है। डुप्लिकेशन से बचने के लिए, सिस्टम आपकी चाबी का सांचा स्टोर नहीं करता; यह फिंगरप्रिंट प्रोफाइल (हैश) स्टोर करता है। जब आप उंगली रखते हैं, तो सिस्टम फिंगरप्रिंट का हैश बनाकर स्टोर किए गए हैश से मिलाता है।
* **प्रमाणीकरण और JWT:** जब आप रिसेप्शन पर चेक-इन करते हैं, तो वे आपकी आईडी सत्यापित करते हैं (प्रमाणीकरण)। सुरक्षा गार्डों द्वारा आपको याद रखने (स्टेटफुल सेशन) के बजाय, रिसेप्शनिस्ट आपको एक हस्ताक्षरित बैज देता है (JWT)। हर बार जब आप किसी दरवाजे से गुजरते हैं, तो ताला बैज पर हस्ताक्षर की जांच करता है (प्राधिकरण)।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This ASCII diagram outlines the stateless JWT authorization lifecycle:

```
[Client]                                                        [Server]
   │                                                               │
   │ 1. POST /login (username, password) ─────────────────────────►│
   │                                                               │ (Verifies hash)
   │◄──────────────────────── 2. Returns JWT Token (Signed) ───────┤ (Signs token)
   │                                                               │
   │                                                               │
   │ 3. GET /profile (Headers: Authorization: Bearer <Token>) ────►│
   │                                                               │ (Decodes &
   │                                                               │  Verifies Signature)
   │◄──────────────────────── 4. Returns 200 OK (User Profile) ────┤
```

## 6. Internal Working
Understanding the internal mechanisms of cryptographic libraries and token generation:
1. **Password Salting & Hashing (bcrypt):** Bcrypt uses the Blowfish cipher block chaining algorithm. It generates a unique random string (salt) and appends it to the password. The hashing routine is run recursively (governed by "salt rounds", e.g., 10 or 12). This builds computational delay (work factor) to slow down brute-force attacks.
2. **JWT Anatomy:** A JWT contains three parts separated by dots (`.`):
   * **Header:** Defines token type and hashing algorithm (e.g. HS256).
   * **Payload:** Contains claims (e.g. user ID, name, token expiration time).
   * **Signature:** A cryptographic hash of Header + Payload signed using a server-side secret key. This prevents clients from tampering with payload data.

## 7. Step-by-Step Flow
1. **Registration:** Server hashes the user password using `bcrypt.hash()` and stores it in the database.
2. **Authentication request:** Client posts login credentials.
3. **Verification:** Server checks the user record and calls `bcrypt.compare()`.
4. **Token Generation:** Upon success, the server signs a payload containing the user ID using a secret key: `jwt.sign(payload, secret, options)`.
5. **Client storage:** The token is returned to the client and stored in cookies (using `HttpOnly` and `Secure` properties).
6. **Authorized requests:** The client includes the token in the `Authorization` header.
7. **Middleware check:** Secure route middleware extracts and validates the token using `jwt.verify()`. If valid, it attaches decoded user context to `req.user` and calls `next()`.

## 8. Syntax
Syntax signatures for bcrypt hashing and JWT token management:

```javascript
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

// 1. Password Hashing Syntax
const saltRounds = 10;
const hashedPassword = await bcrypt.hash('myPlaintextPassword', saltRounds);
const isMatch = await bcrypt.compare('myPlaintextPassword', hashedPassword);

// 2. JWT Signing & Verification Syntax
const secretKey = 'mySuperSecretServerKey';
const token = jwt.sign({ userId: 42, role: 'admin' }, secretKey, { expiresIn: '1h' });
const decoded = jwt.verify(token, secretKey); // Throws error if expired or tampered
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
यह ASCII आरेख स्टेटलेस JWT प्रमाणीकरण लाइफसाइकिल को दर्शाता है:

```
[क्लाइंट]                                                       [सर्वर]
   │                                                               │
   │ 1. POST /login (username, password) ─────────────────────────►│
   │                                                               │ (हैश मिलाता है)
   │◄──────────────────────── 2. JWT टोकन लौटाता है (हस्ताक्षरित) ─┤ (हस्ताक्षर करता है)
   │                                                               │
   │                                                               │
   │ 3. GET /profile (Headers: Authorization: Bearer <Token>) ────►│
   │                                                               │ (डिकोड और
   │                                                               │  हस्ताक्षर चेक करता है)
   │◄──────────────────────── 4. 200 OK (यूजर प्रोफाइल) ───────────┤
```

## 6. आंतरिक कार्यप्रणाली (Internal Working)
क्रिप्टोग्राफिक लाइब्रेरीज़ और टोकन निर्माण की आंतरिक कार्यप्रणाली को समझना:
1. **पासवर्ड साल्टिंग और हैशिंग (bcrypt):** Bcrypt ब्लोफिश सिफर (Blowfish cipher) ब्लॉक चेनिंग एल्गोरिदम का उपयोग करता है। यह एक यूनिक रैंडम स्ट्रिंग (salt) बनाता है और इसे पासवर्ड में जोड़ता है। हैशिंग प्रक्रिया बार-बार दोहराई जाती है (साल्ट राउंड्स द्वारा निर्धारित, उदा. 10 या 12)। यह कंप्यूटर पर गणना का समय बढ़ाता है ताकि क्रैकिंग में अधिक समय लगे।
2. **JWT संरचना:** एक JWT में तीन भाग होते हैं जो डॉट्स (`.`) द्वारा विभाजित होते हैं:
   * **Header (हेडर):** टोकन प्रकार और हैशिंग एल्गोरिदम (उदा. HS256) को परिभाषित करता है।
   * **Payload (पेलोड):** उपयोगकर्ता से संबंधित जानकारी (उदा. यूजर आईडी, नाम, एक्सपायरी टाइम) शामिल होती है।
   * **Signature (हस्ताक्षर):** हेडर और पेलोड का एक क्रिप्टोग्राफिक हैश होता है जिसे सर्वर-साइड गुप्त कुंजी (secret key) का उपयोग करके हस्ताक्षरित किया जाता है।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. **पंजीकरण (Registration):** सर्वर `bcrypt.hash()` का उपयोग करके पासवर्ड हैश करता है और इसे डेटाबेस में सहेजता है।
2. **लॉगिन अनुरोध:** क्लाइंट लॉगिन क्रेडेंशियल सबमिट करता है।
3. **सत्यापन:** सर्वर यूजर रिकॉर्ड की जांच करता है और `bcrypt.compare()` चलाता है।
4. **टोकन जनरेशन:** लॉगिन सफल होने पर सर्वर सीक्रेट की का उपयोग करके पेलोड साइन करता है: `jwt.sign()`.
5. **क्लाइंट स्टोरेज:** टोकन क्लाइंट को लौटाया जाता है और कुकीज़ (सुरक्षित `HttpOnly` कुकीज़) में स्टोर किया जाता है।
6. **सुरक्षित अनुरोध:** क्लाइंट `Authorization` हेडर में टोकन भेजता है।
7. **मिडलवेयर जांच:** ऑथेंटिकेशन मिडलवेयर `jwt.verify()` का उपयोग करके टोकन चेक करता है। वैध होने पर यह `req.user` में डेटा जोड़ता है और `next()` चलाता है।

## 8. सिंटैक्स (Syntax)
Bcrypt हैशिंग और JWT टोकन मैनेजमेंट के लिए सिंटैक्स सिग्नेचर:

*(सिंटैक्स कोड ऊपर इंग्लिश भाग B अनुभाग 8 के समान रहेगा)*

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
A minimal API demonstrating password hashing and validation with bcrypt.

```javascript
import express from 'express';
import bcrypt from 'bcrypt';

const app = express();
const PORT = 3000;
const SALT_ROUNDS = 10;

app.use(express.json());

// Mock DB for user store
const users = [];

app.post('/api/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  // Hash password using bcrypt
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  users.push({
    username,
    password: hashedPassword
  });

  res.status(201).json({ message: 'User registered successfully!' });
});

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);

  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // Safely compare user password with stored hash
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  res.status(200).json({ message: 'Login successful!' });
});

app.listen(PORT, () => {
  console.log(`Bcrypt auth server running on http://localhost:${PORT}`);
});
```
* **Line 21:** Calls asynchronous `bcrypt.hash()` to encrypt the password before saving.
* **Line 39:** Calls `bcrypt.compare()` to check input password against the hashed format. Avoids leaking if the account exists by returning a uniform 401 response on failure.

## 10. Intermediate Example
An API implementing JWT generation, token verification, and route guards.

```javascript
import express from 'express';
import jwt from 'jsonwebtoken';

const app = express();
const PORT = 3000;
const SECRET_KEY = 'mySuperSecretServerKey';

app.use(express.json());

// Authentication Guard Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  // Authorization header shape: "Bearer <token>"
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  // Validate signature
  jwt.verify(token, SECRET_KEY, (err, decodedUser) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    
    // Attach decoded user attributes to request context
    req.user = decodedUser;
    next();
  });
};

// Route generating JWT Token on login success
app.post('/api/login', (req, res) => {
  const { username } = req.body;
  
  // Create signed token with 15-minute expiration
  const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '15m' });
  
  res.status(200).json({ token });
});

// Guarded Route returning user-specific profile details
app.get('/api/profile', authenticateToken, (req, res) => {
  res.status(200).json({
    message: 'Guarded endpoint accessed successfully',
    user: req.user
  });
});

app.listen(PORT, () => {
  console.log(`JWT auth server running on http://localhost:${PORT}`);
});
```
* **Line 11:** Route guard middleware extracting authentication keys from request headers.
* **Line 20:** Calls `jwt.verify()` to validate the token. Returns 403 Forbidden if signature hashes mismatch or expirations fail.
* **Line 37:** signs a new token with an expiration constraint (`expiresIn: '15m'`) to limit attack windows.

## 11. Advanced Example
An enterprise authentication architecture utilizing secure cookies, refresh tokens, and rate limits.

```javascript
import express from 'express';
import jwt from 'jsonwebtoken';
import cookieParser from 'cookie-parser';

const app = express();
const PORT = 3000;
const ACCESS_SECRET = 'accessKey123';
const REFRESH_SECRET = 'refreshKey456';

app.use(express.json());
app.use(cookieParser());

// Mock Refresh Token database store
const refreshTokens = new Set();

// Helper: Sign tokens
const generateAccessToken = (user) => {
  return jwt.sign(user, ACCESS_SECRET, { expiresIn: '15m' });
};

const generateRefreshToken = (user) => {
  return jwt.sign(user, REFRESH_SECRET, { expiresIn: '7d' });
};

// Authentication endpoint
app.post('/api/login', (req, res) => {
  const { username } = req.body;
  const user = { name: username };

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  refreshTokens.add(refreshToken);

  // Set HTTP-Only Secure cookie for Refresh Token
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true, // Prevents Javascript XSS reading
    secure: false,  // Set to true in production (HTTPS)
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 Days
  });

  res.status(200).json({ accessToken });
});

// Token Refresh endpoint
app.post('/api/token/refresh', (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) {
    return res.status(401).json({ error: 'Refresh token missing' });
  }

  if (!refreshTokens.has(refreshToken)) {
    return res.status(403).json({ error: 'Refresh token revoked' });
  }

  jwt.verify(refreshToken, REFRESH_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid refresh token' });
    
    // Generate new Access Token
    const newAccessToken = generateAccessToken({ name: user.name });
    res.status(200).json({ accessToken: newAccessToken });
  });
});

app.listen(PORT, () => {
  console.log(`Enterprise auth server running on http://localhost:${PORT}`);
});
```
* **Line 33:** Implements a dual-token setup. Access tokens are kept short-lived, while refresh tokens are stored in secure cookies.
* **Line 34-39:** Utilizes `httpOnly: true` and `sameSite: 'strict'` cookie flags to block Cross-Site Scripting (XSS) and Cross-Site Request Forgery (CSRF) attacks.
* **Line 43:** Endpoint to request new access tokens dynamically using the cookie value.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
Bcrypt के साथ पासवर्ड हैशिंग और तुलना को दर्शाने वाला एक सरल API।

*(कोड ब्लॉक ऊपर इंग्लिश भाग C अनुभाग 9 के समान रहेगा)*

* **लाइन 21:** पासवर्ड को सेव करने से पहले उसे सुरक्षित करने के लिए `bcrypt.hash()` चलाता है।
* **लाइन 39:** पासवर्ड की हैश से तुलना करने के लिए `bcrypt.compare()` चलाता है। अकाउंट मौजूद होने की जानकारी लीक होने से रोकने के लिए विफलता पर 410 के बजाय 401 Unauthorized एरर ही लौटाता है।

## 10. मध्यम स्तर का उदाहरण
JWT जनरेशन, टोकन वेरिफिकेशन और राउट गार्ड्स (route guards) लागू करने वाला API।

*(कोड ब्लॉक ऊपर इंग्लिश भाग C अनुभाग 10 के समान रहेगा)*

* **लाइन 11:** रिक्वेस्ट हेडर्स से टोकन निकालने के लिए राउट गार्ड मिडलवेयर बनाता है।
* **लाइन 20:** टोकन की वैधता जांचने के लिए `jwt.verify()` का उपयोग करता है। टोकन इनवैलिड होने पर 403 Forbidden लौटाता है।
* **लाइन 37:** 15 मिनट की एक्सपायरी सीमा के साथ एक नया JWT टोकन बनाता है।

## 11. उन्नत स्तर का उदाहरण
सुरक्षित कुकीज़, रिफ्रेश टोकन (refresh tokens) और रेट लिमिट के साथ एक एंटरप्राइज ऑथेंटिकेशन आर्किटेक्चर।

*(कोड ब्लॉक ऊपर इंग्लिश भाग C अनुभाग 11 के समान रहेगा)*

* **लाइन 33:** दोहरे टोकन का उपयोग करता है: शॉर्ट-लाइफ एक्सेस टोकन और लॉन्ग-लाइफ रिफ्रेश टोकन।
* **लाइन 34-39:** XSS हमलों से सुरक्षा के लिए `httpOnly: true` और CSRF हमलों से सुरक्षा के लिए `sameSite: 'strict'` कुकी फ्लैग सेट करता है।
* **लाइन 43:** रिफ्रेश टोकन के माध्यम से नया एक्सेस टोकन जारी करने वाला एंडपॉइंट।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What is the difference between encryption and hashing?
  * **Answer:** Encryption is a two-way function (data can be decrypted back to plain text using a key). Hashing is a one-way mathematical function (data cannot be reversed back to its original plain text).
* **Medium:** Why should JWT tokens be stored in HttpOnly cookies instead of LocalStorage?
  * **Answer:** Storing JWT in LocalStorage makes it vulnerable to Cross-Site Scripting (XSS) attacks. If an attacker injects malicious JavaScript, they can access the storage. HttpOnly cookies cannot be accessed via JavaScript APIs, blocking this attack vector.
* **Hard:** How does bcrypt defend against rainbow table and brute-force attacks?
  * **Answer:** Bcrypt defense works in two ways: (1) it automatically generates unique random salts, forcing unique outputs for identical inputs, blocking rainbow tables; (2) it implements a configurable iteration parameter (work factor) to slow down the computation, making brute-force attacks time-prohibitive.
* **FAANG Level:** How do you handle JWT revocation in a stateless authentication model?
  * **Answer:** True stateless token revocation is impossible without storing state. In practice, this is solved by (1) keeping access token TTLs very short (e.g., 5-15 mins); (2) using a database-backed refresh token store, enabling servers to revoke refresh tokens on logout, preventing client renewal; or (3) maintaining a Redis-based blacklist database containing revoked token hashes with expirations.
* **Scenario Based:** An attacker compromises your backend server database containing user records. How do salt rounds prevent them from cracking passwords instantly?
  * **Answer:** Since each record has a unique salt, the attacker cannot run one dictionary attack across all users. They must run individual brute-force hashes per user. Due to the high cost of the work factor, processing a single hash takes around 100ms, making database-wide dictionary attacks too slow to be viable.

## 13. Coding Challenge
* **Easy:** Write a Node function that uses bcrypt to hash a string, console logging the output.
* **Medium:** Write an Express middleware that checks the query parameters of a request. If `token` is missing or is not equal to `admin-123`, return 403 Forbidden.
* **Hard:** Write a complete authentication middleware that extracts JWT tokens from cookie headers. Validate the signature. If validation fails due to token expiration, try to read a refresh token from cookies, verify it, generate a new access token, set it back in headers, and call `next()`.

## 14. Common Mistakes
Storing sensitive user data (like passwords, roles, or clear text PII) inside the JWT payload is a major error:
```javascript
// BAD PRACTICE: JWT payloads are base64 encoded and can be read by anyone
const token = jwt.sign({ password: 'mySecurePassword', ssn: '123-45' }, 'secret');

// GOOD PRACTICE: Store only minimal, non-sensitive IDs
const token = jwt.sign({ id: user._id, role: 'member' }, 'secret');
```

## 15. Best Practices
* **Use Short Expiration Times:** Never issue access tokens that last days or weeks. Keep access tokens limited to 15 minutes.
* **Configure Secure Cookies:** Set `httpOnly: true`, `secure: true` (only HTTPS), and `sameSite: 'strict'` to prevent XSS and CSRF.
* **Never Hardcode Secrets:** Load JWT secrets from environment variables (`process.env.JWT_SECRET`) instead of source code.

## 16. Performance Tips
* **Limit Salt Rounds:** Do not set bcrypt salt rounds excessively high (e.g., > 14) on regular API servers, as it blocks the Node.js event loop thread pool during computation. A value of 10 or 12 balances safety and latency.
* **Offload Hashing:** Offload CPU-bound cryptography operations (like bcrypt hashing) to worker threads or external auth services to prevent server blockages.

## 17. Security Considerations
* **Verify JWT Algorithms:** Explicitly define expected signature algorithms (e.g., `['HS256']`) inside `jwt.verify` options to prevent algorithm-manipulation exploits.
* **Handle Rate Limiting:** Implement brute-force protection middleware (like `express-rate-limit`) on login and registration routes to prevent attackers from sending millions of credential guesses.

## 18. Advantages
* **Stateless Scaling (JWT):** Servers do not need to share session databases; they verify tokens cryptographically.
* **High Security (Bcrypt):** Industry standard algorithms prevent offline database dictionary exploits.

## 19. Disadvantages
* **Token Size Overhead:** JWT tokens are sent on every HTTP request, increasing network payload size.
* **Revocation Bottleneck:** Revoking tokens early requires server-side state checks, defeating stateless benefits.

## 20. When to Use
* **Distributed Microservices:** Multiple servers verifying JWTs without central DB links.
* **Single Page Applications (SPAs):** Providing secure token authentication to modern frontends.

## 21. When NOT to Use
* **Intra-Server monoliths:** Small single-server setups where traditional session cookies are simpler to manage.

## 22. Comparison Table
| Feature / Tech | Stateless JWT | Stateful Session-Cookie | Basic Auth |
|---|---|---|---|
| **Storage Location** | Client (Cookie/Storage) | Server DB + Client Cookie ID | Client memory |
| **Scalability** | High (No database queries) | Medium (Requires DB session store) | High |
| **Revocation** | Difficult (requires blacklist) | Immediate (delete session) | Impossible without changing password |
| **Security Risk** | XSS (if stored in LocalStorage) | CSRF (if not utilizing SameSite) | Credentials sent on every request |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
* **आसान:** एन्क्रिप्शन और हैशिंग में क्या अंतर है?
  * **उत्तर:** एन्क्रिप्शन एक दो-तरफा (two-way) फ़ंक्शन है (डेटा को कुंजी की मदद से वापस डिकोड किया जा सकता है)। हैशिंग एकतरफा (one-way) फ़ंक्शन है (हैश से डेटा को वापस पाना असंभव है)।
* **मध्यम:** JWT टोकन को LocalStorage के बजाय HttpOnly कुकीज़ में क्यों स्टोर करना चाहिए?
  * **उत्तर:** LocalStorage में स्टोर करने से XSS (क्रॉस-साइट स्क्रिप्टिंग) हमले का खतरा रहता है। HttpOnly कुकीज़ को जावास्क्रिप्ट द्वारा एक्सेस नहीं किया जा सकता, जिससे टोकन सुरक्षित रहता है।
* **कठिन:** Bcrypt इंद्रधनुष तालिका (rainbow table) और ब्रूट-फ़ोर्स हमलों से कैसे बचाता है?
  * **उत्तर:** Bcrypt दो तरीकों से सुरक्षा प्रदान करता है: (1) यह यूनिक रैंडम साल्ट जेनरेट करता है जिससे रेनबो टेबल काम नहीं करती, और (2) यह प्रोसेसिंग समय बढ़ाता है (work factor) जिससे ब्रूट-फोर्स हमला असंभव हो जाता है।
* **FAANG स्तर:** स्टेटलेस ऑथेंटिकेशन में टोकन रद्दीकरण (revocation) को कैसे संभालते हैं?
  * **उत्तर:** इसे हल करने के लिए (1) टोकन की वैलिडिटी को कम समय (जैसे 15 मिनट) तक सीमित रखें, (2) डेटाबेस में रिफ्रेश टोकन रखें और जरूरत पड़ने पर उसे निरस्त (revoke) करें, या (3) रद्द किए गए टोकन के हैश को Redis ब्लैकलिस्ट में जोड़ें।
* **परिदृश्य आधारित:** यदि कोई हमलावर आपके डेटाबेस से यूजर क्रेडेंशियल चुरा लेता है, तो साल्ट राउंड्स पासवर्ड क्रैक होने से कैसे रोकते हैं?
  * **उत्तर:** प्रत्येक यूजर का साल्ट अलग होने के कारण हमलावर एक साथ सभी पासवर्ड्स पर डिक्शनरी हमला नहीं कर सकता। उच्च साल्ट राउंड्स के कारण एक पासवर्ड चेक करने में ~100ms का समय लगता है, जो सामूहिक क्रैकिंग को व्यावहारिक रूप से रोक देता है।

## 13. कोडिंग चुनौती (Coding Challenge)
* **आसान:** नोड फ़ंक्शन लिखें जो Bcrypt का उपयोग करके एक स्ट्रिंग को हैश करे।
* **मध्यम:** एक एक्सप्रेस मिडलवेयर लिखें जो रिक्वेस्ट की जांच करे। यदि `token` गायब है या `admin-123` के समान नहीं है, तो 403 Forbidden लौटाएं।
* **कठिन:** कुकीज़ से JWT निकालने वाला एक ऑथेंटिकेशन मिडलवेयर बनाएं। यदि टोकन एक्सपायर हो गया है, तो रिफ्रेश टोकन की जांच करें और वैध होने पर नया एक्सेस टोकन जारी कर `next()` चलाएं।

## 14. सामान्य गलतियाँ (Common Mistakes)
JWT पेलोड के अंदर संवेदनशील उपयोगकर्ता डेटा (जैसे पासवर्ड, क्रेडिट कार्ड, या स्पष्ट व्यक्तिगत डेटा) सहेजना एक बड़ी गलती है:

*(कोड उदाहरण ऊपर इंग्लिश भाग D अनुभाग 14 के समान रहेगा)*

## 15. सर्वोत्तम अभ्यास (Best Practices)
* **टोकन की अवधि कम रखें:** कभी भी बहुत लंबे समय तक चलने वाले टोकन न बनाएं। एक्सेस टोकन को 15 मिनट तक सीमित रखें।
* **सुरक्षित कुकीज़ का उपयोग:** हमेशा `httpOnly: true`, `secure: true` और `sameSite: 'strict'` सेट करें।
* **सीक्रेट कीज़ को छिपाएं:** सीक्रेट कीज़ को कभी भी कोड में न लिखें, उन्हें `.env` फ़ाइल में रखें।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
* **साल्ट राउंड्स सीमित रखें:** साल्ट राउंड्स को 14 से अधिक न रखें, क्योंकि यह हैशिंग के दौरान नोड के लूप को पूरी तरह ब्लॉक कर सकता है। 10 या 12 का स्तर सही संतुलन है।
* **Worker Threads का उपयोग:** हैवी हैशिंग ऑपरेशन्स को Worker Threads पर ट्रांसफर करें ताकि सर्वर की अन्य रिक्वेस्ट्स प्रभावित न हों।

## 17. सुरक्षा विचार (Security Considerations)
* **JWT एल्गोरिदम सत्यापित करें:** `jwt.verify()` में हमेशा स्पष्ट रूप से अपेक्षित एल्गोरिदम (जैसे `['HS256']`) सेट करें।
* **दर सीमित करना (Rate Limiting):** ब्रूट-फ़ोर्स हमलों से सुरक्षा के लिए लॉगिन और रजिस्ट्रेशन रूट्स पर `express-rate-limit` का उपयोग करें।

## 18. लाभ (Advantages)
* **स्टेटलेस स्केलिंग:** टोकन वेरिफिकेशन के लिए सर्वर को बार-बार डेटाबेस से संपर्क करने की आवश्यकता नहीं होती।
* **सुरक्षित पासवर्ड:** मजबूत एकतरफा हैशिंग डेटाबेस लीक होने पर भी पासवर्ड सुरक्षित रखती है।

## 19. कमियां (Disadvantages)
* **नेटवर्क लोड:** JWT का आकार बड़ा होता है, जो हर रिक्वेस्ट के साथ ट्रांसफर होकर बैंडविड्थ बढ़ाता है।
* **तत्काल ब्लॉक करना कठिन:** स्टेटलेस होने के कारण टोकन को तुरंत निरस्त करना आसान नहीं होता।

## 20. कब उपयोग करें (When to Use)
* **माइक्रोसर्विसेज:** जहां कई सेवाओं को अलग-अलग डेटाबेस कॉल किए बिना ऑथेंटिकेशन चेक करना हो।
* **वेब और मोबाइल ऐप्स:** जहां एक ही बैकएंड से दोनों को सुरक्षित एक्सेस प्रदान करना हो।

## 21. कब उपयोग न करें (When NOT to Use)
* **छोटे मोनोलिथिक ऐप्स:** जहां सिंपल सेशन कुकीज और लोकल डेटाबेस चेक से ही काम चल सकता है।

## 22. तुलना तालिका (Comparison Table)
*(तुलना तालिका ऊपर इंग्लिश भाग D अनुभाग 22 के समान रहेगा)*

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1:** Can a user modify their JWT token payload on the client side?
  * **Answer:** A user can decode and modify the payload fields (base64 string). However, doing so invalidates the signature, causing the server to reject the token on `jwt.verify()`.
* **FAQ 2:** What is the difference between bcrypt and crypto built-in module?
  * **Answer:** Bcrypt is designed specifically for password hashing, containing adjustable delay properties. The native `crypto` module is for general encryption (AES, RSA, MD5).

## 24. Summary
Authentication verifies identity via credential comparisons, while security layers protect communication. Bcrypt hashes input values to prevent database breach exposures. JWT provides signed client-side tokens enabling stateless server verifications.

## 25. Revision Notes
* **Hash Rule:** Never store passwords in clear text.
* **JWT structure:** Header.Payload.Signature.
* **Safety First:** Set `httpOnly: true` on cookies.
* **Token TTL:** Set access token lifespan short (15m).

## 26. Cheat Sheet
```javascript
// Hash creation
const hashed = await bcrypt.hash('pwd', 10);
// Token Sign
const token = jwt.sign({ id: 1 }, 'secret', { expiresIn: '15m' });
// Token Verify
const decoded = jwt.verify(token, 'secret');
```

## 27. Mind Map
```
                     ┌────────── Authentication ──────────┐
                     │                                    │
        ┌────────────┴────────────┐          ┌────────────┴────────────┐
        ▼                         ▼          ▼                         ▼
 Password Security          Token Guards   Cookie Security       Key Storage
(Bcrypt Hashing, Salting,    (JWT Sign,     (HttpOnly, Secure,   (Env Variables,
 Slow work factor)           Verify, Payload) SameSite strict)    Secrets Manager)
```

## 28. Practice Assignment
Create an Auth server:
1. Registration hashing password.
2. Login matching password, returning access token and setting a HttpOnly refresh token cookie.
3. Protected route validating token signature and returning user metadata.

## 29. Interview Notes
* Master explanation of salt values role.
* Describe token verification mathematically (Header + Payload + Secret hash comparison).

## 30. Resources
* [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
* [JSON Web Token (JWT) Specifications](https://jwt.io)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **FAQ 1:** क्या कोई यूजर अपने क्लाइंट साइड पर JWT पेलोड को मॉडिफाई कर सकता है?
  * **उत्तर:** हाँ, वे पेलोड को बदल सकते हैं। लेकिन ऐसा करने पर टोकन का सिग्नेचर अमान्य हो जाएगा, जिससे सर्वर उसे तुरंत रिजेक्ट कर देगा।
* **FAQ 2:** Bcrypt और नोड के इन-बिल्ट `crypto` मॉड्यूल में क्या अंतर है?
  * **उत्तर:** Bcrypt पासवर्ड सुरक्षित करने के लिए स्लो हैशिंग (work factor) एल्गोरिदम है। `crypto` सामान्य सुरक्षा कार्यों (जैसे AES, SHA256) के लिए है।

## 24. सारांश (Summary)
प्रमाणीकरण पासवर्ड और साल्ट क्रेडेंशियल्स की जांच करता है। Bcrypt पासवर्ड को एकतरफा हैश करता है ताकि लीक होने पर भी वे सुरक्षित रहें। JWT टोकन के जरिए क्लाइंट साइड पर प्रमाणीकरण डेटा सुरक्षित रखा जाता है।

## 25. रिवीजन नोट्स (Revision Notes)
* **मुख्य नियम:** पासवर्ड कभी भी प्लेन टेक्स्ट में न रखें।
* **टोकन ढांचा:** हेडर.पेलोड.सिग्नेचर।
* **सुरक्षित विकल्प:** कुकीज़ पर `httpOnly: true` अवश्य लगाएं।

## 26. चीट शीट (Cheat Sheet)
*(चीट शीट कोड ऊपर इंग्लिश भाग E अनुभाग 26 के समान रहेगा)*

## 27. माइंड मैप (Mind Map)
*(माइंड मैप ऊपर इंग्लिश भाग E अनुभाग 27 के समान रहेगा)*

## 28. अभ्यास असाइनमेंट (Practice Assignment)
एक सुरक्षित ऑथ सर्वर बनाएं:
1. नया यूजर पासवर्ड हैश करके डेटाबेस में सहेजें।
2. लॉगिन चेक करने के बाद एक्सेस टोकन और HttpOnly रिफ्रेश कुकी भेजें।
3. एक प्रोटेक्टेड राउट पर सुरक्षा गार्ड लगाएं जो कुकी या हेडर से JWT जाँचे।

## 29. इंटरव्यू नोट्स (Interview Notes)
* साल्ट (salt) का क्या महत्व है, यह विस्तार से समझाएं।
* टोकन वेरिफिकेशन की गणितीय प्रक्रिया (Header + Payload + Secret) स्पष्ट करें।

## 30. संसाधन (Resources)
* [OWASP पासवर्ड स्टोरेज गाइड](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
* [JSON वेब टोकन (JWT) आधिकारिक गाइड](https://jwt.io)

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
* Know how to handle common attacks like CSRF (Cross-Site Request Forgery) using anti-CSRF tokens and SameSite attributes.
* Be clear about the difference between asymmetric (RS256) and symmetric (HS256) signing methods.

## 32. Common Bugs & Debugging
* **Bug:** "jwt expired" error crashes the server.
  * **RCA:** Throwing raw `jwt.verify()` results inside route execution blocks without wrapping them in try-catch logic.
  * **Fix:** Always wrap verify execution inside try-catch, passing failures to the central error boundaries.

## 33. Performance Notes
Never set work factors too high, as it blocks request execution queues on single thread engines.

## 34. Production Use Cases
Tokens are the standard in production microservices configurations (OAuth2, OpenID Connect) for secure distributed authorization.

## 35. Knowledge Check Quiz
1. **Question 1 (MCQ):** Which token storage choice is the most vulnerable to XSS?
   - A. Session storage
   - B. HttpOnly Cookie
   - C. Secure Cookie
   - D. LocalStorage
   - **Answer:** D. LocalStorage. LocalStorage is fully accessible via any JavaScript script running on the page, making it highly vulnerable to script injections.
2. **True/False:** Re-signing a JWT signature with a different secret key on the server side will allow the token to remain valid.
   - **Answer:** False. A server signature validation relies on matching secret keys. If the secret changes, previous tokens are invalidated.

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
* SameSite एट्रिब्यूट और कुकीज का उपयोग करके CSRF हमलों से बचाव की व्याख्या करें।
* सिमेट्रिक (HS256) और असिमेट्रिक (RS256) टोकन साइनिंग के बीच अंतर याद रखें।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
* **त्रुटि:** "jwt expired" त्रुटि के कारण सर्वर क्रैश हो जाता है।
  * **मूल कारण (RCA):** `jwt.verify()` को बिना try-catch के चलाने से त्रुटि पकड़ी नहीं जाती और प्रोसेस क्रैश हो जाता है।
  * **समाधान:** हमेशा इसे `try-catch` ब्लॉक में लपेटें और त्रुटि को `next(err)` पर भेजें।

## 33. प्रदर्शन नोट्स (Performance Notes)
हैशिंग के साल्ट राउंड्स को सर्वर के हार्डवेयर के अनुकूल रखें ताकि इवेंट लूप ब्लॉक न हो।

## 34. प्रोडक्शन उपयोग के मामले (Production Use Cases)
आधुनिक प्रोडक्शन में टोकन्स का उपयोग माइक्रोसर्विसेज आर्किटेक्चर (जैसे OAuth2, Okta) में वितरित प्राधिकरण के लिए किया जाता है।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
1. **प्रश्न 1 (MCQ):** कौन सा टोकन स्टोरेज विकल्प XSS के प्रति सबसे संवेदनशील (vulnerable) है?
   - A. Session storage
   - B. HttpOnly Cookie
   - C. Secure Cookie
   - D. LocalStorage
   - **उत्तर:** D. LocalStorage। लोकलस्टोरेज को पेज पर चल रहे किसी भी जावास्क्रिप्ट कोड द्वारा पढ़ा जा सकता है।
2. **सही/गलत:** सर्वर साइड पर सीक्रेट की (secret key) बदलने के बाद भी पुराने JWT टोकन वैध रहेंगे।
   - **उत्तर:** गलत। सीक्रेट की बदलने पर पुराने टोकन का वेरिफिकेशन फेल हो जाएगा।

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Previous Topic](13-middleware.md)**
* **→ [Next Topic](15-database.md)**
