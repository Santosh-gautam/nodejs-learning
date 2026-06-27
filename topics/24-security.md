# 🟢 Topic 24: Security | विषय 24: सुरक्षा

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
| **Topic Number** | 24 |
| **Difficulty** | 🟠 Advanced |
| **Prerequisites** | Topic 10 (HTTP Module), Topic 12 (REST API), Topic 13 (Middleware) |
| **Required Knowledge**| HTTP Headers, CORS, Regular Expressions, Encryption, Cryptography |
| **Estimated Reading Time** | 20 Minutes |
| **Estimated Practice Time**| 40 Minutes |
| **Total Completion Time**  | 1 Hour |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `Security`, `OWASP`, `Prototype Pollution`, `ReDoS`, `Rate Limiting`, `XSS`, `Helmet` |
| **Aliases** | `Node.js Security`, `API Hardening`, `Web Security` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Identify and mitigate major web application vulnerabilities, including XSS, CSRF, and SQL Injection.
* **Objective 2:** Protect Node.js runtimes against platform-specific exploits such as Prototype Pollution and Regular Expression Denial of Service (ReDoS).
* **Objective 3:** Implement defensive middleware layers, including rate limiting, CORS configuration, and security headers.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Writing secure HTTP header configurations natively to prevent clickjacking and sniffing.
* Defending against Prototype Pollution using safe object structures and recursive freeze helpers.
* Spotting and neutralizing ReDoS patterns by writing timeout-guarded RegExp functions.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[Testing](23-testing.md)` ➔ **Current Topic: Security** ➔ `[Performance](25-performance.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**Node.js Application Security Hardening**

## 2. Introduction
Application Security is the discipline of protecting software against unauthorized access, exploitation, and logic abuse. 

Unlike browser-side JavaScript, which executes in a sandboxed client environment, Node.js applications run directly on server hardware with access to file systems, environment secrets, and private networks. Consequently, a single vulnerability (such as a command injection or prototype pollution) can compromise the host machine. Hardening Node.js applications requires implementing defensive layers: sanitizing input payloads, applying security headers, rate-limiting requests, and writing clean, safe code.

## 3. Why this Topic Exists
Node.js's single-threaded architecture and dynamic language features introduce unique security risks:
* **Event Loop Blockage (ReDoS):** Badly written regular expressions can cause V8's engine to backtrack exponentially when matching malicious inputs, locking the single thread and causing a Denial of Service (DoS) for all users.
* **Prototype Pollution:** JavaScript's prototypical inheritance allows attackers to inject properties into `Object.prototype` via unsanitized JSON parsers, modifying the behavior of all objects globally.
* **Dependency Vulnerabilities:** Node.js applications rely on large `node_modules` trees, where a single compromised transitive package can execute malicious scripts during build or runtime phases.

Architecting secure backends requires understanding these risks and configuring systems to enforce least-privilege runtime boundaries.

## 4. Real World Example
Imagine a bank vault:
* **Input Sanitization:** A security guard inspecting all visitors, forcing them to scan their bags and verifying their IDs before allowing them past the lobby.
* **Security Headers (CORS/Helmet):** Configuring the vault doors so they only open to specific authorized lanes and disabling mirrors that allow outsiders to spy on keypads.
* **ReDoS Prevention:** A visitor asking the clerk a circular question so complex (e.g., "Sort these 1,000 files alphabetically by the third letter of the last name, but only if the second letter is 'A'...") that the clerk stands frozen calculating it, preventing all other customers in line from being served.

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**Node.js एप्लीकेशन सुरक्षा हार्डनिंग (Security Hardening)**

## 2. परिचय
एप्लिकेशन सुरक्षा (Application Security) सॉफ्टवेयर को अनधिकृत पहुंच, शोषण और लॉजिकल हमलों से बचाने का अनुशासन है।

वेब ब्राउज़र के विपरीत, जहाँ जावास्क्रिप्ट सैंडबॉक्स वातावरण में चलती है, Node.js सीधे सर्वर हार्डवेयर पर चलती है। इसका अर्थ है कि एक छोटी सी सुरक्षा चूक (जैसे कमांड इंजेक्शन या प्रोटोटाइप पॉल्यूशन) पूरे होस्ट कंप्यूटर को हैक करा सकती है। सुरक्षा को मजबूत करने के लिए रक्षात्मक परतें (defensive layers) बनाना आवश्यक है: जैसे इनपुट को साफ़ करना, सुरक्षा हेडर लगाना और दर सीमा (rate limiting) लागू करना।

## 3. यह विषय क्यों मौजूद है
Node.js का सिंगल-थ्रेडेड आर्किटेक्चर और जावास्क्रिप्ट की विशेषताएं कुछ विशिष्ट सुरक्षा खतरे पैदा करती हैं:
* **इवेंट लूप ब्लॉकेज (ReDoS):** गलत तरीके से लिखे गए रेगुलर एक्सप्रेशंस (RegEx) प्रोसेसर को उलझा देते हैं, जिससे मुख्य थ्रेड ब्लॉक हो जाता है और सर्वर क्रैश हो जाता है।
* **प्रोटोटाइप पॉल्यूशन (Prototype Pollution):** ऑब्जेक्ट के प्रोटोटाइप को दूषित करके पूरे एप्लिकेशन की कार्यप्रणाली को बदला जा सकता है।
* **पैकेज कमजोरियां:** `node_modules` में मौजूद कोई पुराना या दुर्भावनापूर्ण (malicious) पैकेज सुरक्षा को नुकसान पहुँचा सकता है।

सुरक्षित बैकएंड बनाने के लिए इन जोखिमों को समझना और सिस्टम को मजबूत करना अनिवार्य है।

## 4. वास्तविक जीवन का उदाहरण
एक बैंक तिजोरी की कल्पना करें:
* **इनपुट सैनिटाइजेशन:** बैंक लॉबी में गार्ड द्वारा आगंतुकों के बैग और आईडी की जांच करना।
* **सुरक्षा हेडर (Helmet):** तिजोरी के दरवाजों को इस तरह से लॉक करना कि वे केवल अधिकृत लोगों के लिए ही खुलें और बाहरी खिड़कियां बंद रखना।
* **ReDoS से बचाव:** एक आगंतुक द्वारा क्लर्क से एक अत्यंत जटिल और घुमावदार सवाल पूछना, जिससे क्लर्क सोचने में ही व्यस्त हो जाए और बाकी ग्राहकों की लाइन रुकी रहे।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This diagram shows the path of an HTTP request passing through multiple security defense layers before executing business logic:

```
  Client Request (GET /api/data)
        │
        ▼
 ┌──────────────┐
 │ Rate Limiter │ (Checks request count per IP; blocks DDoS)
 └──────┬───────┘
        │ Pass
        ▼
 ┌──────────────┐
 │ CORS & Auth  │ (Verifies Origin header and checks JWT signature)
 └──────┬───────┘
        │ Pass
        ▼
 ┌──────────────┐
 │ Helmet Hdr   │ (Injects HSTS, Content-Security-Policy, Frameguard)
 └──────┬───────┘
        │ Pass
        ▼
 ┌──────────────┐
 │ Input Sanit. │ (Strips script tags; checks against Prototype Pollution)
 └──────┬───────┘
        │ Pass
        ▼
 ┌──────────────┐
 │ RegExp Guard │ (Validates search inputs against ReDoS patterns)
 └──────┬───────┘
        │ Pass
        ▼
 [Business Logic] (Safe Database Query)
```

## 6. Internal Working
Node.js security operates at both the networking layer and the engine execution layer:
1. **HTTP Security Headers:** Setting explicit headers instructs browsers to execute pages within restricted boundaries. Key headers include:
   - `Content-Security-Policy (CSP):` Restricts resources (JS, CSS, images) to trusted origins.
   - `X-Frame-Options:` Prevents clickjacking by blocking the page from loading inside an iframe.
   - `Strict-Transport-Security (HSTS):` Enforces secure HTTPS connections.
2. **Prototype Pollution Protection:** In JavaScript, `__proto__` points to `Object.prototype`. If a recursive merge function copies properties from user-submitted JSON without checks, it can overwrite prototype properties. Safe parsers block keys like `__proto__`, `constructor`, and `prototype`.
3. **ReDoS Backtracking Mitigation:** V8's regex parser uses a backtracking Nondeterministic Finite Automaton (NFA) engine. When matching patterns containing nested quantifiers (e.g., `(a+)+`), mismatching inputs cause the engine to test all possible combinations ($2^n$ iterations), freezing the event loop.

## 7. Step-by-Step Flow
1. **Rate Limit Interception:** The process checks memory/Redis counters. If requests exceed limits, it returns HTTP `429 Too Many Requests`.
2. **Header Injection:** The server attaches Helmet headers to the response block.
3. **Payload Inspection:** The parser checks JSON payloads for prototype pollution keys (`__proto__`, `constructor`). If found, it drops the request with HTTP `400 Bad Request`.
4. **Input Sanitization:** HTML tag entities are escaped to prevent Cross-Site Scripting (XSS).
5. **Safe Matching:** Inputs are validated against safe, non-recursive regular expressions.
6. **Execution:** The sanitized parameters are passed to parameterized database queries.

## 8. Syntax
Applying basic security headers and CORS configurations natively:
```javascript
import http from 'node:http';

const server = http.createServer((req, res) => {
  // Set security headers to mitigate common browser vulnerabilities
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Content-Security-Policy', "default-src 'self'");
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', 'https://trustedwebsite.com');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ status: 'secured' }));
});
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
यह चित्र दर्शाता है कि एक HTTP अनुरोध मुख्य लॉजिक तक पहुँचने से पहले किन सुरक्षा परतों से गुजरता है:
[विजुअल आरेख ऊपर भाग B.5 के समान ही है]

## 6. आंतरिक कार्यप्रणाली (Internal Working)
Node.js सुरक्षा दो स्तरों पर काम करती है: नेटवर्किंग स्तर और इंजन स्तर:
1. **सुरक्षा हेडर (Security Headers):** ब्राउज़र को सुरक्षा निर्देशों को लागू करने का आदेश देते हैं (जैसे CSP, HSTS, X-Frame-Options)।
2. **प्रोटोटाइप पॉल्यूशन से सुरक्षा:** जावास्क्रिप्ट में `__proto__` के माध्यम से वैश्विक ऑब्जेक्ट (global object) को बदला जा सकता है। इससे बचने के लिए JSON पार्सिंग के समय इन कुंजियों को ब्लॉक किया जाता है।
3. **ReDoS से बचाव:** V8 का RegEx इंजन कुछ जटिल पैटर्न्स (जैसे `(a+)+`) पर इनपुट न मिलने पर बैकट्रैकिंग (backtracking) में फंस जाता है और CPU का उपयोग 100% कर देता है।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. **दर सीमा (Rate Limit) जांच:** क्लाइंट के अनुरोधों की संख्या जाँची जाती है। सीमा लांघने पर `429` स्टेटस कोड भेजा जाता है।
2. **हेडर जोड़ना:** सुरक्षा हेडर रिस्पॉन्स में जोड़े जाते हैं।
3. **पेलोड सत्यापन:** आने वाले JSON डेटा की जांच की जाती है कि उसमें `__proto__` या `constructor` तो शामिल नहीं है।
4. **सैनिटाइजेशन:** स्क्रिप्ट टैग्स को हटाया जाता है ताकि XSS न हो सके।
5. **क्वेरी निष्पादन:** पैरामीटराइज्ड (parameterized) डेटा को डेटाबेस में भेजा जाता है।

## 8. सिंटैक्स (Syntax)
सुरक्षा हेडर और CORS को नेटिव रूप से लागू करना:
[कोड विनिर्देश ऊपर भाग B.8 के समान ही है]

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
This example shows how to set up an HTTP server with native security headers and a basic memory-based Rate Limiter to prevent brute-force request flooding.

```javascript
import http from 'node:http';

const WINDOW_SIZE_MS = 60000; // 1 minute window
const MAX_REQUESTS = 5;      // Max 5 requests per minute per IP
const requestTracker = new Map(); // Store request timestamps

const server = http.createServer((req, res) => {
  const ip = req.socket.remoteAddress;
  const now = Date.now();

  // Initialize tracker for IP
  if (!requestTracker.has(ip)) {
    requestTracker.set(ip, []);
  }

  const timestamps = requestTracker.get(ip);
  // Filter out timestamps older than the window size
  const activeTimestamps = timestamps.filter(time => now - time < WINDOW_SIZE_MS);
  activeTimestamps.push(now);
  requestTracker.set(ip, activeTimestamps);

  // Apply Rate Limiting check
  if (activeTimestamps.length > MAX_REQUESTS) {
    res.writeHead(429, { 'Content-Type': 'text/plain' });
    res.end('Rate Limit Exceeded. Try again in a minute.');
    return;
  }

  // Inject Security Headers
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Security-Policy', "default-src 'self'");

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Request Successful', requestsRemaining: MAX_REQUESTS - activeTimestamps.length }));
});

server.listen(3000, () => console.log('Secure Server active on port 3000'));
```
**Explanation:**
* `requestTracker` maps client IPs to request timestamp arrays to implement basic rate limiting.
* Old timestamps are filtered out dynamically during each request.
* `res.setHeader('X-Frame-Options', 'DENY')` protects browsers from clickjacking attacks (embedding the page inside unauthorized iframes).

## 10. Intermediate Example
This example sanitizes user input payloads and blocks Prototype Pollution attempts during JSON parsing and object cloning.

```javascript
import test from 'node:test';
import assert from 'node:assert/strict';

// Safe JSON parser defending against prototype pollution
function safeJsonParse(jsonString) {
  return JSON.parse(jsonString, (key, value) => {
    // Block pollution keys
    if (key === '__proto__' || key === 'constructor') {
      console.warn(`Blocked Prototype Pollution attempt at key: ${key}`);
      return undefined; // Filter out key
    }
    return value;
  });
}

// Deep clone utility that prevents pollution and enforces freeze
function safeDeepCloneAndFreeze(source) {
  if (source === null || typeof source !== 'object') {
    return source;
  }

  // Create clean prototype-less object
  const clone = Object.create(null);

  for (const key of Object.keys(source)) {
    // Ensure key is a direct property, not inherited
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      clone[key] = safeDeepCloneAndFreeze(source[key]);
    }
  }

  return Object.freeze(clone); // Make object immutable
}

