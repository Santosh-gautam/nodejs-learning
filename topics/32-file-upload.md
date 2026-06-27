# 🟡 Topic 32: File Upload | विषय 32: फ़ाइल अपलोड (File Upload)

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
| **Topic Number** | 32 |
| **Difficulty** | 🟡 Intermediate |
| **Prerequisites** | Topic 05 (Streams), Topic 06 (Buffers), Topic 11 (Express.js) |
| **Required Knowledge**| Readable Streams, Writable Streams, HTTP request headers, Express |
| **Estimated Reading Time** | 20 Minutes |
| **Estimated Practice Time**| 45 Minutes |
| **Total Completion Time**  | 1.1 Hours |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `File Upload`, `Multer`, `Busboy`, `multipart/form-data`, `Streams`, `Buffers` |
| **Aliases** | `Upload Files`, `Express Upload`, `Multer File Upload` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Understand the architecture of `multipart/form-data` encoding inside HTTP payloads.
* **Objective 2:** Compare buffer-based file processing (loading to RAM) with stream-based processing (piping chunks).
* **Objective 3:** Implement secure endpoints using Multer and Busboy to validate file sizes, MIME types, and prevent path traversal.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Handling single and multiple file uploads in Express using Multer.
* Processing massive media uploads dynamically using stream-oriented Busboy parser.
* Validating and sanitizing filenames to block remote code execution and directory traversal attempts.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[Logging](31-logging.md)` ➔ **Current Topic: File Upload** ➔ `[GraphQL](33-graphql.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**File Upload Processing and Stream Handling in Node.js**

## 2. Introduction
When web browsers submit files to a server, standard JSON or URL-encoded bodies are insufficient because they cannot represent binary data efficiently. Instead, the browser wraps files inside a request body formatted with `multipart/form-data` encoding.

In a multipart request, the request body is split into multiple parts, separated by a unique "boundary" string. Each part contains its own headers (like `Content-Disposition` and `Content-Type`) followed by the raw binary chunks of the file or text fields. The Node.js server must receive this incoming byte stream, identify the boundaries, extract the raw file payloads, and save them.

## 3. Why this Topic Exists
A common mistake when processing file uploads is reading the entire incoming file into a RAM memory buffer before writing it to a file. In Node.js, V8 heap limits restrict maximum allocations. If multiple users concurrently upload large files (like 1GB videos), the server's memory will be exhausted instantly, causing an Out of Memory (OOM) crash.

To build scalable servers, Node.js uses asynchronous, event-driven streams. Instead of caching the file in RAM, a stream-based parser processes incoming network packets chunk-by-chunk and pipes them directly to the destination (such as local disk or cloud bucket storage) as they arrive.

## 4. Real World Example
Imagine a mailroom receiving a massive catalog:
* **Buffer-based approach:** The mailroom clerk copies the entire catalog page-by-page onto their desk before carrying the new copy to the archival shelf. If ten large catalogs arrive at the same time, the desk becomes completely piled up, and the clerk cannot work.
* **Stream-based approach:** The clerk receives pages of the catalog one-by-one. As soon as page 1 arrives, they slide it directly into the archival shelf, keeping the desk clear. The desk never runs out of space, regardless of the catalog's size.

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**Node.js में फ़ाइल अपलोड प्रोसेसिंग और स्ट्रीम हैंडलिंग**

## 2. परिचय
जब वेब ब्राउज़र सर्वर पर फ़ाइलें भेजते हैं, तो मानक JSON या URL-एन्कोडेड फ़ॉर्मेट काम नहीं करते क्योंकि वे बाइनरी डेटा को कुशलतापूर्वक नहीं दर्शा सकते। इसके बजाय, ब्राउज़र फ़ाइलों को `multipart/form-data` एन्कोडिंग के साथ भेजता है।

एक मल्टीपार्ट (multipart) अनुरोध में, पूरे डेटा को कई भागों में विभाजित किया जाता है, जो एक विशिष्ट "बाउंड्री" (boundary) स्ट्रिंग द्वारा अलग किए जाते हैं। प्रत्येक भाग में अपने स्वयं के हेडर होते हैं (जैसे `Content-Disposition` और `Content-Type`) जिसके बाद फ़ाइल या टेक्स्ट फ़ील्ड का बाइनरी डेटा होता है। Node.js सर्वर को इस बाइनरी डेटा को प्राप्त करना होता है और बाउंड्रीज़ की पहचान कर फ़ाइल को अलग करना होता है।

## 3. यह विषय क्यों मौजूद है
फ़ाइल अपलोड करते समय की जाने वाली सबसे आम गलती फ़ाइल को डिस्क पर लिखने से पहले पूरी तरह से रैम (RAM) मेमोरी बफ़र में लोड करना है। यदि कई उपयोगकर्ता एक साथ बड़े आकार की फ़ाइलें (जैसे 1GB की वीडियो) अपलोड करते हैं, तो सर्वर की मेमोरी तुरंत समाप्त हो जाएगी और वह OOM क्रैश का शिकार हो जाएगा।

स्केलेबल सर्वर बनाने के लिए, Node.js स्ट्रीम (Streams) का उपयोग करता है। रैम में फ़ाइल सहेजने के बजाय, स्ट्रीम-आधारित पार्सर नेटवर्क से आने वाले डेटा पैकेट्स को छोटे-छोटे टुकड़ों (chunks) में पढ़ता है और सीधे उन्हें अंतिम गंतव्य (जैसे डिस्क या क्लाउड स्टोरेज) पर भेज देता है।

## 4. वास्तविक जीवन का उदाहरण
एक मेलरूम में एक बड़ी किताब (कैटलॉग) प्राप्त करने की कल्पना करें:
* **बफ़र-आधारित दृष्टिकोण:** मेलरूम क्लर्क शेल्फ पर रखने से पहले पूरी किताब के हर पन्ने की फोटोकॉपी अपनी डेस्क पर करता है। यदि एक साथ 10 किताबें आ जाएं, तो डेस्क भर जाएगी और काम रुक जाएगा।
* **स्ट्रीम-आधारित दृष्टिकोण:** क्लर्क को किताब के पन्ने एक-एक करके मिलते हैं। जैसे ही पन्ना 1 मिलता है, वह उसे सीधे शेल्फ में सरका देता है। इस प्रकार डेस्क हमेशा खाली रहती है, चाहे किताब कितनी भी बड़ी हो।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This diagram shows how a multipart boundary payload is parsed chunk-by-chunk and streamed to disk:

```
HTTP Request Body Stream (multipart/form-data)
+─────────────────────────────────────────────────────────────────────────────+
| --boundary123                                                               |
| Content-Disposition: form-data; name="avatar"; filename="photo.jpg"         |
| Content-Type: image/jpeg                                                    |
|                                                                             |
| [Binary Chunk 1] -> [Binary Chunk 2] -> [Binary Chunk 3] ...                |
| --boundary123--                                                             |
+──────────────────────────────────────┬──────────────────────────────────────+
                                       │
                                       ▼
+─────────────────────────────────────────────────────────────────────────────+
|                            Stream Parser (Busboy)                           |
|  - Scans stream for boundary markers                                        |
|  - Extracts Content-Type headers on-the-fly                                 |
|  - Emits 'file' event with a Readable stream pointer for the file           |
+──────────────────────────────────────┬──────────────────────────────────────+
                                       │
                                       ▼
+─────────────────────────────────────────────────────────────────────────────+
|                         Writable File Stream (Disk)                         |
|  - Chunks are piped directly: fileStream.pipe(fs.createWriteStream(...))    |
|  - Minimal memory (RAM) consumed during transmission                        |
+─────────────────────────────────────────────────────────────────────────────+
```

## 6. Internal Working
1. **Readable HTTP Stream:** The incoming HTTP request is an instance of `http.IncomingMessage`, which inherits from `stream.Readable`.
2. **Boundary Detection:** Multi-part parsers (like Busboy) read the request stream chunk-by-chunk. It extracts the boundary key from the request header: `Content-Type: multipart/form-data; boundary=----WebKitFormBoundary...`.
3. **Event Emitter Parsing:** As the stream is read, the parser triggers events when headers are resolved. When a file part is detected, it emits a `file` event, providing a custom Readable Stream for that specific file.
4. **Piping to Destination:** Developers capture this Readable Stream and pipe it directly to a Writable Stream (`fs.createWriteStream` or cloud upload stream). The data flows directly from the network socket to the storage target, using only a tiny internal stream buffer (typically 16KB).

## 7. Step-by-Step Flow
1. **Client sends** HTTP request with `multipart/form-data` payload.
2. **Server routes** the request to the file upload handler.
3. **Parser parses** the boundary keys from the request headers.
4. **Data chunks arrive** over the network.
5. **Parser emits** a `file` event as soon as a file section is found.
6. **Application code opens** a write stream to disk or cloud storage.
7. **Piping active:** Incoming chunks are copied from the request stream directly to the write stream.
8. **Upload finishes:** The parser reaches the end boundary, closes the streams, and triggers a success response.

## 8. Syntax
Using Multer (popular Express middleware wrapper) and Busboy (raw stream-based parser):

```javascript
// Express with Multer syntax
import multer from 'multer';
const upload = multer({ dest: 'uploads/' });
// Middleware for single file
// app.post('/upload', upload.single('file_field'), (req, res) => {})

// Native Busboy syntax
// const busboy = Busboy({ headers: req.headers });
// busboy.on('file', (name, file, info) => {
//   file.pipe(fs.createWriteStream(path));
// });
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
मल्टीपार्ट अपलोड और स्ट्रीम पाइपिंग का दृश्य प्रतिनिधित्व ऊपर अंग्रेजी अनुभाग (Section 5) में आरेख द्वारा दर्शाया गया है। यह दिखाता है कि कैसे बाइनरी चंक्स नेटवर्क से आते ही बिना मेमोरी घेरे सीधे डिस्क पर लिखे जाते हैं।

## 6. आंतरिक कार्यप्रणाली (Internal Working)
1. **रीडेबल HTTP स्ट्रीम:** आने वाला HTTP अनुरोध वास्तव में एक `Readable` स्ट्रीम होता है।
2. **बाउंड्री डिटेक्शन:** बसबॉय (Busboy) जैसा पार्सर HTTP हेडर से बाउंड्री की पहचान करता है।
3. **इवेंट-ड्रिवन पार्सिंग:** पार्सर डेटा प्रवाह के दौरान फ़ाइल मिलते ही `file` इवेंट उत्सर्जित करता है और फ़ाइल की रीडेबल स्ट्रीम प्रदान करता है।
4. **पाइपिंग:** डेवलपर इस स्ट्रीम को `fs.createWriteStream()` से जोड़ते हैं, जिससे डेटा बफ़र में इकट्ठा हुए बिना सीधे डिस्क पर स्टोर होता है।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. क्लाइंट फ़ाइल अपलोड अनुरोध भेजता है।
2. सर्वर हेडर से बाउंड्री की पहचान करता है।
3. बाइनरी डेटा चंक्स में प्राप्त होना शुरू होता है।
4. पार्सर `file` इवेंट उत्सर्जित करता है।
5. सर्वर डिस्क पर एक राइट-स्ट्रीम (write-stream) खोलता है।
6. डेटा पैकेट्स को सीधे राइट-स्ट्रीम में पाइप किया जाता है।
7. अंतिम बाउंड्री मिलने पर स्ट्रीम बंद हो जाती है।

## 8. सिंटैक्स (Syntax)
मल्टीपार्ट पार्सिंग के लिए उपयोग होने वाले एक्सप्रेस मल्टर (Multer) और बसबॉय (Busboy) के सिंटैक्स संदर्भ ऊपर अंग्रेजी खंड (Section 8) में दिए गए हैं।

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
Using Express and Multer to upload a file and store it in a local directory:

```javascript
import express from 'express';
import multer from 'multer';
import { join } from 'node:path';

const app = express();
const upload = multer({ dest: 'uploads/' }); // Temp directory for uploads

// Route handling a single file upload
app.post('/upload-profile', upload.single('avatar'), (req, res) => {
  const file = req.file;

  if (!file) {
    return res.status(400).json({ error: 'Please upload a file.' });
  }

  // File metadata is attached to the request object automatically
  res.status(200).json({
    message: 'File uploaded successfully!',
    filename: file.filename,
    originalName: file.originalname,
    sizeBytes: file.size,
    mimeType: file.mimetype
  });
});

const server = app.listen(3000, () => {
  console.log('Express Upload server running on port 3000');
});

// Auto-close for tests
setTimeout(() => server.close(), 5000);
```

### Explanation of the Basic Example:
1. `multer({ dest: 'uploads/' })` initializes Multer to save uploaded files into the `uploads/` directory automatically.
2. `upload.single('avatar')` is a middleware that parses the multipart payload, extracts the file field named `avatar`, saves it, and appends metadata to `req.file`.
3. If no file is detected, we return an HTTP 400 Bad Request error.

## 10. Intermediate Example
A secure upload configuration in Express. It enforces file size limits, validates MIME types to ensure only images/PDFs are allowed, and customizes disk storage to sanitize filenames:

```javascript
import express from 'express';
import multer from 'multer';
import { extname } from 'node:path';

const app = express();

// Configure storage with custom names and sanitization
const secureDiskStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './uploads');
  },
  filename: (req, file, cb) => {
    // Generate a unique name to prevent collisions and directory traversal attacks
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    // Sanitize extension to avoid double-extension execution exploits
    const cleanExt = extname(file.originalname).toLowerCase().replace(/[^a-z0-9.]/g, '');
    cb(null, `${file.fieldname}-${uniqueSuffix}${cleanExt}`);
  }
});

