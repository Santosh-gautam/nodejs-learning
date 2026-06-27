# 🟢 Topic 20: WebSockets | विषय 20: वेबसॉकेट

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
| **Topic Number** | 20 |
| **Difficulty** | 🟠 Advanced |
| **Prerequisites** | Topic 10 (HTTP Module), Topic 07 (Events) |
| **Required Knowledge**| TCP/IP basics, HTTP handshake, Event Emitters, Callback Functions |
| **Estimated Reading Time** | 20 Minutes |
| **Estimated Practice Time**| 40 Minutes |
| **Total Completion Time**  | 1 Hour |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `WebSockets`, `ws`, `Real-time`, `Bi-directional`, `Protocol Upgrade`, `Ping-Pong`, `Redis Pub/Sub` |
| **Aliases** | `WS`, `Real-time Node.js`, `Full-Duplex` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Understand the WebSocket protocol handshake and how it upgrades an HTTP connection to a persistent, full-duplex TCP stream.
* **Objective 2:** Implement robust WebSocket servers in Node.js with connection tracking, heartbeats, and proper error handling.
* **Objective 3:** Discover how to scale WebSockets horizontally using Redis Pub/Sub and secure them using WSS and origin validation.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Initializing and configuration of WebSocket servers using the native-compatible `ws` module.
* Implementing a ping-pong heartbeat mechanism to detect and clean up dead client connections.
* Designing a room-based broadcasting system and authenticating WebSocket handshakes.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[Redis](19-redis.md)` ➔ **Current Topic: WebSockets** ➔ `[Microservices](21-microservices.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**Real-Time Bi-Directional Communication with WebSockets**

## 2. Introduction
WebSockets are a communications protocol that provides a persistent, full-duplex, bi-directional communication channel over a single TCP connection. 

Unlike traditional HTTP, which follows a strict half-duplex request-response model where only the client can initiate requests, WebSockets allow both the client and the server to send data independently at any time. A WebSocket connection starts as a standard HTTP request that requests an "upgrade" to the WebSocket protocol. Once the handshake succeeds, the underlying TCP socket remains open, allowing low-overhead message frames to flow freely in both directions until either side closes the connection.

## 3. Why this Topic Exists
Before the WebSocket protocol (standardized as RFC 6455 in 2011) was introduced, real-time web features relied on hacks over HTTP:
* **Short Polling:** The client repeatedly sends HTTP requests at fixed intervals (e.g., every 2 seconds) to ask the server for new updates. This wastes CPU cycles and massive network bandwidth on headers.
* **Long Polling:** The client sends an HTTP request, and the server holds the response open until new data is available. Once data is received, the client immediately opens a new request. This puts high memory stress on the server.

WebSockets eliminate this overhead. Instead of opening a new TCP connection and sending large HTTP headers with every message, WebSockets send raw, lightweight data frames (with as little as 2 to 10 bytes of framing overhead), allowing real-time applications like chat rooms, financial dashboards, and multiplayer games to scale efficiently.

## 4. Real World Example
* **HTTP (Half-Duplex):** Think of a walkie-talkie. Only one person can speak at a time. The client says, "Is there any new message?" and the server replies, "No." The client has to release the button and press it again to ask the next question.
* **WebSockets (Full-Duplex):** Think of a telephone call. Once the connection is established, both parties can talk, listen, and interrupt each other simultaneously. No one needs to reconnect or wait for the other to finish before speaking.

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**वेबसॉकेट के साथ रियल-टाइम द्विदिश संचार (Real-Time Bi-Directional Communication)**

## 2. परिचय
वेबसॉकेट (WebSockets) एक संचार प्रोटोकॉल है जो एकल TCP कनेक्शन पर एक स्थायी (persistent), पूर्ण-द्वैध (full-duplex) और द्विदिश (bi-directional) संचार चैनल प्रदान करता है।

पारंपरिक HTTP के विपरीत, जो एक सख्त हाफ-डुप्लेक्स अनुरोध-प्रतिक्रिया मॉडल का पालन करता है जहां केवल क्लाइंट ही अनुरोध शुरू कर सकता है, वेबसॉकेट क्लाइंट और सर्वर दोनों को किसी भी समय स्वतंत्र रूप से डेटा भेजने की अनुमति देता है। वेबसॉकेट कनेक्शन एक मानक HTTP अनुरोध के रूप में शुरू होता है जो वेबसॉकेट प्रोटोकॉल में "अपग्रेड" का अनुरोध करता है। एक बार हैंडशेक सफल हो जाने पर, अंतर्निहित TCP सॉकेट खुला रहता है, जिससे दोनों दिशाओं में संदेश आसानी से प्रवाहित हो सकते हैं।

## 3. यह विषय क्यों मौजूद है
2011 में वेबसॉकेट प्रोटोकॉल (RFC 6455) के आने से पहले, रियल-टाइम वेब सुविधाएं HTTP पर किए गए अस्थाई तरीकों पर निर्भर थीं:
* **शॉर्ट पोलिंग (Short Polling):** क्लाइंट नए अपडेट के लिए सर्वर से पूछने के लिए निश्चित अंतराल (जैसे, हर 2 सेकंड) पर बार-बार HTTP अनुरोध भेजता है। यह सीपीयू और नेटवर्क बैंडविड्थ को बर्बाद करता है।
* **लॉन्ग पोलिंग (Long Polling):** क्लाइंट एक HTTP अनुरोध भेजता है, और सर्वर नए डेटा उपलब्ध होने तक प्रतिक्रिया को रोक कर रखता है।

वेबसॉकेट इस ओवरहेड को समाप्त करता है। हर संदेश के साथ एक नया TCP कनेक्शन खोलने और बड़े HTTP हेडर भेजने के बजाय, वेबसॉकेट बहुत हल्के डेटा फ्रेम (केवल 2 से 10 बाइट्स का ओवरहेड) भेजता है, जिससे चैट रूम, लाइव स्कोर और ऑनलाइन गेम कुशलतापूर्वक चल पाते हैं।

## 4. वास्तविक जीवन का उदाहरण
* **HTTP (हाफ-डुप्लेक्स):** वॉकी-टॉकी की तरह। एक समय में केवल एक ही व्यक्ति बोल सकता है। क्लाइंट पूछता है, "क्या कोई नया संदेश है?" और सर्वर उत्तर देता है, "नहीं।"
* **वेबसॉकेट (फुल-डुप्लेक्स):** टेलीफोन कॉल की तरह। एक बार कॉल कनेक्ट होने के बाद, दोनों पक्ष एक ही समय में बात कर सकते हैं, सुन सकते हैं और एक-दूसरे को प्रतिक्रिया दे सकते हैं। किसी को भी बार-बार कॉल काटने और दोबारा लगाने की आवश्यकता नहीं होती है।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This diagram shows the transition from an HTTP request to an active full-duplex WebSocket connection:

```
Client                                                  Server
  │                                                       │
  │─── HTTP GET /chat (with Upgrade Headers) ────────────>│
  │                                                       │ (Validate Headers & Origin)
  │<── HTTP 101 Switching Protocols ──────────────────────│ (Handshake Successful)
  │                                                       │
  ├═══════════════════════════════════════════════════════┤
  │       Persistent Full-Duplex TCP Socket Open          │
  ├═══════════════════════════════════════════════════════┤
  │                                                       │
  │─── Data Frame: "Hello Server!" (Masked) ─────────────>│ (Server decodes frame)
  │                                                       │
  │<── Data Frame: "Welcome Client!" (Unmasked) ──────────│ (Client processes message)
  │                                                       │
  │─── Ping Frame ───────────────────────────────────────>│ (Heartbeat Check)
  │<── Pong Frame ────────────────────────────────────────│
  │                                                       │
  │─── Close Frame ──────────────────────────────────────>│ (Closing Connection)
  │<── Close Frame ───────────────────────────────────────│
  ▼                                                       ▼
```

## 6. Internal Working
When a client requests a WebSocket upgrade, the HTTP server intercepts the request. The client includes these specific headers:
* `Upgrade: websocket`
* `Connection: Upgrade`
* `Sec-WebSocket-Key: <random-base64>`

The server validates these headers, computes a SHA-1 hash of the key combined with a globally unique identifier (GUID: `258EAFA5-E914-47DA-95CA-C5AB0DC85B11`), base64 encodes it, and returns it in the `Sec-WebSocket-Accept` header with an HTTP `101 Switching Protocols` status code.

Once the protocol is switched, the standard HTTP parser is detached. The Node.js `net.Socket` instance is hijacked, and libuv manages it in a raw TCP mode. Data is now read and written using binary framing. Client-to-server frames must be obfuscated using a 4-byte XOR mask for security, while server-to-client frames remain unmasked.

## 7. Step-by-Step Flow
1. **HTTP Request:** The client sends an HTTP GET request containing the WebSocket upgrade headers.
2. **Handshake Verification:** The Node.js server receives this request, computes the handshake hash, and fires the `upgrade` event.
3. **Socket Handover:** Node.js writes the HTTP 101 response, detaches the HTTP parser, and keeps the TCP socket open.
4. **Framing Data:** Messages are encapsulated in small frames. Control frames handle metadata, ping/pong heartbeats, and connection closure.
5. **Heartbeat Management:** The server periodically sends `ping` frames. If a client fails to respond with a `pong` within a timeout period, the server terminates the socket.
6. **Graceful Closure:** Either party sends a close frame, triggers cleanup handlers, and safely closes the TCP stream.

## 8. Syntax
Creating a WebSocket Server using the standard `ws` package:
```javascript
import { WebSocketServer } from 'ws';

// Initialize server on a specific port
const wss = new WebSocketServer({ port: 8080 });

// Handle connection events
wss.on('connection', (ws, request) => {
  console.log('Client connected from IP:', request.socket.remoteAddress);

  // Handle incoming message events
  ws.on('message', (message, isBinary) => {
    // message is a Buffer by default in modern ws packages
    const decodedMessage = isBinary ? message : message.toString();
    console.log('Received:', decodedMessage);
  });

  // Handle errors
  ws.on('error', (err) => {
    console.error('Socket error:', err);
  });

  // Handle disconnection
  ws.on('close', () => {
    console.log('Client disconnected');
  });
});
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
यह चित्र दर्शाता है कि कैसे एक HTTP अनुरोध एक सक्रिय फुल-डुप्लेक्स वेबसॉकेट कनेक्शन में बदल जाता है:

```
Client                                                  Server
  │                                                       │
  │─── HTTP GET /chat (अपग्रेड हेडर्स के साथ) ────────────>│
  │                                                       │ (हेडर्स और ओरिजिन की जांच)
  │<── HTTP 101 Switching Protocols ──────────────────────│ (हैंडशेक सफल)
  │                                                       │
  ├═══════════════════════════════════════════════════════┤
  │             स्थायी फुल-डुप्लेक्स TCP सॉकेट सक्रिय      │
  ├═══════════════════════════════════════════════════════┤
  │                                                       │
  │─── डेटा फ्रेम: "हेलो सर्वर!" (मास्क किया हुआ) ──────────>│ (सर्वर संदेश डिकोड करता है)
  │                                                       │
  │<── डेटा फ्रेम: "वेलकम क्लाइंट!" (बिना मास्क का) ─────────│ (क्लाइंट प्रोसेस करता है)
  │                                                       │
  │─── पिंग (Ping) फ्रेम ─────────────────────────────────>│ (हार्टबीट चेक)
  │<── पोंग (Pong) फ्रेम ──────────────────────────────────│
  │                                                       │
  │─── क्लोज फ्रेम ───────────────────────────────────────>│ (कनेक्शन बंद करना)
  │<── क्लोज फ्रेम ───────────────────────────────────────│
  ▼                                                       ▼
```

## 6. आंतरिक कार्यप्रणाली (Internal Working)
जब क्लाइंट वेबसॉकेट अपग्रेड का अनुरोध करता है, तो HTTP सर्वर उस अनुरोध को रोकता है। क्लाइंट इन विशिष्ट हेडर को भेजता है:
* `Upgrade: websocket`
* `Connection: Upgrade`
* `Sec-WebSocket-Key: <रैंडम बेस64>`

सर्वर इन हेडर को सत्यापित करता है, प्राप्त की गई कुंजी (key) को एक वैश्विक यूनिक आइडेंटिफ़ायर (GUID) के साथ जोड़कर SHA-1 हैश तैयार करता है, इसे बेस64 में बदलता है, और प्रतिक्रिया में `Sec-WebSocket-Accept` हेडर के साथ HTTP `101 Switching Protocols` भेजता है।

एक बार जब प्रोटोकॉल स्विच हो जाता है, तो मानक HTTP पार्सर हटा दिया जाता है। Node.js का `net.Socket` इंस्टेंस काम में लिया जाता है, और libuv इसे सीधे TCP मोड में प्रबंधित करता है। डेटा अब बाइनरी फ्रेमिंग का उपयोग करके पढ़ा और लिखा जाता है। सुरक्षा कारणों से क्लाइंट-टू-सर्वर फ़्रेम को 4-बाइट XOR मास्क का उपयोग करके मास्क किया जाना चाहिए, जबकि सर्वर-टू-क्लाइंट फ़्रेम अनमास्क रहते हैं।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. **HTTP अनुरोध:** क्लाइंट वेबसॉकेट अपग्रेड हेडर युक्त HTTP GET अनुरोध भेजता है।
2. **हैंडशेक सत्यापन:** Node.js सर्वर अनुरोध प्राप्त करता है, हैंडशेक हैश की गणना करता है, और `upgrade` इवेंट को सक्रिय करता है।
3. **सॉकेट हैंडओवर:** Node.js HTTP 101 प्रतिक्रिया लिखता है, HTTP पार्सर को हटाता है, और TCP सॉकेट को चालू रखता है।
4. **डेटा फ्रेमिंग:** संदेशों को छोटे फ्रेम में समेटा जाता है। कंट्रोल फ्रेम मेटाडेटा, पिंग/पोंग हार्टबीट और कनेक्शन बंद करने का प्रबंधन करते हैं।
5. **हार्टबीट प्रबंधन:** सर्वर नियमित रूप से `ping` फ्रेम भेजता है। यदि क्लाइंट समय सीमा के भीतर `pong` के साथ प्रतिक्रिया देने में विफल रहता है, तो सर्वर सॉकेट को समाप्त कर देता है।
6. **सुरक्षित रूप से बंद होना:** कोई भी पक्ष एक क्लोज फ्रेम भेजता है, क्लीनअप हैंडलर चलाता है, और TCP स्ट्रीम को बंद करता है।

## 8. सिंटैक्स (Syntax)
लोकप्रिय `ws` लाइब्रेरी का उपयोग करके वेबसॉकेट सर्वर बनाना:
[कोड विनिर्देश ऊपर भाग B.8 के समान ही है]

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
This basic example demonstrates setting up an Echo WebSocket Server that responds back to whatever message the client sends.

```javascript
import { WebSocketServer } from 'ws';

// Start server on port 8080
const wss = new WebSocketServer({ port: 8080 });

console.log('WebSocket Server started on port 8080');

wss.on('connection', (ws) => {
  console.log('New client connection established.');

  // Handle incoming message
  ws.on('message', (data, isBinary) => {
    const message = isBinary ? data : data.toString();
    console.log(`Received message: ${message}`);

    // Echo the message back to the client
    ws.send(`Server received: ${message}`);
  });

  // Handle client error
  ws.on('error', (error) => {
    console.error(`Socket error: ${error.message}`);
  });

  // Handle client disconnect
  ws.on('close', () => {
    console.log('Client has disconnected.');
  });
});
```
**Explanation:**
* `new WebSocketServer({ port: 8080 })` instantiates and binds a standalone WebSocket listener to port 8080.
* `ws.on('message', ...)` registers an event listener for incoming packet frames.
* `ws.send()` writes a message frame back down to the target client.
* `isBinary` indicates if the incoming payload is raw binary buffer or a text string.

## 10. Intermediate Example
This example establishes a Chat Server featuring connection tracking, user nicknames, room broadcasting, and a dynamic heartbeat cleanup loop to free resource memory.

```javascript
import { WebSocketServer, WebSocket } from 'ws';

const wss = new WebSocketServer({ port: 3000 });
const clients = new Map(); // Store client socket and metadata

console.log('Chat Server started on port 3000');

// Heartbeat verification interval (every 10 seconds)
const interval = setInterval(() => {
  wss.clients.forEach((ws) => {
    if (clients.get(ws)?.isAlive === false) {
      console.log('Terminating inactive client socket');
      ws.terminate();
      return;
    }
    
    // Mark client as inactive and send ping request
    const clientData = clients.get(ws);
    if (clientData) {
      clientData.isAlive = false;
    }
    ws.ping();
  });
}, 10000);

wss.on('connection', (ws, req) => {
  // Initialize client state
  clients.set(ws, {
    username: `User_${Math.floor(Math.random() * 1000)}`,
    isAlive: true,
  });

  // Register pong handler to confirm alive status
  ws.on('pong', () => {
    const clientData = clients.get(ws);
    if (clientData) {
      clientData.isAlive = true;
    }
  });

  ws.on('message', (messageBuffer) => {
    const dataString = messageBuffer.toString().trim();
    const clientData = clients.get(ws);

    if (!dataString) return;

    // Handle commands like /nick <new_name>
    if (dataString.startsWith('/nick ')) {
      const oldNick = clientData.username;
      clientData.username = dataString.substring(6).replace(/[^a-zA-Z0-9_]/g, '');
      ws.send(`Your nickname updated to: ${clientData.username}`);
      broadcast(`${oldNick} changed name to ${clientData.username}`, ws);
      return;
    }

    // Broadcast messages to other clients
    broadcast(`[${clientData.username}]: ${dataString}`, ws);
  });

  ws.on('close', () => {
    const clientData = clients.get(ws);
    if (clientData) {
      console.log(`${clientData.username} disconnected.`);
      broadcast(`${clientData.username} left the chat.`, ws);
      clients.delete(ws);
    }
  });

  ws.on('error', (err) => {
    console.error('Socket error encountered:', err.message);
  });
});

// Broadcast helper function
function broadcast(message, senderSocket) {
  wss.clients.forEach((client) => {
    if (client !== senderSocket && client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}

// Clean up timer on server close
wss.on('close', () => {
  clearInterval(interval);
});
```
**Explanation:**
* `clients.set(ws, ...)` links individual client metadata directly to the active socket object.
* `ws.ping()` initiates a lower-level heartbeat frame request to verify client availability.
* `ws.terminate()` forcibly closes the connection immediately, bypassing the standard handshake closing protocol. This prevents holding memory open for crashed clients.
* `client.readyState === WebSocket.OPEN` prevents errors by verifying that the client socket is active before sending message data.

## 11. Advanced Example
An enterprise-grade real-time gateway that secures connections using handshake token authentication, integrates error handlers, and details how to implement horizontal scale-out with Redis Pub/Sub.

```javascript
import { createServer } from 'node:http';
import { WebSocketServer, WebSocket } from 'ws';

// Real-world setup relies on an external Redis library (e.g. 'ioredis')
// This mockup illustrates the architectural pub/sub message distribution logic
class MockRedisBroker {
  constructor() {
    this.subscribers = [];
  }
  subscribe(channel, callback) {
    this.subscribers.push(callback);
  }
  publish(channel, message) {
    this.subscribers.forEach((cb) => cb(channel, message));
  }
}

const pubSubBroker = new MockRedisBroker();
const httpServer = createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Gateway Active');
});

const wss = new WebSocketServer({ noServer: true });

// Listen for HTTP upgrade events manually to apply authentication middleware
httpServer.on('upgrade', (request, socket, head) => {
  try {
    const url = new URL(request.url, `http://${request.headers.host}`);
    const token = url.searchParams.get('token');

    // Token Validation Middleware
    if (!token || token !== 'super-secret-key') {
      console.log('Upgrade aborted: Unauthorized connection handshake');
      socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n');
      socket.destroy();
      return;
    }

    // Hand over control to WebSocket Server
    wss.handleUpgrade(request, socket, head, (ws) => {
      wss.emit('connection', ws, request);
    });
  } catch (err) {
    console.error('Handshake Error:', err.message);
    socket.destroy();
  }
});

wss.on('connection', (ws, req) => {
  console.log('Secure socket connection opened.');

  // Subscribe local client connection to Redis events
  const redisCallback = (channel, msg) => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ channel, payload: msg }));
    }
  };
  pubSubBroker.subscribe('updates', redisCallback);

  ws.on('message', (rawMsg) => {
    try {
      const data = JSON.parse(rawMsg.toString());
      if (data.action === 'publish') {
        // Publish incoming client data to Redis channel for multi-instance sync
        pubSubBroker.publish('updates', data.message);
      }
    } catch (err) {
      ws.send(JSON.stringify({ error: 'Invalid JSON message payload' }));
    }
  });

  ws.on('error', (err) => {
    console.error('Connection level error:', err.message);
  });
});

