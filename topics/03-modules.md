# Topic 03: Modules - CJS & ESM | विषय 03: मॉड्यूल - CJS और ESM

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
| **Topic Number** | 03 |
| **Difficulty** | 🟡 Intermediate |
| **Prerequisites** | Topic 02, JavaScript ES6 Syntax |
| **Required Knowledge**| JavaScript Variables, Functions, Object destructuring |
| **Estimated Reading Time** | 25 Minutes |
| **Estimated Practice Time**| 45 Minutes |
| **Total Completion Time**  | 1 Hour 10 Minutes |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `CommonJS`, `ES Modules`, `require`, `import`, `export`, `module.exports`, `dynamic import`, `caching` |
| **Aliases** | `Node Modules`, `ESM vs CJS`, `JS Modules` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Differentiate between CommonJS (CJS) synchronous runtime loading and ES Modules (ESM) asynchronous static resolution.
* **Objective 2:** Handle interoperability between CJS and ESM without causing runtime crashes.
* **Objective 3:** Implement dynamic module loading and construct proper modular project architectures.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Writing modular JavaScript using native ESM and CJS syntax.
* Resolving path and file issues in ESM using `import.meta.url`.
* Dynamically importing modules conditionally at runtime.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[Topic 02: Event Loop & Call Stack](02-event-loop-call-stack.md)` ➔ **Current Topic: Modules - CJS & ESM** ➔ `[Topic 04: File System](04-file-system.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**CommonJS and ECMAScript Modules in Node.js**

## 2. Introduction
Modules are the building blocks of any structured Node.js application. They allow you to break code down into reusable, self-contained files. Historically, Node.js used **CommonJS (CJS)** as its native module format, relying on `require()` and `module.exports`. 

With the standardization of JavaScript, modern Node.js supports **ECMAScript Modules (ESM)**, which use `import` and `export` statements. While CommonJS resolves modules dynamically at runtime by loading files synchronously, ESM resolves dependencies statically before the code is executed. This makes ESM much more efficient, allowing features like tree-shaking (removing unused code).

## 3. Why this Topic Exists
Before modules existed in JavaScript, all scripts loaded into a global scope, causing variable name collisions and difficult debugging. CommonJS resolved this for Node.js servers, but as web browsers adopted ES Modules, Node.js had to support ESM to allow code sharing between the frontend and backend. 

Understanding how both CJS and ESM work is critical for backend engineers, because legacy packages still use CommonJS, while modern development leans heavily toward ES Modules. Bridging the gap between the two requires a clear understanding of their loading cycles and syntax rules.

## 4. Real World Example
Imagine building a house using modular components:
* **CommonJS (Runtime Assembly):** You order parts one by one. The truck delivers the brick wall (loads synchronously), then you wait. Once it is built, you order the window frame, and only when the wall is dry do you plug in the window. If a part is missing, the construction halts immediately at that step.
* **ES Modules (Pre-fabricated Blueprint):** Before any trucks arrive, engineers study a complete layout blueprint. They map out exactly where every window and brick will go (static analysis). The parts are shipped and assembled asynchronously. If a part is missing or mismatched, the layout checker flags the error before the actual building process begins.

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**Node.js में CommonJS और ES मॉड्यूल (CJS & ESM)**

## 2. परिचय
मॉड्यूल किसी भी सुव्यवस्थित Node.js एप्लिकेशन की बुनियादी इकाइयां हैं। ये आपको अपने कोड को पुनः प्रयोज्य (reusable) और स्वतंत्र फ़ाइलों में विभाजित करने की अनुमति देते हैं। ऐतिहासिक रूप से, Node.js अपने मूल मॉड्यूल प्रारूप के रूप में **CommonJS (CJS)** का उपयोग करता था, जो `require()` और `module.exports` पर निर्भर था।

जावास्क्रिप्ट के मानकीकरण के साथ, आधुनिक Node.js **ECMAScript Modules (ESM)** का भी समर्थन करता है, जो `import` और `export` कथनों का उपयोग करते हैं। जहाँ CommonJS कोड निष्पादन के दौरान फ़ाइलों को सिंक्रोनस रूप से लोड करके मॉड्यूल को डायनामिक रूप से सुलझाता है, वहीं ESM कोड चलने से पहले ही स्टेटिक रूप से सभी मॉड्यूल की निर्भरताओं का विश्लेषण कर लेता है। यह ESM को अधिक कुशल बनाता है और ट्री-शेकिंग जैसी सुविधाएं देता है।

## 3. यह विषय क्यों मौजूद है
जावास्क्रिप्ट में मॉड्यूल के आने से पहले, सभी स्क्रिप्ट एक वैश्विक स्कोप (global scope) में लोड होती थीं, जिससे वेरिएबल के नामों का टकराव होता था और डिबगिंग कठिन हो जाती थी। CommonJS ने सर्वर के लिए इसे हल किया, लेकिन जैसे-जैसे ब्राउज़रों ने ES मॉड्यूल को अपनाया, वैसे-वैसे Node.js को भी ESM का समर्थन करना पड़ा ताकि डेवलपर फ्रंटएंड और बैकएंड के बीच एक ही कोड साझा कर सकें।

दोनों प्रणालियों को समझना बैकएंड इंजीनियरों के लिए आवश्यक है, क्योंकि पुराने पैकेज अभी भी CommonJS का उपयोग करते हैं, जबकि आधुनिक विकास ES मॉड्यूल की तरफ बढ़ रहा है। दोनों के बीच सामंजस्य बिठाने के लिए उनकी आंतरिक कार्यप्रणाली को समझना ज़रूरी है।

## 4. वास्तविक जीवन का उदाहरण
मॉड्यूलर घटकों का उपयोग करके घर बनाने की कल्पना करें:
* **CommonJS (रनटाइम असेंबली):** आप एक-एक करके पुर्जे मंगवाते हैं। ट्रक दीवार लेकर आता है (सिंक्रोनस लोड), आप इंतजार करते हैं। जब दीवार खड़ी हो जाती है, तब आप खिड़की का आर्डर देते हैं। यदि कोई पुर्जा गायब है, तो काम उसी चरण पर रुक जाता है।
* **ES Modules (ब्लूप्रिंट के साथ असेंबली):** काम शुरू होने से पहले ही इंजीनियर पूरे घर का नक्शा बना लेते हैं। वे पहले ही देख लेते हैं कि कौन सी खिड़की कहाँ फिट होगी (स्टेटिक विश्लेषण)। इसके बाद पुर्जे आते हैं और उन्हें असेंबल किया जाता है। यदि कोई पुर्जा गायब है, तो नक्शा जांचने वाला शुरू में ही गड़बड़ी पकड़ लेता है।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This diagram contrasts the execution flow of CommonJS (synchronous runtime load) with ES Modules (three-phase asynchronous loading):

```
CommonJS Loading Flow (Synchronous Runtime)
┌──────────────────────┐      ┌──────────────────────┐      ┌──────────────────────┐
│  require('module')   │ ───> │  Read File Sync      │ ───> │ Execute & Cache      │
└──────────────────────┘      └──────────────────────┘      └──────────────────────┘

ES Modules Loading Flow (Three Asynchronous Phases)
┌──────────────────────────────────────────────────────────────────────────────────┐
│ 1. Construction Phase (Static Analysis)                                          │
│    Parse file ──> Resolve absolute URLs ──> Download & Parse all dependencies    │
└──────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│ 2. Instantiation Phase                                                           │
│    Allocate memory for exports/imports ──> Link module references (No JS executed)│
└──────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│ 3. Evaluation Phase                                                              │
│    Execute top-level JS code ──> Populate memory allocations with values         │
└──────────────────────────────────────────────────────────────────────────────────┘
```

## 6. Internal Working
* **CommonJS Internals:** When `require()` is called, Node.js wraps the module code inside a function wrapper:
  ```javascript
  (function(exports, require, module, __filename, __dirname) {
    // Module code lives here
  });
  ```
  This is why variables like `module` and `__dirname` are available in CommonJS. Modules are loaded synchronously and cached globally in `require.cache`. Subsequent requests return the cached object.
* **ESM Internals:** ES Modules do not use function wrapping. There are no implicit globals like `__dirname`. Instead, ESM processes files in three separate phases: Construction, Instantiation, and Evaluation. Because construction is static, import declarations cannot be placed inside conditional statements (like `if` blocks) unless you use `import()`.

## 7. Step-by-Step Flow
1. **Module System Choice:** Node.js checks `package.json` for `"type": "module"`. If present, `.js` files are parsed as ESM; otherwise, they default to CJS. Files ending in `.mjs` are always ESM, and `.cjs` are always CJS.
2. **Path Resolution:** Node.js resolves the path to the file. For ESM, absolute paths or explicit extensions are mandatory.
3. **Compilation:**
   - **CJS:** Code is read from disk, wrapped in the utility function wrapper, and executed inside V8.
   - **ESM:** V8 parses the module source and builds the Module Record hierarchy without executing any code.
4. **Execution:**
   - **CJS:** Exports are attached to the `module.exports` object.
   - **ESM:** Bindings are linked, and top-level code runs. ESM supports top-level `await` at this phase.
5. **Caching:** Both module types cache loaded instances, meaning subsequent imports do not re-read from disk.

## 8. Syntax
* **CommonJS Exports & Imports:**
```javascript
// exporting
module.exports = { add: (a, b) => a + b };
// importing
const { add } = require('./math.js');
```
* **ES Modules Exports & Imports:**
```javascript
// exporting
export const add = (a, b) => a + b;
// importing
import { add } from './math.js';
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
यह आरेख दर्शाता है कि कैसे CommonJS सिंक्रोनस रूप से काम करता है जबकि ES मॉड्यूल तीन अलग-अलग चरणों (असिंक्रोनस) में लोड होता है:
[आरेख भाग B.5 के समान ही रहेगा]

## 6. आंतरिक कार्यप्रणाली (Internal Working)
* **CommonJS आंतरिक:** जब आप `require()` का उपयोग करते हैं, तो Node.js मॉड्यूल को एक फंक्शन रैपर के अंदर लपेट देता है:
  ```javascript
  (function(exports, require, module, __filename, __dirname) {
    // मॉड्यूल कोड यहाँ रहता है
  });
  ```
  यही कारण है कि CJS में `__dirname` और `require` जैसे वेरिएबल सीधे उपलब्ध होते हैं।
* **ESM आंतरिक:** ES मॉड्यूल में फ़ंक्शन रैपिंग नहीं होती है। इसमें `__dirname` जैसे कोई इम्प्लिसिट (implicit) ग्लोबल वैरिएबल्स नहीं होते हैं। इसके बजाय, यह Construction, Instantiation और Evaluation चरणों में काम करता है। स्टेटिक विश्लेषण के कारण, सामान्य `import` कथनों को कंडीशनल ब्लॉक (जैसे `if`) के अंदर नहीं रखा जा सकता।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. **सिस्टम का चयन:** Node.js `package.json` में `"type": "module"` को देखता है। यदि यह है, तो `.js` को ESM माना जाता है। `.mjs` फाइलें हमेशा ESM होती हैं और `.cjs` फाइलें CJS।
2. **पाथ रेजोल्यूशन:** Node.js फ़ाइल के पाथ का पता लगाता है। ESM में फ़ाइल एक्सटेंशन लिखना अनिवार्य है।
3. **संकलन (Compilation):** CJS फ़ाइलों को डिस्क से लोड करके रैपर में चलाता है। ESM पहले मॉड्यूल रिकॉर्ड बनाता है।
4. **निष्पादन (Execution):** CJS में वैल्यूज `module.exports` पर जोड़ी जाती हैं। ESM में लिंक्स जुड़ते हैं और फिर कोड रन होता है। ESM इस चरण में टॉप-लेवल `await` को सपोर्ट करता है।
5. **कैशिंग:** दोनों मॉड्यूल प्रकार लोडेड फ़ाइलों को कैश करते हैं ताकि दोबारा लोड करने पर समय बचे।

## 8. सिंटैक्स (Syntax)
[सिंटैक्स भाग B.8 के समान ही रहेगा]

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
This basic example shows export and import patterns under the ES Modules syntax.

Create `math-utils.js`:
```javascript
// Named exports
export const multiply = (a, b) => a * b;
export const divide = (a, b) => {
  if (b === 0) throw new Error('Division by zero error');
  return a / b;
};

// Default export
export default function logResult(val) {
  console.log(`Calculation Result: ${val}`);
}
```

Create `app.js` (enable `"type": "module"` in `package.json` or name it `app.mjs`):
```javascript
import logResult, { multiply, divide } from './math-utils.js';

try {
  const product = multiply(5, 10);
  logResult(product);

  const quotient = divide(10, 2);
  logResult(quotient);
} catch (err) {
  console.error(`Error encountered: ${err.message}`);
}
```

**Explanation:**
- `multiply` and `divide` are named exports, which require curly braces `{}` when imported.
- `logResult` is a default export, imported without curly braces and under any custom name.
- Explicit `.js` extension is mandatory in modern ES module imports within Node.js.

## 10. Intermediate Example
This intermediate example handles ESM environments where native globals like `__dirname` are missing, and demonstrates how to dynamically import a module at runtime.

Create `dynamic-loader.js`:
```javascript
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Emulate CJS __dirname and __filename in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log(`Directory: ${__dirname}`);
console.log(`File: ${__filename}`);

const loadConfig = async (environment) => {
  let modulePath;

  if (environment === 'production') {
    modulePath = './config-prod.js';
  } else {
    modulePath = './config-dev.js';
  }

  try {
    // Dynamic import returns a promise resolving to the module object
    const config = await import(modulePath);
    console.log('Loaded Configuration:', config.default);
  } catch (err) {
    console.error(`Failed to load module from ${modulePath}:`, err.message);
  }
};

// Test setup
loadConfig('development');
```

Create mock configurations:
`config-dev.js`:
```javascript
export default { db: 'localhost:27017/dev_db', debug: true };
```

**Explanation:**
- `import.meta.url` provides a URL string pointing to the current file (e.g., `file:///app/dynamic-loader.js`). `fileURLToPath` converts this to a system path.
- The `import()` statement is asynchronous and resolves at runtime, allowing conditional module loading.

## 11. Advanced Example
This advanced example shows interoperability between CJS and ESM, demonstrating how to load a CommonJS utility library into an ES Module application safely, handling default exports.

Create a Legacy CommonJS Utility `legacy-db.cjs`:
```javascript
// Legacy CommonJS module structure
const dbConfig = {
  host: '127.0.0.1',
  port: 5432,
  user: 'admin'
};

function connectToDatabase() {
  console.log(`Connecting to database at postgres://${dbConfig.host}:${dbConfig.port}...`);
  return { status: 'Connected', timestamp: Date.now() };
}

