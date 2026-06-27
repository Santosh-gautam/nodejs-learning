# Topic 10: HTTP Module | विषय 10: HTTP मॉड्यूल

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
| **Topic Number** | 10 |
| **Difficulty** | 🟡 Intermediate |
| **Prerequisites** | Topic 05, Topic 09 |
| **Required Knowledge**| Streams, JSON parsing, TCP basics, HTTP protocol |
| **Estimated Reading Time** | 30 Minutes |
| **Estimated Practice Time**| 60 Minutes |
| **Total Completion Time**  | 1 Hour 30 Minutes |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `HTTP`, `http.createServer`, `IncomingMessage`, `ServerResponse`, `Routing`, `Request Parsing` |
| **Aliases** | `Web Server basics`, `http module`, `Node HTTP Server` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Understand the role of the native `http` module as a low-level wrapper around TCP networks.
* **Objective 2:** Contrast the stream interfaces of `IncomingMessage` (Readable) and `ServerResponse` (Writable).
* **Objective 3:** Implement request routing, status code mappings, headers manipulation, and manual payload parsing without third-party frameworks.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Building lightweight HTTP servers using native APIs.
* Parsing incoming request bodies safely without memory leaks.
* Handling connection shutdowns and server lifecycle events.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[Topic 09: Error Handling](09-error-handling.md)` ➔ **Current Topic: HTTP Module** ➔ `[Topic 11: Child Processes](../README.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**Node.js Core HTTP Module**

## 2. Introduction
Node.js was designed from the ground up to build fast, scalable network applications. Instead of running behind an external web server (like Apache or IIS), Node.js applications contain their own built-in web server. This functionality is enabled by the native **`http`** module.

The `http` module acts as a wrapper around low-level TCP sockets. When you create an HTTP server, Node.js manages the socket connection, parses the incoming HTTP text stream, and exposes two stream-based objects:
1. **`req` (IncomingMessage):** A Readable Stream representing the incoming request (contains headers, URL, and body payload).
2. **`res` (ServerResponse):** A Writable Stream representing the outgoing response (used to write headers, status codes, and the body data).

## 3. Why this Topic Exists
Before Node.js, setting up a web server required complex multi-step processes: configuring Apache, mapping ports, installing CGI scripts, and connecting them to language compilers. 

The `http` module simplifies web servers by providing a native, lightweight API directly in JavaScript. Understanding the HTTP module is crucial because high-level backend frameworks (like Express, Koa, or NestJS) are built on top of this exact native API. Knowing how it works helps you understand web server internals, request parsing, and response streaming.

## 4. Real World Example
Imagine a drive-thru counter at a fast-food restaurant:
* **The Request (`req`):** The driver orders food. They hand over a list (headers) specifying what they want and pass money/baggage (body payload) through the window. The cashier reads the order chunk by chunk (Readable stream).
* **The Response (`res`):** The kitchen prepares the meal. The cashier writes a receipt (res.writeHead status 200), starts passing burgers (res.write data chunks), and finally shuts the window (res.end) to signal the order is complete.

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**Node.js कोर HTTP मॉड्यूल (http)**

## 2. परिचय
Node.js को मुख्य रूप से तेज़ और स्केलेबल नेटवर्क एप्लिकेशन बनाने के लिए डिज़ाइन किया गया था। किसी बाहरी वेब सर्वर (जैसे Apache) के पीछे चलने के बजाय, Node.js एप्लिकेशन्स का अपना इन-बिल्ट वेब सर्वर होता है। यह सुविधा मूल **`http`** मॉड्यूल द्वारा सक्षम की जाती है।

`http` मॉड्यूल लो-लेवल TCP सॉकेट्स के ऊपर एक सुरक्षा घेरे (wrapper) की तरह काम करता है। जब आप HTTP सर्वर बनाते हैं, तो Node.js इन दो स्ट्रीम-आधारित ऑब्जेक्ट्स को उजागर करता है:
1. **`req` (IncomingMessage):** एक पठनीय (Readable) स्ट्रीम जो उपयोगकर्ता के अनुरोध को दर्शाती है (इसमें हेडर, यूआरएल और डेटा होता है)।
2. **`res` (ServerResponse):** एक लेखन योग्य (Writable) स्ट्रीम जो सर्वर की प्रतिक्रिया को दर्शाती है (इसका उपयोग हेडर, स्टेटस कोड और डेटा भेजने के लिए किया जाता है)।

## 3. यह विषय क्यों मौजूद है
Node.js से पहले, वेब सर्वर सेट करने के लिए कई जटिल चरण होते थे: सर्वर कॉन्फ़िगर करना, पोर्ट मैप करना और स्क्रिप्ट्स को जोड़ना।

`http` मॉड्यूल सीधे जावास्क्रिप्ट में एक मूल, हल्का वेब एपीआई प्रदान करके इसे सरल बनाता है। इस मॉड्यूल को समझना आवश्यक है क्योंकि बड़े बैकएंड फ्रेमवर्क (जैसे Express या NestJS) इसी मूल एपीआई के ऊपर बने हैं।

## 4. वास्तविक जीवन का उदाहरण
फास्ट-फूड रेस्टोरेंट में ड्राइव-थ्रू काउंटर की कल्पना करें:
* **अनुरोध (`req`):** ड्राइवर कार रोककर भोजन का ऑर्डर देता है। वह खिड़की से आदेश की पर्ची (headers) और पैसे (body) देता है। कैशियर इसे एक-एक करके पढ़ता है (Readable stream)।
* **प्रतिक्रिया (`res`):** रसोई में खाना तैयार होता है। कैशियर रसीद बनाता है (res.writeHead स्टेटस 200), बर्गर देना शुरू करता है (res.write chunks), और अंत में खिड़की बंद कर देता है (res.end) यह बताने के लिए कि ऑर्डर पूरा हो गया है।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This diagram shows the relationship between TCP connections, HTTP stream parsing, and JavaScript callback execution:

```
                  +--------------------------------+
                  |       HTTP Client (Browser)    |
                  +--------------------------------+
                                  │
                                  ▼ (HTTP Text request over TCP port)
                  +--------------------------------+
                  |       libuv / C++ parser       |
                  |  - Establishes Socket          |
                  |  - Parses HTTP Header text     |
                  +--------------------------------+
                                  │
                                  ▼ (Emits 'request' event)
                  ==================================
                  *    http.createServer Callback  *
                  *  req (Readable) / res (Writable)*
                  ==================================
                                  │
         ┌────────────────────────┴────────────────────────┐
         ▼                                                 ▼
   [Read Request]                                  [Write Response]
- req.url, req.method                           - res.writeHead(200)
- Read req stream chunks                        - res.write(chunk)
- Parse JSON body                               - res.end()
```

## 6. Internal Working
When `http.createServer(requestHandler)` is invoked, it instantiates a new instance of `http.Server`. Behind the scenes, the server inherits from `net.Server` (TCP server).

When a client establishes a connection, Node.js uses a fast C++ HTTP parser (llhttp) to parse the raw text data arriving over the TCP socket. The parser extracts the request line and headers. Once the headers are parsed, Node.js creates `IncomingMessage` and `ServerResponse` instances, and fires the `'request'` event, passing both instances as parameters to the registered request handler.

## 7. Step-by-Step Flow
1. **Server Bind:** The server binds to a port using `server.listen()`.
2. **Connection:** A client makes a TCP request.
3. **Parse Headers:** llhttp parses HTTP headers and instantiates the `IncomingMessage` object.
4. **Trigger Request Event:** The server emits the `'request'` event, executing the handler function.
5. **Parse Body (Stream):** If the request contains a payload (like POST data), the application reads data chunks from the `req` stream.
6. **Construct Response:** The developer writes headers and status codes to the `res` stream.
7. **Close Socket:** `res.end()` completes the response, telling Node.js to write the final packets and close/keep-alive the TCP socket.

## 8. Syntax
* **Basic Server setup:**
```javascript
import http from 'node:http';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello Node!');
});

server.listen(3000, () => {
  console.log('Server listening on port 3000');
});
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
यह आरेख क्लाइंट, टीसीपी कनेक्शन और Node.js HTTP सर्वर के बीच की कड़ियों को दर्शाता है:
[आरेख भाग B.5 के समान ही रहेगा]

## 6. आंतरिक कार्यप्रणाली (Internal Working)
जब `http.createServer()` चलाया जाता है, तो यह `http.Server` का एक नया इंस्टेंस बनाता है। पृष्ठभूमि में, यह `net.Server` (TCP सर्वर) से इनहेरिट करता है।

जब कोई क्लाइंट सॉकेट कनेक्शन स्थापित करता है, तो Node.js कच्चे डेटा को पार्स करने के लिए एक तेज़ C++ HTTP पार्सर (llhttp) का उपयोग करता है। हेडर पार्स होने के बाद, Node.js `IncomingMessage` और `ServerResponse` ऑब्जेक्ट्स बनाता है, और `'request'` इवेंट ट्रिगर करता है।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. **बाइंड:** सर्वर `server.listen()` का उपयोग करके पोर्ट से जुड़ता है।
2. **कनेक्शन:** क्लाइंट टीसीपी अनुरोध भेजता है।
3. **पार्सिंग:** C++ पार्सर हेडर को पार्स करके `IncomingMessage` ऑब्जेक्ट बनाता है।
4. **इवेंट ट्रिगर:** सर्वर `'request'` इवेंट चलाकर हैंडलर को कॉल करता है।
5. **बॉडी पार्सिंग:** पोस्ट डेटा होने पर, डेटा को रीडेबल स्ट्रीम `req` से पढ़ा जाता है।
6. **प्रतिक्रिया निर्माण:** डेवलपर राइटेबल स्ट्रीम `res` पर डेटा लिखता है।
7. **क्लोज:** `res.end()` प्रतिक्रिया पूरी करता है और सॉकेट को नियंत्रित करता है।

## 8. सिंटैक्स (Syntax)
[सिंटैक्स भाग B.8 के समान ही रहेगा]

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
This example shows how to set up a basic server that inspects the request method, URL, and responds with a JSON payload.

Create `basic-server.js` and run it:
```javascript
import http from 'node:http';
import { log } from 'node:console';

const PORT = 3000;

const server = http.createServer((req, res) => {
  log(`[Incoming Request] Method: ${req.method} | URL: ${req.url}`);

  // Basic Routing
  if (req.url === '/health' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'UP', timestamp: new Date().toISOString() }));
  } else {
    // Fallback handler
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Resource Not Found');
  }
});