httpServer.listen(8080, () => {
  console.log('Secure Server running on port 8080');
});
```
**Explanation:**
* `noServer: true` allows the WebSocket server to run detached from any specific port, delegating connection handling to a custom HTTP server.
* `httpServer.on('upgrade', ...)` intercepts the handshake request, validating JWT tokens or API keys before proceeding.
* `wss.handleUpgrade()` completes the protocol upgrade and returns a clean, fully established WebSocket socket.
* Redis Pub/Sub serves as a message broker to broadcast events to all instances in a cluster, preventing isolated user groups.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
यह उदाहरण एक बुनियादी इको (Echo) वेबसॉकेट सर्वर स्थापित करता है जो क्लाइंट से संदेश प्राप्त करता है और उसे उसी संदेश के साथ उत्तर देता है।

इसे `basic-ws.js` के रूप में सहेजें और चलाएं:
[कोड भाग C.9 के समान ही रहेगा]

**व्याख्या:**
* `new WebSocketServer({ port: 8080 })` पोर्ट 8080 पर एक स्टैंडअलोन वेबसॉकेट लिसनर शुरू करता है।
* `ws.on('message', ...)` इवेंट लिसनर का उपयोग आने वाले मैसेज पैकेट्स को पकड़ने के लिए करता है।
* `ws.send()` वापस उसी क्लाइंट को संदेश भेजने का काम करता है।

## 10. मध्यम स्तर का उदाहरण
यह चैट सर्वर सक्रिय क्लाइंट्स को ट्रैक करता है, यूजरनेम बदल सकता है, रूम ब्रॉडकास्टिंग करता है और निष्क्रिय सॉकेट्स को हटाने के लिए पिंग-पोंग हार्टबीट मैकेनिज्म चलाता है।

[कोड भाग C.10 के समान ही रहेगा]

**व्याख्या:**
* `clients.set(ws, ...)` प्रत्येक क्लाइंट के डेटा को उसके सक्रिय सॉकेट के साथ मैप करता है।
* `ws.ping()` क्लाइंट की उपलब्धता जांचने के लिए एक छोटा सिग्नल भेजता है।
* `ws.terminate()` क्लाइंट सॉकेट को तुरंत जबरन बंद कर देता है, जिससे मेमोरी लीक नहीं होती।

## 11. उन्नत स्तर का उदाहरण
यह उदाहरण सुरक्षित कनेक्शन के लिए टोकन-आधारित सत्यापन, कस्टम HTTP अपग्रेड इंटरसेप्शन और मल्टी-सर्वर स्केलिंग के लिए Redis Pub/Sub ब्रोकर लॉजिक प्रदर्शित करता है।

[कोड भाग C.11 के समान ही रहेगा]

**व्याख्या:**
* `noServer: true` विकल्प वेबसॉकेट को पोर्ट से अलग करता है ताकि हम कस्टम HTTP सर्वर पर अपग्रेड अनुरोधों को मैन्युअल रूप से हैंडल कर सकें।
* `httpServer.on('upgrade', ...)` हैंडशेक के समय ही टोकन चेक करने की अनुमति देता है। यदि टोकन गलत है तो 401 रिस्पॉन्स देकर सॉकेट को नष्ट कर दिया जाता है।
* Redis Pub/Sub का उपयोग तब किया जाता है जब हमें एक से अधिक सर्वर इंस्टेंस पर मौजूद क्लाइंट्स को संदेश भेजने की आवश्यकता होती है।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What is the difference between WebSockets and HTTP polling?
  * *Answer:* HTTP polling repeatedly opens short-lived connections to check for data, creating high network overhead. WebSockets establish a single, long-lived TCP connection that allows low-latency, bi-directional framing without HTTP header overhead.
* **Medium:** What is the purpose of the `ping` and `pong` frames in WebSockets?
  * *Answer:* Heartbeat frames check if the TCP connection is still alive. If a client crashes or disconnected abruptly without sending a close frame, the server might keep the socket open. Periodic pings ensure inactive or dead connections are closed, freeing up server resources.
* **Hard:** How does WebSocket client masking work, and why is it required?
  * *Answer:* To prevent cache poisoning attacks in intermediary proxies, clients must mask all outgoing payloads using a randomized 4-byte key. The server decrypts it using an XOR operation. Outgoing server-to-client payloads are not masked.
* **FAANG Level:** Explain how you would scale a WebSocket application horizontally to support one million concurrent connections across multiple server instances.
  * *Answer:* Use a load balancer configured with sticky sessions (or Least Connections) and SSL termination. Scale the servers horizontally using a Redis Pub/Sub channel or RabbitMQ as an event broker. When a message is sent to a room, publish the event to Redis, and each server instance delivers it to its locally connected clients.
* **Scenario Based:** A production WebSocket server is running out of memory. How would you diagnose and fix the issue?
  * *Answer:* Check for socket leaks: verify that the heartbeat ping-pong cleanup is working. Ensure you delete closed sockets from custom data stores (like Maps or Sets). Monitor backpressure using `ws.bufferedAmount` to avoid buffering large payloads in memory when clients read slowly.

## 13. Coding Challenge
* **Easy:** Write a WebSocket client wrapper that automatically attempts to reconnect every 3 seconds if the connection drops.
* **Medium:** Implement a rate-limiter middleware for WebSockets that terminates a client connection if they send more than 10 messages per second.
* **Hard:** Create a room manager that allows clients to join multiple rooms (e.g. `/join room-A`), broadcast messages only to members of specific rooms, and clean up empty rooms automatically.

## 14. Common Mistakes
* **Mistake:** Not setting up heartbeats (ping-pong), leading to "zombie" connections that consume server file descriptors and memory.
* **Mistake:** Sending JSON stringified objects without try-catch blocks, causing the entire server to crash when invalid payloads are received.
* **Mistake:** Forgetting to handle connection errors on individual sockets, leading to unhandled exceptions.

```javascript
// BAD: Crash prone error handling
ws.on('message', (msg) => {
  const data = JSON.parse(msg); // Will crash if not valid JSON
  console.log(data);
});