// Configure limits and MIME validation filters
const uploadConfig = multer({
  storage: secureDiskStorage,
  limits: {
    fileSize: 2 * 1024 * 1024 // Strict size limit: Max 2MB
  },
  fileFilter: (req, file, cb) => {
    const allowedMimeTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (allowedMimeTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPEG, PNG, and PDF are allowed.'));
    }
  }
});

app.post('/secure-upload', (req, res) => {
  // Call manual upload handler to catch Multer errors gracefully
  const uploadHandler = uploadConfig.single('document');
  
  uploadHandler(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({ error: `Multer upload error: ${err.message}` });
    } else if (err) {
      return res.status(400).json({ error: err.message });
    }
    
    res.status(200).json({
      status: 'Success',
      fileDetails: req.file
    });
  });
});

const server = app.listen(3000, () => {
  console.log('Secure Upload server running on port 3000');
});

setTimeout(() => server.close(), 5000);
```

### Explanation of the Intermediate Example:
1. `multer.diskStorage` allows custom folder destinations and sanitizes filenames. Instead of saving raw input filenames (e.g. `../../sh.sh`), we generate unique hash structures.
2. `limits.fileSize` limits payloads to 2MB, preventing Denial of Service (DoS) attacks from massive file uploads.
3. `fileFilter` checks the file's MIME type against an allowed list, protecting our server from accepting executable files (like `.exe` or `.sh`) disguised as images.

## 11. Advanced Example
An enterprise-grade, memory-safe streaming file parser built on native `http` and `busboy`. It processes incoming bytes chunk-by-chunk, tracks upload progress, and streams files directly to target destinations without using intermediate disk writes:

```javascript
import http from 'node:http';
import fs from 'node:fs';
import { Writable } from 'node:stream';
import Busboy from 'busboy';