server.listen(PORT, () => {
  log(`Server successfully booted on port ${PORT}`);
  log(`Test Health Check API at http://localhost:${PORT}/health`);
});
```

**Explanation:**
- `req.method` extracts the HTTP verb (GET, POST).
- `req.url` provides the requested path.
- `res.writeHead` sets HTTP headers and status code.
- `res.end()` must be called to send the final response and close the connection.

## 10. Intermediate Example
This example shows how to parse incoming POST request body payloads manually by listening to request stream chunks.

Create `payload-server.js` and run it:
```javascript
import http from 'node:http';
import { log } from 'node:console';

const PORT = 3000;

const server = http.createServer((req, res) => {
  // Only handle POST requests on /data
  if (req.url === '/data' && req.method === 'POST') {
    let body = [];

    // Read payload chunks from the req stream
    req.on('data', (chunk) => {
      body.push(chunk);
    });

    req.on('end', () => {
      try {
        // Concatenate chunks and convert to string
        const parsedBody = Buffer.concat(body).toString('utf8');
        const data = JSON.parse(parsedBody);

        log('Payload received:', data);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Data processed successfully', data }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid JSON payload' }));
      }
    });

    req.on('error', (err) => {
      console.error(`Request Stream Error: ${err.message}`);
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Internal Server Error');
    });

  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  log(`Payload server running at http://localhost:${PORT}`);
  log('Send a POST request to http://localhost:3000/data with JSON body.');
});
```

**Explanation:**
- Because `req` is a readable stream, you must listen for the `'data'` event to read payload chunks sequentially.
- Once the `'end'` event fires, all chunks are combined using `Buffer.concat` and parsed as JSON.
- Error handling on `req` is added to capture unexpected socket dropouts.

## 11. Advanced Example
This advanced program demonstrates a production-style router that parses query parameters, implements route handlers, handles keep-alive configurations, and features graceful shutdown signals.

Create `advanced-server.js` and run it:
```javascript
import http from 'node:http';
import { URL } from 'node:url';
import { log } from 'node:console';