// GOOD: Safe error handling
ws.on('message', (msg) => {
  try {
    const data = JSON.parse(msg.toString());
    console.log(data);
  } catch (err) {
    ws.send(JSON.stringify({ error: 'Payload must be valid JSON' }));
  }
});
```

## 15. Best Practices
* **Use WSS (WebSockets Secure):** Always use WebSocket Secure (`wss://`) in production to encrypt traffic and bypass strict proxies.
* **Handshake Validation:** Authenticate users during the HTTP upgrade phase, avoiding resource consumption for unauthenticated requests.
* **Clean Event Listeners:** Always unsubscribe socket events and clear intervals when a connection closes to prevent memory leaks.

## 16. Performance Tips
* **Limit Max Payload Size:** Define `maxPayload` in server options to prevent Denial of Service (DoS) attacks from massive data frames.
* **Compression Tuning:** Enable `perMessageDeflate` only when messages are large; for small messages, compression overhead can actually decrease performance.
* **Buffer Backpressure:** Monitor `ws.bufferedAmount` before sending more data to avoid filling up memory buffer buffers.

## 17. Security Considerations
* **Origin Verification:** Always inspect the `Origin` header during handshake upgrade to prevent Cross-Site WebSocket Hijacking (CSWSH) attacks.
* **Rate Limiting:** Protect your connection upgrades with standard HTTP rate limiters before handoff.
* **Sanitize Payloads:** Treat incoming WebSocket messages with the same suspicion as standard API inputs to prevent SQL Injection or XSS.

