# 🟢 Topic 25: Performance | विषय 25: प्रदर्शन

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
| **Topic Number** | 25 |
| **Difficulty** | 🟠 Advanced |
| **Prerequisites** | Topic 02 (Event Loop & Call Stack), Topic 10 (HTTP Module) |
| **Required Knowledge**| Operating System processes, CPU Cores, Benchmarking, Event Loop delays |
| **Estimated Reading Time** | 20 Minutes |
| **Estimated Practice Time**| 40 Minutes |
| **Total Completion Time**  | 1 Hour |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `Performance`, `Clustering`, `perf_hooks`, `Autocannon`, `PM2`, `Event Loop Lag`, `V8 Profiling` |
| **Aliases** | `Performance Tuning`, `Load Testing`, `Clustering Node.js` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Maximize CPU core utilization in Node.js applications using the native `cluster` module and process managers like PM2.
* **Objective 2:** Benchmark API endpoint performance metrics (latency, throughput) under high concurrency loads.
* **Objective 3:** Monitor and analyze Event Loop lag programmatically using the native `perf_hooks` module.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Launching load-balanced HTTP servers using the native `cluster` module.
* Writing programmable benchmarking scripts to evaluate server request limits.
* Monitoring real-time Event Loop latency metrics using `monitorEventLoopDelay`.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[Security](24-security.md)` ➔ **Current Topic: Performance** ➔ `[Worker Threads](26-worker-threads.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**Node.js Performance Tuning and Benchmarking**

## 2. Introduction
Performance Tuning is the practice of optimizing software configurations and execution paths to maximize throughput, minimize latency, and efficiently utilize hardware resources. 

Because Node.js executes JavaScript on a single thread (the Event Loop), long-running CPU-intensive tasks can block the thread, causing all concurrent client requests to hang. Optimizing Node.js applications involves two main strategies: scaling horizontally on multi-core systems using the native `cluster` module (running multiple processes that share the same port), and monitoring Event Loop metrics (using `perf_hooks`) to detect and eliminate blocking code before it affects users.

## 3. Why this Topic Exists
A single Node.js process runs on a single CPU core. Modern production servers contain 8, 16, or 64 CPU cores. Running a standard Node.js server on such hardware leaves most of the CPU capacity idle, wasting infrastructure resources.

To address this, Node.js provides the native `cluster` module. Clustering allows you to spawn child processes (workers) that run identical code and share the same TCP port. The master process load-balances incoming connections across the workers. Additionally, profiling tools and native performance hooks allow developers to measure event loop lag and benchmark code under load, ensuring applications scale predictably under high traffic.

## 4. Real World Example
Imagine a checkout area in a busy supermarket:
* **Unoptimized Monolith:** There is only one cashier (single thread). If a customer has a cart with 500 items requiring manual entry (CPU-heavy task), the cashier spends 30 minutes scanning them. All other customers must stand in line waiting, unable to check out.
* **Clustered Server:** The store manager opens 4 identical checkout lanes, each operated by a different cashier (4 clustered worker processes). When customers arrive, the manager directs them to the next available lane (load balancing), ensuring people check out in parallel.
* **Event Loop Monitor:** The manager stands nearby with a stopwatch, timing how long each customer spends at the counter (event loop delay). If any transaction takes longer than 2 minutes, a manager is alerted to assist.

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**Node.js परफॉरमेंस ट्यूनिंग और बेंचमार्किंग (Performance Tuning & Benchmarking)**

## 2. परिचय
परफॉरमेंस ट्यूनिंग (Performance Tuning) सिस्टम की परफॉरमेंस और हार्डवेयर संसाधनों का सर्वोत्तम उपयोग करने के लिए सॉफ्टवेयर कॉन्फ़िगरेशन को अनुकूलित करने का अभ्यास है।

चूँकि Node.js जावास्क्रिप्ट को एक ही मुख्य थ्रेड (इवेंट लूप) पर चलाता है, इसलिए भारी गणना वाले कार्य मुख्य थ्रेड को ब्लॉक कर सकते हैं, जिससे अन्य सभी उपयोगकर्ताओं के अनुरोध हैंग हो जाते हैं। इसे ठीक करने के दो प्रमुख तरीके हैं: मल्टी-कोर सर्वर पर क्षैतिज रूप से स्केल करने के लिए नेटिव `cluster` मॉड्यूल का उपयोग करना (एक ही पोर्ट पर चलने वाली कई प्रोसेस बनाना) और इवेंट लूप की गति (lag) को ट्रैक करना ताकि ब्लॉकिंग कोड को हटाया जा सके।

## 3. यह विषय क्यों मौजूद है
एक सामान्य Node.js प्रोसेस केवल एक ही सीपीयू कोर (CPU Core) का उपयोग करती है। यदि आपके पास 8-कोर सर्वर है, तो आपके सर्वर का 87% हिस्सा खाली पड़ा रहेगा।

इस समस्या को हल करने के लिए Node.js नेटिव `cluster` मॉड्यूल प्रदान करता है। क्लस्टरिंग के माध्यम से हम एक मुख्य प्रोसेस (master) और उसके सहायक वर्कर्स (workers) बनाते हैं जो एक ही पोर्ट साझा करते हैं। यह आने वाले ट्रैफिक को समान रूप से विभाजित करते हैं। इसके साथ ही, परफॉरमेंस हुक्स (`perf_hooks`) की मदद से हम वास्तविक समय में इवेंट लूप की गति को नाप सकते हैं।

## 4. वास्तविक जीवन का उदाहरण
एक व्यस्त सुपरमार्केट की कल्पना करें:
* **धीमा मोनोलिथ:** केवल एक ही कैश काउंटर खुला है। यदि कोई ग्राहक बहुत बड़ी खरीदारी लेकर आता है, तो बाकी सभी लोग लाइन में खड़े इंतजार करते रहते हैं।
* **क्लस्टर सर्वर:** दुकान का मैनेजर 4 नए काउंटर (workers) खोल देता है। ग्राहकों को बारी-बारी से उपलब्ध काउंटर पर भेजा जाता है (लोड बैलेंसिंग), जिससे काम तेजी से होता है।
* **लूप मॉनिटर:** मैनेजर स्टॉपवॉच लेकर खड़ा है और हर काउंटर का समय नोट कर रहा है (लूप डिले)। यदि किसी काउंटर पर बहुत अधिक समय लग रहा है, तो वह तुरंत मदद भेजता है।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This diagram shows how the Cluster Master routes incoming client network traffic to worker processes using Round-Robin load balancing:

```
                      Client Requests
                             │
                             ▼ (Port 8080)
                 ┌───────────────────────┐
                 │    Cluster Master     │
                 │   (Primary Process)   │
                 └───────────┬───────────┘
                             │
            ┌────────────────┼────────────────┐
            │ Round-Robin    │ Round-Robin    │ Round-Robin
            ▼                ▼                ▼
     ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
     │   Worker 1   │ │   Worker 2   │ │   Worker 3   │
     │  (CPU Core 1)│ │  (CPU Core 2)│ │  (CPU Core 3)│
     └──────┬───────┘ └──────┬───────┘ └──────┬───────┘
            ▼                ▼                ▼
     [Execute logic]  [Execute logic]  [Execute logic]
```

## 6. Internal Working
The native `cluster` module uses the `child_process.fork()` method to spawn worker processes. The internal routing works as follows:
1. **Port Sharing:** In Node.js, multiple processes cannot bind to the same network port simultaneously. The master process bypasses this by binding to the port (e.g. 8080) and establishing TCP listen sockets.
2. **Connection Handoff (Round-Robin):** In all platforms except Windows, Node.js uses a Round-Robin load-balancing algorithm by default. When a new TCP connection request arrives, the master process accepts the connection and hands over the raw socket file descriptor (FD) to a selected worker process via internal Inter-Process Communication (IPC) channels.
3. **Windows IOCP:** On Windows, the master process creates the socket and passes the underlying socket handle to all workers. The workers then compete to accept the connection directly at the OS level (using IOCP), which can lead to uneven load distribution.

## 7. Step-by-Step Flow
1. **Master Initialization:** The primary process starts, evaluates `cluster.isPrimary` (or `isMaster` in older versions), and reads the host's CPU core count using `os.availableParallelism()`.
2. **Worker Forking:** The master calls `cluster.fork()` for each CPU core, spawning child processes with identical code.
3. **Process Branching:** The child processes execute. They evaluate `cluster.isPrimary` to false, skipping the fork block and starting their independent HTTP server instances.
4. **Traffic Distribution:** The master process intercepts client TCP connections and routes the sockets to workers in a round-robin cycle.
5. **Worker Execution:** The worker process handles the HTTP request, processes database queries, and returns responses directly to the client.
6. **Self-Healing:** If a worker process exits (due to an uncaught error), the master receives a `disconnect`/`exit` signal and forks a new worker to keep the application stable.

## 8. Syntax
Basic implementation structure of the `cluster` module:
```javascript
import cluster from 'node:cluster';
import http from 'node:http';
import { availableParallelism } from 'node:os';

if (cluster.isPrimary) {
  const numCPUs = availableParallelism();
  console.log(`Primary master process ${process.pid} is running.`);
  
  // Fork worker processes matching core count
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  cluster.on('exit', (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} died. Forking replacement...`);
    cluster.fork();
  });
} else {
  // Workers execute HTTP server setup
  http.createServer((req, res) => {
    res.writeHead(200);
    res.end('Hello from worker process!');
  }).listen(8000);
  
  console.log(`Worker process ${process.pid} started.`);
}
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
यह चित्र दर्शाता है कि कैसे मास्टर प्रोसेस आने वाले ट्रैफ़िक को विभिन्न वर्कर्स में विभाजित करती है:
[विजुअल आरेख ऊपर भाग B.5 के समान ही है]

