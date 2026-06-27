# Topic 04: File System | विषय 04: फाइल सिस्टम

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
| **Topic Number** | 04 |
| **Difficulty** | 🟡 Intermediate |
| **Prerequisites** | Topic 03, Promises syntax |
| **Required Knowledge**| Callback functions, Error handling, Absolute/relative paths |
| **Estimated Reading Time** | 25 Minutes |
| **Estimated Practice Time**| 50 Minutes |
| **Total Completion Time**  | 1 Hour 15 Minutes |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `fs`, `fs/promises`, `File System`, `File Descriptor`, `fs.watch`, `Promises`, `Thread Pool` |
| **Aliases** | `File IO`, `fs module`, `Node File System` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Master the differences between Synchronous, Callback, and Promise-based File System APIs.
* **Objective 2:** Utilize File Descriptors (`fd`) for low-level file read/write operations.
* **Objective 3:** Implement real-time directory/file monitoring and handle common file system errors gracefully.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Reading and writing files using appropriate synchronous and asynchronous techniques.
* Managing resources safely using file descriptors and automatic close routines.
* Watching directories for changes and parsing stat metadata.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[Topic 03: Modules - CJS & ESM](03-modules.md)` ➔ **Current Topic: File System** ➔ `[Topic 05: Streams](05-streams.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**Node.js File System Module (fs)**

## 2. Introduction
Node.js runs outside the browser sandbox, allowing it to interact directly with the operating system's files and directories. This is handled by the core **File System (`fs`)** module. 

The `fs` module provides three different ways to interact with files:
1. **Synchronous (Blocking) API:** Halts the main execution thread until the filesystem operation completes.
2. **Callback-based Asynchronous API:** Delegates the task to the libuv Thread Pool, executing a callback when the file operation finishes.
3. **Promise-based Asynchronous API:** Employs modern JavaScript Promises and `async/await` syntax, leveraging the same thread pool efficiency but with cleaner execution flows.

## 3. Why this Topic Exists
Almost every backend application needs to read configuration files, store uploaded documents, write log entries, or write database files. In a single-threaded server model, if you try to read a 1GB file synchronously, the server will freeze, dropping all other connections. 

The `fs` module was designed to offer asynchronous file operations, ensuring the server remains responsive even under heavy I/O loads. Understanding how to manage file operations, streams, file descriptors, and locking is crucial to building robust and performant enterprise backend systems.

## 4. Real World Example
Imagine a library with a single librarian (the Call Stack) and a sorting team in the back room (the libuv Thread Pool):
* **Sync File System API:** A user requests a book from the basement. The librarian locks the front counter, walks down to the basement, searches for the book, and returns. During this time, other people waiting at the counter cannot buy tickets or check out books.
* **Async File System API:** A user requests a book. The librarian writes the request on a slip, passes it to the back room sorting team, and immediately continues serving other people at the counter. When the sorting team finds the book, they place it on the counter (callback) for the librarian to hand over to the user.

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**Node.js फाइल सिस्टम मॉड्यूल (fs)**

## 2. परिचय
Node.js वेब ब्राउज़र के सैंडबॉक्स के बाहर चलता है, जिससे यह ऑपरेटिंग सिस्टम की फ़ाइलों और निर्देशिकाओं (directories) के साथ सीधे बातचीत कर सकता है। इसे मुख्य **फाइल सिस्टम (`fs`)** मॉड्यूल द्वारा संभाला जाता है।

`fs` मॉड्यूल फ़ाइलों के साथ बातचीत करने के तीन अलग-अलग तरीके प्रदान करता है:
1. **सिंक्रोनस (Synchronous - ब्लॉकिंग) API:** कार्य पूरा होने तक मुख्य थ्रेड के निष्पादन को रोक देता है।
2. **एसिंक्रोनस कॉलबैक (Callback) API:** कार्य को libuv थ्रेड पूल को सौंपता है और काम पूरा होने पर कॉलबैक फ़ंक्शन चलाता है।
3. **एसिंक्रोनस प्रॉमिस (Promises) API:** आधुनिक जावास्क्रिप्ट प्रॉमिस और `async/await` सिंटैक्स का उपयोग करता है। यह थ्रेड पूल की दक्षता का उपयोग करके कोड को साफ और पठनीय बनाता है।

## 3. यह विषय क्यों मौजूद है
लगभग हर बैकएंड एप्लिकेशन को कॉन्फ़िगरेशन फ़ाइलें पढ़ने, अपलोड किए गए दस्तावेज़ों को संग्रहीत करने, लॉग लिखने या डेटाबेस फ़ाइलें बनाने की आवश्यकता होती है। एक सिंगल-थ्रेडेड सर्वर में, यदि आप 1GB की फ़ाइल को सिंक्रोनस रूप से पढ़ना शुरू करते हैं, तो सर्वर फ्रीज हो जाएगा और अन्य सभी कनेक्शनों को छोड़ देगा।

`fs` मॉड्यूल को एसिंक्रोनस फ़ाइल ऑपरेशन्स प्रदान करने के लिए डिज़ाइन किया गया था, जिससे भारी I/O लोड के तहत भी सर्वर चालू और संवेदनशील रहे। मजबूत और तेज़ बैकएंड सिस्टम बनाने के लिए फ़ाइल ऑपरेशन्स, फ़ाइल डिस्क्रिप्टर और लॉकिंग को समझना आवश्यक है।

## 4. वास्तविक जीवन का उदाहरण
एक पुस्तकालय (library) की कल्पना करें जिसमें एक ही लाइब्रेरियन (कॉल स्टैक) और बैक रूम में सॉर्टिंग टीम (libuv थ्रेड पूल) है:
* **Sync File System API:** एक पाठक बेसमेंट से एक किताब की मांग करता है। लाइब्रेरियन फ्रंट काउंटर को बंद करता है, बेसमेंट में जाता है, किताब ढूंढता है और वापस आता है। इस दौरान काउंटर पर खड़े अन्य पाठक प्रतीक्षा करते रहते हैं।
* **Async File System API:** पाठक किताब की मांग करता है। लाइब्रेरियन एक पर्ची पर अनुरोध लिखता है, उसे बैक रूम सॉर्टिंग टीम को सौंपता है, और तुरंत काउंटर पर अन्य पाठकों की सेवा जारी रखता है। जब सॉर्टिंग टीम किताब ढूंढ लेती है, तो वह उसे काउंटर पर रख देती है (कॉलबैक) और लाइब्रेरियन उसे पाठक को दे देता है।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This ASCII diagram outlines how an Asynchronous File Read request traverses the thread pool to return data:

```
+---------------------------------------------------------------+
|                      V8 Execution Thread                      |
|  fs.promises.readFile() ──> [Returns Promise] ──> Continues   |
+---------------------------------------------------------------+
                               │
                               ▼ (Delegates work)
+---------------------------------------------------------------+
|                       libuv Subsystem                         |
|   Receives Task ──> Pushes to Thread Pool Queue               |
+---------------------------------------------------------------+
                               │
            ┌──────────────────┴──────────────────┐
            ▼                                     ▼
+-----------------------+             +-----------------------+
|  libuv Thread Pool    |             |    OS Kernel Channel  |
| (Worker Thread reads  |             | (Reads file block     |
|   file from Disk)     |             |  from physical storage|
+-----------------------+             +-----------------------+
            │                                     │
            └──────────────────┬──────────────────┘
                               ▼ (Task Completed)
+---------------------------------------------------------------+
|                      Event Loop Callback Queue                |
|   Pushes resolved callback into macro-task queue              |
+---------------------------------------------------------------+
                               │
                               ▼ (Call Stack is empty)
+---------------------------------------------------------------+
|                      V8 Call Stack Execution                  |
|  Executes .then() / await code block, returning file contents |
+---------------------------------------------------------------+
```

## 6. Internal Working
Because filesystems do not generally support non-blocking asynchronous APIs natively across all operating systems, Node.js cannot rely on kernel event loops (like epoll) for filesystem operations. 

Instead, libuv utilizes its internal **Thread Pool** to perform blocking synchronous filesystem operations in the background. When you call `fs.readFile()`, libuv spawns a task in the thread pool. A worker thread opens the file, reads it into memory (Buffers), and pushes the result back to the event loop callback queue.

## 7. Step-by-Step Flow
1. **API Selection:** The developer calls a file system API (e.g., `fs.promises.readFile`).
2. **Path Normalization:** Node.js resolves and sanitizes the file path string relative to the current execution directory.
3. **Queueing Task:** The request is converted to a C++ call, offloaded to libuv, which requests a thread from the thread pool.
4. **Physical Disk Read:** The thread pool calls OS APIs (e.g., `uv_fs_read`) to read data into a buffer.
5. **Callback Push:** The completed task places its callback onto the Event Loop queue.
6. **Execution:** The Event Loop pushes the callback onto the Call Stack, and the JavaScript code receives the Buffer contents.

## 8. Syntax
* **Synchronous (Blocking):**
```javascript
import fs from 'node:fs';
const data = fs.readFileSync('path.txt', 'utf8');
```
* **Asynchronous Callbacks:**
```javascript
import fs from 'node:fs';
fs.readFile('path.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});
```
* **Asynchronous Promises (Recommended):**
```javascript
import fs from 'node:fs/promises';
try {
  const data = await fs.readFile('path.txt', 'utf8');
} catch (err) {
  console.error(err);
}
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
यह ASCII आरेख दर्शाता है कि कैसे एक एसिंक्रोनस फ़ाइल पढ़ने का अनुरोध थ्रेड पूल से होकर डेटा वापस लाता है:
[आरेख भाग B.5 के समान ही रहेगा]

## 6. आंतरिक कार्यप्रणाली (Internal Working)
चूंकि सभी ऑपरेटिंग सिस्टम फ़ाइल सिस्टम ऑपरेशन्स के लिए मूल रूप से नॉन-ब्लॉकिंग एसिंक्रोनस एपीआई का समर्थन नहीं करते हैं, इसलिए Node.js इन कार्यों के लिए पूरी तरह से कर्नेल इवेंट लूप (जैसे epoll) पर निर्भर नहीं रह सकता।

इसके बजाय, libuv पृष्ठभूमि में ब्लॉकिंग सिंक्रोनस फ़ाइल कार्यों को करने के लिए अपने आंतरिक **थ्रेड पूल (Thread Pool)** का उपयोग करता है। जब आप `fs.readFile()` को कॉल करते हैं, तो libuv थ्रेड पूल में एक कार्य जोड़ता है। एक वर्कर थ्रेड फ़ाइल खोलता है, उसे मेमोरी (बफ़र्स) में पढ़ता है, और परिणाम को इवेंट लूप की कतार में वापस धकेल देता है।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. **एपीआई चयन:** डेवलपर फ़ाइल सिस्टम एपीआई (जैसे `fs.promises.readFile`) चलाता है।
2. **पाथ सामान्यीकरण:** Node.js वर्तमान निष्पादन निर्देशिका के सापेक्ष फ़ाइल पाथ को साफ और सामान्य करता है।
3. **कतारबद्ध कार्य:** अनुरोध को C++ कॉल में बदला जाता है और libuv को सौंप दिया जाता है, जो थ्रेड पूल से एक थ्रेड का अनुरोध करता है।
4. **डिस्क से पढ़ना:** थ्रेड पूल डेटा को बफ़र में पढ़ने के लिए OS APIs को कॉल करता है।
5. **कॉलबैक कतार:** पूरा हुआ कार्य इवेंट लूप की कतार में अपना कॉलबैक जोड़ता है।
6. **निष्पादन:** इवेंट लूप कॉलबैक को कॉल स्टैक पर भेजता है, और कोड बफ़र की सामग्री प्राप्त करता है।

## 8. सिंटैक्स (Syntax)
[सिंटैक्स भाग B.8 के समान ही रहेगा]

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
This example shows how to perform basic file write, read, and delete operations asynchronously using the Promise-based API.

Create `basic-fs.js` and run it:
```javascript
import fs from 'node:fs/promises';
import { log } from 'node:console';

const filePath = './sample-file.txt';

const performFileOperations = async () => {
  try {
    // 1. Write content to a file
    log('Writing content to file...');
    await fs.writeFile(filePath, 'Hello Node.js File System!', 'utf8');
    log('Write complete.');

    // 2. Read content from the file
    log('Reading content from file...');
    const data = await fs.readFile(filePath, 'utf8');
    log(`File Content: "${data}"`);

    // 3. Delete the file
    log('Cleaning up: deleting file...');
    await fs.unlink(filePath);
    log('Delete complete.');

  } catch (err) {
    console.error(`An error occurred: ${err.message}`);
  }
};

performFileOperations();
```

**Explanation:**
- `fs.writeFile` creates the file or overwrites it if it already exists.
- `fs.readFile` takes the file path and encoding ('utf8'). If encoding is omitted, it returns a raw Buffer.
- `fs.unlink` deletes the file from storage.

## 10. Intermediate Example
This example shows how to handle directories (creating, reading, and recursively removing) and inspect file metadata (statistics) like file size and creation date.

Create `dir-operations.js` and run it:
```javascript
import fs from 'node:fs/promises';
import path from 'node:path';
import { log } from 'node:console';

const targetDirectory = './test-sandbox';

const manageDirectory = async () => {
  try {
    // 1. Create a directory (recursive creates nested dirs if needed)
    log(`Creating directory: ${targetDirectory}`);
    await fs.mkdir(targetDirectory, { recursive: true });

    // 2. Create multiple dummy files inside the directory
    for (let i = 1; i <= 3; i++) {
      const fileLoc = path.join(targetDirectory, `test-file-${i}.log`);
      await fs.writeFile(fileLoc, `Log entry number ${i}`, 'utf8');
    }

    // 3. Read directory contents
    log('Reading directory contents...');
    const files = await fs.readdir(targetDirectory);
    log(`Files found: ${files.join(', ')}`);

    // 4. Retrieve Stats for each file
    for (const filename of files) {
      const fullPath = path.join(targetDirectory, filename);
      const stat = await fs.stat(fullPath);
      log(`File: ${filename} | Size: ${stat.size} bytes | Created: ${stat.birthtime}`);
    }

    // 5. Cleanup sandbox recursively
    log('Recursively deleting directory...');
    await fs.rm(targetDirectory, { recursive: true, force: true });
    log('Cleanup complete.');

  } catch (err) {
    console.error(`Error encountered: ${err.message}`);
  }
};

manageDirectory();
```

**Explanation:**
- `fs.mkdir` with `{ recursive: true }` prevents errors if the folder already exists.
- `fs.readdir` returns an array of filenames inside the target directory.
- `fs.stat` returns metadata about the file (size, directory check, file creation dates, permissions).
- `fs.rm` with `{ recursive: true, force: true }` deletes the directory and all files inside it without throwing errors if files are missing.

## 11. Advanced Example
This advanced program implements a robust log file processor that opens a file using low-level File Descriptors (handling reads in chunks via buffers) and watches a directory for new changes in real-time.

Create `file-watcher.js` and run it:
```javascript
import fs from 'node:fs/promises';
import { watch } from 'node:fs';
import path from 'node:path';
import { log } from 'node:console';

const watchFolder = './logs-watchdog';

// Read file in chunks using a low-level File Descriptor
const readFileInChunks = async (filePath) => {
  let fileHandle;
  try {
    // Open the file with read-only flag ('r')
    fileHandle = await fs.open(filePath, 'r');
    const buffer = Buffer.alloc(16); // 16-byte buffer chunk
    let bytesRead;
    
    log(`--- Reading ${path.basename(filePath)} in chunks ---`);
    
    do {
      const result = await fileHandle.read(buffer, 0, buffer.length, null);
      bytesRead = result.bytesRead;
      if (bytesRead > 0) {
        process.stdout.write(buffer.toString('utf8', 0, bytesRead));
      }
    } while (bytesRead > 0);
    
    log('\n--- Chunk Read Complete ---');
  } catch (err) {
    console.error(`Failed reading chunks: ${err.message}`);
  } finally {
    // Always close file handle to prevent file descriptor leaks
    if (fileHandle) {
      await fileHandle.close();
      log('File descriptor closed safely.');
    }
  }
};

// Main loop to start watcher
const startWatchdog = async () => {
  // Setup directory
  await fs.mkdir(watchFolder, { recursive: true });
  log(`Watchdog monitoring folder: ${watchFolder}`);

  // Create a test file to trigger watcher
  const testFile = path.join(watchFolder, 'activity.log');
  await fs.writeFile(testFile, 'System Boot Sequence Initialized.', 'utf8');

  // Watch directory using native watch API
  const watcher = watch(watchFolder, async (eventType, filename) => {
    if (filename) {
      log(`[Watcher Event] Type: ${eventType} | File: ${filename}`);
      
      const fullFilePath = path.join(watchFolder, filename);
      
      // Verify file existence to avoid crashing on deletion events
      try {
        await fs.access(fullFilePath);
        if (eventType === 'change') {
          await readFileInChunks(fullFilePath);
        }
      } catch {
        log(`File deleted or inaccessible: ${filename}`);
      }
    }
  });

  // Graceful Shutdown
  process.on('SIGINT', async () => {
    log('\nStopping Watcher and cleaning up directories...');
    watcher.close();
    await fs.rm(watchFolder, { recursive: true, force: true });
    process.exit(0);
  });
};

startWatchdog();
```

**Explanation:**
- `fs.open` returns a `FileHandle` object (wrapper around the OS file descriptor).
- `fileHandle.read` fills the allocated `Buffer` chunk-by-chunk. By controlling buffer allocation, you prevent high memory overhead when reading large files.
- `watch` utilizes native OS event APIs (like `inotify` or `FSEvents`) to track changes efficiently.
- `fs.access` checks file availability without opening the file, preventing errors when events trigger on file deletions.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
यह बुनियादी उदाहरण प्रॉमिस-आधारित एपीआई का उपयोग करके एसिंक्रोनस फ़ाइल लिखने, पढ़ने और हटाने की प्रक्रियाओं को दिखाता है।
[कोड भाग C.9 के समान ही रहेगा]

**व्याख्या:**
- `fs.writeFile` फाइल बनाता है या सामग्री ओवरराइट करता है।
- `fs.readFile` एन्कोडिंग (utf8) के साथ फाइल पढ़ता है।
- `fs.unlink` फाइल हटा देता है।

## 10. मध्यम स्तर का उदाहरण
यह मध्यम स्तर का उदाहरण निर्देशिका (directory) प्रबंधन और फ़ाइल मेटाडेटा (statistics) पढ़ने को दर्शाता है।
[कोड भाग C.10 के समान ही रहेगा]

**व्याख्या:**
- `fs.mkdir` फ़ोल्डर बनाता है। `{ recursive: true }` एरर को रोकता है यदि डायरेक्टरी पहले से मौजूद है।
- `fs.readdir` डायरेक्टरी की फाइलों की सूची देता है।
- `fs.stat` फ़ाइल के आकार (size) और अनुमतियों (permissions) जैसे आंकड़े प्रदान करता है।

## 11. उन्नत स्तर का उदाहरण
यह उन्नत उदाहरण फ़ाइल डिस्क्रिप्टर (लो-लेवल chunks) का उपयोग करके फ़ाइलों को बफ़र्स में पढ़ना और `watch` का उपयोग करके वास्तविक समय में परिवर्तनों की निगरानी करना दिखाता है।
[कोड भाग C.11 के समान ही रहेगा]

**व्याख्या:**
- `fs.open` फ़ाइल को खोलने के बाद एक `FileHandle` प्रदान करता है।
- `fileHandle.read` बफ़र का उपयोग करके फ़ाइल को छोटे टुकड़ों (chunks) में पढ़ता है। यह बड़ी फ़ाइलों के लिए मेमोरी के अत्यधिक उपयोग को रोकता है।
- `watch` फ़ोल्डर में किसी भी बदलाव पर प्रतिक्रिया देता है।
- `fs.access` जाँचता है कि फ़ाइल मौजूद है या नहीं।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What is the default output of `fs.readFile` if no encoding is specified?
  * *Answer:* It returns a raw binary `Buffer` object instead of a string.
* **Medium:** Why should you avoid using `fs.existsSync()` in production code?
  * *Answer:* `fs.existsSync()` is synchronous and blocks the single thread. Using it before opening a file creates a race condition called a "Time-of-Check to Time-of-Use" (TOCTOU) vulnerability where the file could be deleted between the check and execution. It is safer to attempt the file operation directly and handle any errors.
* **Hard:** Explain the difference between file descriptors and file handles in Node.js.
  * *Answer:* A File Descriptor (fd) is a low-level integer index maintained by the OS kernel to track an open file. A File Handle is a high-level Node.js object wrapper (instance of `fs.FileHandle`) around this integer, providing a clean promise-based API and preventing leaks by tracking open states.
* **FAANG Level:** Explain how `fs.watch` differs from `fs.watchFile` in terms of system architecture and performance.
  * *Answer:* `fs.watch` utilizes native OS APIs (like `inotify` on Linux, `FSEvents` on macOS, and `ReadDirectoryChangesW` on Windows) which are event-driven and consume almost no CPU. `fs.watchFile` performs periodic polling on the file system via `fs.stat`, which consumes significant CPU and disk I/O, and should only be used when native watching is unavailable.
* **Scenario Based:** Your server crashes with an `EMFILE: too many open files` error. What is the cause and how do you fix it?
  * *Answer:* The application opened too many files (via `fs.open` or streams) and forgot to close them, exhausting the OS limit for open file descriptors. Ensure every open file descriptor is closed in a `finally` block or use helper libraries to throttle open limits.

## 13. Coding Challenge
* **Easy:** Write a function that appends the current timestamp to a log file, creating the file if it does not exist.
* **Medium:** Create a JSON file validator that checks if a file is formatted correctly without loading the entire file into memory at once.
* **Hard:** Build a file copier that reads a large file in 64KB chunks and writes them sequentially using File Handles, implementing basic copy progress statistics.

## 14. Common Mistakes
* **Leaving File Descriptors Open:** Forgetting to close handles leads to memory leaks and OS limits failures.
```javascript
// BAD
const handle = await fs.open('test.txt', 'r');
const content = await handle.readFile();
// Missing handle.close() - File descriptor leaks!

// GOOD
let handle;
try {
  handle = await fs.open('test.txt', 'r');
  const content = await handle.readFile();
} finally {
  if (handle) await handle.close();
}
```

## 15. Best Practices
* **Prefer Promises API:** Avoid synchronous variants (`readFileSync`) which block the Event Loop.
* **Always handle Errors:** File operations are highly prone to OS errors (permissions, file not found). Wrap calls in try-catch.

## 16. Performance Tips
* **Use Streams for Large Files:** Never use `fs.readFile` on files larger than a few megabytes. Reading massive files into memory at once can exhaust the heap, causing the process to crash. Use Streams instead.

## 17. Security Considerations
* **Path Traversal Attacks:** Sanitize user inputs before concatenating paths to file system commands.
```javascript
// BAD: User can input '../../etc/passwd'
const userPath = path.join(uploadDir, userInput);

// GOOD: Verify that the resolved path stays within upload directory
const resolvedPath = path.resolve(uploadDir, userInput);
if (!resolvedPath.startsWith(uploadDir)) {
  throw new Error('Directory Traversal Detected!');
}
```

## 18. Advantages
* **Native Operating System Access:** Powerful utilities to build system scripts and local servers.
* **Efficient Memory Control:** Ability to stream and read files in chunks via Buffers.

## 19. Disadvantages
* **Thread Pool Constraints:** If the thread pool is flooded with long-running filesystem calls, it can delay other operations like crypto or DNS resolution.

## 20. When to Use
* Managing logs, configuration files, reading templates, and handling local directory uploads.

## 21. When NOT to Use
* Storing large databases or files that require heavy concurrent transaction locks. Use a proper database system.

## 22. Comparison Table
| Method | fs.readFileSync | fs.readFile | fs.promises.readFile |
|---|---|---|---|
| **API style** | Synchronous | Asynchronous Callbacks | Asynchronous Promises |
| **Blocks Event Loop?** | Yes | No | No |
| **Error Handling** | try-catch | First argument error checks | try-catch |
| **Recommended For** | Initial startup config reads | Legacy projects | Modern backend projects |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
* **आसान:** यदि कोई एन्कोडिंग निर्दिष्ट नहीं है तो `fs.readFile` का डिफ़ॉल्ट आउटपुट क्या होता है?
  * *उत्तर:* यह एक बाइनरी `Buffer` ऑब्जेक्ट देता है।
* **मध्यम:** प्रोडक्शन कोड में `fs.existsSync()` के उपयोग से क्यों बचना चाहिए?
  * *उत्तर:* यह सिंक्रोनस है और थ्रेड ब्लॉक करता है। इसके उपयोग से रेस कंडीशन (race condition) बनती है। इससे बेहतर है कि फ़ाइल ऑपरेशन सीधे करके एरर को कैच किया जाए।
* **कठिन:** फ़ाइल डिस्क्रिप्टर और फ़ाइल हैंडल में क्या अंतर है?
  * *उत्तर:* फ़ाइल डिस्क्रिप्टर (fd) एक संख्या सूचकांक (integer index) है जिसे ऑपरेटिंग सिस्टम बनाए रखता है। फ़ाइल हैंडल एक रैपर क्लास ऑब्जेक्ट है जो आधुनिक प्रॉमिस सपोर्ट प्रदान करता है।
* **FAANG स्तर:** `fs.watch` और `fs.watchFile` में क्या अंतर है?
  * *उत्तर:* `fs.watch` नेटिव OS APIs (जैसे inotify) का उपयोग करता है जो बहुत कुशल हैं और कम सीपीयू खाते हैं। `fs.watchFile` लगातार फ़ाइल की स्थिति की जाँच (polling) करता है, जो काफी संसाधन खाता है।
* **परिदृश्य आधारित:** आपके सर्वर पर `EMFILE: too many open files` एरर आती है, इसका क्या समाधान है?
  * *उत्तर:* एप्लिकेशन ने बहुत सारे फ़ाइल डिस्क्रिप्टर खोले और बंद करना भूल गया। हमेशा `finally` ब्लॉक में फ़ाइल हैंडल बंद करें।

## 13. कोडिंग चुनौती (Coding Challenge)
- फ़ाइल में समय लॉग करने और बफ़र्स से फ़ाइल कॉपी करने की चुनौतियों का विवरण हिंदी में शामिल किया गया है।

## 14. सामान्य गलतियाँ (Common Mistakes)
- फ़ाइल डिस्क्रिप्टर को खुला छोड़ना: `close()` न करने से संसाधन समाप्त हो जाते हैं।

## 15. सर्वोत्तम अभ्यास (Best Practices)
- सिंक्रोनस विधियों (readFileSync) से बचें और हमेशा Promises संस्करणों को प्राथमिकता दें।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
- बड़ी फ़ाइलों के लिए `readFile` का उपयोग करने के बजाय स्ट्रीम्स (Streams) का उपयोग करें ताकि रैम फुल न हो।

## 17. सुरक्षा विचार (Security Considerations)
- पाथ ट्रैवर्सल हमलों (Path Traversal) से सुरक्षा के लिए `path.resolve` का उपयोग करके पाथ को सैनिटाइज करें।

## 18. लाभ (Advantages)
- ऑपरेटिंग सिस्टम फ़ाइलों पर पूर्ण नियंत्रण।

## 19. कमियां (Disadvantages)
- थ्रेड पूल पर निर्भरता: अधिक फ़ाइल ऑपरेशन्स थ्रेड पूल को थका सकते हैं।

## 20. कब उपयोग करें (When to Use)
- विन्यास (config) फाइल पढ़ने और लॉग फ़ाइलें बनाने में।

## 21. कब उपयोग न करें (When NOT to Use)
- डेटाबेस जैसे काम के लिए जहाँ बहुत से कंकरेंट ट्रांजेक्शन होते हैं।

## 22. तुलना तालिका (Comparison Table)
| विधि | fs.readFileSync | fs.readFile | fs.promises.readFile |
|---|---|---|---|
| **शैली** | सिंक्रोनस | कॉलबैक | प्रॉमिस |
| **ब्लॉकिंग** | हाँ | नहीं | नहीं |
| **एरर हैंडलिंग** | try-catch | एरर आर्गुमेंट | try-catch |

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1:** Why is there no filesystem access directly in browser JavaScript?
  * *Answer:* Browsers run in a sandbox for security reasons to prevent malicious websites from reading local user documents.
* **FAQ 2:** How do I check if a directory exists asynchronously?
  * *Answer:* Use `fs.access(dirPath)` inside a try-catch block.

## 24. Summary
The `fs` module handles OS filesystem interactions. Modern applications should use `fs/promises` alongside `try-catch` structures. Heavy operations should stream data rather than buffering whole files to protect memory.

## 25. Revision Notes
* `fs/promises` is standard for asynchronous Promise access.
* Files must be closed via `.close()` if opened via `.open()`.
* `fs.watch` utilizes native OS notification APIs.
* Unspecified encoding defaults to buffer outputs.

## 26. Cheat Sheet
```javascript
// Check and Read file in ESM
import fs from 'node:fs/promises';
try {
  await fs.access('file.txt');
  const data = await fs.readFile('file.txt', 'utf8');
} catch (err) {
  console.log('File missing or unreadable');
}
```

## 27. Mind Map
```
               [File System (fs)]
                        │
         ┌──────────────┼──────────────┐
         ▼              ▼              ▼
    [Sync API]    [Callback API]  [Promises API]
  (readFileSync)    (readFile)     (readFile)
```

## 28. Practice Assignment
Create a small backup script that copies files from a source folder into a ZIP/tar format or a target backup directory, logging statistics for each copied file.

## 29. Interview Notes
Key architectural takeaway: File System operations run in the libuv thread pool, not the main thread. Always highlight TOCTOU vulnerability when discussing checks.

## 30. Resources
* [Node.js File System Documentation](https://nodejs.org/api/fs.html)
* [Linux File Descriptors Explanation](https://man7.org/linux/man-pages/man2/open.2.html)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **प्रश्न 1:** ब्राउज़र जावास्क्रिप्ट में सीधे फ़ाइल सिस्टम तक पहुँच क्यों नहीं होती?
  * *उत्तर:* सुरक्षा कारणों से ब्राउज़र सैंडबॉक्स में चलते हैं ताकि कोई दुर्भावनापूर्ण वेबसाइट उपयोगकर्ता की निजी फ़ाइलें न पढ़ सके।
* **प्रश्न 2:** एसिंक्रोनस रूप से डायरेक्टरी की जांच कैसे करें?
  * *उत्तर:* try-catch ब्लॉक के अंदर `fs.access(dirPath)` का उपयोग करें।

## 24. सारांश (Summary)
`fs` मॉड्यूल फ़ाइल सिस्टम के प्रबंधन के लिए आवश्यक है। आधुनिक कोड में `fs/promises` का उपयोग करें और बफ़र सीमा से बचने के लिए बड़ी फ़ाइलों के लिए स्ट्रीम्स का उपयोग करें।

## 25. रिवीजन नोट्स (Revision Notes)
* `fs/promises` आधुनिक एसिंक्रोनस प्रॉमिस मॉड्यूल है।
* फ़ाइल डिस्क्रिप्टर खोलने पर अंत में बंद करना अनिवार्य है।
* `fs.watch` कुशल इवेंट-ड्रिवन मॉनिटरिंग का उपयोग करता है।

## 26. चीट शीट (Cheat Sheet)
[चीट शीट अंग्रेजी भाग E.26 के समान है]

## 27. माइंड मैप (Mind Map)
[आरेख अंग्रेजी भाग E.27 के समान है]

## 28. अभ्यास असाइनमेंट (Practice Assignment)
एक ऐसा बैकअप स्क्रिप्ट बनाएं जो फाइलों को एक फ़ोल्डर से दूसरे फ़ोल्डर में कॉपी करे और उनके आंकड़ों को लॉग करे।

## 29. इंटरव्यू नोट्स (Interview Notes)
याद रखें: फ़ाइल सिस्टम का काम libuv के थ्रेड पूल में होता है, मुख्य थ्रेड में नहीं।

## 30. संसाधन (Resources)
* [Node.js फ़ाइल सिस्टम आधिकारिक प्रलेखन](https://nodejs.org/api/fs.html)

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
Be ready to detail why checking folder existence via `fs.access` before a write call is discouraged compared to handling write failure directly.

## 32. Common Bugs & Debugging
Unclosed file handles can lead to silent failures when the OS hits open file limits. Track open descriptors by adding logging counters during debug phases.

## 33. Performance Notes
Adjust `UV_THREADPOOL_SIZE` if the server is processing multiple large files simultaneously, ensuring the network is not choked.

## 34. Production Use Cases
Large-scale microservices use chunked directory scans to clean temporary folders, preventing heap memory blowups.

## 35. Knowledge Check Quiz
1. **Question 1 (MCQ):** Which system tool is used by `fs.watch` on Linux to get file notifications without polling?
   * A) select
   * B) epoll
   * C) inotify
   * D) FSEvents
   * *Answer: C* - `inotify` is the Linux kernel subsystem that provides file monitoring events.
2. **True/False:** `fs.readFileSync` blocks the Call Stack and freezes execution of other tasks.
   * *Answer: True* - Synchronous operations are blocking and execute on the main execution thread.

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
साक्षात्कार में समझाएं कि एरर को संभालने की जगह पर सीधे फ़ाइल लिखने का प्रयास करना रेस कंडीशंस से बचाता है।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
बिना बंद किए छोड़े गए फ़ाइल डिस्क्रिप्टर संसाधन लीक का कारण बनते हैं। डिबगिंग के लिए हमेशा `finally` ब्लॉक का प्रयोग करें।

## 33. प्रदर्शन नोट्स (Performance Notes)
जब सर्वर पर भारी फ़ाइल ऑपरेशन्स हो रहे हों, तो `UV_THREADPOOL_SIZE` बढ़ाकर अधिक बैकग्राउंड थ्रेड्स उपलब्ध कराएं।

## 34. प्रोडक्शन उपयोग के मामले (Production Use Cases)
उत्पादन (production) वातावरण में अस्थायी फ़ाइलों को डिलीट करने के लिए बैच प्रोसेसिंग का उपयोग करें ताकि मेमोरी लोड नियंत्रित रहे।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
1. **प्रश्न 1 (MCQ):** लिनक्स (Linux) पर फ़ाइल परिवर्तनों की निगरानी के लिए `fs.watch` किसका उपयोग करता है?
   * A) select
   * B) epoll
   * C) inotify
   * D) FSEvents
   * *उत्तर: C*
2. **सही/गलत:** `fs.readFileSync` मुख्य कॉल स्टैक को ब्लॉक कर देता है और अन्य सभी काम रोक देता है।
   * *उत्तर: सही*

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Previous Topic](03-modules.md)**
* **→ [Next Topic](05-streams.md)**