## 18. Advantages
* **Ultra-Low Latency:** Immediate delivery of message frames without HTTP request overhead.
* **Bi-directional:** Servers can push updates instantly without client requests.
* **Efficiency:** High connection persistence with minimal memory footprints.

## 19. Disadvantages
* **Stateful Scaling:** Load balancers must support persistent connections, and cross-server communication requires broker tools.
* **Proxy Obstruction:** Old corporate firewalls might block non-standard HTTP upgrades (solved using WSS).
* **Resource Preservation:** Keeping idle connections open consumes system file descriptors (FDs).

## 20. When to Use
* Real-time collaborative editors (e.g., Google Docs).
* Live dashboards, trading systems, and chat applications.
* Multiplayer online games and IoT telemetry streams.

## 21. When NOT to Use
* Standard CRUD applications with low-frequency data updates.
* Static content retrieval (use standard REST or HTTP caching).
* One-way event streaming from server to client (use Server-Sent Events (SSE) instead).

## 22. Comparison Table

| Feature / Tech | WebSockets | HTTP Long Polling | Server-Sent Events (SSE) |
|---|---|---|---|
| **Direction** | Bi-directional | Bi-directional (simulated) | Server to Client only |
| **Protocol** | TCP / WebSocket | HTTP | HTTP |
| **Header Overhead** | Minimal (after handshake) | High (every request) | Minimal |
| **Connection Type** | Stateful, Persistent | Stateless, Re-created | Persistent |
| **Scaling Complexity** | High (Stateful broker) | Low | Medium |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
* **प्रश्न: वेबसॉकेट और HTTP पोलिंग में क्या अंतर है?**
  * *उत्तर:* HTTP पोलिंग नए डेटा की जांच करने के लिए लगातार कई छोटे कनेक्शन खोलती है जिससे नेटवर्क पर भारी लोड पड़ता है। वेबसॉकेट केवल एक बार कनेक्शन खोलता है और डेटा का निरंतर आदान-प्रदान करता है।