## 6. आंतरिक कार्यप्रणाली (Internal Working)
नेटिव `cluster` मॉड्यूल आंतरिक रूप से `child_process.fork()` का उपयोग करता है:
1. **पोर्ट शेयरिंग:** सामान्य तौर पर दो प्रक्रियाएं एक ही पोर्ट पर नहीं चल सकतीं। मास्टर प्रोसेस पोर्ट (जैसे 8080) पर खुद को बाइंड करती है और कनेक्शन्स स्वीकार करती है।
2. **राउंड-रॉबिन वितरण:** जब नया अनुरोध (request) आता है, तो मास्टर प्रोसेस IPC चैनल के माध्यम से उस सॉकेट का फ़ाइल डिस्क्रिप्टर (FD) चयनित वर्कर को सौंप देती है।
3. **प्रोसेस बहाली (Self-Healing):** यदि कोई वर्कर क्रैश होता है, तो मास्टर को 'exit' सिग्नल मिलता है, और वह तुरंत नया वर्कर बना देता है।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. **मास्टर बूट:** मुख्य प्रोसेस शुरू होती है और `os.availableParallelism()` से उपलब्ध सीपीयू कोर की गिनती पढ़ती है।
2. **वर्कर फोर्क:** मास्टर प्रत्येक कोर के लिए `cluster.fork()` चलाता है।
3. **वर्कर निष्पादन:** वर्कर्स बूट होते हैं और अपने स्वतंत्र सर्वर उदाहरण (instances) शुरू करते हैं।
4. **ट्रैफिक संचालन:** मास्टर सॉकेट्स को बारी-बारी से वर्कर्स को सौंपता है।
5. **प्रतिस्थापन:** किसी वर्कर के बंद होने पर तुरंत उसकी जगह नया वर्कर एक्टिव किया जाता है।