// Custom simulated Writable Stream to simulate a direct cloud storage write
class CloudStorageWriteStream extends Writable {
  constructor() {
    super();
    this.totalBytesWritten = 0;
  }

  _write(chunk, encoding, callback) {
    this.totalBytesWritten += chunk.length;
    // Emulate cloud write logic
    callback();
  }
}

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/stream-upload') {
    let busboyInstance;
    
    try {
      busboyInstance = Busboy({ 
        headers: req.headers,
        limits: { fileSize: 10 * 1024 * 1024 } // Max 10MB
      });
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'Malformed multipart headers' }));
    }

    busboyInstance.on('file', (name, fileStream, info) => {
      const { filename, mimeType } = info;
      console.log(`[Upload Started] Field: ${name}, File: ${filename}, Type: ${mimeType}`);

      const destination = new CloudStorageWriteStream();
      fileStream.pipe(destination);

      fileStream.on('limit', () => {
        console.warn(`[Limit Exceeded] File upload aborted: Exceeded size limit.`);
        fileStream.resume(); // Flush remaining stream bytes
      });

      destination.on('finish', () => {
        console.log(`[Upload Finished] Total Bytes Uploaded: ${destination.totalBytesWritten}`);
      });
    });

    busboyInstance.on('finish', () => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'Processing complete' }));
    });

    req.pipe(busboyInstance);
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(3000, () => {
  console.log('Stream-based upload server listening on port 3000');
});