* **प्रश्न: पिंग और पोंग फ्रेम का क्या महत्व है?**
  * *उत्तर:* यह हार्टबीट फ्रेम हैं जो कनेक्शन की सक्रियता की जांच करते हैं। अगर क्लाइंट अचानक बंद हो जाता है, तो सर्वर इस पिंग-पोंग के जरिए निष्क्रिय कनेक्शन को बंद कर पाता है।
* **प्रश्न: स्केलिंग के समय Redis का क्या काम है?**
  * *उत्तर:* वेबसॉकेट कनेक्शन सर्वर के मेमोरी में बने रहते हैं। जब एक यूजर सर्वर A पर होता है और दूसरा सर्वर B पर, तो दोनों को जोड़ने के लिए Redis Pub/Sub का उपयोग एक पुल की तरह किया जाता है।

## 13. कोडिंग चुनौती (Coding Challenge)
* **आसान चुनौती:** एक ऐसा वेबसॉकेट क्लाइंट बनाएं जो सर्वर से कनेक्शन कटने पर हर 3 सेकंड में दोबारा जुड़ने का प्रयास करे।
* **मध्यम चुनौती:** एक रेट-लिमीटर बनाएं जो यदि कोई क्लाइंट प्रति सेकंड 10 से अधिक संदेश भेजता है, तो उसका कनेक्शन काट दे।