## 8. सिंटैक्स (Syntax)
क्लस्टर मॉड्यूल का उपयोग करने का बुनियादी कोड सिंटैक्स:
[कोड विनिर्देश ऊपर भाग B.8 के समान ही है]

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
This example implements the native `cluster` module to spawn HTTP servers across all available CPU cores. It displays process IDs (PID) so you can verify that requests are distributed across multiple worker processes.

```javascript
import cluster from 'node:cluster';
import http from 'node:http';
import { availableParallelism } from 'node:os';
import process from 'node:process';

if (cluster.isPrimary) {
  const numCPUs = availableParallelism();
  console.log(`Primary Master Process ${process.pid} running. Spawning ${numCPUs} workers...`);

  // Spin up workers
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  // Handle worker exits gracefully and replace them
  cluster.on('exit', (worker, code, signal) => {
    console.warn(`[Master] Worker process ${worker.process.pid} terminated (Code: ${code}). Launching replacement...`);
    cluster.fork();
  });

} else {
  
  // Worker Server Instance
  const server = http.createServer((req, res) => {
    // Add small synthetic compute task
    let sum = 0;
    for (let i = 0; i < 1e5; i++) {
      sum += i;
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'Success',
      workerPID: process.pid,
      computedValue: sum
    }));
  });

  server.listen(8080, () => {
    console.log(`Worker Server started. PID: ${process.pid}`);
  });
}
```
**Explanation:**
* `availableParallelism()` dynamically queries the operating system for the exact number of logical CPU cores available.
* When you access `http://localhost:8080`, the `workerPID` property changes depending on which worker process handled the request, demonstrating load distribution.
* If you terminate one of the worker PIDs manually from your system monitor, the master logs the exit and spawns a new worker process instantly.