// Verification test
const maliciousPayload = '{"name": "Alice", "__proto__": {"isAdmin": true}}';

const parsed = safeJsonParse(maliciousPayload);
console.log('Parsed Object:', parsed);
console.log('Is Admin (Checking globally):', {}.isAdmin); // Verify global object pollution failed

const safeConfig = safeDeepCloneAndFreeze({ theme: 'dark', settings: { zoom: 1 } });
assert.throws(() => {
  safeConfig.theme = 'light'; // Should throw error in strict mode
}, TypeError);
```
**Explanation:**
* The reviver function in `JSON.parse` blocks `__proto__` and `constructor` keys, preventing global prototype modification.
* `Object.create(null)` creates an object with no prototype link, protecting it from inheritance-based pollution.
* `Object.freeze()` makes the object read-only, protecting internal configurations from runtime alterations.

## 11. Advanced Example
This example demonstrates a Regular Expression Denial of Service (ReDoS) vulnerability, showcases why it blocks the event loop, and implements a timeout-guarded RegExp pattern matcher to run checks safely without freezing the server.

```javascript
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';

// 1. Worker thread implementation to handle heavy regex calculations
if (!isMainThread) {
  const { pattern, input } = workerData;
  const regex = new RegExp(pattern);
  const result = regex.test(input);
  parentPort.postMessage({ match: result });
} else {
  
  // Guarded Regex Matcher that wraps matching inside a worker thread with a timeout limit
  function safeRegExpMatch(pattern, input, timeoutMs = 2000) {
    return new Promise((resolve, reject) => {
      const __filename = fileURLToPath(import.meta.url);
      const worker = new Worker(__filename, {
        workerData: { pattern, input }
      });

      const timer = setTimeout(() => {
        worker.terminate();
        reject(new Error('RegExp evaluation timed out (Potential ReDoS attempt)'));
      }, timeoutMs);

      worker.on('message', (data) => {
        clearTimeout(timer);
        resolve(data.match);
      });

      worker.on('error', (err) => {
        clearTimeout(timer);
        reject(err);
      });
    });
  }

  // Test execution
  const vulnerablePattern = '^(a+)+$'; // Highly vulnerable nested quantifier
  const evilInput = 'a'.repeat(30) + '!'; // Causes exponential backtracking

  console.log('Starting safe match evaluation...');
  safeRegExpMatch(vulnerablePattern, evilInput, 1500)
    .then(match => console.log('Match result:', match))
    .catch(err => console.error('Safe Match Shielded:', err.message));
}
```
**Explanation:**
* The pattern `(a+)+$` has exponential backtracking complexity when trying to match inputs like `aaaaa!`.
* Instead of running the regex on the main thread (which would freeze the entire Node.js server), we delegate the execution to a background `Worker` thread.
* If the worker takes longer than `timeoutMs` (e.g. 1.5 seconds), we terminate it, protecting the server from ReDoS attacks.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
यह उदाहरण सुरक्षा हेडर लगाने और ब्रूट-फ़ोर्स (DDoS) हमलों से बचाने के लिए एक इन-मेमोरी रेट लिमिटर बनाने का तरीका दिखाता है।

इसे `rate-limiter.js` के रूप में सहेजें और चलाएं:
[कोड भाग C.9 के समान ही रहेगा]

**व्याख्या:**
* `requestTracker` प्रत्येक आईपी (IP) के रिक्वेस्ट टाइम को स्टोर करता है।
* `X-Frame-Options` हेडर लगाने से कोई भी बाहरी वेबसाइट आपके पेज को iframe में नहीं डाल पाएगी (क्लिकजैकिंग सुरक्षा)।

## 10. मध्यम स्तर का उदाहरण
यह उदाहरण दर्शाता है कि कैसे पेलोड में से दुर्भावनापूर्ण प्रोटोटाइप कुंजियों को साफ़ किया जाता है ताकि वैश्विक प्रोटोटाइप दूषित होने से बचे।

[कोड भाग C.10 के समान ही रहेगा]

**व्याख्या:**
* `JSON.parse` में reviver फ़ंक्शन `__proto__` कुंजियों को पकड़कर फ़िल्टर कर देता है।
* `Object.create(null)` का उपयोग बिना प्रोटोटाइप वाला ऑब्जेक्ट बनाने के लिए किया जाता है जिससे सुरक्षा बढ़ती है।

## 11. उन्नत स्तर का उदाहरण
यह उदाहरण ReDoS (रेगुलर एक्सप्रेशन डिनायल ऑफ सर्विस) विफलता दिखाता है और थ्रेड ब्लॉक होने से बचाने के लिए Worker Threads का उपयोग करके टाइमआउट गार्ड विकसित करता है।

[कोड भाग C.11 के समान ही रहेगा]

**व्याख्या:**
* `(a+)+$` जैसे पैटर्न्स गलत इनपुट मिलने पर अनंत बैकट्रैकिंग करने लगते हैं।
* यदि यह मेन थ्रेड पर चलेगा तो पूरा सर्वर हैंग हो जाएगा। इसे हम `Worker` थ्रेड में भेजते हैं और 1.5 सेकंड से अधिक समय लेने पर उसे किल (terminate) कर देते हैं।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What is the purpose of CORS, and how do you secure it?
  * *Answer:* Cross-Origin Resource Sharing (CORS) is a browser mechanism that restricts websites from making requests to a different domain. Secure it by explicitly specifying allowed origins in the `Access-Control-Allow-Origin` header. Never use `*` in production for endpoints handling authentication data.
* **Medium:** What is Prototype Pollution in Node.js, and how do you prevent it?
  * *Answer:* Prototype Pollution occurs when an attacker modifies `Object.prototype` (usually via dynamic property assignment like `obj[key][val]`), affecting all JavaScript objects globally. Prevent it by validating inputs, using `Object.create(null)` for maps, freezing config objects with `Object.freeze()`, or using libraries like Ajv with strict schema validation.
* **Hard:** Explain RegExp Denial of Service (ReDoS) and how V8's regex engine causes it.
  * *Answer:* V8 uses a backtracking regex engine. When evaluating patterns with nested quantifiers (e.g. `(a+)+$`) against matching but ultimately mismatched strings, the engine backtracks to evaluate all permutations ($2^n$ complexity). This blocks Node's single thread. Avoid this by avoiding nested quantifiers, using linear regex engines, or validating inputs in worker threads with execution timeouts.
* **FAANG Level:** You are auditing a massive Node.js codebase. How do you protect against supply chain attacks (malicious packages) in both dependency installation and production runtime?
  * *Answer:* Protect the pipeline using:
    1. **Lockfiles & Verification:** Commit package-lock.json and use `npm ci` in CI/CD to prevent dependency drifting. Run `npm audit` or integration scanners (Snyk/Trivy) to check for CVEs.
    2. **Dependency Pinning:** Use specific versions without wildcards or tildes.
    3. **Runtime Restrictions:** Run Node.js with the stable Permission Model (available in recent versions using `--allow-fs-read`, `--allow-net`, etc.) to restrict the process's access to the filesystem and network, limiting the impact of malicious packages.
* **Scenario Based:** Your server's CPU spikes to 100% and stays there whenever a search input containing specific characters is submitted. How do you troubleshoot and resolve this?
  * *Answer:* This indicates a ReDoS vulnerability. Use Node's built-in profiler (`node --prof`) or Chrome DevTools to locate the blocking call stack. Inspect the search input regular expressions. Replace vulnerable nested patterns with simpler, linear regexes, or implement a timeout guard using Worker Threads.

## 13. Coding Challenge
* **Easy:** Write a middleware function that strips HTML tags (e.g., `<script>`) from incoming string fields to prevent XSS.
* **Medium:** Build a middleware that intercepts JSON requests and rejects the payload if it contains any property matching `__proto__` or `constructor`.
* **Hard:** Create a regex checker utility that parses user regular expressions and runs them against target inputs inside a VM sandbox or Worker Thread, forcing termination if evaluation takes more than 500ms.

## 14. Common Mistakes
* **Using `eval()` or `new Function()`:** Executing arbitrary strings allows Remote Code Execution (RCE).
* **Using Wildcard CORS (`*`):** Allowing all origins to access credentials-enabled endpoints leaks user cookies/tokens.
* **Trusting Client-Side Limits:** Never rely on browser validations; always validate parameters on the server side.

```javascript
// BAD: Arbitrary code execution vulnerability
const runUserFormula = (formula) => {
  return eval(formula); // Allows attackers to execute process.exit() or shell scripts!
};
```

## 15. Best Practices
* **Use Parameterized Queries:** Always use parameterized inputs or ORMs to prevent SQL Injection.
* **Strict CORS & Headers:** Configure `helmet` middleware to set secure default HTTP headers.
* **Secure Environment Variables:** Never commit secrets (API keys, DB passwords) to git. Load them via environment variables and run with restricted file permissions.

## 16. Performance Tips
* **Use Redis for Rate Limiting:** In-memory rate limiting leaks memory and does not work across multiple server instances. Keep rate limit counters in Redis.
* **Fast JSON Parsing:** Use schema-based validators (like `ajv`) which are faster and secure against prototype pollution.
* **Optimize Regex:** Keep regex patterns simple and test them for performance using benchmarking tools.

## 17. Security Considerations
* **NPM Audit:** Integrate `npm audit` or Snyk scans directly into your pull-request CI/CD pipelines.
* **Set Node Options:** Run production processes with flags like `--disable-proto=delete` to completely block modification of `Object.prototype.__proto__`.
* **Minimize Container privileges:** Run your Node.js application inside Docker as a non-root user (e.g., the built-in `node` user) to limit filesystem access in case of compromise.

## 18. Advantages
* **Host Protection:** Securing the application prevents attackers from compromising the host server.
* **Trust and Compliance:** Essential for passing security audits (SOC2, PCI-DSS).
* **Resource Stability:** Mitigating rate limits and ReDoS protects servers from crashing.

## 19. Disadvantages
* **Performance Costs:** Encryption, JWT validation, and input sanitization consume CPU cycles.
* **Development Overhead:** Writing secure code requires extra validation steps and tests.
* **Maintenance Cost:** Regular dependency updates to patch CVEs can introduce breaking changes.

## 20. When to Use
* Every production Node.js application.
* Applications handling sensitive data (PII, financial transactions, passwords).
* APIs exposed directly to the public internet.

## 21. When NOT to Use
* Local development environments where strict CORS or rate limits can hinder debugging.

## 22. Comparison Table

| Threat Vector | Mechanism / Vulnerability | Remediation Tech | Performance Impact |
|---|---|---|---|
| **Clickjacking** | Loading app inside malicious iframe | `X-Frame-Options: DENY` | Negligible |
| **XSS** | Injecting scripts via input parameters | HTML escaping, Strict CSP | Low |
| **Prototype Pollution** | Injecting global object properties | `Object.create(null)`, `--disable-proto` | Negligible |
| **ReDoS** | Backtracking regex engines | Worker Threads, RegExp timeouts | High (if offloaded) |
| **DDoS / Flooding** | Overwhelming server with requests | Redis Rate Limiting | Low (network latency) |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
* **प्रश्न: CORS क्या है और इसे सुरक्षित कैसे करें?**
  * *उत्तर:* CORS ब्राउज़र आधारित सुरक्षा है जो अन्य वेबसाइटों को आपके सर्वर का उपयोग करने से रोकती है। इसे सुरक्षित करने के लिए `*` की जगह केवल अधिकृत डोमेन (origins) को ही अनुमति दें।
* **प्रश्न: प्रोटोटाइप पॉल्यूशन क्या है?**
  * *उत्तर:* यह तब होता है जब हमलावर `__proto__` के माध्यम से सभी ऑब्जेक्ट्स के प्रोटोटाइप को संशोधित कर देता है। इसे रोकने के लिए `Object.create(null)` या `--disable-proto` का उपयोग करें।

## 13. कोडिंग चुनौती (Coding Challenge)
* **आसान चुनौती:** इनपुट टेक्स्ट में से स्क्रिप्ट टैग हटाने वाला मिडलवेयर लिखें।
* **मध्यम चुनौती:** एक पेलोड स्कैनर बनाएं जो JSON में `__proto__` की मौजूदगी पर रिक्वेस्ट को रिजेक्ट करे।

## 14. सामान्य गलतियाँ (Common Mistakes)
* **गलती: `eval()` का उपयोग करना।** यह स्ट्रिंग को कोड की तरह चलाता है जिससे कोई भी आपके सर्वर को बंद या डिलीट कर सकता है।
* **गलती: क्लाइंट पर भरोसा करना।** कभी भी केवल ब्राउज़र के वैलिडेशन पर निर्भर न रहें; हमेशा सर्वर पर भी जांच करें।

## 15. सर्वोत्तम अभ्यास (Best Practices)
* **पैरामीटराइज्ड क्वेरी:** डेटाबेस के हमलों (SQL Injection) से बचने के लिए हमेशा इनपुट को एस्केप करें।
* **सिक्रेट मैनेजमेंट:** क्रेडेंशियल्स को गिट में कभी कमिट न करें।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
* **Redis दर सीमा (Rate Limit):** दर सीमा का डेटा रैम की जगह Redis में रखें ताकि क्लस्टर एनवायरनमेंट में भी यह सही चले।

## 17. सुरक्षा विचार (Security Considerations)
* **सुरक्षित रनटाइम:** उत्पादन में नोड को `--disable-proto=delete` फ्लैग के साथ चलाएं ताकि प्रोटोटाइप पॉल्यूशन का खतरा खत्म हो जाए।

## 22. Comparison Table
[तुलना तालिका का विवरण ऊपर भाग D.22 के समान ही है]

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1: Does Helm replace a firewall?**
  * No. Helmet sets HTTP headers in browser contexts, whereas firewalls manage networking traffic at the TCP/IP level.
* **FAQ 2: How do I run NPM audits programmatically?**
  * Run `npm audit --audit-level=high` in your CI pipeline to fail the build if high-severity vulnerabilities are found.

## 24. Summary
Hardening Node.js backends requires applying secure default configurations. By combining HTTP security headers, input parsing checks against prototype pollution, and offloading risky regular expressions to worker threads, developers can build stable, resilient, and enterprise-grade server environments.

## 25. Revision Notes
* **Headers:** Always deploy Helmet configurations.
* **CORS:** Restrict allowed origins to specific domains in production.
* **Prototypes:** Block `__proto__` property modifications.
* **CPU Guards:** Protect regular expressions from ReDoS using worker threads.

## 26. Cheat Sheet
```javascript
// Run production Node with proto disabled
// command: node --disable-proto=delete server.js
```

## 27. Mind Map
```
                  [Node.js Hardening Hub]
                             │
         ┌───────────────────┼───────────────────┐
         ▼                   ▼                   ▼
    [Browser Guard]     [Engine Guard]     [Network Guard]
    - CSP Header        - Block __proto__  - Rate Limiting
    - X-Frame Deny      - RegExp workers   - IP restriction
    - HSTS Enforce      - Object.freeze    - CORS Origin whitelist