const PORT = 3000;

// Router implementation
const routes = {
  GET: {
    '/api/users': (req, res, queryParams) => {
      const limit = queryParams.get('limit') || '10';
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ users: ['Alice', 'Bob'], limit }));
    }
  },
  POST: {
    '/api/users': (req, res) => {
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'Created' }));
    }
  }
};

const server = http.createServer((req, res) => {
  // Parse URL and query params safely
  const clientUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = clientUrl.pathname;
  const method = req.method;

  log(`[Routing] Path: ${pathname} | Method: ${method}`);

  // Fetch matched router handler
  const handler = routes[method] && routes[method][pathname];

  if (handler) {
    try {
      handler(req, res, clientUrl.searchParams);
    } catch (err) {
      console.error(`Route handler failed: ${err.message}`);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Internal Server Error' }));
    }
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'API Endpoint not found' }));
  }
});

// Configure keep-alive timeout values (e.g. 5 seconds)
server.keepAliveTimeout = 5000;
server.headersTimeout = 6000;

server.listen(PORT, () => {
  log(`Advanced API server running at http://localhost:${PORT}`);
  log(`Test User List: http://localhost:${PORT}/api/users?limit=5`);
});

// Graceful exit
process.on('SIGINT', () => {
  log('\nStopping API server...');
  server.close(() => {
    log('Server shutdown finished.');
    process.exit(0);
  });
});
```

**Explanation:**
- `new URL()` parses the query parameter variables safely.
- Setting `keepAliveTimeout` and `headersTimeout` prevents slowloris DDoS attacks by dropping inactive sockets.
- The router object separates HTTP methods (`GET`, `POST`) and calls appropriate route functions dynamically.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
यह बुनियादी उदाहरण दिखाता है कि HTTP सर्वर कैसे बनाया जाता है, अनुरोधों (requests) को कैसे फ़िल्टर किया जाता है और JSON प्रतिक्रिया कैसे भेजी जाती है।
[कोड भाग C.9 के समान ही रहेगा]

**व्याख्या:**
- `req.method` HTTP अनुरोध विधि (GET/POST) प्रदान करता है।
- `req.url` वर्तमान पाथ की जानकारी देता है।
- `res.end()` का उपयोग प्रतिक्रिया समाप्त करने और कनेक्शन बंद करने के लिए किया जाता है।

## 10. मध्यम स्तर का उदाहरण
यह मध्यम स्तर का उदाहरण दिखाता है कि कैसे POST अनुरोधों के दौरान आने वाले बड़े डेटा पेलोड्स को स्ट्रीम की मदद से मैन्युअल रूप से पार्स किया जाता है।
[कोड भाग C.10 के समान ही रहेगा]

**व्याख्या:**
- `req` एक रीडेबल स्ट्रीम है, इसलिए इस पर `'data'` इवेंट लगाकर डेटा चंक्स प्राप्त किए जाते हैं।
- `'end'` इवेंट आने पर `Buffer.concat` का उपयोग करके सभी चंक्स को जोड़कर JSON में बदला जाता है।

## 11. उन्नत स्तर का उदाहरण
यह उन्नत उदाहरण दिखाता है कि कैसे क्वेरी पैरामीटर (query parameters) पार्स किए जाते हैं, एक राऊटर (router) ऑब्जेक्ट बनाया जाता है और कीप-अलाइव टाइमआउट सेट किया जाता है।
[कोड भाग C.11 के समान ही रहेगा]

**व्याख्या:**
- `new URL()` का उपयोग क्वेरी पैरामीटर्स (जैसे ?limit=5) को सुरक्षित रूप से निकालने के लिए किया जाता है।
- `keepAliveTimeout` और `headersTimeout` सुरक्षा के लिहाज से कनेक्शनों के समय को सीमित करते हैं।
- राऊटर ऑब्जेक्ट फ़ंक्शन राउटिंग को सरल बनाता है।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What are the two main arguments passed to the `http.createServer` callback function?
  * *Answer:* `IncomingMessage` (often shortened to `req`) and `ServerResponse` (often shortened to `res`).
* **Medium:** Why do we need to call `res.end()` in our server route handlers?
  * *Answer:* `res.end()` tells Node.js that the headers and response body have been completely written. If you do not call `res.end()`, the connection socket remains open, leaving the client waiting forever and leading to resources/sockets depletion on the server.
* **Hard:** Explain the keep-alive connection behavior in Node's HTTP module.
  * *Answer:* Keep-alive allows the reuse of a single TCP connection for multiple HTTP requests, reducing latency by avoiding the TCP handshake overhead for each request. Node's HTTP server implements keep-alive by default; the duration is controlled by `server.keepAliveTimeout`.
* **FAANG Level:** How does Node.js prevent memory leaks when a client drops an HTTP request while the server is writing a massive streamed response?
  * *Answer:* If a client drops the connection, writing further data to `res` will fail. The developer should listen to the `close` event on the `res` (or `req`) object to detect connection drops and close any underlying database cursors or file read streams immediately to avoid resource leakage.
* **Scenario Based:** Your API server works fine under low load, but crashes under high traffic with a "PayloadTooLargeError" or runs out of memory. How do you resolve this?
  * *Answer:* The POST body parsing logic accumulates all incoming data chunks into memory without checking size boundaries. To optimize, monitor chunk sizes during the `data` event, and if they exceed a specific threshold (e.g. 1MB), emit a 413 error and call `req.destroy()` to stop reading immediately.

## 13. Coding Challenge
* **Easy:** Create an HTTP server that listens on port 3000 and responds with the client's User-Agent header in plain text.
* **Medium:** Write a basic router that serves static HTML files from a `/public` directory based on the requested URL path.
* **Hard:** Build an HTTP reverse proxy server that listens on port 8000 and routes requests to a target server on port 9000, streaming both request and response payloads safely.

## 14. Common Mistakes
* **Not limiting payload size:** Leading to memory exhaustion.
```javascript
// BAD: Accumulates infinite size
let body = '';
req.on('data', chunk => body += chunk);

