# 🔴 Topic 21: Microservices | विषय 21: माइक्रोसर्विसेज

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
| **Topic Number** | 21 |
| **Difficulty** | 🔴 Expert |
| **Prerequisites** | Topic 10 (HTTP Module), Topic 12 (REST API), Topic 20 (WebSockets) |
| **Required Knowledge**| Distributed systems, Networking sockets, Proxy routing, JSON parsing |
| **Estimated Reading Time** | 25 Minutes |
| **Estimated Practice Time**| 50 Minutes |
| **Total Completion Time**  | 1.25 Hours |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `Microservices`, `API Gateway`, `Service Discovery`, `Circuit Breaker`, `HTTP Proxy`, `Distributed Systems` |
| **Aliases** | `Distributed Architecture`, `Service Mesh`, `Node.js Microservices` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Differentiate between Monolithic and Microservice architectures and identify the key scaling bottlenecks of each.
* **Objective 2:** Build an API Gateway proxy from scratch in Node.js to route traffic to independent backend services.
* **Objective 3:** Implement critical resilience patterns, specifically a Circuit Breaker, to prevent cascading failures in distributed systems.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Constructing an API Gateway that handles path-based request redirection and headers forward tracking.
* Creating a Service Registry that handles dynamic registration, deregistration, and health check validation.
* Building a state-machine based Circuit Breaker pattern (Closed, Open, Half-Open) to safeguard API operations.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[WebSockets](20-websockets.md)` ➔ **Current Topic: Microservices** ➔ `[Message Queues](22-message-queues.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**Building Resilient Distributed Architectures with Microservices**

## 2. Introduction
Microservices are an architectural style that structures an application as a collection of loosely coupled, independently deployable, and highly specialized services. 

In a traditional monolithic architecture, all application components (authentication, payment, catalogs, shipping) are packaged into a single codebase and run as a single process. In contrast, a microservices architecture splits these components into isolated, autonomous services. Each service owns its database and runs in its own process, communicating with other services over lightweight network protocols (such as HTTP, gRPC, or Message Queues).

## 3. Why this Topic Exists
As systems grow, monolithic codebases become major bottlenecks:
* **Scaling Bottlenecks:** You must scale the entire monolith even if only one module (e.g., payment processing) is under high load. This wastes infrastructure resources.
* **Deployment Bottlenecks:** A small bug in a single module can crash the entire server. Deploying updates requires deploying the entire system, leading to coordination overhead and slow deployment speeds.
* **Tech Stack Lock-in:** You are locked into a single language and database tech stack across the entire application.

Microservices solve these issues. By breaking the system into domain-driven boundaries (bounded contexts), teams can develop, test, deploy, and scale individual services independently. If a payment service crashes, customers can still browse products. Services can also use the most optimal language and database for their specific task.

## 4. Real World Example
* **Monolithic Supermarket:** Imagine a massive department store where all departments share the same managers, cash registers, power supply, and inventory system. If the cash registers break down or the power goes out, the entire store shuts down immediately.
* **Microservices Strip Mall:** Imagine a strip mall containing a bakery, a pharmacy, and a bookstore. Each shop has its own registers, staff, utility bills, and inventory. If the bakery's oven breaks, the pharmacy and bookstore remain fully functional. Customers buy bread at the bakery and books at the bookstore, moving between shops as independent units.

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**माइक्रोसर्विसेज के साथ लचीला और वितरित आर्किटेक्चर (Resilient Distributed Architectures)**

## 2. परिचय
माइक्रोसर्विसेज (Microservices) एक सॉफ्टवेयर वास्तुकला (architectural style) है जो एक बड़े एप्लिकेशन को छोटी, स्वतंत्र रूप से तैनात करने योग्य और अत्यधिक विशिष्ट सेवाओं के संग्रह के रूप में तैयार करती है।

पारंपरिक मोनोलिथ (monolith) आर्किटेक्चर में, सभी फ़ंक्शन (जैसे यूज़र मैनेजमेंट, भुगतान, ऑर्डर) एक ही कोडबेस और एक ही प्रोसेस के रूप में चलते हैं। इसके विपरीत, माइक्रोसर्विसेज आर्किटेक्चर में इन घटकों को अलग-अलग स्वतंत्र सेवाओं में विभाजित किया जाता है। प्रत्येक सेवा का अपना डेटाबेस होता है, वह अपनी स्वयं की प्रोसेस में चलती है, और नेटवर्क प्रोटोकॉल (जैसे HTTP, gRPC, या मैसेज क्यू) का उपयोग करके एक-दूसरे से संचार करती है।

## 3. यह विषय क्यों मौजूद है
जैसे-जैसे सिस्टम का आकार बढ़ता है, मोनोलिथ कोडबेस में कई सीमाएं आने लगती हैं:
* **स्केलिंग की सीमाएं:** यदि केवल भुगतान सेवा पर लोड अधिक है, तो भी आपको पूरे सुपर-एप्लिकेशन को स्केल करना होगा, जिससे बुनियादी ढांचे (infrastructure) के संसाधन बर्बाद होते हैं।
* **तैनाती (Deployment) में रुकावट:** एक छोटे से बग के कारण पूरा सिस्टम क्रैश हो सकता है। नए अपडेट की तैनाती के लिए पूरे सिस्टम को रीस्टार्ट करना पड़ता है।

माइक्रोसर्विसेज इन समस्याओं को दूर करती हैं। प्रत्येक टीम अपनी सेवा का विकास और परीक्षण स्वतंत्र रूप से कर सकती है। यदि भुगतान सेवा क्रैश होती है, तो भी उपयोगकर्ता उत्पाद देख सकते हैं।

## 4. वास्तविक जीवन का उदाहरण
* **मोनोलिथ सुपरमार्केट:** एक विशाल सुपरमार्केट की कल्पना करें जहां सभी विभाग एक ही मैनेजर, कैश काउंटर और बिजली कनेक्शन साझा करते हैं। यदि काउंटर ख़राब हो जाए तो पूरा सुपरमार्केट ठप हो जाता है।
* **माइक्रोसर्विसेज स्ट्रिप मॉल:** एक मॉल की तरह जहां बेकरी, मेडिकल स्टोर और किताबों की दुकान स्वतंत्र हैं। यदि बेकरी का ओवन खराब हो जाता है, तो भी मेडिकल और किताबों की दुकानें पूरी तरह चालू रहती हैं।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This ASCII diagram outlines how an API Gateway receives external client requests and forwards them to isolated microservices behind a firewall:

```
                  ┌──────────────────┐
                  │   Client App     │
                  └────────┬─────────┘
                           │ HTTP Request (GET /users)
                           ▼
                  ┌──────────────────┐
                  │   API Gateway    │ (Auth, Routing, Rate Limiting)
                  └────────┬─────────┘
                           │
         ┌─────────────────┼─────────────────┐
         │ HTTP            │ HTTP            │ HTTP / gRPC
         ▼                 ▼                 ▼
 ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
 │ User Service │  │ Order Service│  │ Pay Service  │
 ├──────────────┤  ├──────────────┤  ├──────────────┤
 │  Port 3001   │  │  Port 3002   │  │  Port 3003   │
 └──────┬───────┘  └──────┬───────┘  └──────┬───────┘
        ▼                 ▼                 ▼
 ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
 │ User DB      │  │ Order DB     │  │ Payment DB   │
 └──────────────┘  └──────────────┘  └──────────────┘
```

## 6. Internal Working
Microservices architectures shift complexity from the code compilation phase to the network execution phase. In Node.js, the internal mechanics rely heavily on:
1. **Reverse Proxying:** The API Gateway acts as the single entry point. It parses incoming HTTP request streams, resolves routes, rewrite paths, and streams payloads to target microservices using Node's asynchronous networking.
2. **Circuit Breaking:** In distributed systems, if service A calls service B, and service B is slow or down, service A can exhaust its socket pool waiting for responses. A Circuit Breaker acts as a proxy intercepting these requests. If failure rates cross a threshold, the breaker immediately trips (opens), failing fast and returning a fallback response, protecting downstream resources.
3. **Stateless Protocols:** Communication is kept stateless. Token-based authentication (like JWT) allows the gateway to verify requests and inject user context headers without making remote queries to database servers.

## 7. Step-by-Step Flow
1. **Client Handshake:** The client sends a request containing a route (e.g. `/orders/list`) and credentials to the API Gateway.
2. **Gateway Verification:** The Gateway authenticates the request, inspects rate limits, and matches the path pattern `/orders/*` to the Order Service destination.
3. **Circuit Status Check:** The gateway verifies that the Order Service circuit is in a `CLOSED` (healthy) state.
4. **Proxy Forwarding:** The Gateway forwards the request body and headers asynchronously to the Order Service (running on a private IP/port).
5. **Execution & Persistence:** The Order Service runs its business logic, reads from its independent database, and returns the response.
6. **Fallback Interception:** If the Order Service times out repeatedly, the circuit changes to `OPEN`, returning a degraded/cached response immediately for subsequent requests.

## 8. Syntax
A basic API Gateway forwarding request structure using Node.js standard modules:
```javascript
import http from 'node:http';

const server = http.createServer((clientReq, clientRes) => {
  // Simple routing definition
  const targetPort = clientReq.url.startsWith('/users') ? 3001 : 3002;
  
  const proxyOptions = {
    hostname: 'localhost',
    port: targetPort,
    path: clientReq.url,
    method: clientReq.method,
    headers: clientReq.headers
  };

  // Create proxy request stream
  const proxyReq = http.request(proxyOptions, (proxyRes) => {
    clientRes.writeHead(proxyRes.statusCode, proxyRes.headers);
    proxyRes.pipe(clientRes); // Stream response back to client
  });

  // Handle network exceptions
  proxyReq.on('error', (err) => {
    clientRes.writeHead(502);
    clientRes.end(`Bad Gateway: ${err.message}`);
  });

  clientReq.pipe(proxyReq); // Stream request body to microservice
});
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
यह चित्र दर्शाता है कि कैसे बाहरी अनुरोध एपीआई गेटवे द्वारा प्राइवेट नेटवर्क में चल रही माइक्रोसर्विसेज तक पहुँचाए जाते हैं:
[विजुअल आरेख ऊपर भाग B.5 के समान ही है]

## 6. आंतरिक कार्यप्रणाली (Internal Working)
माइक्रोसर्विसेज नेटवर्क स्तर पर जटिलता को बढ़ाती हैं। Node.js में, इसके आंतरिक तंत्र इन प्रमुख कारकों पर निर्भर करते हैं:
1. **रिवर्स प्रॉक्सी (Reverse Proxying):** एपीआई गेटवे एकल प्रवेश द्वार के रूप में कार्य करता है। यह आने वाले अनुरोधों को पढ़ता है, उनका रूट तय करता है और उन्हें सही माइक्रोसर्विस तक पहुंचाता है।
2. **सर्किट ब्रेकर (Circuit Breaking):** यदि कोई सर्विस बार-बार फेल हो रही है, तो दूसरा सिस्टम सॉकेट खाली होने के इंतजार में अपनी परफॉरमेंस खराब कर सकता है। सर्किट ब्रेकर इसे रोकने के लिए तुरंत फेल होकर सिस्टम को सुरक्षित करता है।
3. **स्टेटलेस कम्यूनिकेशन (Stateless):** इंटर-सर्विस संचार को हल्का रखने के लिए JWT टोकन का उपयोग किया जाता है।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. **अनुरोध आगमन:** क्लाइंट गेटवे पर अनुरोध (जैसे `/orders/list`) भेजता है।
2. **गेटवे रूटिंग:** गेटवे प्रमाणीकरण (auth) जांच करता है और `/orders/*` पथ को ऑर्डर सर्विस से मेल खाता है।
3. **सर्किट स्थिति जांच:** गेटवे जांचता है कि संबंधित सर्किट `CLOSED` (स्वस्थ) स्थिति में है।
4. **डेटा ट्रांसफर:** गेटवे अनुरोध को प्राइवेट पोर्ट पर चल रही सर्विस को सौंपता है।
5. **निष्पादन:** वह सर्विस अपनी प्रोसेसिंग करके आउटपुट देती है।
6. **फ़ेलओवर प्रबंधन:** यदि सर्विस फ़ेल होती है, तो सर्किट `OPEN` हो जाता है ताकि बिना प्रतीक्षा किए तत्काल त्रुटि संदेश भेजा जा सके।

## 8. सिंटैक्स (Syntax)
जावास्क्रिप्ट में प्रॉक्सी करने के लिए बुनियादी कोड सिंटैक्स:
[कोड विनिर्देश ऊपर भाग B.8 के समान ही है]

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
This example sets up three local servers: a User Microservice, an Order Microservice, and a reverse-proxy API Gateway that routes traffic between them based on the request URL.

```javascript
import http from 'node:http';

// 1. User Microservice (Port 3001)
const userService = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ service: 'User Service', users: [{ id: 1, name: 'Alice' }] }));
});
userService.listen(3001, () => console.log('User Service active on port 3001'));

// 2. Order Microservice (Port 3002)
const orderService = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ service: 'Order Service', orders: [{ id: 101, amount: 250 }] }));
});
orderService.listen(3002, () => console.log('Order Service active on port 3002'));

// 3. API Gateway Router (Port 3000)
const gateway = http.createServer((req, res) => {
  let targetPort = null;

  if (req.url.startsWith('/users')) {
    targetPort = 3001;
  } else if (req.url.startsWith('/orders')) {
    targetPort = 3002;
  }

  if (!targetPort) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Route Not Found');
    return;
  }

  const proxyOptions = {
    hostname: 'localhost',
    port: targetPort,
    path: req.url,
    method: req.method,
    headers: req.headers
  };

  const proxyReq = http.request(proxyOptions, (proxyRes) => {
    res.writeHead(proxyRes.statusCode, proxyRes.headers);
    proxyRes.pipe(res); // Stream back response
  });

  proxyReq.on('error', (err) => {
    res.writeHead(502, { 'Content-Type': 'text/plain' });
    res.end(`Gateway Proxy Error: ${err.message}`);
  });

  req.pipe(proxyReq); // Stream request body forwarding
});

gateway.listen(3000, () => {
  console.log('API Gateway listening on port 3000');
  console.log('Route /users -> Port 3001 | Route /orders -> Port 3002');
});
```
**Explanation:**
* Two microservices run on independent ports (3001 and 3002).
* The API Gateway on port 3000 acts as a central proxy entry point, choosing the correct backend service port based on path.
* `req.pipe(proxyReq)` and `proxyRes.pipe(res)` enable efficient streaming of both request and response payloads, minimizing memory buffering at the gateway layer.

## 10. Intermediate Example
This example implements a Service Discovery Registry where microservices can register dynamically, send health check heartbeats, and client traffic is dynamically load-balanced.

```javascript
import http from 'node:http';

// 1. Service Registry Database Class
class ServiceRegistry {
  constructor() {
    this.services = new Map(); // key: serviceName, value: array of instances
  }

  register(name, url) {
    if (!this.services.has(name)) {
      this.services.set(name, []);
    }
    const list = this.services.get(name);
    if (!list.includes(url)) {
      list.push(url);
      console.log(`Registered ${name} instance at URL: ${url}`);
    }
  }

  deregister(name, url) {
    if (!this.services.has(name)) return;
    const list = this.services.get(name);
    const index = list.indexOf(url);
    if (index !== -1) {
      list.splice(index, 1);
      console.log(`Deregistered ${name} instance from URL: ${url}`);
    }
  }

  discover(name) {
    const list = this.services.get(name);
    if (!list || list.length === 0) return null;
    // Simple load balancer: Round-Robin select
    const target = list.shift();
    list.push(target); // Rotate instance to back of list
    return target;
  }
}

const registry = new ServiceRegistry();

// 2. Mock Microservice Instance registration
registry.register('payment-service', 'http://localhost:4001');
registry.register('payment-service', 'http://localhost:4002'); // Duplicate instance for load balancing

// 3. API Gateway Router
const gateway = http.createServer((req, res) => {
  if (req.url.startsWith('/pay')) {
    const serviceUrlString = registry.discover('payment-service');
    if (!serviceUrlString) {
      res.writeHead(503, { 'Content-Type': 'text/plain' });
      res.end('Payment Service Unavailable');
      return;
    }

    const serviceUrl = new URL(serviceUrlString);
    const proxyReq = http.request({
      hostname: serviceUrl.hostname,
      port: serviceUrl.port,
      path: req.url,
      method: req.method,
      headers: req.headers
    }, (proxyRes) => {
      res.writeHead(proxyRes.statusCode, proxyRes.headers);
      proxyRes.pipe(res);
    });

    proxyReq.on('error', (err) => {
      registry.deregister('payment-service', serviceUrlString); // Remove unhealthy instances dynamically
      res.writeHead(502, { 'Content-Type': 'text/plain' });
      res.end(`Service call failed: ${err.message}`);
    });

    req.pipe(proxyReq);
  } else {
    res.writeHead(404);
    res.end('Gateway Route Match Failed');
  }
});

gateway.listen(3000, () => console.log('Load Balancing Gateway online on port 3000'));
```
**Explanation:**
* The `ServiceRegistry` keeps track of live microservice instances.
* Dynamic load balancing is simulated using a basic Round-Robin rotation logic on `registry.discover()`.
* If a request to a service instance throws a network error, the gateway deregisters that instance dynamically to prevent sending subsequent client traffic to a dead server.

## 11. Advanced Example
An enterprise-grade Circuit Breaker pattern implementation that intercepts network calls to a critical dependency, prevents cascading timeouts, and implements recovery state-machine logic.

```javascript
import http from 'node:http';

class CircuitBreaker {
  constructor(serviceCaller, failureThreshold = 3, cooldownMs = 5000) {
    this.serviceCaller = serviceCaller;
    this.failureThreshold = failureThreshold;
    this.cooldownMs = cooldownMs;
    
    this.state = 'CLOSED'; // States: CLOSED, OPEN, HALF-OPEN
    this.failureCount = 0;
    this.lastStateChange = Date.now();
  }

  async execute(...args) {
    this.checkState();

    if (this.state === 'OPEN') {
      console.warn('Circuit is OPEN. Fast failing request.');
      throw new Error('Circuit Breaker active: Service is temporarily offline.');
    }

    try {
      const response = await this.serviceCaller(...args);
      this.onSuccess();
      return response;
    } catch (err) {
      this.onFailure();
      throw err;
    }
  }

  checkState() {
    if (this.state === 'OPEN' && (Date.now() - this.lastStateChange > this.cooldownMs)) {
      this.state = 'HALF-OPEN';
      console.log('Circuit transitioning from OPEN to HALF-OPEN. Probing dependency.');
    }
  }

  onSuccess() {
    this.failureCount = 0;
    if (this.state === 'HALF-OPEN') {
      this.state = 'CLOSED';
      console.log('Probing successful. Circuit reset back to CLOSED.');
    }
  }

  onFailure() {
    this.failureCount++;
    console.error(`Failure occurred. Current count: ${this.failureCount}/${this.failureThreshold}`);
    if (this.failureCount >= this.failureThreshold) {
      this.state = 'OPEN';
      this.lastStateChange = Date.now();
      console.error(`Failure threshold crossed. Circuit tripped to OPEN state for ${this.cooldownMs}ms.`);
    }
  }
}

// Mocking a flaky service request
const callFlakyDependency = () => {
  return new Promise((resolve, reject) => {
    // 70% chance of failing or timing out
    if (Math.random() < 0.7) {
      reject(new Error('Internal connection timeout error'));
    } else {
      resolve({ status: 'Success', payload: 'Secure Data Secured' });
    }
  });
};

const breaker = new CircuitBreaker(callFlakyDependency, 3, 3000);

// Set up periodic requests mimicking client requests
setInterval(async () => {
  try {
    const data = await breaker.execute();
    console.log('CLIENT SUCCESS => Response:', data);
  } catch (err) {
    console.error('CLIENT ERROR => Response:', err.message);
  }
}, 1000);
```
**Explanation:**
* The `CircuitBreaker` class acts as a state-machine wrapper around the flaky database/microservice call.
* In the `CLOSED` state, calls pass through. Three consecutive failures trip the breaker to `OPEN`.
* In the `OPEN` state, all incoming calls fail immediately (fail-fast) without attempting the network call, reducing memory backlog and upstream load.
* After a 3-second cooldown, the next test call changes the state to `HALF-OPEN`. If successful, the circuit resets to `CLOSED`; if it fails, it returns to `OPEN` for another cooldown period.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
यह उदाहरण तीन स्थानीय सर्वर स्थापित करता है: यूजर सर्विस, ऑर्डर सर्विस और एक बुनियादी एपीआई गेटवे जो आने वाले रूट के आधार पर अनुरोधों को प्रॉक्सी करता है।

[कोड भाग C.9 के समान ही रहेगा]

**व्याख्या:**
* दो माइक्रोसर्विसेज अलग-अलग पोर्ट (3001 और 3002) पर स्वतंत्र रूप से चल रही हैं।
* पोर्ट 3000 पर चल रहा एपीआई गेटवे सेंट्रल प्रॉक्सी के रूप में काम करता है।
* `req.pipe(proxyReq)` और `proxyRes.pipe(res)` का उपयोग स्ट्रीम को ट्रांसफर करने के लिए किया जाता है ताकि गेटवे की मेमोरी का उपयोग न्यूनतम हो।

## 10. मध्यम स्तर का उदाहरण
यह उदाहरण एक सर्विस डिस्कवरी रजिस्ट्री (Service Registry) को दर्शाता है जहां कोई भी नई सर्विस खुद को रजिस्टर कर सकती है और गेटवे राउंड-रॉबिन के साथ लोड बैलेंसिंग करता है।

[कोड भाग C.10 के समान ही रहेगा]

**व्याख्या:**
* `ServiceRegistry` क्लास जीवित सर्वर के यूआरएल को मैप में स्टोर करती है।
* लोड बैलेंसर राउंड-रॉबिन तरीके से प्रत्येक कॉल को अलग सर्वर पर ट्रांसफर करता है।
* यदि कोई सर्वर त्रुटि देता है, तो गेटवे उसे तुरंत रजिस्ट्री से हटा देता है (deregister)।

## 11. उन्नत स्तर का उदाहरण
यह कोडिंग उदाहरण वितरित सिस्टम्स में फेलियर को रोकने के लिए एक सर्किट ब्रेकर (Circuit Breaker) पैटर्न को दर्शाता है जो CLOSED, OPEN और HALF-OPEN स्टेट मशीन पर आधारित है।

[कोड भाग C.11 के समान ही रहेगा]

**व्याख्या:**
* `CircuitBreaker` क्लास खराब हो चुके सिस्टम्स पर अतिरिक्त नेटवर्क लोड भेजने से बचाती है।
* `CLOSED` स्थिति में सामान्य कामकाज चलता है। लगातार 3 असफलताओं के बाद यह `OPEN` स्थिति में चली जाती है।
* `OPEN` स्थिति में, आने वाले सभी अनुरोध तुरंत फेल कर दिए जाते हैं (fail-fast), जिससे नेटवर्क थ्रेड्स खाली रहते हैं। कोल्डडाउन टाइम के बाद `HALF-OPEN` होने पर एक टेस्ट कॉल भेजी जाती है।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What is the difference between a monolithic and a microservices architecture?
  * *Answer:* A monolith packages all features into one deployable unit and database. Microservices break the application into small, independent, isolated services that run their own database and communicate over a network network.
* **Medium:** What is an API Gateway, and why is it essential in microservices?
  * *Answer:* An API Gateway is a reverse proxy that acts as the single entry point for client traffic. It handles cross-cutting concerns like SSL termination, authorization, routing, rate limiting, and request aggregation, preventing clients from talking to internal services directly.
* **Hard:** How do you handle transaction consistency across multiple microservices without a shared database?
  * *Answer:* Use the Saga Pattern. Instead of traditional 2-Phase Commit (2PC) transactions which block databases, a Saga implements a sequence of local transactions. Each transaction updates its local database and publishes an event. If a step fails, compensation transactions are triggered backwards to roll back the changes.
* **FAANG Level:** Explain what cascading failures are and how to mitigate them using Circuit Breakers, Bulkheads, and Retries with Exponential Backoff.
  * *Answer:* Cascading failures occur when one service's outage causes performance degradation in upstream caller services because they exhaust system sockets waiting for responses. We mitigate this using:
    1. **Circuit Breakers:** To fail fast instead of hanging on timeouts.
    2. **Bulkheads:** To isolate thread/socket pools per service connection so one broken service cannot exhaust resources for other healthy service domains.
    3. **Exponential Backoff:** Retrying failed calls at progressively longer intervals combined with random "jitter" to avoid overwhelming the struggling service.
* **Scenario Based:** A downstream microservice begins responding slowly (latency rises from 50ms to 8000ms). What happens to the upstream Node.js gateway if no timeouts are set?
  * *Answer:* Without timeouts, client sockets on the gateway remain open waiting for responses. Although Node's event loop handles concurrency, the operating system limits the number of file descriptors. The gateway will run out of file descriptors or memory buffers, crashing or dropping new incoming requests entirely.

## 13. Coding Challenge
* **Easy:** Implement an authentication middleware in an API Gateway that checks for a `x-api-key` header before proxying requests.
* **Medium:** Build a dynamic load balancer that forwards incoming gateway traffic based on service instance CPU load metrics.
* **Hard:** Implement a distributed tracing ID middleware that attaches a unique `x-correlation-id` to incoming gateway requests, ensuring it is passed down through HTTP headers to all downstream microservices.

## 14. Common Mistakes
* **Mistake: Shared Database Anti-Pattern.** Having multiple microservices query the same database table breaks encapsulation and makes independent schema migrations impossible.
* **Mistake: Hardcoding Service IPs.** hardcoding microservice addresses prevents auto-scaling. Always use Service Discovery, DNS names, or local proxy configurations.
* **Mistake: Ignoring Network Overhead.** Transferring massive datasets over multiple microservice HTTP hops introduces severe latency. Use binary data structures (gRPC) or optimize payload structures.

```javascript
// BAD: Shared database configuration dependency
import dbConfig from '../shared/database-config.js'; // Anti-pattern!
```

## 15. Best Practices
* **Database-per-Service:** Ensure every microservice owns its data model and schema exclusively.
* **Fail Fast & Timeouts:** Always configure network request timeouts (e.g. 2000ms) on all downstream HTTP/gRPC requests.
* **Centralized Logging:** Use correlation IDs and log forwarders (e.g., Winston, FluentD) to aggregate logs into a central Elastic/Loki repository.

## 16. Performance Tips
* **Enable HTTP Keep-Alive:** Reuse TCP connections for downstream calls to bypass the cost of establishing a new TCP handshake for every request.
* **Prefer gRPC over REST:** For internal communication, use HTTP/2 based gRPC for binary serialization, saving network bandwidth.
* **Stateless Token Verification:** Validate JWTs using cryptographically signed public keys at the gateway without querying database servers.

## 17. Security Considerations
* **Secure the Edge Gateway:** Place the API Gateway in a public subnet, keeping the microservices isolated in private subnets.
* **Zero Trust Inter-service Auth:** Secure communications between services using Mutual TLS (mTLS).
* **Sanitize Internal Payloads:** Never trust internal service payloads; perform input validation at all boundaries.

## 18. Advantages
* **Independent Deployment:** Deploy individual features without coordination overhead.
* **Fault Isolation:** A crash in one service does not take down the entire system.
* **Technological Freedom:** Teams can choose the best tech stack for each domain task.

## 19. Disadvantages
* **Network Latency:** Multi-hop network calls introduce latency compared to local memory function calls.
* **Operational Complexity:** Managing deployments, logs, and databases across 50 services is difficult without DevOps tooling (Docker/Kubernetes).
* **Debugging Complexity:** Tracing bugs across distributed network loops is challenging.

## 20. When to Use
* Large applications with multiple development teams working on different domains.
* Applications requiring independent scaling of specific business components.
* Complex domains with isolated business logic (e.g., payment, shipping, search).

## 21. When NOT to Use
* Early-stage startups where domain boundaries are still evolving rapidly.
* Small teams where the overhead of managing distributed systems outweighs development speed.
* Low-traffic projects where monolithic hosting is cheaper and easier to manage.

## 22. Comparison Table

| Feature / Tech | Monolithic | Microservices | Serverless |
|---|---|---|---|
| **Deployment Unit** | Single Binary/Bundle | Multiple Isolated Services | Individual Functions |
| **Scaling Granularity**| Low (All or Nothing) | High (Per Service) | Ultra-High (Per Event) |
| **Network Latency** | Near Zero (In-memory) | Moderate (HTTP/gRPC hops) | Variable (Cold Start costs) |
| **Operational Overhead**| Low | High | Medium |
| **Database Ownership**| Shared Database | Database-per-Service | Shared or Per-Function |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
* **प्रश्न: डेटाबेस-पर-सर्विस (Database-per-service) क्यों महत्वपूर्ण है?**
  * *उत्तर:* यदि सभी माइक्रोसर्विसेज एक ही डेटाबेस का उपयोग करेंगी, तो डेटाबेस ब्लॉक होने पर सभी सेवाएं ठप हो जाएंगी और हम डेटाबेस स्कीमा को स्वतंत्र रूप से नहीं बदल पाएंगे।
* **प्रश्न: एपीआई गेटवे का क्या कार्य होता है?**
  * *उत्तर:* यह सभी बाहरी अनुरोधों के लिए एकमात्र प्रवेश द्वार है जो सुरक्षा, रूटिंग, दर सीमा (rate limiting) और लॉगिंग संभालता है।

## 13. कोडिंग चुनौती (Coding Challenge)
* **आसान चुनौती:** गेटवे में एक ऐसा मिडलवेयर लिखें जो अनुरोधों को प्रॉक्सी करने से पहले `x-api-key` हेडर की जांच करे।
* **मध्यम चुनौती:** एक लोड बैलेंसर लिखें जो माइक्रोसर्विस इंस्टेंस के CPU उपयोग के आधार पर ट्रैफिक साझा करे।

## 14. सामान्य गलतियाँ (Common Mistakes)
* **गलती: साझा डेटाबेस का उपयोग।** यह माइक्रोसर्विसेज की स्वतंत्रता को समाप्त कर देता है।
* **गलती: टाइमआउट सेट न करना।** इसके कारण एक सर्विस के स्लो होने पर पूरा गेटवे सॉकेट्स के खाली होने के इंतजार में ब्लॉक हो जाता है।

## 15. सर्वोत्तम अभ्यास (Best Practices)
* **ग्रेसफुल टाइमआउट:** हमेशा अन्य सेवाओं को कॉल करते समय 2 से 3 सेकंड का टाइमआउट सेट करें।
* **केंद्रीयकृत लॉगिंग:** समस्याओं को आसानी से खोजने के लिए सभी सेवाओं के लॉग्स को एक स्थान पर एकत्रित (aggregate) करें।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
* **HTTP Keep-Alive सक्रिय करें:** हर अनुरोध के लिए नया TCP हैंडशेक न करें, बल्कि मौजूदा कनेक्शन्स का पुन: उपयोग करें।

## 17. सुरक्षा विचार (Security Considerations)
* **प्राइवेट सबनेट:** मुख्य सेवाओं को हमेशा फायरवॉल के पीछे रखें और केवल गेटवे को ही पब्लिकली उपलब्ध कराएं।

## 18. लाभ (Advantages)
* **स्वतंत्र तैनाती (Independent Deployment):** पूरी टीम को प्रभावित किए बिना अपनी सर्विस को अपडेट करें।

## 19. कमियां (Disadvantages)
* **नेटवर्क ओवरहेड:** इन-मेमोरी फंक्शन कॉल की तुलना में नेटवर्क कॉल अधिक समय (latency) लेती हैं।

## 20. कब उपयोग करें (When to Use)
* बड़े व्यावसायिक अनुप्रयोगों में जहाँ विभिन्न टीमें अलग-अलग डोमेन पर काम कर रही हों।

## 21. कब उपयोग न करें (When NOT to Use)
* छोटे प्रोजेक्ट्स या शुरुआती चरण के स्टार्टअप्स में जहाँ डोमेन की सीमाएं अभी तय न हुई हों।

## 22. Comparison Table
[तुलना तालिका का विवरण ऊपर भाग D.22 के समान ही है]

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1: How do services communicate securely inside a private network?**
  * Typically, services communicate via HTTP/2 based gRPC or HTTP REST using encrypted internal mTLS (Mutual TLS).
* **FAQ 2: What is a sidecar pattern?**
  * A sidecar pattern runs a helper container next to the main application container to offload network, security, and logging operations (e.g. Istio proxy).

## 24. Summary
Microservices divide applications into independent domain-driven services to achieve scalability, reliability, and velocity. Managing these distributed networks requires essential design patterns such as API Gateways, dynamic Service Registries, and Circuit Breakers to prevent cascading system failures.

## 25. Revision Notes
* **Loose Coupling:** Services must be deployable independently.
* **Integration Protocols:** REST, gRPC, and Message Brokers.
* **Failures:** Networks are unreliable. Use fail-fast, timeout, and circuit breaker patterns.
* **Statelessness:** Maintain stateless gatekeepers using JWT validations.

## 26. Cheat Sheet
```javascript
// Quick reverse proxy routing logic
const makeProxyRequest = (options, body, clientRes) => {
  const req = http.request(options, (res) => res.pipe(clientRes));
  req.on('error', () => clientRes.writeHead(502).end('Gateway Timeout'));
  req.write(body);
  req.end();
};
```

## 27. Mind Map
```
                [Microservices Hub]
                         │
         ┌───────────────┼───────────────┐
         ▼               ▼               ▼
   [API Gateway]    [Resilience]   [Communication]
   - Auth filter    - Timeout      - HTTP REST
   - Route proxy    - Circuit      - gRPC
   - Rate limit     - Bulkhead     - MQ Broker
```

## 28. Practice Assignment
**Dynamic Task Microservice Gateway:**
Set up a simple Task Service (port 4001) and a Notification Service (port 4002). Write an API Gateway (port 4000) that routes requests. When a new task is created, the Task Service calls the Notification Service. Implement a 1.5-second timeout on the internal call and handle failures gracefully.

## 29. Interview Notes
* **Core Takeaway:** Independent deployment capability and exclusive database ownership are the defining criteria of true microservices.

## 30. Resources
* [Microservices Patterns by Chris Richardson](https://microservices.io/)
* [Martin Fowler on Microservices](https://martinfowler.com/articles/microservices.html)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **प्रश्न: साइडकार पैटर्न (Sidecar Pattern) क्या है?**
  * *उत्तर:* यह मुख्य एप्लिकेशन के साथ चलने वाला एक सहायक कंटेनर होता है जो नेटवर्क और सुरक्षा संचालन का प्रबंधन करता है।
* **प्रश्न: माइक्रोसर्विसेज आंतरिक रूप से कैसे बात करती हैं?**
  * *उत्तर:* वे gRPC, HTTP REST या RabbitMQ जैसे संदेश ब्रोकर्स का उपयोग करती हैं।

## 24. सारांश (Summary)
माइक्रोसर्विसेज ऐप्स को स्वतंत्र छोटे टुकड़ों में बांटती हैं जिससे परफॉरमेंस और स्केलिंग बढ़ती है। इन्हें चलाने के लिए एपीआई गेटवे और सर्किट ब्रेकर्स आवश्यक घटक हैं।

## 25. रिवीजन नोट्स (Revision Notes)
* **स्वतंत्रता:** हर सर्विस का अपना अलग डेटाबेस होना चाहिए।
* **सहिष्णुता (Fault Tolerance):** नेटवर्क कमजोर होता है, इसलिए टाइमआउट और सर्किट ब्रेकर लगाएं।

## 26. चीट शीट (Cheat Sheet)
[कोड और सिंटैक्स ऊपर दिए गए चीट शीट के समान हैं]

## 27. माइंड मैप (Mind Map)
[माइंड मैप का ढांचा ऊपर दिए गए माइंड मैप के समान ही है]

## 28. अभ्यास असाइनमेंट (Practice Assignment)
एक टास्क सर्विस और एक नोटिफिकेशन सर्विस बनाएं। जब नया टास्क बने, तो टास्क सर्विस नोटिफिकेशन सर्विस को कॉल करे। यदि कॉल फेल हो जाए, तो टास्क को बिना रुकावट सेव करें।

## 29. इंटरव्यू नोट्स (Interview Notes)
* मुख्य बिंदु: डेटाबेस का अलग होना ही एक सही माइक्रोसर्विस आर्किटेक्चर की पहचान है।

## 30. संसाधन (Resources)
[संसाधन ऊपर दिए गए लिंक्स के समान हैं]

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
* Expect questions on distributed transactions (Sagas) and service discovery.
* Clearly state: "Microservices do not solve organizational problems; they solve scaling bottlenecks, but introduce network operational overhead."

## 32. Common Bugs & Debugging
* **Bug: Circular Service Dependencies.**
  * *RCA:* Service A calls Service B, which calls Service C, which calls Service A, creating infinite recursion.
  * *Fix:* redesign dependencies using event-driven async communication or combine closely linked domain contexts.

## 33. Performance Notes
* Configure load balancers to perform SSL termination, ensuring microservices handle only raw unencrypted traffic in private networks.
* Enable connection pooling on database handlers inside each individual microservice.

## 34. Production Use Cases
* Large e-commerce platforms (Amazon, Netflix, eBay).
* Multi-tenant SaaS platforms with modular subscription levels.

## 35. Knowledge Check Quiz
1. **In microservices, if Service A makes a direct blocking request to Service B, which pattern mitigates cascading failures when Service B goes down?**
   * A) Singleton / B) Circuit Breaker / C) Factory / D) Observer. **Answer: B**
2. **True or False:** Microservices should share a centralized database schema.
   * **Answer: False**

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
* हमेशा यह स्पष्ट रखें कि माइक्रोसर्विसेज सिस्टम डिज़ाइन की जटिलता को बढ़ाती हैं, इसलिए इनका उपयोग केवल तब करें जब स्केलिंग की वास्तविक आवश्यकता हो।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
* **त्रुटि: चक्रीय निर्भरता (Circular Dependency)।**
  * *मूल कारण:* सर्विस A -> सर्विस B -> सर्विस A की चेन बन जाना।
  * *समाधान:* इस समस्या से बचने के लिए इवेंट-ड्रिवन आर्किटेक्चर (Event-driven Architecture) का उपयोग करें।

## 33. प्रदर्शन नोट्स (Performance Notes)
* सभी इंटरनल डेटाबेस कनेक्शन्स के लिए पूल (connection pool) स्थापित करें ताकि नए कनेक्शन बनाने में लगने वाला समय कम हो सके।

## 34. Production Use Cases
* ई-कॉमर्स साइट्स, स्ट्रीमिंग प्लेटफॉर्म्स और बैंकिंग एप्लीकेशन्स।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
1. **जब कोई सर्विस डाउन हो तो फेलियर को रोकने के लिए किस पैटर्न का उपयोग किया जाता है?**
   * उत्तर: सर्किट ब्रेकर (Circuit Breaker)
2. **सही या गलत:** सभी माइक्रोसर्विसेज को एक ही केंद्रीय डेटाबेस शेयर करना चाहिए।
   * उत्तर: गलत

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Previous Topic](20-websockets.md)**
* **→ [Next Topic](22-message-queues.md)**