setTimeout(() => server.close(), 5000);
```

### Explanation of the Advanced Example:
1. This approach uses native HTTP routing and Busboy directly, avoiding Express framework overhead.
2. `CloudStorageWriteStream` acts as a target destination stream (like an AWS S3 client upload manager).
3. `fileStream.pipe(destination)` pipes network data chunks directly to our storage stream. Bytes are never buffered or written to local disk.
4. If a file exceeds the 10MB limit, the `limit` event triggers, aborting downstream processing and protecting server memory.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
बुनियादी उदाहरण (Section 9 का कोड) एक्सप्रेस और मल्टर (Multer) का उपयोग करके फ़ाइल अपलोड एंडपॉइंट बनाता है। यह फ़ाइल को एक निर्दिष्ट अस्थायी फ़ोल्डर (`uploads/`) में संग्रहीत करता है और मेटाडेटा विवरण (फ़ाइल का नाम, आकार, प्रकार) को क्लाइंट को वापस भेजता है।

## 10. मध्यम स्तर का उदाहरण
मध्यम स्तर का उदाहरण (Section 10 का कोड) सुरक्षा नियमों को लागू करता है:
* **सफ़ाई (Sanitization):** गिट/पाथ हमलों को रोकने के लिए फ़ाइल नामों को विशिष्ट युनीक आईडी में बदल दिया जाता है।
* **साइज लिमिट:** यह केवल 2MB तक की फ़ाइलों को स्वीकार करता है।
* **फ़ाइल प्रकार सत्यापन:** यह केवल JPEG, PNG और PDF जैसी सुरक्षित फ़ाइलों को अपलोड करने की अनुमति देता है।

## 11. उन्नत स्तर का उदाहरण
उन्नत स्तर का उदाहरण (Section 11 का कोड) बसबॉय (Busboy) और नेटिव HTTP का उपयोग करके एक स्केलेबल स्ट्रीमिंग सर्वर विकसित करता है:
* यह फ़ाइल को डिस्क पर सहेजे बिना सीधे 'सिमुलेटेड क्लाउड स्टोरेज' (`CloudStorageWriteStream`) में स्ट्रीम कर देता है।
* यदि फ़ाइल का आकार सीमा (10MB) से अधिक हो जाता है, तो अपलोड तुरंत बंद हो जाता है, जिससे सर्वर की रैम और नेटवर्क बैंडविड्थ दोनों सुरक्षित रहते हैं।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What is the difference between buffer and stream uploads?
  * **Answer:** Buffer uploads read the entire file into memory before writing it, which can crash the server on large files. Stream uploads process files chunk-by-chunk, keeping memory usage low and constant regardless of the file size.
* **Medium:** How does `multipart/form-data` structure separate fields and files in HTTP requests?
  * **Answer:** It splits the payload using a unique boundary string defined in the `Content-Type` header. Each section has its own headers and raw data, allowing both text fields and binary files to be sent in the same request.
* **Hard:** How would you handle file uploads in a Serverless environment like AWS Lambda?
  * **Answer:** Because Serverless functions have execution time limits and memory limits, you should avoid uploading files through them directly. Instead, generate a secure pre-signed upload URL (like AWS S3 Pre-signed URLs) and send it to the client. The client can then upload the file directly to cloud storage, bypassing your servers completely.
* **FAANG Level:** How would you handle file chunking and resume paused uploads in Node.js?
  * **Answer:** Implement a chunked upload API using the HTML5 File API on the client-side. The client splits files into small chunks (e.g., 2MB each) and uploads them sequentially with an identifier and chunk index. The server saves these chunks to a temporary directory. If the upload pauses, the client queries the server for the last received chunk index and resumes from there. Once all chunks are received, the server merges them using write streams.
* **Scenario Based:** An attacker is trying to upload a script file containing malicious code (like `shell.js`) disguised as an image. How do you prevent this?
  * **Answer:** First, enforce strict file filters (like MIME type and extension validation). Second, use magic-number checking libraries (like `file-type`) that scan the file's binary header chunks to determine the actual file type, rather than relying on the file extension. Third, store uploaded files outside the public directory and disable code execution permissions on the upload folder.

## 13. Coding Challenge
* **Easy:** Write an Express middleware using Multer that restricts file uploads to PDF format only.
* **Medium:** Create a custom Writable Stream that calculates the SHA256 checksum of an incoming file stream on-the-fly as it is being uploaded.
* **Hard:** Implement a progress tracking system that emits the upload percentage to client connections via WebSockets during streaming.

## 14. Common Mistakes
* **Using the Original Filename Directly:** Saving files with client-provided names can lead to directory traversal attacks (e.g., uploading a file named `../../etc/passwd`). Always generate unique, sanitized names on the server.
* **Storing Files inside the Codebase Directory:** Uploading files to application folders causes code repos to grow excessively and redeploys may erase uploaded content. Always save uploads in a dedicated, external folder or cloud storage.
* **Failing to Handle Upload Errors:** Not catching size limit errors, causing the server process to crash or exit.

## 15. Best Practices
* **Enforce Size Limits:** Always define strict upload size limits to prevent Denial of Service (DoS) attacks.
* **Disable Execute Permissions:** Ensure the directory where uploaded files are stored has no execute permissions on the host system.
* **Offload to Cloud Storage:** Pipe files directly to cloud storage (like AWS S3 or Google Cloud Storage) instead of saving them locally.

## 16. Performance Tips
* Avoid processing or resizing images during the upload request thread. Save the raw file first, then delegate image optimization tasks to background worker threads or message queues.
* Tune internal stream buffers to match the network bandwidth of the server.

## 17. Security Considerations
* **File Bomb Attack:** Attackers upload zip archives that look small but expand to huge files. Use decompression limits when handling archives.
* **Metadata Exploitation:** Image files often contain EXIF metadata (with location and device details). Sanitize metadata before publishing images.

## 18. Advantages
* High efficiency in processing massive media files.
* Direct piping keeps memory usage low and predictable.
* Easy configuration using mature middleware ecosystems.

## 19. Disadvantages
* High complexity in parsing boundary structures manually.
* Security risks require careful validation at multiple layers.
* Cloud uploading adds network latency.

## 20. When to Use
* Uploading user profiles, PDFs, and document archives.
* Streaming video files directly to cloud CDNs.

## 21. When NOT to Use
* Storing metadata or simple config parameters where JSON API requests are more appropriate.

## 22. Comparison Table
| Feature / Tech | Multer (Disk/Memory Storage) | Busboy Streaming Parser | Pre-signed Cloud URLs |
|---|---|---|---|
| **Memory Usage** | High (buffers in RAM/disk) | Low (constant stream size) | Zero (bypasses server memory) |
| **Parsing Speed** | Medium | High | N/A (client uploads directly) |
| **Setup Complexity**| Low | Medium | High |
| **Best For** | Small files & rapid prototyping | Large files & high-traffic APIs | Huge media uploads & serverless |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
विस्तृत प्रश्न और उत्तर ऊपर अंग्रेजी अनुभाग (Section 12) में शामिल किए गए हैं। मुख्य विचार:
* **बफ़र बनाम स्ट्रीम:** बफ़र पूरी फ़ाइल को रैम में लोड करता है; स्ट्रीम इसे छोटे चंक्स में लिखकर रैम सुरक्षित रखती है।
* **दुर्भावनापूर्ण अपलोड से सुरक्षा:** फ़ाइल हेडर (मैजिक नंबर्स) की जांच करें, फ़ाइल एक्सटेंशन के आधार पर निर्णय न लें।

## 13. कोडिंग चुनौती (Coding Challenge)
* **आसान:** मल्टर का उपयोग करके केवल PDF फ़ाइलों को स्वीकार करने वाला फ़िल्टर लिखें।
* **मध्यम:** अपलोड के दौरान फ़ाइल का SHA256 चेकसम (checksum) ऑन-द-फ्लाई निकालने का स्ट्रीम कोड लिखें।
* **कठिन:** अपलोड प्रगति (upload progress) को ट्रैक करने और क्लाइंट को वास्तविक समय में सूचित करने का सिस्टम बनाएं।

## 14. सामान्य गलतियाँ (Common Mistakes)
* **मूल फ़ाइल नाम का उपयोग:** क्लाइंट-साइड नाम से फाइल सहेजने पर हैकर्स डायरेक्टरी ट्रैवर्सल (जैसे `../../file`) हमले कर सकते हैं।
* **प्रोजेक्ट फ़ोल्डर में सहेजना:** इससे कोड रीपो का आकार बढ़ता है और सर्वर रीस्टार्ट होने पर डेटा नष्ट होने का खतरा रहता है।

## 15. सर्वोत्तम अभ्यास (Best Practices)
* फ़ाइल आकार पर हमेशा सख्त सीमा लगाएं।
* अपलोड फ़ोल्डर के सिस्टम अधिकारों (execution permissions) को ब्लॉक रखें।
* उत्पादन में सीधे क्लाउड बकेट (S3) में डेटा पाइप करें।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
* मुख्य थ्रेड पर फ़ाइल प्रोसेसिंग या कंप्रेसिंग (जैसे इमेज रीसाइज़) न करें। इसे पृष्ठभूमि कार्यों (background workers) को सौंपें।

## 17. सुरक्षा विचार (Security Considerations)
* **मेटाडेटा लीक:** फ़ोटो अपलोड करते समय EXIF डेटा हटा दें, क्योंकि इसमें उपयोगकर्ता के स्थान (location) की जानकारी हो सकती है।

## 18. लाभ (Advantages)
* बड़े मीडिया फ़ाइलों को आसानी से संभालना।
* स्थिर और अनुमानित मेमोरी उपयोग।

## 19. कमियां (Disadvantages)
* बाइनरी डेटा पार्स करने में कोडिंग जटिलता।
* सुरक्षा का उच्च जोखिम।

## 20. कब उपयोग करें (When to Use)
* प्रोफाइल फ़ोटो, पीडीएफ दस्तावेज़ और बड़े वीडियो फ़ाइल अपलोड एंडपॉइंट्स में।

## 21. कब उपयोग न करें (When NOT to Use)
* जब केवल छोटा टेक्स्ट डेटा भेजना हो (JSON API अधिक उपयुक्त है)।

## 22. तुलना तालिका (Comparison Table)
तुलना तालिका का विवरण ऊपर अंग्रेजी खंड (Section 22) में दिया गया है।

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1:** How do I extract standard text fields from a multipart request using Busboy?
  * **Answer:** Listen to the `field` event: `busboy.on('field', (name, val) => { ... })`.
* **FAQ 2:** Why does Node.js not have a native multipart parser in the standard library?
  * **Answer:** Parsing multipart streams efficiently requires complex logic. Node.js focuses on providing low-level stream APIs, leaving parsing implementations to library ecosystems.

## 24. Summary
Multipart requests enable binary file transfers. Using stream-based parsers like Busboy allows servers to stream files directly to cloud storage, keeping RAM usage low and constant. Implementing size limits, filename sanitization, and MIME verification protects servers from exploitation.

## 25. Revision Notes
* **Boundary:** Multipart streams use boundaries to segment data.
* **Streams:** Always pipe file streams directly to destination to save RAM.
* **Sanitization:** Generate random filenames and restrict formats.

## 26. Cheat Sheet
```bash
# Upload a file using curl command line tool
curl -X POST -F "avatar=@/path/to/image.png" http://localhost:3000/upload-profile
```

## 27. Mind Map
```
                  File Upload
                       │
       ┌───────────────┴───────────────┐
       ▼                               ▼
 Buffer Upload                   Stream Upload
 (Load to RAM)                  (Pipe directly)
  - Multer Memory                 - Busboy
  - Limits RAM scale              - Low RAM footprint
  - Easy config                   - Ideal for large media