## 10. Intermediate Example
This example establishes a programmatic benchmarking test using the native `http` server. It implements a performance measurement test that benchmarks request latency and logs execution metrics.

```javascript
import http from 'node:http';
import { performance } from 'node:perf_hooks';

// 1. Simple target server to benchmark
const server = http.createServer((req, res) => {
  if (req.url === '/compute') {
    // Simulate complex calculation
    let hash = 0;
    for (let i = 0; i < 5e6; i++) {
      hash += i;
    }
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(`Result: ${hash}`);
  } else {
    res.writeHead(200).end('OK');
  }
});

server.listen(4000, async () => {
  console.log('Target Server active on port 4000. Starting Benchmark...');
  
  // 2. Programmatic performance execution measurement
  const start = performance.now();
  
  const requests = Array.from({ length: 50 }, (_, i) => {
    return new Promise((resolve) => {
      const reqStart = performance.now();
      http.get('http://localhost:4000/compute', (res) => {
        res.on('data', () => {});
        res.on('end', () => {
          const latency = performance.now() - reqStart;
          resolve(latency);
        });
      });
    });
  });

  const latencies = await Promise.all(requests);
  const totalDuration = performance.now() - start;
  
  // Calculate average latency
  const avgLatency = latencies.reduce((a, b) => a + b, 0) / latencies.length;
  
  console.log('\n--- Benchmark Report ---');
  console.log(`Total duration for 50 requests: ${totalDuration.toFixed(2)} ms`);
  console.log(`Average request latency: ${avgLatency.toFixed(2)} ms`);
  console.log(`Throughput: ${(50 / (totalDuration / 1000)).toFixed(2)} req/sec`);

  server.close();
});
```
**Explanation:**
* `performance.now()` measures high-resolution execution time in milliseconds.
* We spawn 50 parallel requests asynchronously to simulate high concurrency.
* The benchmark calculates average latency and throughput (requests per second), providing insights into how the event loop behaves under load.

## 11. Advanced Example
An enterprise-grade performance monitor that uses the native `perf_hooks` module to measure Event Loop lag in real-time. It logs alerts if the event loop is blocked for longer than a specified threshold.

```javascript
import { monitorEventLoopDelay } from 'node:perf_hooks';
import http from 'node:http';

// Configure Event Loop lag monitor (sampling every 10ms)
const histogram = monitorEventLoopDelay({ resolution: 10 });
histogram.enable();

console.log('Event Loop Lag Monitor active.');

const server = http.createServer((req, res) => {
  if (req.url === '/block') {
    const start = Date.now();
    console.log('Starting synchronous CPU-blocking loop...');
    
    // Block event loop synchronously for ~300ms
    while (Date.now() - start < 300) {}

    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Blocked main thread successfully');
    return;
  }

  // Monitor stats endpoint
  if (req.url === '/stats') {
    const minDelay = histogram.min / 1e6; // Convert nanoseconds to milliseconds
    const maxDelay = histogram.max / 1e6;
    const meanDelay = histogram.mean / 1e6;
    const p99Delay = histogram.percentile(99) / 1e6;

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      unit: 'milliseconds',
      minLag: minDelay.toFixed(3),
      maxLag: maxDelay.toFixed(3),
      meanLag: meanDelay.toFixed(3),
      p99Lag: p99Delay.toFixed(3)
    }));
    return;
  }

  res.writeHead(200).end('Running healthy');
});

// Periodic monitor alert loop (evaluates stats every 3 seconds)
setInterval(() => {
  const maxLagMs = histogram.max / 1e6;
  const meanLagMs = histogram.mean / 1e6;

  console.log(`[Event Loop Monitor] Average Lag: ${meanLagMs.toFixed(3)}ms | Max Lag: ${maxLagMs.toFixed(3)}ms`);

  if (maxLagMs > 50) {
    console.warn(`🚨 WARNING: High Event Loop Lag detected! Max: ${maxLagMs.toFixed(2)}ms`);
  }

  histogram.reset(); // Reset metrics for the next interval
}, 3000);

server.listen(3000, () => {
  console.log('Server started on port 3000');
  console.log('Test healthy requests at: http://localhost:3000/');
  console.log('Simulate CPU block at: http://localhost:3000/block');
  console.log('View statistics at: http://localhost:3000/stats');
});
```
**Explanation:**
* `monitorEventLoopDelay` collects V8 event loop latency metrics with nanosecond resolution.
* Calling `/block` runs a synchronous loop that blocks V8's call stack, preventing the event loop from executing.
* The monitor detects this delay immediately and logs a warning showing the exact lag duration, helping diagnose performance bottlenecks.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
यह उदाहरण सभी उपलब्ध सीपीयू कोर्स पर सर्वर चलाने के लिए नेटिव `cluster` मॉड्यूल का उपयोग करता है। यह प्रत्येक अनुरोध को प्रोसेस करने वाले वर्कर की प्रोसेस आईडी (PID) दिखाता है।

