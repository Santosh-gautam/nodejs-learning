# Topic 05: Streams | विषय 05: स्ट्रीम्स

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
| **Topic Number** | 05 |
| **Difficulty** | 🟠 Advanced |
| **Prerequisites** | Topic 04, Event Handling |
| **Required Knowledge**| Callbacks, File I/O, Buffer concept |
| **Estimated Reading Time** | 30 Minutes |
| **Estimated Practice Time**| 60 Minutes |
| **Total Completion Time**  | 1 Hour 30 Minutes |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `Streams`, `Readable`, `Writable`, `Duplex`, `Transform`, `pipeline`, `Backpressure`, `highWaterMark` |
| **Aliases** | `Node Streams`, `Stream Processing`, `Data Pipelines` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Understand the core architecture of the 4 native stream types: Readable, Writable, Duplex, and Transform.
* **Objective 2:** Solve data flow speed mismatches using Backpressure management and `highWaterMark` tuning.
* **Objective 3:** Implement memory-safe file copiers, live compressors, and transform pipelines using `stream.pipeline`.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Piping data streams efficiently without leaking memory.
* Managing stream congestion using drain events and backpressure techniques.
* Implementing custom transformation filters (e.g. encryption or compression) during transit.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[Topic 04: File System](04-file-system.md)` ➔ **Current Topic: Streams** ➔ `[Topic 06: Buffers](06-buffers.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**Node.js Streams API**

## 2. Introduction
Streams are unix-inspired, developer-friendly mechanisms in Node.js for handling streaming data. Instead of loading an entire file, video, or database response into physical RAM, streams process data chunk-by-chunk.

There are four primary stream types in Node.js:
1. **Readable:** Streams from which data can be consumed (e.g., `fs.createReadStream`).
2. **Writable:** Streams to which data can be written (e.g., `fs.createWriteStream`).
3. **Duplex:** Streams that are both Readable and Writable (e.g., a TCP socket).
4. **Transform:** A special Duplex stream that modifies or transforms data as it is read and written (e.g., `zlib.createGzip` to compress files).

## 3. Why this Topic Exists
If a Node.js server attempts to read a 2GB file using `fs.readFile`, V8 will try to allocate 2GB of memory. If multiple users download this file concurrently, the server will quickly run out of memory and crash.

Streams solve this by reading and writing files in small blocks (usually 16KB or 64KB chunks). This keeps memory usage low and constant (e.g., 20MB) regardless of file size. Streams also improve "time-to-first-byte" because they allow the server to start sending data chunks to the client before the complete file has been read from the disk.

## 4. Real World Example
Imagine watering a garden using bucket brigades versus a hosepipe:
* **Buffer (Bucket Brigade):** You want to fill a swimming pool. You hire people to wait until a massive bucket is completely full of water from a source, carry it to the pool, and dump it all at once. If the bucket is too big, the carriers drop it (out of memory crash).
* **Stream (Hosepipe):** You connect a hosepipe from the water source directly to the pool. Water flows continuously in a thin stream. You do not need to store the entire volume of water at any single point in transit.

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**Node.js स्ट्रीम्स API**

## 2. परिचय
स्ट्रीम्स (Streams) Node.js में प्रवाहित होने वाले डेटा (streaming data) को प्रबंधित करने के लिए शक्तिशाली तंत्र हैं। किसी बड़ी फ़ाइल, वीडियो या डेटाबेस प्रतिक्रिया को रैम (RAM) में लोड करने के बजाय, स्ट्रीम्स डेटा को छोटे-छोटे टुकड़ों (chunks) में प्रोसेस करते हैं।

Node.js में मुख्य रूप से चार प्रकार के स्ट्रीम होते हैं:
1. **Readable (पठनीय):** वे स्ट्रीम जिनसे डेटा प्राप्त किया जाता है (जैसे `fs.createReadStream`)।
2. **Writable (लेखन योग्य):** वे स्ट्रीम जिन पर डेटा लिखा जाता है (जैसे `fs.createWriteStream`)।
3. **Duplex (दोहरा):** वे स्ट्रीम जो पठनीय और लेखन योग्य दोनों होते हैं (जैसे TCP सॉकेट)।
4. **Transform (परिवर्तन):** विशेष डुप्लेक्स स्ट्रीम जो डेटा को पढ़ते और लिखते समय बदल देते हैं (जैसे zlib कंप्रेशन)।

## 3. यह विषय क्यों मौजूद है
यदि कोई Node.js सर्वर `fs.readFile` का उपयोग करके 2GB की फ़ाइल को पढ़ने का प्रयास करता है, तो V8 पूरी फ़ाइल को रैम में लोड करने की कोशिश करेगा। यदि कई उपयोगकर्ता एक साथ इसे डाउनलोड करेंगे, तो सर्वर की रैम खत्म हो जाएगी और वह तुरंत क्रैश हो जाएगा।

स्ट्रीम्स इस समस्या को डेटा को छोटे-छोटे ब्लॉक (आमतौर पर 16KB या 64KB) में प्रोसेस करके हल करते हैं। इससे फ़ाइल के आकार से कोई फर्क नहीं पड़ता और रैम का उपयोग हमेशा न्यूनतम बना रहता है। यह डेटा को तुरंत भेजने (streaming) में भी मदद करता है।

## 4. वास्तविक जीवन का उदाहरण
बाल्टी ब्रिगेड बनाम पानी के पाइप का उदाहरण:
* **बफ़र (बाल्टी ब्रिगेड):** आप एक स्विमिंग पूल भरना चाहते हैं। आप बड़ी बाल्टी में पानी भरते हैं, उसे ले जाते हैं और पूल में उड़ेल देते हैं। यदि बाल्टी बहुत भारी हो जाती है, तो उसे उठाया नहीं जा सकता (मेमोरी क्रैश)।
* **स्ट्रीम (पानी का पाइप):** आप सीधे स्रोत से पाइप कनेक्ट कर देते हैं। पानी लगातार प्रवाहित होता रहता है। आपको पूरे पूल के पानी को एक साथ कहीं भी स्टोर करने की आवश्यकता नहीं होती।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This ASCII diagram displays data flow through a pipeline, highlighting the mechanism of Backpressure:

```
+--------------------+
|  READABLE SOURCE   |  (e.g., fs.createReadStream)
+--------------------+
          │
          │  Data flow (Chunks)
          ▼
+--------------------+
|   BUFFER BUFFER    |  [ === Chunk 1 === ] [ === Chunk 2 === ] [ === Chunk 3 === ]
|  (highWaterMark)   |  (Limits maximum memory consumption in transit)
+--------------------+
          │
          ├───────────────── Writable queue filled?
          │                  (If size > highWaterMark, returns false)
          ▼
+--------------------+
|  WRITABLE DEST     |  (e.g., TCP socket or fs.createWriteStream)
+--------------------+
          │
          ▼  [Backpressure Triggered: Pause Readable Stream]
          │  [When Writable empties, emits 'drain' event ──> Resume Readable]
```

## 6. Internal Working
When data is read, it is placed in the internal buffer of the Readable stream. The size of this buffer is limited by the **`highWaterMark`** configuration (default is 16KB for normal streams, 64KB for file streams).

If the Writable stream processes data slower than the Readable stream generates it, the Writable stream's internal buffer fills up. When it exceeds `highWaterMark`, `writable.write()` returns `false`. This condition is called **Backpressure**. The pipeline manager handles backpressure by pausing the Readable stream until the Writable stream drains its buffer and emits a `drain` event, signaling it can receive more data.

## 7. Step-by-Step Flow
1. **Initialize Source:** The Readable stream begins reading data blocks from the filesystem or network.
2. **Buffer Fill:** Data blocks are buffered up to the `highWaterMark` threshold.
3. **Data Transit:** Chunks are written to the Writable stream using `write()`.
4. **Congestion Check:** If the destination writes slowly, the buffer limit is reached, triggering backpressure.
5. **Flow Paused:** The system pauses the Readable source to prevent memory allocation spikes.
6. **Drain Event:** Once the destination clears its buffer, it emits a `drain` event.
7. **Flow Resumes:** The source resumes reading until the stream terminates (`end` event) and closes resources.

## 8. Syntax
* **Readable events:**
```javascript
readable.on('data', (chunk) => { /* Process chunk */ });
readable.on('end', () => { console.log('Read complete'); });
```
* **Writable events:**
```javascript
const canWrite = writable.write(chunk);
if (!canWrite) {
  // Wait for 'drain' event before writing more
}
```
* **Modern Pipeline API:**
```javascript
import { pipeline } from 'node:stream/promises';
await pipeline(readableStream, transformStream, writableStream);
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
यह ASCII आरेख बैकप्रेशर (Backpressure) के तंत्र को हाइलाइट करते हुए एक पाइपलाइन के माध्यम से डेटा प्रवाह को दर्शाता है:
[आरेख भाग B.5 के समान ही रहेगा]

## 6. आंतरिक कार्यप्रणाली (Internal Working)
जब डेटा पढ़ा जाता है, तो उसे रीडेबल स्ट्रीम के आंतरिक बफ़र में रखा जाता है। इस बफ़र का आकार **`highWaterMark`** द्वारा नियंत्रित होता है (फाइल स्ट्रीम के लिए डिफ़ॉल्ट 64KB)।

यदि राइटेबल (Writable) स्ट्रीम डेटा को रीडेबल (Readable) स्ट्रीम की तुलना में धीमी गति से प्रोसेस करता है, तो राइटेबल स्ट्रीम का बफ़र भरने लगता है। जब यह `highWaterMark` सीमा पार कर जाता है, तो `writable.write()` फ़ंक्शन `false` रिटर्न करता है। इस स्थिति को **बैकप्रेशर (Backpressure)** कहा जाता है। पाइपलाइन रीडेबल स्ट्रीम को रोक देती है जब तक कि राइटेबल स्ट्रीम अपना बफ़र खाली करके `drain` इवेंट उत्सर्जित न कर दे।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. **प्रारंभ:** रीडेबल स्ट्रीम फ़ाइल या नेटवर्क से डेटा पढ़ना शुरू करता है।
2. **बफ़र भरना:** डेटा ब्लॉक `highWaterMark` सीमा तक बफ़र किए जाते हैं।
3. **पारगमन (Transit):** चंक्स को `write()` के माध्यम से राइटेबल स्ट्रीम में भेजा जाता है।
4. **कंजेशन जाँच:** यदि गंतव्य (destination) धीमा है, तो बैकप्रेशर ट्रिगर होता है।
5. **प्रवाह रोकना:** रीडेबल सोर्स को अस्थायी रूप से रोक (pause) दिया जाता है।
6. **ड्रेन इवेंट:** बफ़र खाली होने पर गंतव्य `drain` इवेंट उत्सर्जित करता है।
7. **प्रवाह शुरू:** सोर्स फिर से काम शुरू करता है जब तक कि `end` इवेंट न आ जाए।

## 8. सिंटैक्स (Syntax)
[सिंटैक्स भाग B.8 के समान ही रहेगा]

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
This basic example demonstrates reading a file chunk-by-chunk using a Readable Stream and printing the chunk stats to the console.

Create `read-chunks.js` and run it:
```javascript
import fs from 'node:fs';
import { log } from 'node:console';

// Create a large file for testing first
const setupTestFile = () => {
  const file = fs.createWriteStream('./source-large.txt');
  for (let i = 0; i < 50000; i++) {
    file.write(`Line entry number ${i} inside our stream test application.\n`);
  }
  file.end();
};

const runReader = () => {
  setupTestFile();

  // Create readable stream with custom highWaterMark (16KB)
  const reader = fs.createReadStream('./source-large.txt', {
    encoding: 'utf8',
    highWaterMark: 16 * 1024 // 16KB chunks
  });

  let chunkCount = 0;

  reader.on('data', (chunk) => {
    chunkCount++;
    log(`[Chunk Received #${chunkCount}] Size: ${chunk.length} characters`);
  });

  reader.on('end', () => {
    log('Finished reading file contents.');
    // Cleanup
    fs.unlinkSync('./source-large.txt');
  });

  reader.on('error', (err) => {
    console.error(`Read failed: ${err.message}`);
  });
};

runReader();
```

**Explanation:**
- `fs.createReadStream` returns a readable stream.
- The `data` event is emitted whenever a chunk of the specified `highWaterMark` size becomes available.
- This processes large files in smaller memory chunks instead of loading the entire file into V8.

## 10. Intermediate Example
This intermediate example handles manual backpressure. It writes large datasets to a writable stream while listening to returned buffer states and pausing the write loop to avoid memory build-ups.

Create `backpressure-writer.js` and run it:
```javascript
import fs from 'node:fs';
import { log } from 'node:console';

const writeManyLines = (writeStream, dataCount, encoding, callback) => {
  let i = dataCount;
  
  const write = () => {
    let ok = true;
    
    // Write loop
    while (i > 0 && ok) {
      i--;
      const data = `Log record details for index ${i}\n`;
      
      if (i === 0) {
        // Last write triggers callback
        writeStream.write(data, encoding, callback);
      } else {
        // write returns false if buffer size is larger than highWaterMark
        ok = writeStream.write(data, encoding);
        if (!ok) {
          log(`Backpressure triggered at index ${i}. Pausing execution...`);
        }
      }
    }
    
    if (i > 0) {
      // Stopped writing because of backpressure. Resume when drained.
      writeStream.once('drain', () => {
        log('--- Writable stream drained! Resuming write loop ---');
        write();
      });
    }
  };

  write();
};

const startWriting = () => {
  const writer = fs.createWriteStream('./logs-out.txt', {
    highWaterMark: 1024 // Small highWaterMark to easily trigger backpressure
  });

  writeManyLines(writer, 1000, 'utf-8', () => {
    log('All logs written successfully.');
    writer.end();
    fs.unlinkSync('./logs-out.txt');
  });
};

startWriting();
```

**Explanation:**
- `writer.write()` returns `false` when internal queue sizes exceed the configured `highWaterMark`.
- By pausing the `while` loop and listening to the `drain` event via `once()`, we ensure that the memory allocation stays low and stable.

## 11. Advanced Example
This production-ready program creates a secure data migration pipeline. It streams data from a file, hashes and compresses it on-the-fly using custom Transform streams, and writes the output using `stream.pipeline` for safe resource cleanup.

Create `stream-pipeline.js` and run it:
```javascript
import fs from 'node:fs';
import zlib from 'node:zlib';
import { Transform, pipeline } from 'node:stream';
import { log } from 'node:console';

// 1. Custom Transform Stream to encrypt/mask data (Simple Caesar cipher for demonstration)
class TextEncryptor extends Transform {
  constructor(options) {
    super(options);
  }

  // Override the _transform method
  _transform(chunk, encoding, callback) {
    try {
      const encryptedString = chunk
        .toString('utf8')
        .split('')
        .map(char => String.fromCharCode(char.charCodeAt(0) + 1)) // Shift characters
        .join('');
      
      this.push(Buffer.from(encryptedString, 'utf8'));
      callback(); // Signal chunk processed successfully
    } catch (err) {
      callback(err); // Propagate error
    }
  }
}

// Run Pipeline
const executePipeline = () => {
  // Setup source file
  fs.writeFileSync('./raw-logs.txt', 'CONFIDENTIAL: Server connection database password is secret123');

  const source = fs.createReadStream('./raw-logs.txt');
  const encryptor = new TextEncryptor();
  const compressor = zlib.createGzip(); // Compress data chunk by chunk
  const destination = fs.createWriteStream('./encrypted-logs.txt.gz');

  log('Starting processing pipeline...');

  // Use pipeline instead of pipe to safely handle all errors and close descriptors automatically
  pipeline(source, encryptor, compressor, destination, (err) => {
    if (err) {
      console.error(`Pipeline execution failed: ${err.message}`);
    } else {
      log('Pipeline execution succeeded.');
      log(`Encrypted archive size: ${fs.statSync('./encrypted-logs.txt.gz').size} bytes`);
    }

    // Cleanup files
    fs.unlinkSync('./raw-logs.txt');
    fs.unlinkSync('./encrypted-logs.txt.gz');
  });
};

executePipeline();
```

**Explanation:**
- `TextEncryptor` extends `Transform` and overrides `_transform()`, which processes chunks in-flight before passing them down the pipeline using `this.push()`.
- `zlib.createGzip` is a built-in transform stream that compresses input buffers.
- `pipeline` automatically manages error listeners and closes all underlying file handles if any stage of the pipeline fails. This avoids file descriptor leaks, which are common when using `.pipe()`.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
यह बुनियादी उदाहरण रीडेबल स्ट्रीम (Readable Stream) का उपयोग करके फ़ाइलों को चंक्स में पढ़ने और विवरण लॉग करने को दर्शाता है।
[कोड भाग C.9 के समान ही रहेगा]

**व्याख्या:**
- `fs.createReadStream` डेटा का रीडेबल स्ट्रीम बनाता है।
- `data` इवेंट तब ट्रिगर होता है जब भी `highWaterMark` आकार का डेटा ब्लॉक आ जाता है।
- यह पूरी फ़ाइल को रैम में लोड किए बिना काम करता है।

## 10. मध्यम स्तर का उदाहरण
यह उदाहरण मैन्युअल बैकप्रेशर प्रबंधन को दर्शाता है। यह डेटा को राइट करते समय राइटेबल बफ़र सीमाओं की जांच करता है।
[कोड भाग C.10 के समान ही रहेगा]

**व्याख्या:**
- जब बफ़र कतार `highWaterMark` को पार करती है, तो `write()` फ़ंक्शन `false` देता है।
- `drain` इवेंट मिलने तक लूप को रोककर हम मेमोरी को लीक होने से बचाते हैं।

## 11. उन्नत स्तर का उदाहरण
यह उन्नत उदाहरण कस्टम ट्रांसफ़ॉर्म स्ट्रीम (Transform Stream) और कंप्रेशन (zlib) का उपयोग करके डेटा प्रोसेसिंग पाइपलाइन बनाता है।
[कोड भाग C.11 के समान ही रहेगा]

**व्याख्या:**
- `TextEncryptor` कस्टम क्लास है जो ट्रांसफ़ॉर्म का उपयोग करके डेटा चंक्स को संशोधित करती है।
- `pipeline` फ़ंक्शन का उपयोग सभी स्ट्रीमों को सुरक्षित रूप से जोड़ने के लिए किया जाता है। यदि कोई स्ट्रीम विफल होती है, तो यह सभी फ़ाइल डिस्क्रिप्टरों को सुरक्षित रूप से बंद कर देता है।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What are the four types of streams in Node.js?
  * *Answer:* Readable, Writable, Duplex, and Transform.
* **Medium:** Why should you use `stream.pipeline` instead of `stream.pipe`?
  * *Answer:* `stream.pipe` does not automatically forward errors down the chain, which can leave destination streams open, causing memory and file descriptor leaks. `stream.pipeline` handles error propagation, cleanup, and callback execution when the process completes.
* **Hard:** Explain the concept of backpressure and how it is resolved.
  * *Answer:* Backpressure occurs when data is read faster than the writable stream can process it, filling up internal buffers. It is signaled when `writable.write()` returns `false`. To resolve it, the readable source must be paused (`readable.pause()`) until the writable stream emits the `drain` event, indicating its buffer is empty and it is ready to receive more data.
* **FAANG Level:** How does the V8 garbage collector behave during a streaming pipeline execution compared to standard file reads?
  * *Answer:* In standard reads, large buffers are allocated on the V8 heap, causing garbage collection pauses (stop-the-world latency). During streaming, memory allocations are small and short-lived, allowing V8's Young Generation scavenger garbage collector to recycle memory instantly without performance bottlenecks.
* **Scenario Based:** You built a proxy server using streams, and you notice memory usage continuously increases when a client downloads a large file over a slow network. Why?
  * *Answer:* The read stream from the backend server is faster than the write stream to the client (slow network). Since there is no backpressure check, the incoming data compiles in the proxy's RAM buffer. Implementing a proper `pipeline` or monitoring the backpressure signal will fix the memory growth.

## 13. Coding Challenge
* **Easy:** Write a script that pipes user terminal inputs (`process.stdin`) directly into a local file.
* **Medium:** Create a custom Transform stream that converts lowercase characters to uppercase.
* **Hard:** Build a video streaming endpoint in a Node.js HTTP server that reads a file and uses video chunks to support browser seek requests using HTTP range headers.

## 14. Common Mistakes
* **Ignoring Backpressure:** Writing data without checking the return value of `write()`.
```javascript
// BAD: Can lead to high memory consumption
while(dataExists) {
  writer.write(chunk); // Ignores if writer is congested
}
```

## 15. Best Practices
* **Use pipelines for safety:** Always structure complex operations using `stream/promises`'s version of `pipeline` to get clean `async/await` handling.
* **Configure highWaterMark appropriately:** Adjust default values depending on network speeds and CPU processing limits.

## 16. Performance Tips
* **Increase buffer sizes for fast I/O:** When copying large files over fast disks, increasing `highWaterMark` to 256KB or 512KB can reduce CPU context switching and speed up operations.

## 17. Security Considerations
* **Resource Exhaustion (DoS):** Unchecked streams without backpressure validation can be exploited to flood memory buffers, crashing servers. Always throttle incoming user streams.

## 18. Advantages
* **Memory Efficiency:** Handle gigabytes of data with a constant, tiny RAM footprint.
* **Time Efficiency:** Start processing and sending output data before the source input is fully loaded.

## 19. Disadvantages
* **Complexity:** Debugging stream pipelines is more complex than standard synchronous code, especially when errors occur mid-stream.

## 20. When to Use
* Audio/video streaming, file uploads, large-scale data imports, API proxies, and compression utilities.

## 21. When NOT to Use
* Modifying small configuration files where simple synchronous operations are easier to read and maintain.

## 22. Comparison Table
| Feature / Tech | Streams | Buffers (Standard) |
|---|---|---|
| **Memory Footprint** | Constant & Low | Proportional to file size |
| **Start Time** | Instant (chunk-by-chunk) | Delayed (awaits full file read) |
| **Complexity** | High | Low |
| **Suitable For** | Large files & network data | Small configurations & utilities |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
* **आसान:** Node.js में चार प्रकार के स्ट्रीम कौन से हैं?
  * *उत्तर:* Readable, Writable, Duplex, और Transform।
* **मध्यम:** `stream.pipe` के बजाय `stream.pipeline` का उपयोग क्यों करना चाहिए?
  * *उत्तर:* `pipe` त्रुटियों (errors) को ठीक से नहीं संभालता, जिससे मेमोरी और फ़ाइल लीक हो सकती है। `pipeline` त्रुटि प्रचार (error propagation) और उचित क्लोजिंग को सुनिश्चित करता है।
* **कठिन:** बैकप्रेशर की अवधारणा को समझाएं।
  * *उत्तर:* जब डेटा लिखने की गति पढ़ने की गति से धीमी होती है, तो बफ़र भर जाता है। इसे बैकप्रेशर कहते हैं। रीडर को तब तक रोका जाता है जब तक कि राइटर बफ़र खाली करके `drain` इवेंट न दे दे।
* **FAANG स्तर:** वी8 गार्बेज कलेक्टर स्ट्रीमिंग के दौरान कैसे व्यवहार करता है?
  * *उत्तर:* बड़ी फ़ाइलों को एक बार में पढ़ने से गार्बेज कलेक्शन में रुकावटें (pauses) आती हैं। स्ट्रीमिंग में कम और अल्पकालिक मेमोरी उपयोग के कारण V8 रैम को बहुत जल्दी रीसायकल करता है।
* **परिदृश्य आधारित:** धीमे नेटवर्क वाले क्लाइंट द्वारा फ़ाइल डाउनलोड करने पर सर्वर पर मेमोरी क्यों बढ़ती है?
  * *उत्तर:* क्योंकि बैकप्रेशर चेक न होने के कारण रैम में बफ़र जमा होता जा रहा है। पाइपलाइन या बैकप्रेशर चेक्स लगाकर इसे रोका जा सकता है।

## 13. कोडिंग चुनौती (Coding Challenge)
- लोअरकेस से अपरकेस में बदलने और फ़ाइल को स्ट्रीम करने की चुनौतियों का विवरण हिंदी में शामिल किया गया है।

## 14. सामान्य गलतियाँ (Common Mistakes)
- बैकप्रेशर को नजरअंदाज करना: `write()` के फॉल्स होने पर भी डेटा लिखते चले जाना।

## 15. सर्वोत्तम अभ्यास (Best Practices)
- जटिल प्रोजेक्ट्स में सुरक्षा और आसान संचालन के लिए हमेशा `pipeline` का उपयोग करें।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
- तेज डिस्क के साथ ऑपरेशन्स के दौरान `highWaterMark` को बढ़ाकर 256KB करें ताकि सीपीयू कॉन्टेक्स्ट स्विच कम हो।

## 17. सुरक्षा विचार (Security Considerations)
- अनचेक किए गए इनपुट स्ट्रीम सर्वर की रैम को खत्म कर सकते हैं। हमेशा यूजर स्ट्रीम इनपुट को सीमित करें।

## 18. लाभ (Advantages)
- न्यूनतम मेमोरी उपयोग और त्वरित प्रतिक्रिया समय।

## 19. कमियां (Disadvantages)
- साधारण कोड की तुलना में डिबग करना अधिक जटिल है।

## 20. कब उपयोग करें (When to Use)
- वीडियो/ऑडियो ट्रांसफर, फ़ाइल अपलोड और कंप्रेशन एप्लिकेशन्स में।

## 21. कब उपयोग न करें (When NOT to Use)
- छोटे आकार की कॉन्फ़िगरेशन फ़ाइलों के संपादन में।

## 22. तुलना तालिका (Comparison Table)
| विशेषता / तकनीक | Streams | Buffers |
|---|---|---|
| **मेमोरी उपयोग** | स्थिर और कम | फ़ाइल के आकार के अनुसार |
| **प्रारंभ समय** | तुरंत | देरी (पूरी फ़ाइल लोड होने के बाद) |
| **जटिलता** | अधिक | कम |

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1:** Can a stream be reused after it ends?
  * *Answer:* No, once a stream is consumed and closed, it cannot be read from or written to again. You must instantiate a new stream.
* **FAQ 2:** What is the difference between paused and flowing modes of a Readable stream?
  * *Answer:* In flowing mode, data is read from the system automatically and emitted via events. In paused mode, you must call `read()` explicitly to retrieve data chunks.

## 24. Summary
Streams process data sequentially in small buffers to prevent system resource exhaustion. Choosing the modern `pipeline` utility prevents memory leaks, handles errors, and respects backpressure out of the box.

## 25. Revision Notes
* Readable streams default to paused state until listeners are attached.
* Duplex streams implement both Readable and Writable interfaces independently.
* `highWaterMark` defines buffer thresholds.
* Always close streams safely using pipelines.

## 26. Cheat Sheet
```javascript
// Safe ES Modules Gzip Pipeline
import { pipeline } from 'node:stream/promises';
import fs from 'node:fs';
import zlib from 'node:zlib';

await pipeline(
  fs.createReadStream('src.txt'),
  zlib.createGzip(),
  fs.createWriteStream('dest.txt.gz')
);
```

## 27. Mind Map
```
                   [Streams API]
                         │
        ┌──────────┬─────┴─────┬──────────┐
        ▼          ▼           ▼          ▼
   [Readable]  [Writable]   [Duplex]  [Transform]
```

## 28. Practice Assignment
Build an API file parser that streams a CSV dataset, filters rows matching a specific criteria in a Transform stream, and writes the output back to a new file.

## 29. Interview Notes
Emphasize backpressure as the most common issue in slow network streaming. Memorize the difference between `pipe()` and `pipeline()`.

## 30. Resources
* [Node.js Streams Documentation](https://nodejs.org/api/stream.html)
* [Stream Handbook by substack](https://github.com/substack/stream-handbook)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **प्रश्न 1:** क्या समाप्त होने के बाद स्ट्रीम का पुन: उपयोग किया जा सकता है?
  * *उत्तर:* नहीं, एक बार स्ट्रीम बंद हो जाने के बाद उसका पुन: उपयोग नहीं किया जा सकता।
* **प्रश्न 2:** Readable stream के paused और flowing मोड में क्या अंतर है?
  * *उत्तर:* flowing मोड में डेटा अपने आप उत्सर्जित होता है, जबकि paused मोड में आपको मैन्युअल रूप से `read()` कॉल करना पड़ता है।

## 24. सारांश (Summary)
स्ट्रीम्स बड़ी फ़ाइलों को छोटे-छोटे टुकड़ों में प्रोसेस करने की अनुमति देते हैं ताकि मेमोरी का ओवरहेड न हो। `pipeline` उपयोग करने से कोड सुरक्षित और एरर-मुक्त रहता है।

## 25. रिवीजन नोट्स (Revision Notes)
* रीडेबल स्ट्रीम तब तक पॉज (paused) रहते हैं जब तक उन पर इवेंट लिस्नर न लगाया जाए।
* `highWaterMark` बफ़र साइज को परिभाषित करता है।
* हमेशा पाइपलाइनों का उपयोग करके सुरक्षित रूप से स्ट्रीम बंद करें।

## 26. चीट शीट (Cheat Sheet)
[चीट शीट अंग्रेजी भाग E.26 के समान है]

## 27. माइंड मैप (Mind Map)
[आरेख अंग्रेजी भाग E.27 के समान है]

## 28. अभ्यास असाइनमेंट (Practice Assignment)
एक CSV फ़ाइल पार्सर बनाएं जो डेटा को स्ट्रीम करे और विशिष्ट शर्तों के अनुसार फ़िल्टर करके नई फ़ाइल में लिखे।

## 29. इंटरव्यू नोट्स (Interview Notes)
साक्षात्कार में बैकप्रेशर और `pipe` बनाम `pipeline` के अंतर को स्पष्ट रूप से समझाएं।

## 30. संसाधन (Resources)
* [Node.js स्ट्रीम्स आधिकारिक प्रलेखन](https://nodejs.org/api/stream.html)

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
Highlight that streams are instances of EventEmitters, which is why error listeners must be set on each pipeline stage if not using the `pipeline` helper.

## 32. Common Bugs & Debugging
Uncaught stream errors can terminate the server process. Wrap stream declarations in pipeline helper constructs to avoid uncaught exceptions.

## 33. Performance Notes
Ensure `highWaterMark` configurations align with your server's memory limitations and processing capabilities under high concurrency.

## 34. Production Use Cases
Large production gateways use stream pipelines to compress assets dynamically, decreasing response load times.

## 35. Knowledge Check Quiz
1. **Question 1 (MCQ):** What event does a Writable stream emit when its internal buffer has emptied below the highWaterMark threshold?
   * A) finish
   * B) end
   * C) drain
   * D) empty
   * *Answer: C* - The `drain` event indicates the writable stream is ready to receive more data.
2. **True/False:** `stream.pipeline` automatically closes all streams in the pipeline if an error occurs.
   * *Answer: True* - It ensures proper resource cleanup upon failure.

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
यह रेखांकित करें कि स्ट्रीम्स वास्तव में इवेंट एमिटर्स (EventEmitters) के उदाहरण हैं। इसलिए अलग-अलग स्ट्रीम्स पर एरर हैंडलिंग महत्वपूर्ण है।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
बिना संभाली गईं स्ट्रीम एरर सर्वर को बंद कर सकती हैं। त्रुटियों से बचने के लिए `pipeline` हेल्पर का उपयोग करें।

## 33. प्रदर्शन नोट्स (Performance Notes)
उच्च समवर्ती (concurrency) के तहत रैम की खपत को नियंत्रित करने के लिए `highWaterMark` को सही ढंग से कॉन्फ़िगर करें।

## 34. प्रोडक्शन उपयोग के मामले (Production Use Cases)
उत्पादन (production) गेटवे परिसंपत्तियों (assets) को गतिशील रूप से कंप्रेस करने के लिए स्ट्रीम्स का उपयोग करते हैं।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
1. **प्रश्न 1 (MCQ):** राइटेबल (Writable) स्ट्रीम का बफ़र खाली होने पर कौन सा इवेंट उत्सर्जित होता है?
   * A) finish
   * B) end
   * C) drain
   * D) empty
   * *उत्तर: C* - `drain` इवेंट संकेत देता है कि स्ट्रीम अधिक डेटा स्वीकार करने के लिए तैयार है।
2. **सही/गलत:** यदि कोई त्रुटि होती है तो `stream.pipeline` पाइपलाइन के सभी स्ट्रीमों को स्वचालित रूप से बंद कर देता है।
   * *उत्तर: सही*

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Previous Topic](04-file-system.md)**
* **→ [Next Topic](06-buffers.md)**