```

## 28. Practice Assignment
Create an Express server that parses a multipart upload request containing both an image file and a user description text field. Save the image with a unique filename and return the parsed metadata to the client.

## 29. Interview Notes
Emphasize:
* Always choose streams over memory buffers for processing files.
* Direct upload to S3 using pre-signed URLs is the preferred architecture for massive-scale systems.

## 30. Resources
* [W3C Multipart/form-data Specification](https://www.w3.org/TR/html401/interact/forms.html#h-17.13.4.2)
* [Busboy Streaming Parser GitHub](https://github.com/mscdex/busboy)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **FAQ 1:** बसबॉय में टेक्स्ट फ़ील्ड को फ़ाइल के साथ कैसे पढ़ा जाता है?
  * **उत्तर:** `field` इवेंट को सुनकर: `busboy.on('field', (name, val) => { ... })`।

## 24. सारांश (Summary)
मल्टीपार्ट अनुरोध बाइनरी डेटा भेजने का आधार हैं। बसबॉय जैसी लाइब्रेरी का उपयोग करके डेटा को सीधे क्लाउड स्टोरेज में स्ट्रीम किया जा सकता है, जिससे रैम सुरक्षित रहती है और सर्वर की कार्यक्षमता बढ़ती है।

## 25. रिवीजन नोट्स (Revision Notes)
* **स्ट्रीम:** बड़ी फाइलों के लिए हमेशा पाइप मैकेनिज्म का उपयोग करें।
* **सुरक्षा:** फ़ाइल नाम बदलें और आकार सीमित करें।

## 26. चीट शीट (Cheat Sheet)
कर्ल (curl) कमांड उदाहरण ऊपर अंग्रेजी अनुभाग (Section 26) में दिया गया है।

## 27. माइंड मैप (Mind Map)
माइंड मैप आरेख ऊपर अंग्रेजी अनुभाग (Section 27) में प्रदर्शित किया गया है।

## 28. अभ्यास असाइनमेंट (Practice Assignment)
एक एक्सप्रेस एपीआई बनाएं जो एक इमेज फ़ाइल और उपयोगकर्ता विवरण फ़ील्ड दोनों को एक साथ पार्स करे और सुरक्षित रूप से सहेजे।

## 29. इंटरव्यू नोट्स (Interview Notes)
साक्षात्कारकर्ता को बताएं कि बड़ी फ़ाइलों के लिए प्री-साइंड यूआरएल (pre-signed URLs) का उपयोग करना उद्योग का सर्वोत्तम अभ्यास (industry best practice) है।

## 30. संसाधन (Resources)
संसाधनों के लिंक्स ऊपर अंग्रेजी अनुभाग (Section 30) में सूचीबद्ध हैं।

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
* Explain Cheney's copying algorithm if memory allocation comes up. When discussing uploads, always highlight memory safety and CPU offloading.

## 32. Common Bugs & Debugging
* **Bug:** Uploaded files are corrupted mid-way.
* **Fix:** Ensure connection timeout values are adjusted for slow networks during large uploads.

## 33. Performance Notes
* Do not write files inside Docker containers locally. Direct uploads to S3 prevent container storage allocation limits from triggering.

## 34. Production Use Cases
* Scaled document repositories use serverless pre-signed upload URLs to reduce computational loads on API gateways.

## 35. Knowledge Check Quiz
1. **Question 1 (MCQ):** Which HTTP request encoding type is used to upload files?
   * A) application/json
   * B) text/plain
   * C) multipart/form-data
   * D) application/x-www-form-urlencoded
   * **Answer:** [C] with explanation: The `multipart/form-data` encoding is standard for wrapping binary files inside HTTP payloads.
2. **True/False:** Memory-based upload parsers are recommended for production systems handling video uploads.
   * **Answer:** False. Buffering large video files in RAM will exhaust server memory and trigger OOM crashes.

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
* फ़ाइल अपलोड प्रदर्शन पर बात करते समय मेमोरी-सुरक्षा और रैम उपयोग की स्थिरता पर ध्यान केंद्रित करें।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
* **त्रुटि:** धीमी गति वाले नेटवर्क कनेक्शन पर फ़ाइल अपलोड का बीच में ही फेल (fail) होना।
* **समाधान:** एक्सप्रेस सर्वर में सॉकेट कनेक्शन टाइमआउट को बढ़ाएं।

## 33. प्रदर्शन नोट्स (Performance Notes)
* डॉकर कंटेनर में कभी भी स्थानीय डिस्क पर अपलोड न सहेजें; सीधे बाहरी क्लाउड स्टोरेज का उपयोग करें।

## 34. Production Use Cases
* बड़े मीडिया प्लेटफॉर्म्स API सर्वर पर लोड कम करने के लिए सीधे बकेट अपलोड आर्किटेक्चर का उपयोग करते हैं।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
* बहुविकल्पीय प्रश्न और स्पष्टीकरण ऊपर अंग्रेजी अनुभाग में उपलब्ध हैं।

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Logging](31-logging.md)**
* **→ [GraphQL](33-graphql.md)**