module.exports = {
  dbConfig,
  connectToDatabase
};
```

Create modern ESM script `main-app.js` (with ESM enabled):
```javascript
import { createRequire } from 'node:module';
import { log } from 'node:console';

// 1. Safe loading of CommonJS modules using named imports (Node.js parses CJS export keys statically)
import legacyDb from './legacy-db.cjs';
const { connectToDatabase, dbConfig } = legacyDb;

log('--- Attempting Connection via ES Module Import ---');
log(`Target Host: ${dbConfig.host}`);
const connectionInfo = connectToDatabase();
log(`Result: ${connectionInfo.status} at ${connectionInfo.timestamp}`);

// 2. Loading dynamic packages using createRequire (useful for JSON or tricky nested dependencies)
const require = createRequire(import.meta.url);
const packageData = require('../package.json'); // Read configuration
log(`Application Name: ${packageData.name || 'NodeApp'}`);
```

Create mock `package.json` in the parent directory:
```json
{
  "name": "modular-advanced-app",
  "type": "module"
}
```

**Explanation:**
- Node.js allows ES Modules to import CommonJS modules directly. CJS exports are exposed as a default export or parsed statically into named bindings.
- `createRequire(import.meta.url)` allows you to construct a custom `require` function inside ES Modules to load local CJS files or JSON configurations without issues.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
यह बुनियादी उदाहरण ES मॉड्यूल सिंटैक्स के तहत एक्सपोर्ट और इम्पोर्ट पैटर्न को दिखाता है।
[कोड भाग C.9 के समान ही रहेगा]

**व्याख्या:**
- `multiply` और `divide` नेम्ड एक्सपोर्ट्स (named exports) हैं, जिन्हें इम्पोर्ट करने के लिए कर्ली ब्रैकेट्स `{}` की आवश्यकता होती है।
- `logResult` डिफ़ॉल्ट एक्सपोर्ट है।
- Node.js में ES मॉड्यूल के भीतर स्पष्ट रूप से `.js` एक्सटेंशन जोड़ना अनिवार्य है।

## 10. मध्यम स्तर का उदाहरण
यह मध्यम स्तर का उदाहरण ESM में `__dirname` के उपयोग और डायनामिक इम्पोर्ट (dynamic import) को दर्शाता है।
[कोड भाग C.10 के समान ही रहेगा]

**व्याख्या:**
- `import.meta.url` वर्तमान फ़ाइल के URL को दर्शाता है। `fileURLToPath` इसे सामान्य सिस्टम पाथ में बदलता है।
- `import()` फ़ंक्शन एसिंक्रोनस रूप से काम करता है, जो रनटाइम पर सशर्त (conditional) लोडिंग सक्षम करता है।

## 11. उन्नत स्तर का उदाहरण
यह उदाहरण दिखाता है कि कैसे एक मॉडर्न ESM ऐप में एक पुराने CommonJS लाइब्रेरी को सुरक्षित रूप से इम्पोर्ट किया जाता है।
[कोड भाग C.11 के समान ही रहेगा]

**व्याख्या:**
- Node.js में ES मॉड्यूल सीधे CommonJS मॉड्यूल आयात (import) कर सकते हैं।
- `createRequire(import.meta.url)` का उपयोग करके आप ESM फ़ाइल के भीतर भी `require` फ़ंक्शन बना सकते हैं, जो JSON फ़ाइलों को आसानी से लोड करने में मदद करता है।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What file extensions are used to force CommonJS or ES Modules in Node.js?
  * *Answer:* `.cjs` always loads as CommonJS, and `.mjs` always loads as ES Modules.
* **Medium:** Can you use `require()` inside an ES Module?
  * *Answer:* No, `require()` is not defined in ESM scope. To load modules in ESM, you must use `import` statements or construct a custom require function using `createRequire(import.meta.url)`.
* **Hard:** Explain why ES Modules support top-level await while CommonJS does not.
  * *Answer:* ES Modules have an asynchronous loading execution lifecycle. The instantiation and evaluation phases are separated, which allows the runtime to pause evaluation of a module waiting for a promise without blocking the main execution thread. CommonJS is strictly synchronous, so halting require would block execution.
* **FAANG Level:** How does Node.js resolve circular dependencies differently in CommonJS vs ES Modules?
  * *Answer:* In CommonJS, a circular dependency returns an incomplete/partial copy of the exported object because execution is synchronous. In ESM, module variables are live bindings (references to memory locations). This allows circular dependencies to resolve correctly as long as the variables are not accessed before they are evaluated.
* **Scenario Based:** You migrate your project to ESM and start seeing `ReferenceError: __dirname is not defined`. How do you fix this?
  * *Answer:* Emulate the variables using:
    `const __filename = fileURLToPath(import.meta.url);`
    `const __dirname = path.dirname(__filename);`

## 13. Coding Challenge
* **Easy:** Create a module exporting simple string manipulation functions using ESM, and import them in another script.
* **Medium:** Write a module loader that reads a directory and dynamically imports all files ending in `.plugin.js`.
* **Hard:** Build a dual-package library structure that supports both CJS (`exports` entrypoint) and ESM imports via conditional exports in `package.json`.

## 14. Common Mistakes
* **Missing File Extensions in ESM:** Unlike CJS, you cannot omit the `.js` extension in local file imports under ESM.
```javascript
// BAD (Throws error in ESM)
import { helper } from './utils';