इसे `cluster-server.js` के रूप में सहेजें और चलाएं:
[कोड भाग C.9 के समान ही रहेगा]

**व्याख्या:**
* `availableParallelism()` वर्तमान मशीन के कुल कोर की संख्या जांचता है।
* जब आप `http://localhost:8080` पर क्लिक करेंगे, तो अलग-अलग वर्कर्स के PID दिखाई देंगे, जो यह साबित करते हैं कि लोड विभाजित हो रहा है।

## 10. मध्यम स्तर का उदाहरण
यह उदाहरण `performance.now()` का उपयोग करके समानांतर (parallel) रिक्वेस्ट भेजकर सर्वर की लेटेंसी और थ्रूपुट (Throughput) को मापता है।

[कोड भाग C.10 के समान ही रहेगा]

**व्याख्या:**
* `performance.now()` से समय को मिलीसेकंड में मापा जाता है।
* 50 पैरेलल रिक्वेस्ट भेजकर हम सर्वर पर लोड डालते हैं और उसका औसत समय रिपोर्ट करते हैं।

## 11. उन्नत स्तर का उदाहरण
यह उदाहरण `perf_hooks` के `monitorEventLoopDelay` का उपयोग करके वास्तविक समय में इवेंट लूप की गति (lag) को मापता है और ब्लॉक होने पर अलार्म ट्रिगर करता है।

[कोड भाग C.11 के समान ही रहेगा]

**व्याख्या:**
* जब आप `/block` पर अनुरोध भेजते हैं, तो मुख्य थ्रेड 300ms के लिए रुक जाता है।
* मॉनिटर लूप इस अंतराल को पकड़ता है और वार्निंग संदेश प्रिंट करता है कि लूप डिले 50ms से अधिक हो गया है।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What is the difference between a cluster and worker threads?
  * *Answer:* The `cluster` module runs multiple independent operating system processes, each with its own memory space and V8 instance, sharing the same TCP port. `worker_threads` run multiple threads within the *same* process, sharing the same memory space, which is better for CPU-heavy data manipulation.
* **Medium:** What is Event Loop Starvation, and how do you detect it?
  * *Answer:* Event loop starvation occurs when synchronous JavaScript code occupies the call stack for too long, preventing the event loop from processing pending callbacks or I/O events. Detect it by monitoring latency or using the native `monitorEventLoopDelay` utility from the `perf_hooks` module.
* **Hard:** How does the primary cluster process load-balance incoming TCP connections?
  * *Answer:* On non-Windows platforms, Node.js uses Round-Robin by default. The primary process listens on the shared port, accepts incoming TCP connections, and sends the accepted socket handler to a worker process via IPC. On Windows, workers compete for connections directly using IOCP, which can lead to uneven load distribution.
* **FAANG Level:** Explain how you would profile a Node.js application under load to diagnose memory leaks and CPU bottlenecks in production.
  * *Answer:* Diagnose using:
    1. **CPU Profiling:** Run Node with the `--prof` flag or attach Chrome DevTools to generate flame graphs, identifying which functions occupy the most execution time.
    2. **Heap Snapshots:** Use `v8.writeHeapSnapshot()` to capture memory allocation states, and compare snapshots in Chrome DevTools to locate retained objects causing memory leaks.
    3. **APM Integration:** Integrate open-telemetry tools to monitor transaction traces and alert on high p99 latency spikes.
* **Scenario Based:** A production Node.js service running on a 16-core server is experiencing high latency. The process is not clustered. How would you optimize this?
  * *Answer:* The application is only utilizing a single core (6.25% of capacity). First, implement clustering using the native `cluster` module or a process manager like PM2 in `cluster_mode` to run 16 worker processes in parallel. This immediately increases throughput. Second, profile the codebase to ensure no synchronous functions (e.g., `readFileSync`) are blocking the individual worker threads.

