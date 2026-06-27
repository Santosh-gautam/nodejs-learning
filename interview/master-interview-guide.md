# Node.js Master Interview Guide | नोड.जीएस साक्षात्कार गाइड

A compiled handbook of frequently asked Node.js interview questions, covering all experience levels from Freshers to System Architects.

---

## 🟢 Freshers & Junior Developers

### 1. What is Node.js and how does it differ from Browser JavaScript?
- **Answer:** Node.js is an open-source, cross-platform JavaScript runtime environment built on Chrome's V8 engine. Browser JavaScript runs in a sandbox with access to the DOM (Document Object Model) but no OS access. Node.js runs on the server, offering direct access to the Operating System, network channels, and files, but has no DOM context.

### 2. Is Node.js multi-threaded or single-threaded?
- **Answer:** JavaScript execution in Node.js runs on a single main thread. However, the underlying C++ library (`libuv`) uses a background thread pool (default 4 threads) to run blocking operations like cryptography and file systems in parallel.

---

## 🟡 Mid-Level Engineers (2–5 Years)

### 3. What is the Event Loop and what are its main phases?
- **Answer:** The Event Loop is the mechanism that enables Node.js to perform non-blocking I/O operations despite being single-threaded. It processes tasks in six phases:
  1. **Timers:** Handles `setTimeout` and `setInterval` callbacks.
  2. **Pending Callbacks:** Executes deferred I/O errors.
  3. **Idle/Prepare:** Used internally by the runtime.
  4. **Poll:** Retrieves new I/O events.
  5. **Check:** Executes `setImmediate()` callbacks.
  6. **Close Callbacks:** Executes sockets and cleanup handlers (e.g. `socket.on('close')`).

---

## 🟠 Senior & Staff Engineers (5+ Years)

### 4. How do you identify memory leaks in a production Node.js application?
- **Answer:**
  - Track heap size fluctuations using metrics (`process.memoryUsage()`).
  - Capture core dump heap snapshots using `--inspect` flag or libraries like `heapdump` at regular intervals.
  - Load the snapshots into Chrome DevTools Memory tab and compare them to find retaining paths (often caused by uncleared event listeners, global variables, or cached request contexts).

---

## 🔴 System Design & FAANG level

### 5. Design a scalable real-time chat application handling 100k+ concurrent connections.
- **Key Considerations:**
  - Use WebSockets (via `socket.io` or `ws`) on Node.js processes.
  - Scale Node instances horizontally behind an Nginx or AWS ALB reverse proxy using Docker/Kubernetes.
  - Implement a shared Redis Pub/Sub adapter to sync WebSocket messages between independent Node instances.
  - Store chat history asynchronously inside a relational DB or NoSQL DB (MongoDB/Cassandra) using background message queues (like BullMQ or RabbitMQ) to avoid database write bottlenecks.
