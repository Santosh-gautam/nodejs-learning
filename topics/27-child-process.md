# 🟢 Topic 27: Child Process | विषय 27: चाइल्ड प्रोसेस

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
| **Topic Number** | 27 |
| **Difficulty** | 🟠 Advanced |
| **Prerequisites** | Topic 04 (File System), Topic 05 (Streams), Topic 26 (Worker Threads) |
| **Required Knowledge**| Operating System Shells, Pipes, Streams, exit codes, IPC (Inter-Process Communication) |
| **Estimated Reading Time** | 20 Minutes |
| **Estimated Practice Time**| 40 Minutes |
| **Total Completion Time**  | 1 Hour |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `Child Process`, `child_process`, `spawn`, `fork`, `exec`, `execFile`, `IPC`, `Streams` |
| **Aliases** | `OS Command Execution`, `Node.js Subprocesses` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Differentiate between the execution structures of `spawn`, `fork`, `exec`, and `execFile` in Node.js.
* **Objective 2:** Spawn external system shell commands safely, avoiding shell injection security vulnerabilities.
* **Objective 3:** Implement bi-directional Inter-Process Communication (IPC) pipelines between clustered Node.js subprocesses.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Executing basic command-line commands and capturing output buffers programmatically.
* Streaming large datasets from subprocesses using stdin/stdout pipes to prevent buffer overflows.
* Spawning separate Node.js scripts using `fork` and establishing message exchanges.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[Worker Threads](26-worker-threads.md)` ➔ **Current Topic: Child Process** ➔ `[Process Module](28-process-module.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**Spawning Subprocesses and System Commands in Node.js**

## 2. Introduction
A Child Process is an independent process spawned by a parent process to execute tasks, system commands, or external binaries. 

The `child_process` module provides mechanisms to run operating system commands (like `dir`, `ls`, `git`, or `ffmpeg`) directly from Node.js code. Unlike Worker Threads, which run multiple threads inside the *same* process sharing memory space, Child Processes run as fully isolated operating system processes with their own memory spaces. Node.js communicates with these subprocesses using standard streams (`stdin`, `stdout`, `stderr`) or dedicated Inter-Process Communication (IPC) channels.

## 3. Why this Topic Exists
Node.js is built on a single-threaded runtime. While it excels at coordinating asynchronous network requests, it is not designed to run heavy shell commands or native system operations natively. Rather than rewriting complex C++ programs (like video converters or image processors) in JavaScript, Node.js provides the `child_process` module to delegate these tasks to existing command-line tools.

The module provides four primary execution methods:
* `exec:` Runs a command in a shell and buffers the entire output in memory (best for small outputs).
* `execFile:` Runs a binary directly without spawning a shell, increasing security and speed.
* `spawn:` Streams data using stdin/stdout pipes, preventing memory bloat (best for large data processing).
* `fork:` Spawns a new Node.js process and establishes a built-in IPC channel for message passing.

## 4. Real World Example
Imagine a head chef in a busy restaurant kitchen:
* **Head Chef (Parent Process):** Manages the kitchen, takes incoming customer orders, and plates dishes.
* **Assistant Runner (Child Process via `spawn`):** The chef needs a specific cheese from the pantry down the hall. Instead of leaving the kitchen, the chef hires a runner (child process) to fetch the cheese. The runner streams cheese back to the kitchen (stdout).
* **Separate Bakery (Child Process via `fork`):** The chef needs custom cakes baked. Since baking is a separate specialty, the chef contracts a nearby bakery (forked Node.js process) and communicates with them via telephone (IPC channel).

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**Node.js में सब-प्रोसेस और सिस्टम कमांड्स चलाना (Child Process)**

## 2. परिचय
चाइल्ड प्रोसेस (Child Process) एक स्वतंत्र प्रोसेस है जो मूल प्रोसेस (parent process) द्वारा बाहरी प्रोग्राम्स, सिस्टम कमांड्स या बाइनरी फाइलों को चलाने के लिए बनाई जाती है।

`child_process` मॉड्यूल हमें नोड कोड से सीधे ओएस (OS) कमांड्स (जैसे `ls`, `dir`, `git` या `ffmpeg`) को चलाने की अनुमति देता है। वर्कर थ्रेड्स के विपरीत (जो एक ही प्रोसेस में चलते हैं), चाइल्ड प्रोसेस पूरी तरह स्वतंत्र मेमोरी स्पेस में चलती हैं। पेरेंट प्रोसेस इनके साथ इनपुट-आउटपुट स्ट्रीम्स (`stdin`, `stdout`, `stderr`) या इंटर-प्रोसेस कम्युनिकेशन (IPC) चैनल के जरिए संपर्क करती है।

## 3. यह विषय क्यों मौजूद है
Node.js सिंगल-थ्रेडेड है। इसलिए यह ओएस स्तर की बड़ी कमांड्स को जावास्क्रिप्ट में चलाने के लिए अनुकूल नहीं है। किसी वीडियो कनवर्टर (जैसे ffmpeg) को जावास्क्रिप्ट में दोबारा लिखने के बजाय, Node.js सब-प्रोसेस बनाकर उस काम को ऑपरेटिंग सिस्टम के दूसरे प्रोग्राम्स को सौंप देता है।

इसके चार मुख्य तरीके निम्नलिखित हैं:
* `exec:` पूरे कमांड रिस्पॉन्स को मेमोरी में बफर करके देता है (छोटे इनपुट के लिए उपयुक्त)।
* `execFile:` बिना शेल (shell) बूट किए सीधे बाइनरी फाइल चलाता है (अधिक सुरक्षित)।
* `spawn:` डेटा को स्ट्रीम पाइप्स के जरिए भेजता है ताकि मेमोरी न भरे (बड़ी फाइलों के लिए उपयुक्त)।
* `fork:` एक नई Node.js प्रोसेस बनाता है और उसके साथ बातचीत के लिए IPC चैनल खोलता है।

## 4. वास्तविक जीवन का उदाहरण
रेस्टोरेंट के मुख्य शेफ की कल्पना करें:
* **मुख्य शेफ (Parent Process):** आर्डर लेता है और खाना बनाता है।
* **किचन असिस्टेंट (Child Process via `spawn`):** शेफ को किसी काम के लिए हेल्पर चाहिए। वह सहायक (child process) को बुलाता है। सहायक जाता है और सामान लाकर शेफ को दे देता है (stdout)।
* **बगल की बेकरी (Child Process via `fork`):** शेफ को केक चाहिए। वह बेकरी वाले को काम सौंपता है और फोन (IPC channel) पर उससे केक तैयार होने की रिपोर्ट लेता है।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This diagram shows how the Parent Node.js Process communicates with a spawned Child Process using standard streams:

```
  ┌─────────────────────────────────────────────────────────┐
  │                 Parent Node.js Process                  │
  └──────┬──────────────────────▲─────────────────────▲─────┘
         │                      │                     │
         │ Stream Input         │ Stream Output       │ Stream Errors
         │ (write)              │ (read)              │ (read)
         ▼                      │                     │
  ┌──────────────────────┬──────┴─────────────┬───────┴─────┐
  │     child.stdin      │    child.stdout    │ child.stderr│
  ├──────────────────────┴────────────────────┴─────────────┤
  │                 Spawned Child Process                   │
  │                  (External OS Binary)                   │
  └─────────────────────────────────────────────────────────┘
```

## 6. Internal Working
Child processes interact directly with the operating system kernel:
1. **OS Process Creation:** At the C++ level, Node.js uses system calls (`fork` and `execve` on Unix-like systems, or `CreateProcess` on Windows) to request the OS kernel to create a new process ID (PID).
2. **Pipes and Streams Setup:** Once spawned, three unidirectional OS-level pipes are created. The parent's `child.stdin` writes to the child's standard input descriptor (fd 0). The child's `stdout` (fd 1) and `stderr` (fd 2) write back to the parent's read streams.
3. **IPC Channel Establishment (Fork only):** When using `fork`, Node.js sets up a 4th pipe (fd 3) dedicated to JSON serialization. V8 processes exchange messages across this pipe without manual stream handling.

## 7. Step-by-Step Flow
1. **Execution call:** The parent process invokes `spawn('ls', ['-la'])`.
2. **Kernel Dispatch:** The libuv thread pool handles the OS-level process creation asynchronously, return a process descriptor to Node.js.
3. **Pipe Allocation:** Node.js binds Stream objects (`Readable`/`Writable`) to the child's stdio file descriptors.
4. **Data Stream Processing:** Data written by the child to its console is piped back to the parent's `stdout` stream event handlers.
5. **Buffer management:** For `exec`, Node.js accumulates these chunks in memory up to a default limit of 1MB. If the output exceeds this limit, the process is terminated with an error.
6. **Exit Code:** When the child finishes, the OS closes the pipes and emits an `exit` event containing the exit code (0 for success).

## 8. Syntax
Comparing the signatures of child process methods:
```javascript
import { spawn, exec, execFile, fork } from 'node:child_process';

// 1. exec: Runs command in system shell (buffers output)
exec('ls -la', (err, stdout, stderr) => {
  if (err) console.error('Exec error:', err);
  console.log(stdout);
});

// 2. execFile: Runs executable directly (no shell, safer)
execFile('node', ['--version'], (err, stdout, stderr) => {
  console.log('Version:', stdout);
});

// 3. spawn: Streams data chunks (best for large payloads)
const child = spawn('ls', ['-la']);
child.stdout.on('data', (data) => console.log(`Chunk: ${data}`));

// 4. fork: Runs Node scripts with IPC communication channel
const nodeChild = fork('child-script.js');
nodeChild.send({ hello: 'child' });
nodeChild.on('message', (msg) => console.log('From child:', msg));
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
यह चित्र दर्शाता है कि मूल प्रोसेस और चाइल्ड प्रोसेस आपस में डेटा कैसे ट्रांसफर करती हैं:
[विजुअल आरेख ऊपर भाग B.5 के समान ही है]

## 6. आंतरिक कार्यप्रणाली (Internal Working)
चाइल्ड प्रोसेस सीधे ऑपरेटिंग सिस्टम के कर्नल के साथ संवाद करती हैं:
1. **प्रोसेस निर्माण:** C++ स्तर पर, Node.js यूनिक्स सिस्टम पर `fork` और `execve` या विंडोज पर `CreateProcess` सिस्टम कॉल चलाता है।
2. **पाइप सेटिंग:** सब-प्रोसेस शुरू होने पर तीन ओएस पाइप्स क्रेडेंशियल्स के साथ खुलती हैं: `stdin` (fd 0), `stdout` (fd 1), और `stderr` (fd 2)।
3. **IPC चैनल (केवल Fork):** इसमें JSON मेसेजेस भेजने के लिए एक चौथी पाइप (fd 3) स्थापित की जाती है।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. **अनुरोध:** पेरेंट प्रोसेस `spawn('ls', ['-la'])` चलाती है।
2. **ओएस डिस्पैच:** ओएस स्तर पर एक नई प्रोसेस आईडी (PID) आवंटित की जाती है।
3. **पाइप आवंटन:** इनपुट-आउटपुट स्ट्रीम्स को मूल स्क्रिप्ट से जोड़ा जाता है।
4. **बफरिंग (केवल exec):** `exec` सभी डेटा को रैम में इकट्ठा (buffer) करता है (डिफ़ॉल्ट सीमा 1MB)।
5. **निकास (Exit):** काम पूरा होने पर सब-प्रोसेस बंद हो जाती है और एक्जिट कोड (जैसे 0) पेरेंट को भेजा जाता है।

## 8. सिंटैक्स (Syntax)
चाइल्ड प्रोसेस मेथड्स का सिंटैक्स तुलना कोड:
[कोड विनिर्देश ऊपर भाग B.8 के समान ही है]

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
This example runs a basic system command using `exec` to retrieve system information, capture outputs in buffers, and handle errors.

```javascript
import { exec } from 'node:child_process';
import process from 'node:process';

// Choose command depending on OS
const cmd = process.platform === 'win32' ? 'ipconfig' : 'ifconfig';

console.log(`Executing system command: "${cmd}" to fetch network stats...`);

// Run command in shell
exec(cmd, { timeout: 5000 }, (error, stdout, stderr) => {
  if (error) {
    console.error(`Execution failed: ${error.message}`);
    return;
  }
  
  if (stderr) {
    console.error(`stderr output: ${stderr}`);
    return;
  }

  console.log('\n--- System Network Configuration Report ---');
  console.log(stdout);
});
```
**Explanation:**
* `exec(cmd, ...)` spawns a shell process to run the system network command.
* `{ timeout: 5000 }` terminates the process if it hangs for longer than 5 seconds.
* `stdout` buffers the entire command response as a string, which is logged to the console upon completion.

## 10. Intermediate Example
This example uses `spawn` to compress a text payload using the native OS compression command (or Node's CLI stream parameters). It demonstrates efficient piping without buffering large chunks in memory.

```javascript
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sourceFilePath = joinPath('source.txt');
const targetFilePath = joinPath('source.txt.gz');

function joinPath(fileName) {
  return path.join(__dirname, fileName);
}

// 1. Create a dummy test file
fs.writeFileSync(sourceFilePath, 'Hello World! '.repeat(50000)); // ~600KB file

console.log('Spawning "gzip" child process to stream-compress file...');

// 2. Spawn gzip process
const gzip = spawn('gzip', ['-c', sourceFilePath]);
const outputWriteStream = fs.createWriteStream(targetFilePath);

// Pipe gzip output stream directly to write stream (Zero memory buffering)
gzip.stdout.pipe(outputWriteStream);

gzip.stderr.on('data', (data) => {
  console.error(`Gzip Error Log: ${data}`);
});

gzip.on('close', (code) => {
  if (code === 0) {
    console.log(`✅ File compressed successfully. Gzip exited with code: ${code}`);
    console.log(`Compressed file saved at: ${targetFilePath}`);
  } else {
    console.error(`Gzip failed with code: ${code}`);
  }
  
  // Clean up source test file
  fs.unlinkSync(sourceFilePath);
  if (fs.existsSync(targetFilePath)) fs.unlinkSync(targetFilePath);
});
```
**Explanation:**
* `spawn('gzip', ...)` does not buffer data in RAM. Instead, it exposes streams.
* `gzip.stdout.pipe(outputWriteStream)` streams compressed data directly to the disk, keeping memory usage constant regardless of file size.
* The `close` event guarantees that all streams are flushed before cleanups run.

## 11. Advanced Example
An enterprise-grade orchestration pipeline using `fork` to execute heavy Node.js tasks. It establishes bi-directional IPC communication, implements automated crash recovery (restarts), and handles graceful termination signals.

```javascript
import { fork } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import fs from 'node:fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// 1. Create child node script dynamically
const childScriptContent = `
  process.on('message', (msg) => {
    console.log('[Child Process] Received task:', msg);
    
    if (msg.action === 'compute') {
      const result = msg.data * 10;
      process.send({ status: 'success', result });
    }
    
    if (msg.action === 'poison') {
      console.log('[Child Process] Triggering synthetic crash...');
      process.exit(1); // Force crash
    }
  });
`;

const childScriptPath = join(__dirname, 'worker-ipc.js');
fs.writeFileSync(childScriptPath, childScriptContent);

// 2. Parent Runner Process
class ProcessManager {
  constructor(scriptPath) {
    this.scriptPath = scriptPath;
    this.child = null;
  }

  start() {
    console.log('[Parent] Forking new Node.js child process...');
    this.child = fork(this.scriptPath);

    // Listen for incoming IPC messages
    this.child.on('message', (message) => {
      console.log('[Parent] Message received from child:', message);
    });

    // Handle unexpected child crashes
    this.child.on('exit', (code, signal) => {
      console.warn(`[Parent] Child process exited (Code: ${code} | Signal: ${signal})`);
      if (code !== 0) {
        console.log('[Parent] Restarting crashed child process...');
        this.start(); // Auto-restart recovery loop
      }
    });
  }

  sendTask(task) {
    if (this.child && this.child.connected) {
      this.child.send(task);
    } else {
      console.error('[Parent] Cannot send task. Child is offline.');
    }
  }

  shutdown() {
    if (this.child) {
      console.log('[Parent] Terminating child process gracefully...');
      this.child.kill('SIGTERM'); // Send termination signal
    }
  }
}

// 3. Execution Pipeline Run
const manager = new ProcessManager(childScriptPath);
manager.start();

// Send regular computation task
setTimeout(() => manager.sendTask({ action: 'compute', data: 5 }), 500);

// Send crash-triggering task to demonstrate auto-recovery
setTimeout(() => manager.sendTask({ action: 'poison' }), 1500);

// Graceful cleanup shutdown
setTimeout(() => {
  manager.shutdown();
  if (fs.existsSync(childScriptPath)) fs.unlinkSync(childScriptPath);
}, 3000);
```
**Explanation:**
* `fork('worker-ipc.js')` runs a separate V8 process and establishes an IPC channel, enabling message exchanges via `send()` and `on('message')`.
* If the child crashes (`process.exit(1)`), the parent's `exit` listener catches the failure and calls `this.start()` to spawn a fresh replacement process.
* `child.kill('SIGTERM')` safely terminates the child process.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
यह उदाहरण नेटवर्क जानकारी प्राप्त करने के लिए सिस्टम कमांड चलाता है, आउटपुट बफ़र्स कैप्चर करता है और एरर्स को हैंडल करता है।

इसे `network.test.js` के रूप में सहेजें और चलाएं:
[कोड भाग C.9 के समान ही रहेगा]

**व्याख्या:**
* `exec` ओएस में शेल बूट करके कमांड चलाता है और पूरा परिणाम `stdout` स्ट्रिंग में कलेक्ट करता है।
* `{ timeout: 5000 }` लगाने से यदि सिस्टम कमांड 5 सेकंड से अधिक समय लेती है तो वह स्वतः रद्द हो जाती है।

## 10. मध्यम स्तर का उदाहरण
यह उदाहरण `spawn` का उपयोग करके फ़ाइलों को कंप्रेस करने के लिए `gzip` कमांड चलाता है और बिना मेमोरी भरे डेटा को सीधे स्ट्रीम करता है।

[कोड भाग C.10 के समान ही रहेगा]

**व्याख्या:**
* `spawn` बफ़र बनाने के बजाय रीड/राइट स्ट्रीम्स खोलता है।
* `gzip.stdout.pipe` की मदद से डेटा बिना रैम को भरे सीधे फ़ाइल में कंप्रेस होता रहता है, जिससे मेमोरी का लोड नहीं बढ़ता।

## 11. उन्नत स्तर का उदाहरण
यह उदाहरण `fork` द्वारा एक नया Node.js प्रोसेस बनाता है, दोनों के बीच IPC चैनल के जरिए संदेशों का आदान-प्रदान करता है और क्रैश होने पर स्वतः रीस्टार्ट करता है।

[कोड भाग C.11 के समान ही रहेगा]

**व्याख्या:**
* `fork()` एक स्वतंत्र V8 इंजन खोलता है और बातचीत के लिए IPC चैनल प्रदान करता है।
* यदि चाइल्ड प्रोसेस क्रैश (exit code 1) होती है, तो पेरेंट प्रोसेस का `exit` हैंडलर इसे पकड़कर `this.start()` को दोबारा चलाता है ताकि सिस्टम सुरक्षित रहे।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What is the main difference between `spawn` and `exec`?
  * *Answer:* `exec` spawns a system shell, executes the command, and buffers the entire output in memory as a string. It fails if the output exceeds the buffer limit (default 1MB). `spawn` runs the command directly without a shell, returning data in streams, making it better for large datasets or long-running processes.
* **Medium:** How does `execFile` differ from `exec`, and why is it more secure?
  * *Answer:* `exec` runs commands inside a system shell (like `/bin/sh` or `cmd.exe`), which makes it vulnerable to shell injection attacks if user inputs are not sanitized. `execFile` executes the binary file directly without spawning a shell, meaning parameters are passed as arguments rather than evaluated shell commands, blocking command injection attempts.
* **Hard:** What are "Zombie" processes in Node.js, and how do you prevent them?
  * *Answer:* A zombie process occurs when a child process completes execution (and returns its exit code to the OS), but the parent process fails to read the exit code because it didn't listen to the child's lifecycle events. The child remains in the OS process table. Prevent zombies by listening to the `exit` or `close` events, or explicitly calling `child.unref()` if the parent does not need to wait for the child's completion.
* **FAANG Level:** Design a video conversion server where users upload MP4s and the server converts them to HLS streams using `ffmpeg`. How do you implement this architecture to prevent CPU starvation and handle scaling?
  * *Answer:* Video conversion is highly CPU-intensive and should not run on the main Node.js process. Implement an asynchronous task queue (like BullMQ/RabbitMQ). Background worker processes consume tasks from the queue. When a task is picked, the worker spawns `ffmpeg` as a child process using `spawn` (to pipe input/output streams). This delegates processing to the OS-level native binary. Limit concurrent spawns to match available CPU cores, and monitor exit codes to handle failures.
* **Scenario Based:** You execute a command using `exec` that outputs 10MB of logs, and the process terminates immediately with an `ERR_CHILD_PROCESS_STDIO_MAXBUFFER` error. How do you resolve this?
  * *Answer:* The error occurs because the command's output exceeded the default `maxBuffer` limit (1MB). You can resolve this by:
    1. Increasing the `maxBuffer` option in `exec` options (e.g., `{ maxBuffer: 1024 * 1024 * 15 }`).
    2. Rewriting the execution to use `spawn` instead of `exec`, allowing you to stream the logs chunk-by-chunk to a file or database without buffer limits.

## 13. Coding Challenge
* **Easy:** Write a Node.js script that runs the system command `node -v` using `execFile` and logs the output.
* **Medium:** Create a child process using `spawn` that executes `ping google.com`. Stream the ping responses chunk-by-chunk to the console, and terminate the process after 5 seconds.
* **Hard:** Implement a child process pool manager that maintains 3 active Node.js processes via `fork` and distributes json payloads to them in a round-robin cycle.

## 14. Common Mistakes
* **Shell Command Injection:** Passing unsanitized user inputs to `exec`. Attackers can append command separators (like `;` or `&&`) to run arbitrary system commands.
* **Buffer Memory Blowout:** Using `exec` to read large files or database dumps, which can exhaust server RAM.
* **Orphaned Processes:** Forgetting to kill child processes when the parent process exits. Always register termination handlers (`SIGINT`/`SIGTERM`) to clean up child processes.

```javascript
// BAD: Shell injection vulnerability
app.get('/search', (req, res) => {
  exec(`grep '${req.query.term}' file.txt`, (err, stdout) => { // Vulnerable!
    res.send(stdout);
  });
});

// GOOD: Secure argument passing using execFile
execFile('grep', [req.query.term, 'file.txt'], (err, stdout) => {
  res.send(stdout);
});
```

## 15. Best Practices
* **Avoid Shell Spawn:** Use `execFile` or `spawn` instead of `exec` to bypass shell execution and prevent command injection.
* **Limit Buffer Usage:** Always prefer `spawn` for commands that can produce large amounts of output data.
* **Clean Exit Handlers:** Listen to the `exit` and `close` events to manage resources and prevent zombie processes.

## 16. Performance Tips
* **Use `child.unref()`:** If the parent process does not need to wait for the child to complete, call `child.unref()`. This allows the parent event loop to exit even if the child is still running.
* **Stream Pipes:** Use `pipe()` to stream data directly between process endpoints (e.g., streaming input file -> spawn process -> output file) to avoid buffering data in JS heap memory.

## 17. Security Considerations
* **Input Sanitization:** Sanitize all parameters before passing them to child processes.
* **Least Privilege:** Run the Node.js application under a user account with limited OS privileges to restrict what command-line operations spawned processes can perform.

## 18. Advantages
* **Native Tool Access:** Run powerful OS-level binaries (like git, ffmpeg, docker) directly from your application.
* **Memory Isolation:** Spawning child processes runs them in isolated OS memory spaces, protecting the parent from crashes.
* **Multi-Language Integration:** Execute scripts written in Python, Rust, Go, or Bash from your Node.js application.

## 19. Disadvantages
* **High Resource Cost:** Spawning a new OS process has high memory (~30MB) and CPU startup overhead.
* **Platform Incompatibility:** Shell commands differ across operating systems (e.g. Unix `ls` vs Windows `dir`), requiring OS-specific code.
* **No Direct Shared Memory:** Threads cannot share memory directly; communication requires serializing data across pipes.

## 20. When to Use
* Running native command-line binaries (ffmpeg, graphicsmagick).
* Executing scripts written in other programming languages (Python, Go).
* Isolating untrusted code executions in separate OS processes.

## 21. When NOT to Use
* Running small JavaScript algorithms (use Worker Threads or asynchronous functions instead).
* Lightweight CRUD operations that do not require external OS tools.

## 22. Comparison Table

| Feature / Tech | spawn | exec | execFile | fork |
|---|---|---|---|---|
| **Shell Spawn** | No (by default) | Yes | No | No |
| **Output Type** | Readable Stream | Buffered String | Buffered String | IPC Message Channel |
| **Buffer Limit** | None (Streams) | 1MB (default) | 1MB (default) | None |
| **Node-Specific**| No (runs any binary) | No (runs shell cmd)| No (runs binary) | Yes (spawns Node scripts) |
| **IPC Channel** | No | No | No | Yes |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
* **प्रश्न: `spawn` और `exec` में क्या अंतर है?**
  * *उत्तर:* `exec` शेल में कमांड चलाकर पूरा परिणाम बफ़र में कलेक्ट करता है (अधिकतम 1MB)। `spawn` बिना शेल के चलता है और डेटा को स्ट्रीम्स में देता है।
* **प्रश्न: कमांड इंजेक्शन (Command Injection) क्या है?**
  * *उत्तर:* जब यूजर के इनपुट को बिना साफ़ किए `exec` में भेजा जाता है, तो हमलावर सेमीकोलन `;` लगाकर दुर्भावनापूर्ण सिस्टम कमांड्स (जैसे `rm -rf`) चला सकता है।

## 13. कोडिंग चुनौती (Coding Challenge)
* **आसान चुनौती:** `execFile` का उपयोग करके `node -v` कमांड चलाएं और परिणाम प्रिंट करें।
* **मध्यम चुनौती:** `spawn` से `ping` कमांड चलाएं, उसके रिस्पॉन्स को हर सेकंड कंसोल पर दिखाएं और 5 सेकंड बाद बंद करें।

## 14. सामान्य गलतियाँ (Common Mistakes)
* **गलती: अन-सैनिटाइज्ड इनपुट देना।** `exec` का उपयोग करते समय हमेशा सुरक्षा का खतरा बना रहता है।
* **गलती: बफ़र ओवरफ़्लो होना।** बहुत बड़े डेटा के लिए `exec` का उपयोग करने पर मैक्स बफ़र एरर आती है।

## 15. सर्वोत्तम अभ्यास (Best Practices)
* **शेल से बचें:** सुरक्षा और परफॉरमेंस के लिए हमेशा `execFile` या `spawn` को प्राथमिकता दें।
* **क्लीनअप:** चाइल्ड प्रोसेस के क्रैश या एक्जिट को हमेशा संभालें ताकि ओएस की मेमोरी खाली हो सके।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
* **Stream Pipes:** बड़ी फ़ाइलों को ट्रांसफर करने के लिए बफ़र की जगह `stdout.pipe()` का उपयोग करें।

## 22. Comparison Table
[तुलना तालिका का विवरण ऊपर भाग D.22 के समान ही है]

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1: How do I pass env variables to child processes?**
  * Pass them in the options object: `spawn('cmd', [], { env: { ...process.env, MY_VAR: 'value' } })`.
* **FAQ 2: Can I run shell built-ins with spawn?**
  * No. Commands like `dir` or `echo` are shell built-ins. To run them with `spawn`, you must enable shell execution: `spawn('echo', ['hello'], { shell: true })`.

## 24. Summary
Child Processes enable Node.js applications to execute system-level commands and run external binaries. By providing isolated memory boundaries and standard streams (`stdin`/`stdout`), the `child_process` module integrates operating system utilities into asynchronous JavaScript workflows.

## 25. Revision Notes
* **Four Pillars:** `spawn`, `fork`, `exec`, `execFile`.
* **Execution Boundary:** Fully isolated OS memory space.
* **Vulnerability:** Avoid shell execution in `exec` to prevent command injection.
* **Streams:** Always prefer `spawn` streaming for large datasets.

## 26. Cheat Sheet
```javascript
// Run shell command securely
// execFile('/path/to/binary', ['arg1', 'arg2']);
```

## 27. Mind Map
```
                  [Child Process Hub]
                           │
         ┌─────────────────┼─────────────────┐
         ▼                 ▼                 ▼
   [Spawning Methods]  [Streams IPC]   [Safety Checks]
   - spawn (Stream)    - stdin         - Command Injection
   - exec (Buffer)     - stdout/stderr - maxBuffer limits
   - execFile (Direct) - IPC Pipe (fd3)- Zombie cleanup
   - fork (Node IPC)
```

## 28. Practice Assignment
**System Log Grepper CLI:**
Build a system utility that takes a search keyword and logs directory path. Use `spawn` to run `grep` (or a find command on Windows) against all files in that directory. Stream the matching lines chunk-by-chunk to the parent process and handle any error codes gracefully.

## 29. Interview Notes
* **Core Highlight:** Child processes execute command-line binaries in isolated OS processes, whereas Worker Threads run JavaScript in parallel within the same process.

## 30. Resources
* [Node.js Child Process API Docs](https://nodejs.org/api/child_process.html)
* [Unix Fork/Exec System Calls](https://man7.org/linux/man-pages/man2/fork.2.html)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **प्रश्न: क्या हम सब-प्रोसेस को एनवायरनमेंट वेरिएबल्स भेज सकते हैं?**
  * *उत्तर:* हाँ, `options` ऑब्जेक्ट में `env` पैरामीटर पास करके हम यह कर सकते हैं।
* **प्रश्न: क्या spawn डायरेक्ट शेल कमांड चला सकता है?**
  * *उत्तर:* नहीं, `echo` या `dir` जैसे शेल कमांड्स के लिए `{ shell: true }` ऑब्जेक्ट पास करना पड़ता है।

## 24. सारांश (Summary)
चाइल्ड प्रोसेस Node.js को सिस्टम स्तर के कार्य करने और अन्य भाषाओं में लिखे गए प्रोग्राम्स को चलाने की शक्ति प्रदान करती है।

## 25. रिवीजन नोट्स (Revision Notes)
* **मेथड्स:** `spawn` (स्ट्रीमिंग), `exec` (बफ़रिंग), `fork` (नोड-टू-नोड बातचीत)।
* **सुरक्षा:** इनपुट को हमेशा वैलिडेट करें।

## 26. चीट शीट (Cheat Sheet)
[कोड और सिंटैक्स ऊपर दिए गए चीट शीट के समान हैं]

## 27. माइंड मैप (Mind Map)
[माइंड मैप संरचना ऊपर दिए गए माइंड मैप के समान ही है]

## 28. अभ्यास असाइनमेंट (Practice Assignment)
एक लॉग स्कैनर यूटिलिटी बनाएं जो सब-प्रोसेस का उपयोग करके फोल्डर के अंदर मौजूद सभी फाइलों में से एक विशिष्ट कीवर्ड खोजे और परिणाम को स्ट्रीम करे।

## 29. इंटरव्यू नोट्स (Interview Notes)
* मुख्य बिंदु: चाइल्ड प्रोसेस बनाने में सिस्टम पर अधिक लोड पड़ता है, इसलिए इनका उपयोग केवल बाहरी बाइनरी चलाने के लिए ही करें।

## 30. संसाधन (Resources)
[संसाधन ऊपर दिए गए लिंक्स के समान हैं]

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
* Highlight that `spawn` is memory-efficient because it does not allocate buffers.
* Be prepared to explain when to use `unref()` to detach subprocesses from the parent thread.

## 32. Common Bugs & Debugging
* **Bug: Subprocess exits with code 127.**
  * *RCA:* The specified command or binary path could not be found by the operating system.
  * *Fix:* Verify that the binary path is correct and exists in the host system's `PATH` environment.

## 33. Performance Notes
* Never spawn subprocesses in high-frequency request loops. Use queue systems to throttle execution.

## 34. Production Use Cases
* PDF rendering via `wkhtmltopdf`.
* Video editing and encoding via `ffmpeg`.

## 35. Knowledge Check Quiz
1. **Which child_process method spawns a process specifically configured with an IPC communication channel?**
   * A) spawn() / B) exec() / C) execFile() / D) fork(). **Answer: D**
2. **True or False:** The exec method buffers the entire child output in memory as a string.
   * **Answer: True**

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
* हमेशा समझाएं कि `exec` की डिफ़ॉल्ट बफ़र सीमा 1MB होती है, इसलिए प्रोडक्शन में बड़ी फाइलों के लिए हमेशा `spawn` का उपयोग करें।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
* **त्रुटि: एक्जिट कोड 127 आना।**
  * *मूल कारण:* ऑपरेटिंग सिस्टम द्वारा उस कमांड या बाइनरी फाइल को न खोज पाना।
  * *समाधान:* कमांड का सही पथ (absolute path) चेक करें।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
1. **किस मेथड का उपयोग नोड-टू-नोड बातचीत के लिए IPC चैनल स्थापित करने में किया जाता है?**
   * उत्तर: fork()
2. **सही या गलत:** exec मेथड सब-प्रोसेस के पूरे आउटपुट को रैम में बफ़र करता है।
   * उत्तर: सही

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Previous Topic](26-worker-threads.md)**
* **→ [Next Topic](28-process-module.md)**