## 13. Coding Challenge
* **Easy:** Write a script that checks the number of logical CPU cores and exits with an error if the count is less than 2.
* **Medium:** Implement a self-healing cluster script that logs worker crashes to a file and waits 1 second before spawning a replacement worker to prevent fork loops.
* **Hard:** Build a middleware that dynamically measures request execution time using `performance.now()` and records a warning log if any single route takes longer than 200ms to respond.

## 14. Common Mistakes
* **Blocking the Event Loop:** Running CPU-intensive tasks (like cryptographical parsing, image resizing, or large JSON stringification) synchronously on the main thread.
* **Over-forking Workers:** Spawning more worker processes than available CPU cores, causing process context-switching overhead that degrades performance.
* **Shared State Assumptions:** Assuming cluster workers can share global variables in memory. Workers are separate processes and must use database systems or Redis to share state.

```javascript
// BAD: Blocking the event loop inside a route
app.get('/hash', (req, res) => {
  const hash = crypto.pbkdf2Sync('password', 'salt', 100000, 64, 'sha512'); // Blocks thread!
  res.send(hash);
});
```

## 15. Best Practices
* **Use Process Managers:** Use PM2 in production to handle clustering, log management, and auto-restart policies.
* **Stateless Workers:** Ensure workers do not rely on local memory state. Keep sessions in Redis or client-side tokens.
* **Set Connection Timeouts:** Configure timeouts on HTTP clients and database connections to prevent socket accumulation.

## 16. Performance Tips
* **Increase Thread Pool Size:** For I/O-heavy applications (like file operations or crypto), increase the libuv thread pool size by setting `process.env.UV_THREADPOOL_SIZE = 8` (or higher) before booting.
* **Stream Large Payloads:** Never use `fs.readFile()` to send large files. Always use stream pipes (`stream.pipe(res)`) to avoid buffer memory bloating.
* **Avoid Sync APIs:** Replace sync calls (e.g., `fs.writeFileSync`) with promise-based alternatives.

## 17. Security Considerations
* **Avoid Profiler Exposure:** Never expose debugger ports (e.g. `--inspect`) to the public internet, as it allows arbitrary code execution.
* **Limit Cluster Fork Rates:** Rate-limit cluster worker spawning inside master process exit handlers to prevent infinite restart loops when code contains startup errors.

## 18. Advantages
* **Full Core Utilization:** Maximizes server hardware performance.
* **High Throughput:** Multi-process setups handle tens of thousands of concurrent requests.
* **Zero Downtime Updates:** Reload PM2 workers sequentially to deploy updates without dropping connections.

## 19. Disadvantages
* **Memory Overhead:** Spawning multiple processes increases memory usage (each worker loads its own V8 instance, requiring ~30MB basic heap).
* **Debugging Complexity:** Debugging multiple clustered processes requires specialized log aggregation.
* **State Complexity:** Session sharing requires external storage layers.

## 20. When to Use
* High-traffic REST APIs, microservices, and web servers.
* Applications hosted on multi-core VMs or bare-metal servers.
* Processing platforms that require maximum hardware utilization.

## 21. When NOT to Use
* Low-traffic internal applications.
* Applications running in containerized environments (like Kubernetes or AWS ECS) where CPU limits are set to 1 core per container (horizontal scaling is managed at the container level instead).

## 22. Comparison Table

| Scaling Metric | Single Instance | Native Clustering | PM2 Cluster Mode | Container Scaling (K8s) |
|---|---|---|---|---|
| **CPU Core Use** | 1 Core Only | All Cores | All Cores | Multi-Container |
| **Fault Isolation**| Low (Process crash) | Medium (Master lives) | High (Auto-restarter) | Very High |
| **Setup Complexity**| None | Medium | Low | High |
| **Memory Overhead**| Low | Medium | Medium | High |
| **Zero-Downtime Reload**| No | Yes (custom logic) | Yes (`pm2 reload`) | Yes (rolling updates) |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
* **प्रश्न: क्लस्टर और वर्कर थ्रेड्स में क्या अंतर है?**
  * *उत्तर:* क्लस्टर अलग-अलग ऑपरेटिंग सिस्टम प्रोसेस चलाता है जिनका अपना अलग मेमोरी स्पेस होता है। वर्कर थ्रेड्स एक ही प्रोसेस के अंदर कई थ्रेड्स चलाते हैं जो एक ही मेमोरी स्पेस साझा करते हैं।