## 14. सामान्य गलतियाँ (Common Mistakes)
* **गलती:** पिंग-पोंग हार्टबीट का उपयोग न करना, जिसके कारण निष्क्रिय सॉकेट्स बने रहते हैं और मेमोरी भर जाती है।
* **गलती:** बिना try-catch के JSON.parse का उपयोग करना, जिससे अमान्य इनपुट आने पर पूरा सर्वर क्रैश हो जाता है।

## 15. सर्वोत्तम अभ्यास (Best Practices)
* **WSS का उपयोग करें:** सुरक्षा और फायरवॉल की बाधाओं से बचने के लिए हमेशा `wss://` का उपयोग करें।
* **हैंडशेक सुरक्षा:** टोकन और ओरिजिन की जांच हमेशा अपग्रेड इवेंट के समय ही करें।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
* **अधिकतम पेलोड आकार सीमित करें:** `maxPayload` सेट करें ताकि कोई बड़ा पैकेट भेजकर सर्वर को नुकसान न पहुँचा सके।

## 17. सुरक्षा विचार (Security Considerations)
* **ओरिजिन वेरिफिकेशन (Origin Verification):** हमेशा हेडर में `Origin` की जांच करें ताकि अन्य अनधिकृत वेबसाइट्स आपके सर्वर का उपयोग न कर सकें।