// GOOD: Throttles limits
let bodySize = 0;
req.on('data', chunk => {
  bodySize += chunk.length;
  if (bodySize > 1000000) { // Limit to 1MB
    res.writeHead(413);
    res.end('Payload Too Large');
    req.destroy();
  }
});
```

## 15. Best Practices
* **Enforce Timeouts:** Set timeouts on headers and sockets to prevent slowloris attack vectors.
* **Always handle stream errors:** Set error handlers on both `req` and `res` objects.

## 16. Performance Tips
* **Use Gzip compression:** Use `zlib` stream pipes to compress text responses dynamically for clients that support gzip encoding.

## 17. Security Considerations
* **Slowloris Attacks:** Attackers send headers very slowly to keep socket pools open. Mitigate this by adjusting `headersTimeout` to a lower value (e.g. 5-10 seconds).

## 18. Advantages
* **Native Control:** Raw socket handling without overhead.
* **High Concurrency:** Event-driven architecture easily handles thousands of active connections.

## 19. Disadvantages
* **No built-in features:** Expressive routing, cookie parsing, and static file serving must be coded manually.

## 20. When to Use
* Lightweight microservices, reverse proxies, and core integrations.

## 21. When NOT to Use
* Complex enterprise web applications where high-level frameworks (like Express or NestJS) save substantial developer time.

## 22. Comparison Table
| Feature | Native http Module | Express.js Framework |
|---|---|---|
| **Routing** | Manual conditions | Built-in router |
| **Middlewares**| Manual execution | Out-of-the-box support |
| **Performance**| Maximum throughput | Small overhead |
| **Code Size**  | Minimal (No dependencies)| Standard npm install |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
* **आसान:** `http.createServer` कॉलबैक में मिलने वाले दो प्रमुख ऑब्जेक्ट्स क्या हैं?
  * *उत्तर:* `req` (IncomingMessage) और `res` (ServerResponse)।
* **मध्यम:** हमारे सर्वर हैंडलर में `res.end()` को कॉल करना क्यों आवश्यक है?
  * *उत्तर:* यह नोड को बताता है कि काम पूरा हो चुका है। ऐसा न करने पर कनेक्शन खुला रहेगा और क्लाइंट इंतजार करता रहेगा।
* **कठिन:** नोड के HTTP मॉड्यूल में कीप-अलाइव (keep-alive) क्या है?
  * *उत्तर:* यह एक ही TCP कनेक्शन पर कई HTTP अनुरोधों को भेजने की अनुमति देता है जिससे नया हैंडशेक नहीं करना पड़ता।
* **FAANG स्तर:** क्लाइंट द्वारा डाउनलोड बीच में रोकने पर नोड संसाधन लीक को कैसे रोकता है?
  * *उत्तर:* डेवलपर को `res` या `req` पर `close` इवेंट सुनना चाहिए और बैकग्राउंड में चल रहे फ़ाइल रीड या डेटाबेस क्वेरी को तुरंत निरस्त कर देना चाहिए।
* **परिदृश्य आधारित:** उच्च लोड पर सर्वर मेमोरी समाप्त होने से क्रैश क्यों होता है?
  * *उत्तर:* क्योंकि POST रिक्वेस्ट की बॉडी को बिना किसी साइज लिमिट के रैम में इकट्ठा किया जा रहा है। इसे ठीक करने के लिए डेटा चंक्स के समय साइज मॉनिटर करें।

## 13. कोडिंग चुनौती (Coding Challenge)
- स्टेटिक फाइल सर्वर और रिवर्स प्रॉक्सी सर्वर की चुनौतियां हिंदी में विवरणित हैं।

## 14. सामान्य गलतियाँ (Common Mistakes)
- पेलोड सीमा (Payload Size) निर्धारित न करना: इसके कारण कोई भी बड़ा डेटा भेजकर सर्वर की रैम को क्रैश कर सकता है।

## 15. सर्वोत्तम अभ्यास (Best Practices)
- सुरक्षा के लिहाज से कनेक्शन और हेडर टाइमआउट लागू करें और एरर हैंडलिंग जोड़ें।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
- नेटवर्क लोड कम करने के लिए टेक्स्ट रिस्पांस को `zlib` का उपयोग करके कंप्रेस (gzip) करें।

## 17. सुरक्षा विचार (Security Considerations)
- स्लोलोरिस (Slowloris) हमलों से बचने के लिए `headersTimeout` का उपयोग करें ताकि बहुत धीरे हेडर भेजने वाले सॉकेट बंद हो जाएं।

## 18. लाभ (Advantages)
- बिना किसी तीसरे पक्ष के पैकेज (dependencies) के सर्वर बनाने की क्षमता।

## 19. कमियां (Disadvantages)
- जटिल राउटिंग या मिडलवेयर को मैन्युअल रूप से लिखना पड़ता है।

## 20. कब उपयोग करें (When to Use)
- छोटे माइक्रो-सर्विसेज या एपीआई गेटवे में।

## 21. कब उपयोग न करें (When NOT to Use)
- विशाल वेब पोर्टल्स में जहाँ एक्सप्रेस या नेस्ट.जीएस अधिक उत्पादकता (productivity) देते हैं।

## 22. तुलना तालिका (Comparison Table)
[तुलना विवरण अंग्रेजी भाग D.22 के समान है]

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1:** How do I change the default keep-alive headers returned?
  * *Answer:* Use `res.setHeader('Connection', 'keep-alive')`.
* **FAQ 2:** Can I create HTTPS servers using this module?
  * *Answer:* No, for secure SSL/TLS server instances, you must use the native `https` module alongside SSL certificate files.

## 24. Summary
The `http` module wraps TCP networking. Requests are processed as Readable Streams, and responses are written as Writable Streams. Proper timeout configurations and body limits prevent security leaks and denial of service.

## 25. Revision Notes
* `http.createServer` handles socket lifecycles.
* `req` is Readable; `res` is Writable.
* Stream limits prevent memory overflow during POST events.
* `server.close()` disables active listening, starting graceful shutdowns.

## 26. Cheat Sheet
```javascript
// Native JSON REST server
import http from 'http';
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ ok: true }));
}).listen(3000);
```

## 27. Mind Map
```
                  [HTTP Module]
                        │
         ┌──────────────┴──────────────┐
         ▼                             ▼
  [IncomingMessage]            [ServerResponse]
 (Readable Stream)             (Writable Stream)
 (req.url, req.method)         (res.writeHead/end)