* **प्रश्न: इवेंट लूप स्टार्वेशन (Event Loop Starvation) क्या है?**
  * *उत्तर:* जब कोई सिंक्रोनस जावास्क्रिप्ट कोड कॉल स्टैक को बहुत लंबे समय तक रोके रखता है, जिससे अन्य आई/ओ (I/O) इवेंट्स प्रोसेस नहीं हो पाते।

## 13. कोडिंग चुनौती (Coding Challenge)
* **आसान चुनौती:** एक ऐसी स्क्रिप्ट लिखें जो सिस्टम के सीपीयू कोर की जांच करे और संख्या 2 से कम होने पर एरर दे।
* **मध्यम चुनौती:** एक क्लस्टर स्क्रिप्ट बनाएं जो वर्कर के क्रैश होने पर 1 सेकंड का इंतजार करके ही नया वर्कर बनाए (ताकि फोर्क लूप न बने)।

## 14. सामान्य गलतियाँ (Common Mistakes)
* **गलती: मुख्य थ्रेड को ब्लॉक करना।** भारी गणनाओं को सिंक्रोनस रूप से चलाने से पूरा सर्वर ब्लॉक हो जाता है।
* **गलती: वर्कर्स की संख्या कोर से अधिक रखना।** इससे प्रोसेसर पर अतिरिक्त लोड पड़ता है।

## 15. सर्वोत्तम अभ्यास (Best Practices)
* **स्टेटलेस वर्कर (Stateless):** वर्कर की लोकल मेमोरी में डेटा सेव न करें। सेशन्स के लिए हमेशा Redis या DB का उपयोग करें।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
* **UV_THREADPOOL_SIZE बढ़ाएं:** अधिक आई/ओ (I/O) वाले काम के लिए libuv थ्रेड पूल का आकार बढ़ाकर 8 या 16 करें।

## 22. Comparison Table
[तुलना तालिका का विवरण ऊपर भाग D.22 के समान ही है]

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1: Does PM2 cluster mode require cluster code adjustments?**
  * No. PM2 handles clustering at the process execution layer, meaning you can write standard single-instance code and scale it via PM2.
* **FAQ 2: How do workers share the same port?**
  * The primary process binds to the port, receives incoming TCP connections, and passes the socket file descriptors to workers via IPC channels.

## 24. Summary
Maximizing Node.js performance requires utilizing multi-core hardware. By implementing clustering, monitoring event loop delays, and avoiding blocking synchronous code, developers can design highly concurrent and scalable web services.

## 25. Revision Notes
* **Native Tool:** Use the `cluster` module.
* **Core Count:** Check cores using `os.availableParallelism()`.
* **IPC:** Communication between master and workers is handled via internal IPC channels.
* **Monitoring:** Use `perf_hooks` to monitor event loop delays.

## 26. Cheat Sheet
```javascript
// Start cluster via PM2 command line
// command: pm2 start app.js -i max
```

## 27. Mind Map
```
                  [Performance Hub]
                          │
         ┌────────────────┴────────────────┐
         ▼                                 ▼
    [Clustering]                      [Monitoring]
    - Primary Process (Master)        - perf_hooks delay monitor
    - Worker Processes (Fork)         - CPU Flame graphs
    - Round-Robin port routing        - Latency benchmarking
```

## 28. Practice Assignment
**Dynamic Server Clustered Benchmarker:**
Build an HTTP server that contains two endpoints: `/light` (resolves instantly) and `/heavy` (performs a synchronous 150ms calculation loop). Implement clustering. Run a load test against both endpoints and compare latencies.

## 29. Interview Notes
* **Core Highlight:** Clustering scales Node.js horizontally at the process level, while Worker Threads scale it at the thread level within a single process.