```

## 28. Practice Assignment
**Secure Config Loader CLI:**
Build a configuration loading module that reads configurations from a JSON file. Verify that the JSON input does not contain prototype pollution parameters, freeze the resulting configuration object dynamically to prevent runtime changes, and log verification steps.

## 29. Interview Notes
* **Core Takeaway:** Always mention `--disable-proto=delete` and parameterized queries to demonstrate senior security expertise.

## 30. Resources
* [OWASP Node.js Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Nodejs_Security_Cheat_Sheet.html)
* [Node.js Permission Model Docs](https://nodejs.org/api/permissions.html)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **प्रश्न: क्या हेलमेट (Helmet) फायरवॉल की जगह ले सकता है?**
  * *उत्तर:* नहीं, हेलमेट केवल ब्राउज़र स्तर के हेडर्स सेट करता है, जबकि फायरवॉल नेटवर्क कनेक्शन को नियंत्रित करता है।
* **प्रश्न: NPM ऑडिट को गिटहब एक्शन्स में कैसे चलाएं?**
  * *उत्तर:* अपने CI में `npm audit` चलाएं ताकि कमजोरियां होने पर बिल्ड स्वतः रुक जाए।

## 24. सारांश (Summary)
Node.js सुरक्षा को मजबूत करने के लिए सही हेडर सेट करना, इनपुट को फिल्टर करना और सीपीयू-लॉकिंग कार्यों से बचना आवश्यक है।

## 25. रिवीजन नोट्स (Revision Notes)
* **नियम:** गिट में क्रेडेंशियल्स शेयर न करें।
* **सुरक्षित प्रोटोटाइप:** हमेशा पेलोड पार्स करते समय `__proto__` ब्लॉक करें।

## 26. चीट शीट (Cheat Sheet)
[कोड और सिंटैक्स ऊपर दिए गए चीट शीट के समान हैं]

## 27. माइंड मैप (Mind Map)
[माइंड मैप संरचना ऊपर दिए गए माइंड मैप के समान ही है]

## 28. अभ्यास असाइनमेंट (Practice Assignment)
एक सुरक्षित कॉन्फ़िग लोडर बनाएं जो बाहरी फ़ाइल से कॉन्फ़िगरेशन पढ़े, उसे प्रोटोटाइप प्रदूषण से बचाए और ऑब्जेक्ट को अपरिवर्तनीय (freeze) बनाए।

## 29. इंटरव्यू नोट्स (Interview Notes)
* मुख्य बिंदु: प्रोटोटाइप पॉल्यूशन से बचने के लिए `--disable-proto=delete` का उल्लेख करना इंटरव्यू में सकारात्मक प्रभाव डालता है।

## 30. संसाधन (Resources)
[संसाधन ऊपर दिए गए लिंक्स के समान हैं]

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
* Be prepared to write safe deep clone functions during code assessments.
* Emphasize the principle of least privilege: run servers as non-root users inside containers.

## 32. Common Bugs & Debugging
* **Bug: Server stops responding under load.**
  * *RCA:* A user input matched a vulnerable regex pattern, freezing V8's event loop in infinite backtracking.
  * *Fix:* Debug using Chrome DevTools performance profiles and replace the pattern with linear regex logic.

## 33. Performance Notes
* Enable caching on rate limiters to avoid querying database engines on every request.
* Set session cookie attributes to `Secure; HttpOnly; SameSite=Strict`.

## 34. Production Use Cases
* Financial web portals and APIs.
* Enterprise SaaS gateways.

## 35. Knowledge Check Quiz
1. **Which flag completely disables global object prototype modification in Node.js?**
   * A) --no-deprecation / B) --disable-proto=delete / C) --experimental-modules / D) --trace-sync-io. **Answer: B**
2. **True or False:** Running regex evaluations inside a Worker Thread prevents the main event loop from freezing during ReDoS attacks.
   * **Answer: True**

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
* इंटरव्यू में हमेशा यह स्पष्ट करें कि आप `node_modules` सुरक्षा की जांच के लिए स्वचालित टूल (Trivy/Snyk) का उपयोग करते हैं।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
* **त्रुटि: भारी लोड के दौरान सर्वर का अनुत्तरदायी (unresponsive) हो जाना।**
  * *मूल कारण:* किसी रेगुलर एक्सप्रेशन के कारण मुख्य इवेंट लूप का हैंग हो जाना।
  * *समाधान:* कोड प्रोफाइलर की मदद से उस पैटर्न को ढूंढकर बदलें।

## 33. प्रदर्शन नोट्स (Performance Notes)
* कुकीज सेट करते समय हमेशा `Secure; HttpOnly; SameSite=Strict` का उपयोग करें ताकि सेशन हाइजैकिंग से बचा जा सके।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
1. **वैश्विक प्रोटोटाइप संदूषण को रोकने के लिए कौन सा फ्लैग है?**
   * उत्तर: --disable-proto=delete
2. **सही या गलत:** रेगुलेर एक्सप्रेशन को वर्कर थ्रेड में चलाने से मुख्य इवेंट लूप फ्रीज नहीं होता।
   * उत्तर: सही

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Previous Topic](23-testing.md)**
* **→ [Next Topic](25-performance.md)**