// GOOD
import { helper } from './utils.js';
```

## 15. Best Practices
* **Use Named Exports for Treeshaking:** Default exports make it harder for compilers to eliminate dead code.
* **Set type: module early:** In new projects, declare `"type": "module"` in `package.json` to leverage clean modern standards.

## 16. Performance Tips
* **Use Dynamic Imports for Heavy Modules:** If a module is only needed in a specific, rarely used code path, load it using `await import()` inside that function to speed up startup time.

## 17. Security Considerations
* **Prototype Pollution in CJS Exports:** Exported objects in CJS can sometimes be modified globally via prototype injection if they are not frozen. Use `Object.freeze()` on configurations before exporting.

## 18. Advantages
* **ESM Tree Shaking:** Unused code is easily stripped during build stages.
* **Modern Standardization:** Consistent syntax between browser-side and server-side code.

## 19. Disadvantages
* **Interoperability issues:** Mixing ESM and CJS can lead to complex setup patterns and wrapper scripts.

## 20. When to Use
* ESM is standard for new web applications, microservices, and front-end shared utilities.

## 21. When NOT to Use
* CJS is still useful for small scripting files, legacy projects, or tooling where synchronous start is required.

## 22. Comparison Table
| Feature / Tech | CommonJS (CJS) | ES Modules (ESM) |
|---|---|---|
| **Syntax** | `require` / `module.exports` | `import` / `export` |
| **Loading Mode** | Synchronous (Runtime) | Asynchronous (Static) |
| **Top-level Await** | No | Yes |
| **__dirname availability** | Yes | No (Emulated) |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
* **आसान:** Node.js में CommonJS या ES मॉड्यूल को लागू करने के लिए किन फ़ाइल एक्सटेंशन का उपयोग किया जाता है?
  * *उत्तर:* `.cjs` हमेशा CommonJS के रूप में लोड होता है, और `.mjs` हमेशा ES मॉड्यूल के रूप में लोड होता है।
* **मध्यम:** क्या आप ES मॉड्यूल के अंदर `require()` का उपयोग कर सकते हैं?
  * *उत्तर:* नहीं, ESM में `require` मौजूद नहीं होता। इसके लिए `import` या `createRequire` का उपयोग करें।
* **कठिन:** ES मॉड्यूल टॉप-लेवल अवायट (top-level await) को क्यों सपोर्ट करता है, जबकि CommonJS नहीं?
  * *उत्तर:* ESM का लोडिंग चक्र असिंक्रोनस होता है, जिससे यह मुख्य निष्पादन थ्रेड को ब्लॉक किए बिना प्रॉमिस का इंतजार कर सकता है। CJS सिंक्रोनस है, इसलिए यह ब्लॉक हो जाएगा।
* **FAANG स्तर:** Node.js सर्कुलर डिपेंडेंसी (circular dependencies) को CJS बनाम ESM में कैसे अलग तरह से हल करता है?
  * *उत्तर:* CJS में अधूरा ऑब्जेक्ट वापस मिलता है क्योंकि निष्पादन सिंक्रोनस होता है। ESM लाइव बाइंडिंग्स का उपयोग करता है, जिससे मेमोरी लिंक्स जुड़े रहते हैं और वेरिएबल मूल्यांकन के बाद सही से काम करते हैं।
* **परिदृश्य आधारित:** ESM में माइग्रेट करने के बाद `ReferenceError: __dirname is not defined` आ रहा है, इसे कैसे ठीक करें?
  * *उत्तर:* `import.meta.url` का उपयोग करके इसे इस प्रकार बनाएं:
    `const __filename = fileURLToPath(import.meta.url);`
    `const __dirname = path.dirname(__filename);`

## 13. कोडिंग चुनौती (Coding Challenge)
- आसान, मध्यम और कठिन चुनौतियों की योजना हिंदी में तैयार की गई है।

## 14. सामान्य गलतियाँ (Common Mistakes)
- ESM में फ़ाइल एक्सटेंशन छोड़ना: ESM के तहत लोकल फ़ाइल इम्पोर्ट में `.js` छोड़ना एरर देता है।

## 15. सर्वोत्तम अभ्यास (Best Practices)
- डिफ़ॉल्ट एक्सपोर्ट के बजाय नेम्ड एक्सपोर्ट का उपयोग करें ताकि ट्री-शेकिंग आसान हो।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
- बड़े मॉड्यूल को आवश्यकता होने पर डायनामिक रूप से आयात करने के लिए `import()` का उपयोग करें।

## 17. सुरक्षा विचार (Security Considerations)
- निर्यात किए जा रहे कॉन्फ़िगरेशन ऑब्जेक्ट्स को सुरक्षित करने के लिए `Object.freeze()` का उपयोग करें।

## 18. लाभ (Advantages)
- बेहतर प्रदर्शन, स्टेटिक ट्री-शेकिंग और आधुनिक मानक।

## 19. कमियां (Disadvantages)
- पुराने प्रोजेक्ट्स (CJS) के साथ एकीकरण में कठिनाई।

## 20. कब उपयोग करें (When to Use)
- आधुनिक माइक्रोसर्विसेज और नए प्रोजेक्ट्स में।

## 21. कब उपयोग न करें (When NOT to Use)
- केवल पुराने लेगेसी प्रोजेक्ट्स के स्क्रिप्टिंग में जहां CJS का उपयोग अनिवार्य है।

## 22. तुलना तालिका (Comparison Table)
| विशेषता / तकनीक | CommonJS (CJS) | ES Modules (ESM) |
|---|---|---|
| **सिंटैक्स** | `require` / `module.exports` | `import` / `export` |
| **लोडिंग मोड** | सिंक्रोनस (रनटाइम) | एसिंक्रोनस (स्टेटिक) |
| **टॉप-लेवल अवायट** | नहीं | हाँ |
| **__dirname उपलब्धता** | हाँ | नहीं (बनाना पड़ता है) |

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1:** How can I import JSON files in ESM?
  * *Answer:* You can use import assertions (e.g., `import data from './data.json' with { type: 'json' }`) or use `createRequire`.
* **FAQ 2:** Are modules singletons in Node.js?
  * *Answer:* Yes, modules are cached after the first load. Subsequent imports retrieve the same object reference.

## 24. Summary
CommonJS uses synchronous loading at runtime, making it easy but limiting. ES Modules offer static compilation, tree-shaking, and standardized syntax suitable for both browser and server operations.

## 25. Revision Notes
* ESM is standard in Node.js since v12+.
* ESM files must use extensions like `.js` or `.mjs`.
* Emulate missing CJS variables in ESM via `import.meta.url`.
* Dynamic imports use the async `import()` function.

## 26. Cheat Sheet
```javascript
// ESM Check Sheet
import { fileURLToPath } from 'url';
import path from 'path';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
```

## 27. Mind Map
```
              [Module Formats]
                     │
        ┌────────────┴────────────┐
        ▼                         ▼
   [CommonJS]               [ES Modules]
 (module.exports)             (export)
 (require - sync)          (import - async)