## 30. Resources
* [Node.js Cluster API Docs](https://nodejs.org/api/cluster.html)
* [PM2 Cluster Mode Guide](https://pm2.keymetrics.io/docs/usage/cluster-mode/)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **प्रश्न: क्या PM2 के क्लस्टर मोड के लिए कोड बदलना पड़ता है?**
  * *उत्तर:* नहीं, PM2 बिना कोड बदले स्वयं ही क्लस्टरिंग प्रबंधित कर लेता है।
* **प्रश्न: वर्कर्स एक ही पोर्ट का उपयोग कैसे कर पाते हैं?**
  * *उत्तर:* मास्टर प्रोसेस पोर्ट पर खुद को बाइंड करती है और सॉकेट्स को IPC के माध्यम से वर्कर्स को सौंपती है।

## 24. सारांश (Summary)
Node.js में बेहतरीन प्रदर्शन पाने के लिए मल्टी-कोर हार्डवेयर का उपयोग करना जरूरी है। क्लस्टरिंग और लूप मॉनिटरिंग इसके लिए सबसे उपयुक्त टूल हैं।

## 25. रिवीजन नोट्स (Revision Notes)
* **टूल:** `cluster` मॉड्यूल का उपयोग करें।
* **लूप डिले:** `perf_hooks` से इवेंट लूप डिले नापें।

## 26. चीट शीट (Cheat Sheet)
[सिंटैक्स और निर्देश ऊपर चीट शीट के समान ही हैं]

## 27. माइंड मैप (Mind Map)
[माइंड मैप संरचना ऊपर दिए गए माइंड मैप के समान ही है]

## 28. अभ्यास असाइनमेंट (Practice Assignment)
एक ऐसा सर्वर बनाएं जिसमें `/light` और `/heavy` एंडपॉइंट्स हों। क्लस्टरिंग लागू करें और जांचें कि क्या दोनों एंडपॉइंट्स का लोड अलग-अलग वर्कर्स पर जा रहा है।

## 29. इंटरव्यू नोट्स (Interview Notes)
* मुख्य बिंदु: हमेशा समझाएं कि क्लस्टरिंग से मशीन के सभी कोर सक्रिय हो जाते हैं जिससे थ्रूपुट कई गुना बढ़ जाता है।

## 30. संसाधन (Resources)
[संसाधन ऊपर दिए गए लिंक्स के समान हैं]

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
* Explain how you monitor p99 latency metrics rather than just averages.
* Emphasize the importance of PM2 reload vs restart to avoid downtime during deployments.

## 32. Common Bugs & Debugging
* **Bug: Worker crash loop.**
  * *RCA:* A port collision or configuration error crashes the worker, triggering the master's exit handler to immediately fork a new worker, creating an infinite crash loop.
  * *Fix:* Implement rate limits or delays (e.g., 1 second) in master's fork logic when workers crash repeatedly.

## 33. Performance Notes
* Never run cluster mode inside Docker containers managed by Kubernetes or AWS ECS when the container is restricted to 1 CPU limit. Scaling is managed at the container replica level instead.

## 34. Production Use Cases
* High-traffic REST gateways.
* Microservices deployed on multi-core server instances.

## 35. Knowledge Check Quiz
1. **Which method is used by the master process to spawn worker processes in the cluster module?**
   * A) spawn() / B) exec() / C) fork() / D) execFile(). **Answer: C**
2. **True or False:** Cluster workers share the same memory space and can access each other's global variables directly.
   * **Answer: False**

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
* साक्षात्कारकर्ता को यह समझाने के लिए तैयार रहें कि क्लस्टरिंग प्रक्रिया स्तर पर काम करती है, इसलिए वर्कर्स के बीच डेटा साझा करने के लिए डेटाबेस या Redis की आवश्यकता होती है।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
* **त्रुटि: वर्कर क्रैश लूप (Crash Loop)।**
  * *मूल कारण:* किसी पोर्ट टकराव (port collision) या कोड बग के कारण बार-बार वर्कर का क्रैश होना और मास्टर द्वारा तुरंत नया वर्कर फोर्क कर देना।
  * *समाधान:* वर्कर के क्रैश होने पर दोबारा फोर्क करने से पहले 1 सेकंड का विलंब (delay) लगाएं।

## 33. प्रदर्शन नोट्स (Performance Notes)
* यदि आप Docker/Kubernetes का उपयोग कर रहे हैं जहाँ 1 CPU की लिमिट है, तो वहां नोड क्लस्टरिंग का उपयोग न करें।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
1. **मास्टर प्रोसेस द्वारा वर्कर्स बनाने के लिए किस विधि का उपयोग किया जाता है?**
   * उत्तर: fork()
2. **सही या गलत:** क्लस्टर वर्कर्स एक ही मेमोरी स्पेस शेयर करते हैं और एक-दूसरे के वेरिएबल्स को सीधे एक्सेस कर सकते हैं।
   * उत्तर: गलत

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Previous Topic](24-security.md)**
* **→ [Next Topic](26-worker-threads.md)**