## 18. लाभ (Advantages)
* **कम विलंबता (Low Latency):** अनुरोध-प्रतिक्रिया चक्र के बिना तुरंत संदेश साझा होते हैं।

## 19. कमियां (Disadvantages)
* **स्केलिंग में जटिलता:** कई सर्वर होने पर स्टेट बनाए रखना कठिन होता है।

## 20. कब उपयोग करें (When to Use)
* लाइव चैट ऐप्स, लाइव स्कोर और ऑनलाइन गेम कुशलतापूर्वक चलाने के लिए।

## 21. कब उपयोग न करें (When NOT to Use)
* सामान्य ब्लॉग या स्टेटिक वेबसाइट्स जहां डेटा बहुत कम बदलता है।

## 22. तुलना तालिका (Comparison Table)
[तुलना तालिका का हिंदी अनुवाद ऊपर भाग D.22 के समान ही है]

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1: Can WebSockets run over port 80 or 443?**
  * Yes. WebSockets start as regular HTTP/HTTPS requests, allowing them to leverage standard web ports and pass through firewalls.
* **FAQ 2: How do I handle sticky sessions?**
  * When using load balancers (like Nginx), enable sticky sessions to keep a client routed to the same Node.js server instance where their handshake was established.

## 24. Summary
WebSockets provide full-duplex, low-latency communication over a single persistent TCP connection. Operating beyond standard HTTP limitations, WebSockets eliminate poll overhead, relying on handshake upgrades and framed messaging to deliver highly interactive, concurrent real-time application pipelines.

## 25. Revision Notes
* **Standard:** RFC 6455.
* **Port Sharing:** Shares HTTP (80) and HTTPS (443) ports.
* **Key Lifecycle Events:** `connection`, `message`, `ping/pong`, `error`, `close`.
* **State Management:** Load balancer routing configuration and broker distribution are vital for horizontal scaling.

## 26. Cheat Sheet
```javascript
// Client connection setup snippet
const socket = new WebSocket('ws://localhost:8080');
socket.onopen = () => socket.send('Hello!');
socket.onmessage = (event) => console.log(event.data);
```

## 27. Mind Map
```
              [WebSocket Protocol]
                       │
         ┌─────────────┴─────────────┐
         ▼                           ▼
    [Handshake]                  [Framing]
    - HTTP upgrade request       - Binary/Text frames
    - 101 Switching Protocols    - Masking (Client->Server)
    - Sec-WebSocket-Key          - Ping/Pong heartbeats
```

## 28. Practice Assignment
**Real-Time Collaborative Canvas Server:**
Build a WebSocket server where clients send mouse coordinate updates (e.g. `{ x: 120, y: 340 }`). The server validates the coordinates and broadcasts them to all other connected users. Implement client error protection and ping-pong verification.

## 29. Interview Notes
* **Core Highlight:** WebSockets are stateful, requiring persistent connections, unlike stateless HTTP requests. Horizontal scaling requires an external broker like Redis Pub/Sub.

