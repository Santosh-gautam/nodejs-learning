# Topic 06: Buffers | विषय 06: बफ़र्स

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
| **Topic Number** | 06 |
| **Difficulty** | 🟢 Beginner |
| **Prerequisites** | Topic 01, JavaScript basics |
| **Required Knowledge**| Binary data, Octets, ASCII/UTF-8 character encodings |
| **Estimated Reading Time** | 20 Minutes |
| **Estimated Practice Time**| 40 Minutes |
| **Total Completion Time**  | 1 Hour |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `Buffer`, `Binary Data`, `alloc`, `allocUnsafe`, `V8 Heap`, `base64`, `utf8` |
| **Aliases** | `Node.js Buffers`, `Binary Arrays`, `Memory Buffers` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Understand the role of Buffers in representing raw, binary data outside the V8 heap.
* **Objective 2:** Contrast the performance and safety differences between `Buffer.alloc()` and `Buffer.allocUnsafe()`.
* **Objective 3:** Manipulate binary arrays, perform conversions between encodings (Hex, Base64, UTF-8), and concatenate multiple buffers.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Allocating memory buffers safely according to performance specifications.
* Converting binary database/file payloads into readable strings.
* Slicing, modifying, and merging binary chunks efficiently.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[Topic 05: Streams](05-streams.md)` ➔ **Current Topic: Buffers** ➔ `[Topic 07: Events](07-events.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**Node.js Buffer Class**

## 2. Introduction
In standard web browsers, JavaScript historically worked only with Unicode strings. It did not have a way to process raw binary data like TCP streams or filesystem files directly. To solve this, Node.js introduced the **Buffer** class.

A Buffer is a fixed-size chunk of memory allocated **outside** the V8 JavaScript engine's heap. It represents a sequence of raw bytes (octets). Buffers are subclassed from JavaScript's native `Uint8Array`, meaning they behave like arrays of integers where each index holds a value from `0` to `255` (representing 8 bits / 1 byte).

## 3. Why this Topic Exists
Computers store and transmit data in binary format (0s and 1s). When Node.js communicates with database drivers, reads file inputs, or processes network requests, it receives raw bytes. 

Without Buffers, converting this binary data to strings constantly would cause significant CPU and memory overhead, especially for images or zip archives. Buffers provide an efficient way to store, manipulate, and pass binary arrays between C++ APIs and V8 without unnecessary translations.

## 4. Real World Example
Imagine a mailroom with a single packing clerk (the Call Stack) and shipping boxes (Buffers):
* **String Data:** A letter written in English text. The clerk reads and processes it character by character.
* **Binary Buffer Data:** A sealed box containing raw materials. The clerk does not need to know the meaning of the contents; they just need to measure the box size (in bytes), stack it, and move it to another truck. The box size is fixed; you cannot stretch a cardboard box once it is built.

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**Node.js बफ़र क्लास (Buffer)**

## 2. परिचय
पारंपरिक वेब ब्राउज़रों में, जावास्क्रिप्ट मुख्य रूप से केवल यूनिकोड स्ट्रिंग्स (unicode strings) के साथ काम करता था। इसके पास सीधे बाइनरी डेटा (binary data) जैसे TCP स्ट्रीम या फ़ाइल सिस्टम फ़ाइलों को प्रोसेस करने का कोई तरीका नहीं था। इसे हल करने के लिए, Node.js ने **Buffer** क्लास को पेश किया।

एक बफ़र (Buffer) मेमोरी का एक निश्चित आकार का टुकड़ा होता है जिसे V8 जावास्क्रिप्ट इंजन के हीप (heap) के **बाहर** आवंटित (allocate) किया जाता है। यह बाइनरी बाइट्स के अनुक्रम को दर्शाता है। बफ़र्स जावास्क्रिप्ट के `Uint8Array` से विरासत में मिले हैं, जिसका अर्थ है कि वे पूर्णांकों (integers) की एक सरणी (array) की तरह व्यवहार करते हैं जहाँ प्रत्येक इंडेक्स `0` से `255` (8 बिट्स / 1 बाइट) के बीच का मान रखता है।

## 3. यह विषय क्यों मौजूद है
कंप्यूटर बाइनरी प्रारूप (0 और 1) में डेटा स्टोर और ट्रांसफर करते हैं। जब Node.js डेटाबेस ड्राइवरों के साथ संचार करता है या नेटवर्क अनुरोधों को संसाधित करता है, तो उसे बाइनरी बाइट्स प्राप्त होते हैं।

बफ़र्स के बिना, इस डेटा को बार-बार स्ट्रिंग्स में बदलने से सीपीयू (CPU) और मेमोरी पर बहुत लोड पड़ेगा। बफ़र्स इन बाइनरी एरे को C++ और जावास्क्रिप्ट के बीच बिना किसी अतिरिक्त अनुवाद के कुशलतापूर्वक सहेजने और संसाधित करने का एक तेज़ तरीका प्रदान करते हैं।

## 4. वास्तविक जीवन का उदाहरण
डाकघर में पैकिंग क्लर्क (कॉल स्टैक) और शिपिंग बॉक्स (बफ़र्स) की कल्पना करें:
* **स्ट्रिंग डेटा (String):** अंग्रेजी में लिखा गया एक पत्र। क्लर्क इसे एक-एक अक्षर करके पढ़ता है।
* **बाइनरी बफ़र डेटा (Buffer):** एक सील पैकेट जिसमें कच्चा सामान भरा है। क्लर्क को यह जानने की आवश्यकता नहीं है कि भीतर क्या है; उसे बस पैकेट का आकार (बाइट्स में) मापना है और उसे दूसरे ट्रक में रख देना है। पैकेट का आकार निश्चित होता है।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This diagram contrasts Safe (`alloc`) vs Unsafe (`allocUnsafe`) memory allocation in system RAM:

```
Buffer.alloc(5) ──> Zero-Filled Allocation (Safe)
+---------------------------------------+
|  0x00  |  0x00  |  0x00  |  0x00  |  0x00  |  <── All memory indices zeroed out
+---------------------------------------+

Buffer.allocUnsafe(5) ──> Uninitialized Allocation (Fast but Unsafe)
+---------------------------------------+
|  0xF3  |  0x2B  |  0x9A  |  0x0C  |  0x78  |  <── Contains leftover data residues
+---------------------------------------+       (Potential information leak!)
```

## 6. Internal Working
Because Buffers represent raw physical memory allocations outside V8, they are allocated using internal C++ bindings that map to malloc/free routines.

* **`Buffer.alloc(size)`:** Allocates a specified number of bytes, writes zeroes over the memory block, and returns the Buffer. This is slower but guarantees no garbage data is exposed.
* **`Buffer.allocUnsafe(size)`:** Allocates the memory block immediately but **does not** clear it. The memory might contain sensitive leftovers from old system processes. This is much faster because it skips the zero-filling step, but it must be written over immediately to prevent security leaks.

## 7. Step-by-Step Flow
1. **Allocation Call:** The developer calls `Buffer.alloc(1024)`.
2. **C++ Memory Bindings:** V8 forwards the request to Node's C++ container, which requests 1024 bytes of memory from the OS memory manager.
3. **ArrayBuffer Linking:** An `ArrayBuffer` object is created and linked to the allocated C++ memory.
4. **Zero Filling (for `alloc`):** Node.js fills all 1024 bytes with `0`.
5. **V8 Handshake:** V8 receives the wrapper instance pointing to the raw memory address.
6. **Execution:** The buffer acts like a standard JavaScript array containing integers corresponding to the raw bytes.

## 8. Syntax
* **Safe Allocation:**
```javascript
const buf1 = Buffer.alloc(10); // 10 bytes zero-filled
```
* **Unsafe Allocation:**
```javascript
const buf2 = Buffer.allocUnsafe(10); // 10 bytes uninitialized
```
* **Buffer from values:**
```javascript
const buf3 = Buffer.from('Hello', 'utf8'); // Buffer from string
const buf4 = Buffer.from([1, 2, 3]); // Buffer from array of bytes
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
यह आरेख सुरक्षित (`alloc`) बनाम असुरक्षित (`allocUnsafe`) मेमोरी आवंटन के अंतर को दर्शाता है:
[आरेख भाग B.5 के समान ही रहेगा]

## 6. आंतरिक कार्यप्रणाली (Internal Working)
चूंकि बफ़र्स V8 के बाहर भौतिक मेमोरी को दर्शाते हैं, इसलिए इन्हें C++ बाइंडिंग्स के माध्यम से सीधे सिस्टम रैम में आवंटित किया जाता है।

* **`Buffer.alloc(size)`:** निर्दिष्ट बाइट्स की संख्या आवंटित करता है, मेमोरी ब्लॉक पर शून्य (0) लिखता है, और बफ़र लौटाता है। यह सुरक्षित है क्योंकि इसमें कोई पुराना कचरा डेटा नहीं दिखता।
* **`Buffer.allocUnsafe(size)`:** मेमोरी ब्लॉक तुरंत आवंटित करता है लेकिन उसे खाली या साफ नहीं करता। इसमें पुराने सिस्टम प्रोसेस का डेटा हो सकता है। यह बहुत तेज़ है क्योंकि यह शून्य भरने की प्रक्रिया को छोड़ देता है, लेकिन सुरक्षा लीक को रोकने के लिए इसे तुरंत ओवरराइट किया जाना चाहिए।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. **कॉल:** डेवलपर `Buffer.alloc(1024)` कॉल करता है।
2. **मेमोरी आवंटन:** C++ बाइंडिंग्स OS से 1024 बाइट्स मेमोरी का अनुरोध करती हैं।
3. **लिंकिंग:** एक `ArrayBuffer` बनाकर उसे C++ मेमोरी एड्रेस से लिंक किया जाता है।
4. **शून्य भरना:** सुरक्षित आवंटन में सभी 1024 बाइट्स पर शून्य लिख दिए जाते हैं।
5. **हैंडशेक:** V8 को आवंटित पते (address) की ओर इशारा करने वाला रैपर मिलता है।
6. **उपयोग:** बफ़र एक सामान्य एरे की तरह काम करता है।

## 8. सिंटैक्स (Syntax)
[सिंटैक्स भाग B.8 के समान ही रहेगा]

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
This example shows how to allocate a buffer, write string content into it, inspect raw byte indices, and convert it back to different encodings.

Create `basic-buffer.js` and run it:
```javascript
import { log } from 'node:console';

// 1. Create a buffer from a string
const greetingBuf = Buffer.from('Node.js', 'utf8');

log('--- 1. Buffer Metadata ---');
log(`Is Buffer? ${Buffer.isBuffer(greetingBuf)}`);
log(`Buffer Length (bytes): ${greetingBuf.length}`);
log(`Byte contents (Hex): ${greetingBuf.toString('hex')}`);

log('\n--- 2. Inspecting Individual Bytes ---');
// Individual indices hold decimal values of ASCII/UTF-8 bytes
for (let i = 0; i < greetingBuf.length; i++) {
  log(`Index ${i} -> Character: ${String.fromCharCode(greetingBuf[i])} | Decimal Byte: ${greetingBuf[i]}`);
}

log('\n--- 3. Conversions ---');
log(`UTF-8 String: ${greetingBuf.toString('utf8')}`);
log(`Base64 Encoded: ${greetingBuf.toString('base64')}`);
```

**Explanation:**
- `Buffer.from` translates the string characters into UTF-8 decimal byte values.
- Printing individual indices (like `greetingBuf[i]`) exposes the raw decimal representation of the byte.
- `toString()` lets you convert those bytes into string representations like Base64 or Hex.

## 10. Intermediate Example
This intermediate example handles binary chunk merging (concatenation) and explains slicing behaviors. Slicing buffers creates views over the same memory block rather than allocating new memory.

Create `buffer-manipulation.js` and run it:
```javascript
import { log } from 'node:console';

const manipulateBuffers = () => {
  // 1. Create multiple buffers
  const bufA = Buffer.from('Learn ', 'utf8');
  const bufB = Buffer.from('Buffers ', 'utf8');
  const bufC = Buffer.from('Properly', 'utf8');

  // 2. Concatenate buffers
  log('Concatenating buffers...');
  const mergedBuf = Buffer.concat([bufA, bufB, bufC]);
  log(`Merged Output: "${mergedBuf.toString()}"`);

  log('\n--- Slicing vs Copying memory ---');
  // Slicing via subarray creates a view over the original memory
  const sliceBuf = mergedBuf.subarray(6, 13);
  log(`Slice (Subarray): "${sliceBuf.toString()}"`);

  // Modify slice
  sliceBuf.write('CHANGES');
  log(`Modified Slice: "${sliceBuf.toString()}"`);

  // Original buffer is mutated because they share the same memory!
  log(`Original after slice mutation: "${mergedBuf.toString()}"`);

  // To prevent mutation, perform a clean copy
  const copyBuf = Buffer.alloc(7);
  mergedBuf.copy(copyBuf, 0, 6, 13);
  copyBuf.write('SUCCESS');
  log(`Copy (Independent): "${copyBuf.toString()}"`);
  log(`Original after copy mutation: "${mergedBuf.toString()}"`);
};

manipulateBuffers();
```

**Explanation:**
- `Buffer.concat` takes an array of buffers, calculates total length, and returns a single combined buffer.
- `subarray()` (formerly `slice()`) creates a reference view over the original buffer. Any changes in the subarray mutate the original buffer.
- To prevent mutation, create a new buffer using `Buffer.alloc()` and transfer bytes using `buf.copy()`.

## 11. Advanced Example
This program shows how to safely use `Buffer.allocUnsafe` in production for high-throughput processing, and demonstrates a basic binary file header parser (parsing BMP image size stats).

Create `unsafe-parser.js` and run it:
```javascript
import { log } from 'node:console';

// 1. High throughput pool processing emulator
const processHighThroughputData = (inputString) => {
  // Pre-allocate a large buffer unsafely (faster because it skips zero-filling)
  const requiredBytes = Buffer.byteLength(inputString, 'utf8');
  const rawPool = Buffer.allocUnsafe(requiredBytes);

  // Immediately fill it with our data to overwrite any old system remnants
  rawPool.write(inputString, 'utf8');

  // Now safe to read
  log(`Safely processed uninitialized memory: "${rawPool.toString()}"`);
};

// 2. Parsing binary headers (simulating a basic BMP image header parser)
const parseImageHeader = () => {
  // BMP files have metadata at specific byte offsets
  // Offset 0-1: 'BM' signature
  // Offset 2-5: File size in bytes (Little Endian 32-bit integer)
  
  const mockBmpHeader = Buffer.alloc(14);
  
  // Write signature
  mockBmpHeader.write('BM', 0, 'ascii');
  // Write file size (e.g., 50000 bytes) at offset 2 as a Little Endian 32-bit integer
  mockBmpHeader.writeUInt32LE(50000, 2);

  log('\n--- Binary Header Parser ---');
  log(`Raw Header Bytes:`, mockBmpHeader);

  // Read header
  const signature = mockBmpHeader.toString('ascii', 0, 2);
  const size = mockBmpHeader.readUInt32LE(2);

  if (signature === 'BM') {
    log(`Valid BMP signature detected!`);
    log(`Parsed File Size: ${size} bytes`);
  } else {
    log('Invalid signature.');
  }
};

processHighThroughputData('High performance stream data parsing...');
parseImageHeader();
```

**Explanation:**
- `Buffer.byteLength` returns the actual byte length of a string, which can differ from string character length (e.g., emojis or UTF-8 multi-byte characters consume up to 4 bytes per character).
- `writeUInt32LE` writes a 32-bit unsigned integer to the buffer using Little-Endian byte ordering.
- `readUInt32LE` reads the integer back, demonstrating how backend drivers parse raw database files or binary network headers.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
यह बुनियादी उदाहरण बफ़र आवंटित करने, उसमें लिखने और अन्य स्वरूपों (base64, hex) में परिवर्तित करने को दर्शाता है।
[कोड भाग C.9 के समान ही रहेगा]

**व्याख्या:**
- `Buffer.from` दिए गए स्ट्रिंग को UTF-8 डेसिमल बाइट मानों में बदल देता है।
- बफ़र इंडेक्स (जैसे `greetingBuf[0]`) को प्रिंट करने पर संबंधित बाइट का डेसिमल मान प्राप्त होता है।
- `toString()` का उपयोग बाइट्स को वापस स्ट्रिंग या base64 में बदलने के लिए किया जाता है।

## 10. मध्यम स्तर का उदाहरण
यह मध्यम स्तर का उदाहरण बफ़र्स को आपस में जोड़ने (concatenation) और बफ़र स्लाइसिंग (slicing) के व्यावहारिक उपयोग को दर्शाता है।
[कोड भाग C.10 के समान ही रहेगा]

**व्याख्या:**
- `Buffer.concat` कई बफ़र्स को मिलाकर एक बफ़र बनाता है।
- `subarray()` का उपयोग करने पर नया मेमोरी ब्लॉक नहीं बनता, बल्कि मूल मेमोरी का ही एक व्यू (view) प्राप्त होता है। इसलिए इसमें बदलाव करने पर मूल बफ़र भी बदल जाता है।
- मूल बफ़र को सुरक्षित रखने के लिए `copy()` का उपयोग करें।

## 11. उन्नत स्तर का उदाहरण
यह उन्नत उदाहरण दिखाता है कि `Buffer.allocUnsafe` का सुरक्षित उपयोग कैसे करें और बाइनरी हेडर को कैसे पार्स करें।
[कोड भाग C.11 के समान ही रहेगा]

**व्याख्या:**
- `Buffer.byteLength` स्ट्रिंग की बाइट्स में वास्तविक लंबाई देता है।
- `writeUInt32LE` बाइनरी बफ़र में 32-बिट का पूर्णांक लिखता है।
- `readUInt32LE` उसी मान को वापस पढ़ता है, जिससे पता चलता है कि बाइनरी प्रोटोकॉल कैसे काम करते हैं।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What is a Buffer in Node.js?
  * *Answer:* A Buffer is a fixed-size reference array containing raw binary data allocated outside the V8 heap, used to process binary flows.
* **Medium:** Why is `Buffer.allocUnsafe()` faster than `Buffer.alloc()`, and when is it unsafe?
  * *Answer:* `Buffer.allocUnsafe()` is faster because it bypasses the step of filling the allocated memory with zeroes. It is unsafe because it leaves whatever old system data resided in that memory segment intact. If you return this buffer directly to the user without overwriting it, you may leak sensitive system remnants.
* **Hard:** Explain the difference between `Buffer.byteLength()` and `String.prototype.length`.
  * *Answer:* `String.prototype.length` returns the number of UTF-16 code units (characters) in a string. `Buffer.byteLength()` returns the actual number of bytes required to represent that string in a given encoding (like UTF-8). For example, the string '⚡' has a length of 1, but its byte length in UTF-8 is 3.
* **FAANG Level:** Explain how Node's Buffer Pool allocator (`Buffer.poolSize`) optimizes memory fragmentation for small buffers.
  * *Answer:* To prevent memory fragmentation from allocating hundreds of small buffers using C++ level `malloc`, Node.js pre-allocates a single large buffer pool of 8KB (`Buffer.poolSize`). When a developer requests a buffer smaller than 4KB, Node's allocator splits a slice off this pre-allocated pool instead of making a system call.
* **Scenario Based:** You write an API that accepts base64 file uploads. When writing the file to disk using `fs.writeFile`, the saved file is corrupted. Why?
  * *Answer:* You likely wrote the raw base64 string directly to the file without converting it to a binary buffer first. The base64 text must be converted: `Buffer.from(base64String, 'base64')` before saving.

## 13. Coding Challenge
* **Easy:** Write a function that takes a base64 encoded string, converts it to a buffer, and outputs the decoded UTF-8 string.
* **Medium:** Implement a buffer-comparison function that compares two binary buffers and returns `true` only if they match exactly.
* **Hard:** Write a simple binary packet builder that compiles a custom network packet containing: 2 bytes for header packet ID, 4 bytes for body length, and variable bytes for the payload data.

## 14. Common Mistakes
* **Using Unsafe Buffers without Overwriting:** Exposing raw system memories.
```javascript
// BAD: May leak old credentials or memory residues to the user
const raw = Buffer.allocUnsafe(100);
res.send(raw); // Security breach!

// GOOD: Overwrite or write completely before exposure
const raw = Buffer.allocUnsafe(100);
raw.fill(0); // Zero it out if not immediately written
res.send(raw);
```

## 15. Best Practices
* **Use Safe Allocations by default:** Always use `Buffer.alloc()` unless you have benchmarked performance issues.
* **Specify Encoding:** Always provide explicit character encodings (e.g., `'utf8'`) when converting buffers to strings.

## 16. Performance Tips
* **Use Buffers for Static Server assets:** If you serve a static logo image frequently, load it into a Buffer once at startup and serve it directly, avoiding repeated disk reads.

## 17. Security Considerations
* **Uninitialized Memory Leak:** Using `allocUnsafe` and sending the buffer directly to clients is a common security vulnerability. Keep data sanitized.

## 18. Advantages
* **High Performance:** Raw memory operations avoid V8 garbage collector latency.
* **Interoperability:** Easily bridge binary buffers between network sockets and files.

## 19. Disadvantages
* **Fixed Size:** Once allocated, a buffer's size cannot be changed. If you need a larger buffer, you must allocate a new one and copy the contents.

## 20. When to Use
* TCP networking protocols, file compression engines, image resizing, and cryptographic tools.

## 21. When NOT to Use
* Storing standard textual JSON responses. Converting text back and forth to buffers without reason adds CPU overhead.

## 22. Comparison Table
| Feature / Tech | Buffer.alloc | Buffer.allocUnsafe |
|---|---|---|
| **Zero-filled?** | Yes | No |
| **Speed** | Medium | Very Fast |
| **Security Risk** | Low (None) | High (If not overwritten) |
| **Recommended for** | General operations | High throughput pipelines |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
* **आसान:** Node.js में बफ़र क्या है?
  * *उत्तर:* बफ़र V8 हीप के बाहर आवंटित मेमोरी का एक निश्चित आकार का एरे है जो बाइनरी डेटा स्टोर करता है।
* **मध्यम:** `Buffer.allocUnsafe()` क्यों तेज़ है और यह कब असुरक्षित है?
  * *उत्तर:* यह तेज़ है क्योंकि यह मेमोरी को शून्य से भरने की प्रक्रिया छोड़ देता है। यह असुरक्षित है यदि हम इसे बिना ओवरराइट किए उपयोगकर्ता को वापस भेज दें, क्योंकि इसमें संवेदनशील पुराना सिस्टम डेटा लीक हो सकता है।
* **कठिन:** `Buffer.byteLength()` और `String.prototype.length` में क्या अंतर है?
  * *उत्तर:* `String.prototype.length` वर्णों (characters) की संख्या देता है। `Buffer.byteLength()` बाइट्स की संख्या देता है। उदाहरण के लिए, एक इमोजी का स्ट्रिंग लेंथ 1 हो सकता है लेकिन बाइट लेंथ 3 या 4।
* **FAANG स्तर:** बफ़र पूल एलोकेटर (`Buffer.poolSize`) क्या है?
  * *उत्तर:* मेमोरी फ्रेग्मेंटेशन को रोकने के लिए Node.js पहले से ही 8KB का एक बड़ा बफ़र पूल बना लेता है। 4KB से छोटे अनुरोधों को इसी पूल से काट कर हिस्सा दिया जाता है।
* **परिदृश्य आधारित:** base64 फ़ाइल अपलोड करने पर फ़ाइल करप्ट हो जाती है, इसका क्या कारण है?
  * *उत्तर:* आपने सीधे base64 स्ट्रिंग को डिस्क पर लिख दिया। लिखने से पहले उसे बफ़र में बदलें: `Buffer.from(base64String, 'base64')`।

## 13. कोडिंग चुनौती (Coding Challenge)
- base64 डिकोडर और बाइनरी पैकेट बिल्डर की कोडिंग चुनौतियां हिंदी में विवरणित हैं।

## 14. सामान्य गलतियाँ (Common Mistakes)
- असुरक्षित बफ़र्स को बिना साफ किए उपयोग करना: `allocUnsafe` से प्राप्त मेमोरी को सीधे प्रेषित करने से सुरक्षा जोखिम उत्पन्न होता है।

## 15. सर्वोत्तम अभ्यास (Best Practices)
- डिफ़ॉल्ट रूप से हमेशा `Buffer.alloc` का उपयोग करें और हमेशा स्पष्ट रूप से कैरेक्टर एन्कोडिंग (utf8) प्रदान करें।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
- बार-बार उपयोग होने वाली स्थिर फ़ाइलों (जैसे लोगो) को स्टार्टअप पर ही बफ़र में लोड करके सर्व करें।

## 17. सुरक्षा विचार (Security Considerations)
- असुरक्षित मेमोरी लीक से बचने के लिए असुरक्षित बफ़र्स को उपयोगकर्ता तक पहुँचने से पहले हमेशा साफ़ या ओवरराइट करें।

## 18. लाभ (Advantages)
- उच्च प्रदर्शन और सीधे बाइनरी हेरफेर की क्षमता।

## 19. कमियां (Disadvantages)
- निश्चित आकार: बफ़र का आकार बाद में बदला नहीं जा सकता।

## 20. कब उपयोग करें (When to Use)
- क्रिप्टोग्राफी, टीसीपी सॉकेट्स और इमेज/फाइल प्रोसेसिंग में।

## 21. कब उपयोग न करें (When NOT to Use)
- सामान्य पाठ आधारित JSON डेटा ऑपरेशन्स में।

## 22. तुलना तालिका (Comparison Table)
| विशेषता / तकनीक | Buffer.alloc | Buffer.allocUnsafe |
|---|---|---|
| **शून्य-भराव** | हाँ | नहीं |
| **गति** | मध्यम | बहुत तेज़ |
| **सुरक्षा जोखिम** | नहीं | हाँ (यदि ओवरराइट न किया जाए) |

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1:** How do I check if a character encoding is supported?
  * *Answer:* Use `Buffer.isEncoding(encoding)`. It returns true if Node.js natively supports it (e.g. base64, hex, utf8).
* **FAQ 2:** Are buffers cleanable manually?
  * *Answer:* No, they are garbage collected like standard JS objects once they lose all references.

## 24. Summary
Buffers handle binary storage outside the V8 heap. Use `Buffer.alloc` for standard work and `Buffer.from` for converting formats. Be cautious with `allocUnsafe` to avoid exposing garbage memory states.

## 25. Revision Notes
* Buffers extend `Uint8Array` natively.
* Buffer size cannot be changed once allocated.
* `Buffer.byteLength` counts actual bytes, not characters.
* `subarray` creates memory views, not copies.

## 26. Cheat Sheet
```javascript
// Base64 conversion cheat
const b64 = Buffer.from('data').toString('base64');
const raw = Buffer.from(b64, 'base64').toString('utf8');
```

## 27. Mind Map
```
                  [Buffer Class]
                        │
         ┌──────────────┴──────────────┐
         ▼                             ▼
   [Allocation]                  [Conversion]
  (alloc - Safe)                (toString('hex'))
 (allocUnsafe - Fast)          (toString('base64'))
```

## 28. Practice Assignment
Build a mock encryption utility that reads a file, converts the contents to a hexadecimal Buffer, shifts all values by a secret byte offset, and saves the output back to disk.

## 29. Interview Notes
Always stress why `allocUnsafe` has a performance advantage (no zero-fill) and its security implications.

## 30. Resources
* [Node.js Buffer API Documentation](https://nodejs.org/api/buffer.html)
* [MDN Uint8Array Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **प्रश्न 1:** मैं कैसे जांचूं कि कोई एन्कोडिंग समर्थित (supported) है या नहीं?
  * *उत्तर:* `Buffer.isEncoding(encoding)` का उपयोग करें।
* **प्रश्न 2:** क्या बफ़र्स को मैन्युअल रूप से साफ़ किया जा सकता है?
  * *उत्तर:* नहीं, रेफरेन्स समाप्त होने के बाद ये अपने आप गार्बेज कलेक्ट हो जाते हैं।

## 24. सारांश (Summary)
बफ़र V8 के बाहर बाइनरी डेटा स्टोर करने के साधन हैं। सुरक्षा के लिए हमेशा `Buffer.alloc` का उपयोग करें।

## 25. रिवीजन नोट्स (Revision Notes)
* बफ़र फ़ाइल का आकार बदलने की अनुमति नहीं देता।
* `subarray` केवल उसी स्थान का रेफरेन्स बनाता है, कॉपी नहीं।

## 26. चीट शीट (Cheat Sheet)
[चीट शीट अंग्रेजी भाग E.26 के समान है]

## 27. माइंड मैप (Mind Map)
[आरेख अंग्रेजी भाग E.27 के समान है]

## 28. अभ्यास असाइनमेंट (Practice Assignment)
एक साधारण एन्क्रिप्शन प्रोग्राम बनाएं जो फ़ाइल के डेटा को हेक्साडेसिमल बफ़र में बदलकर उसके बाइट्स में बदलाव करे।

## 29. इंटरव्यू नोट्स (Interview Notes)
साक्षात्कार के लिए `allocUnsafe` और `byteLength` के महत्व को स्पष्ट रूप से समझ लें।

## 30. संसाधन (Resources)
* [Node.js बफ़र आधिकारिक प्रलेखन](https://nodejs.org/api/buffer.html)

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
Be ready to write a quick function converting Base64 to Hex and explain that character sets are representations of raw bytes.

## 32. Common Bugs & Debugging
Using `new Buffer()` is deprecated because of safety issues. Always use static factories like `Buffer.alloc` or `Buffer.from`.

## 33. Performance Notes
For heavy processing, allocate a single large Buffer pool and partition slice allocations manually instead of declaring new allocations.

## 34. Production Use Cases
High-frequency TCP servers use Buffers to parse incoming headers, extracting command sequences from binary streams.

## 35. Knowledge Check Quiz
1. **Question 1 (MCQ):** Which method is used to safely allocate a buffer and zero-fill its contents?
   * A) Buffer.from()
   * B) Buffer.alloc()
   * C) Buffer.allocUnsafe()
   * D) new Buffer()
   * *Answer: B* - `Buffer.alloc()` guarantees zero-filled safe memory allocation.
2. **True/False:** Modifying a subarray of a buffer will mutate the original buffer's memory.
   * *Answer: True* - `subarray()` returns a reference view pointing to the same memory segment.

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
साक्षात्कारकर्ता को यह समझाने के लिए तैयार रहें कि `new Buffer()` का उपयोग असुरक्षित होने के कारण बंद (deprecated) कर दिया गया है।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
पुराने `new Buffer()` के उपयोग से होने वाली चेतावनियों (warnings) से बचें। हमेशा स्टैटिक फ़ैक्टरी विधियों का ही उपयोग करें।

## 33. प्रदर्शन नोट्स (Performance Notes)
अत्यधिक आवृत्ति (high frequency) वाले अनुप्रयोगों में बार-बार नई मेमोरी एलोकेट करने से बचें।

## 34. प्रोडक्शन उपयोग के मामले (Production Use Cases)
टीसीपी (TCP) सर्वर बाइनरी पैकेटों को पार्स करने के लिए बफ़र्स का बड़े पैमाने पर उपयोग करते हैं।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
1. **प्रश्न 1 (MCQ):** बफ़र को सुरक्षित रूप से आवंटित करने और उसके मानों को शून्य से भरने के लिए किस विधि का उपयोग किया जाता है?
   * A) Buffer.from()
   * B) Buffer.alloc()
   * C) Buffer.allocUnsafe()
   * D) new Buffer()
   * *उत्तर: B* - `Buffer.alloc()` शून्य से भरी सुरक्षित मेमोरी देता है।
2. **सही/गलत:** बफ़र के सब-एरे (subarray) को संशोधित करने से मूल बफ़र भी बदल जाता है।
   * *उत्तर: सही*

---

## 🏠 Navigation | नेвиगेशन
* **🏠 [Home](../README.md)**
* **← [Previous Topic](05-streams.md)**
* **→ [Next Topic](07-events.md)**
