# Node.js LTS Master Cheat Sheet | नोड.जीएस मास्टर चीट शीट

A production-ready reference guide for the latest Node.js LTS version.

---

## 1. Process & Command Line | प्रोसेस और कमांड लाइन

```javascript
import process from 'node:process';

// Get current working directory
const cwd = process.cwd();

// Get environment variables
const env = process.env.NODE_ENV;

// Read Command line arguments (argv)
const args = process.argv.slice(2);

// Graceful exit codes
process.exit(0); // Success
process.exit(1); // Failure/Error
```

---

## 2. File System (Async Promises) | फाइल सिस्टम (एसिंक्रोनस)

```javascript
import fs from 'node:fs/promises';

// Write to file
await fs.writeFile('data.txt', 'Hello Node.js', 'utf8');

// Read from file
const content = await fs.readFile('data.txt', 'utf8');

// Check if file exists
try {
  await fs.access('data.txt');
  console.log('File exists');
} catch {
  console.log('File does not exist');
}
```

---

## 3. Buffers & Streams | बफ़र्स और स्ट्रीम्स

```javascript
import { Buffer } from 'node:buffer';
import fs from 'node:fs';

// Buffer allocation
const buf = Buffer.alloc(10);
buf.write('Node.js', 'utf8');

// Pipe ReadStream to WriteStream
const reader = fs.createReadStream('large-input.log');
const writer = fs.createWriteStream('large-output.log');
reader.pipe(writer);
```

---

## 4. HTTP Server | एचटीटीपी सर्वर

```javascript
import http from 'node:http';

const server = http.createServer((req, res) => {
  if (req.url === '/api' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true }));
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(3000, () => console.log('Listening on port 3000'));
```

---

## 5. Environment Variables Setup | एनवायरनमेंट वेरिएबल्स

```bash
# Production setup command
NODE_ENV=production PORT=8080 node server.js
```