## 30. Resources
* [RFC 6455 Specifications](https://datatracker.ietf.org/doc/html/rfc6455)
* [ws Package Repository](https://github.com/websockets/ws)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **प्रश्न: क्या वेबसॉकेट मानक पोर्ट 80/443 का उपयोग कर सकते हैं?**
  * हाँ, यह सामान्य HTTP/HTTPS पोर्ट के माध्यम से ही स्थापित होते हैं।
* **प्रश्न: लोड बैलेंसर के साथ स्टेट कैसे बनाए रखें?**
  * लोड बैलेंसर में स्टिकी सेशन्स (sticky sessions) सक्रिय करें ताकि क्लाइंट हमेशा उसी सर्वर से जुड़े जहाँ उसकी बातचीत शुरू हुई थी।

## 24. सारांश (Summary)
वेबसॉकेट एक सिंगल persistent TCP कनेक्शन पर द्विदिश, कम विलंबता वाला संचार प्रदान करता है। यह रियल-टाइम और इंटरैक्टिव ऐप्स के लिए सबसे आदर्श समाधान है।

## 25. रिवीजन नोट्स (Revision Notes)
* **महत्वपूर्ण इवेंट्स:** `connection`, `message`, `error`, `close`।
* **हार्टबीट:** पिंग-पोंग के जरिए निष्क्रिय कनेक्शन्स को समाप्त करना आवश्यक है।

## 26. चीट शीट (Cheat Sheet)
[क्लाइंट कोड ऊपर चीट शीट के समान है]

## 27. माइंड मैप (Mind Map)
[माइंड मैप संरचना ऊपर दिए गए आरेख के समान है]

## 28. अभ्यास असाइनमेंट (Practice Assignment)
एक लाइव माउस कोऑर्डिनेट ट्रैकर सर्वर बनाएं, जहां कोई यूजर माउस हिलाए तो उसके कोऑर्डिनेट्स बाकी सभी जुड़े लोगों को तुरंत दिखाई दें।

## 29. इंटरव्यू नोट्स (Interview Notes)
* साक्षात्कार बिंदु: वेबसॉकेट कनेक्शन स्टेटफुल होते हैं। स्केलिंग के लिए रेडिस जैसे ब्रोकर का होना जरूरी है।

## 30. संसाधन (Resources)
[संसाधन ऊपर दिए गए लिंक्स के समान हैं]

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
* Be ready to contrast WebSockets with SSE (Server-Sent Events) and long polling.
* Highlight that `ws` is a low-level Node.js implementation; Socket.io is a framework wrapper that adds features like auto-reconnection and room abstractions but introduces additional protocol overhead.

## 32. Common Bugs & Debugging
* **Bug: Memory leaks from dead connections.**
  * *RCA:* The client disconnected abruptly, but the socket is not cleaned up because the server is not checking heartbeats.
  * *Fix:* Implement the periodic ping-pong heartbeat loop shown in the intermediate example.

## 33. Performance Notes
* Adjust Node's default event emitter limit if you register many event handlers per socket (`emitter.setMaxListeners(n)`).
* Use reverse proxies (like Nginx or HAProxy) to handle SSL encryption (SSL offloading), leaving your Node.js processes to handle raw TCP business logic.

## 34. Production Use Cases
* Collaborative boards (e.g. Miro, Figma).
* Financial ticker feeds and stock price dashboards.
* Real-time notifications and chatting platforms.

## 35. Knowledge Check Quiz
1. **Which HTTP status code is sent by the server to confirm a WebSocket upgrade?**
   * A) 200 OK / B) 101 Switching Protocols / C) 301 Moved Permanently / D) 400 Bad Request. **Answer: B**
2. **True or False:** WebSocket frames sent from a browser client to a server must be masked.
   * **Answer: True**

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
* साक्षात्कारकर्ता को यह समझाने के लिए तैयार रहें कि वेबसॉकेट और सर्वर-सेंट इवेंट्स (SSE) में कब किसका चुनाव करना चाहिए।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
* **त्रुटि: निष्क्रिय कनेक्शन्स के कारण आउट ऑफ मेमोरी होना।**
  * *मूल कारण:* बिना पिंग-पोंग के कनेक्शन का निष्क्रिय पड़े रहना।
  * *समाधान:* समय पर सॉकेट्स को साफ़ करने के लिए पिंग-पोंग का लूप चलाएं।

## 33. प्रदर्शन नोट्स (Performance Notes)
* SSL डिक्रिप्शन का बोझ Nginx या क्लाउड गेटवे जैसे प्रॉक्सी पर डालें ताकि आपका Node.js सर्वर स्वतंत्र रूप से डेटा ट्रांसफर कर सके।

## 34. Production Use Cases
* रीयल-टाइम डेटा फ़ीड्स, चैटिंग गेटवे और स्टॉक टिकर सिस्टम।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
1. **वेबसॉकेट अपग्रेड की पुष्टि के लिए कौन सा HTTP स्टेटस कोड दिया जाता है?**
   * उत्तर: 101 Switching Protocols
2. **सही या गलत:** ब्राउज़र क्लाइंट द्वारा भेजे जाने वाले फ्रेम हमेशा मास्क किए जाने चाहिए।
   * उत्तर: सही

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Previous Topic](19-redis.md)**
* **→ [Next Topic](21-microservices.md)**