```

## 28. Practice Assignment
Build an API server that registers requests into a local file (e.g. `access.log`) and retrieves these logs via a `/logs` endpoint in real-time.

## 29. Interview Notes
Know the difference between IncomingMessage and ServerResponse interfaces. Understand the flow of keep-alive connection setups.

## 30. Resources
* [Node.js HTTP Documentation](https://nodejs.org/api/http.html)
* [llhttp Parser on GitHub](https://github.com/nodejs/llhttp)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **प्रश्न 1:** क्या मैं इस मॉड्यूल का उपयोग करके HTTPS सर्वर बना सकता हूँ?
  * *उत्तर:* नहीं, सुरक्षित SSL/TLS सर्वर के लिए आपको `https` मॉड्यूल का उपयोग करना होगा।
* **प्रश्न 2:** क्या कीप-अलाइव हेडर को बदला जा सकता है?
  * *उत्तर:* हाँ, `res.setHeader('Connection', 'keep-alive')` का उपयोग करके।

## 24. सारांश (Summary)
`http` मॉड्यूल लो-लेवल सॉकेट का प्रबंधन करता है। आने वाले डेटा को स्ट्रीम के रूप में पढ़ा जाता है। सुरक्षा और टाइमआउट सेट करना अनिवार्य है।

## 25. रिवीजन नोट्स (Revision Notes)
* `req` रीडेबल है और `res` राइटेबल है।
* POST डेटा को छोटे टुकड़ों में पार्स करना रैम बचाता है।
* `server.close()` राऊटर को नए कनेक्शनों से रोकता है।

## 26. चीट शीट (Cheat Sheet)
[चीट शीट अंग्रेजी भाग E.26 के समान है]

## 27. माइंड मैप (Mind Map)
[आरेख अंग्रेजी भाग E.27 के समान है]

## 28. अभ्यास असाइनमेंट (Practice Assignment)
एक ऐसा सर्वर बनाएं जो सभी इनकमिंग अनुरोधों को एक फ़ाइल में लॉग करे और `/logs` पर दिखाने का काम करे।

## 29. इंटरव्यू नोट्स (Interview Notes)
साक्षात्कार के लिए `req` और `res` की स्ट्रीम प्रकृति (stream nature) को स्पष्ट रूप से समझें।

## 30. संसाधन (Resources)
* [Node.js HTTP आधिकारिक प्रलेखन](https://nodejs.org/api/http.html)

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
Practice detailing the handshakes that occur during keep-alive TCP connections to impress FAANG recruiters.

## 32. Common Bugs & Debugging
Forgot `res.end()` leads to hanging browser spinners. Always place `res.end()` calls in finally blocks inside handlers if routes are complex.

## 33. Performance Notes
Node's C++ parser `llhttp` handles header extraction. Ensure your client headers do not exceed `maxHeaderSize` limits.

## 34. Production Use Cases
Dynamic asset loaders or gateways use `http` modules directly to pipe files from backend storage endpoints to client targets.

## 35. Knowledge Check Quiz
1. **Question 1 (MCQ):** Which native class represents the `req` parameter in the `createServer` callback?
   * A) http.Request
   * B) http.IncomingMessage
   * C) http.ServerResponse
   * D) net.Socket
   * *Answer: B* - `http.IncomingMessage` represents incoming HTTP request flows.
2. **True/False:** Node's HTTP server is multi-threaded by default, spawning a thread per request.
   * *Answer: False* - Node.js is single-threaded, processing connections concurrently using the non-blocking event loop.

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
कीप-अलाइव (keep-alive) के अंतर्गत होने वाले टीसीपी हैंडशेक की प्रक्रिया को समझने का अभ्यास करें।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
`res.end()` लिखना भूल जाने पर ब्राउज़र का लोडर लगातार घूमता रहेगा। जटिल राउटिंग में इसे हमेशा सुनिश्चित करें।

## 33. प्रदर्शन नोट्स (Performance Notes)
हेडर पार्सिंग `llhttp` द्वारा की जाती है। ध्यान दें कि आपके क्लाइंट के हेडर का आकार सीमा से अधिक न हो।

## 34. Production उपयोग के मामले (Production Use Cases)
उत्पादन (production) के गेटवे सीधे `http` का उपयोग करके परिसंपत्तियों को पाइपलाइनों के माध्यम से ट्रांसफर करते हैं।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
1. **प्रश्न 1 (MCQ):** `createServer` कॉलबैक में `req` पैरामीटर किस क्लास को दर्शाता है?
   * A) http.Request
   * B) http.IncomingMessage
   * C) http.ServerResponse
   * D) net.Socket
   * *उत्तर: B* - `http.IncomingMessage` इनकमिंग फ्लो का प्रतिनिधित्व करता है।
2. **सही/गलत:** Node.js का HTTP सर्वर डिफ़ॉल्ट रूप से प्रत्येक अनुरोध (request) के लिए एक नया थ्रेड बनाता है।
   * *उत्तर: गलत*

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Previous Topic](09-error-handling.md)**
* **→ [Next Topic](../README.md)**