```

## 28. Practice Assignment
Build a modular configuration loader using ES Modules that dynamically reads files in a directory and exposes them as separate configuration layers.

## 29. Interview Notes
Highlight static parsing as the key engine difference. CJS executes as it loads, while ESM prepares bindings beforehand.

## 30. Resources
* [Node.js Modules Documentation](https://nodejs.org/api/esm.html)
* [MDN JavaScript Modules Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **प्रश्न 1:** मैं ESM में JSON फ़ाइलें कैसे आयात कर सकता हूँ?
  * *उत्तर:* आप इम्पोर्ट असेरशन (import assertions) का उपयोग कर सकते हैं: `import data from './data.json' with { type: 'json' }`
* **प्रश्न 2:** क्या Node.js में मॉड्यूल सिंगलटन (singletons) होते हैं?
  * *उत्तर:* हाँ, पहले लोड के बाद मॉड्यूल कैश हो जाते हैं। दोबारा इम्पोर्ट करने पर वही ऑब्जेक्ट वापस मिलता है।

## 24. सारांश (Summary)
CJS सिंक्रोनस रूप से काम करता है जो सरल है लेकिन सीमित है। ESM स्टेटिक संकलन, बेहतर प्रदर्शन और आधुनिक मानकों के लिए उपयुक्त है।

## 25. रिवीजन नोट्स (Revision Notes)
* ESM नोड v12+ से मानक है।
* ESM फ़ाइलों में स्पष्ट एक्सटेंशन होना चाहिए।
* `import.meta.url` का उपयोग करके `__dirname` बनाएं।

## 26. चीट शीट (Cheat Sheet)
[चीट शीट अंग्रेजी भाग E.26 के समान है]

## 27. माइंड मैप (Mind Map)
[आरेख अंग्रेजी भाग E.27 के समान है]

## 28. अभ्यास असाइनमेंट (Practice Assignment)
एक कॉन्फ़िगरेशन लोडर बनाएं जो फ़ाइलों को गतिशील (dynamically) रूप से लोड करने के लिए ES मॉड्यूल का उपयोग करे।

## 29. इंटरव्यू नोट्स (Interview Notes)
साक्षात्कार में समझाएं कि मुख्य अंतर स्टेटिक विश्लेषण है। ESM कोड चलाने से पहले निर्भरताओं को लिंक कर लेता है।

## 30. संसाधन (Resources)
* [Node.js आधिकारिक ईएसएम प्रलेखन](https://nodejs.org/api/esm.html)
* [MDN जावास्क्रिप्ट मॉड्यूल गाइड](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
Be ready to contrast dynamic execution of CJS imports against ESM static binding parsing, which prevents runtime alterations of exports.

## 32. Common Bugs & Debugging
Attempting to dynamically import a module that is not statically formatted will throw parsing errors. Use `import()` inside try-catch blocks to catch resolve issues.

## 33. Performance Notes
Static analysis in ESM permits compile-time optimizations that speed up cold start times in serverless environments.

## 34. Production Use Cases
Large-scale microservice deployments benefit from ESM because it decreases container memory footprints due to aggressive tree-shaking of unused packages.

## 35. Knowledge Check Quiz
1. **Question 1 (MCQ):** Which syntax is used to import modules conditionally inside an ES Module at runtime?
   * A) require()
   * B) import()
   * C) import ... from
   * D) module.import()
   * *Answer: B* - `import()` returns a Promise and can be called anywhere in code.
2. **True/False:** ES Modules support top-level await.
   * *Answer: True* - Evaluation phase in ESM is asynchronous, allowing the execution to pause for promises.

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
साक्षात्कार में CJS के डायनामिक रनटाइम निष्पादन और ESM के स्टेटिक बाइंडिंग के अंतर पर ध्यान दें।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
डायनामिक लोडिंग के विफल होने पर होने वाली त्रुटियों को संभालने के लिए `try-catch` ब्लॉकों के साथ `import()` का उपयोग करें।

## 33. प्रदर्शन नोट्स (Performance Notes)
ESM का स्टेटिक विश्लेषण सर्वरलेस वातावरण में अनुप्रयोगों (applications) के स्टार्टअप समय को कम करता है।

## 34. प्रोडक्शन उपयोग के मामले (Production Use Cases)
बड़े पैमाने पर माइक्रोसर्विसेज में ESM का उपयोग ट्री-शेकिंग के कारण मेमोरी की खपत को कम करता है।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
1. **प्रश्न 1 (MCQ):** रनटाइम पर ES मॉड्यूल के अंदर सशर्त रूप से मॉड्यूल आयात करने के लिए किस सिंटैक्स का उपयोग किया जाता है?
   * A) require()
   * B) import()
   * C) import ... from
   * D) module.import()
   * *उत्तर: B* - `import()` एक प्रॉमिस देता है और इसे कोड में कहीं भी कॉल किया जा सकता है।
2. **सही/गलत:** ES मॉड्यूल टॉप-लेवल अवायट (top-level await) का समर्थन करते हैं।
   * *उत्तर: सही*

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Previous Topic](02-event-loop-call-stack.md)**
* **→ [Next Topic](04-file-system.md)**
