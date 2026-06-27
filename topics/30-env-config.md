# 🟢 Topic 30: Environment Variables | विषय 30: पर्यावरण चर (Environment Variables)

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
| **Topic Number** | 30 |
| **Difficulty** | 🟢 Beginner |
| **Prerequisites** | Topic 01 (Core Concepts), Topic 03 (Modules) |
| **Required Knowledge**| JSON structures, basic shell command lines, ESM imports |
| **Estimated Reading Time** | 15 Minutes |
| **Estimated Practice Time**| 30 Minutes |
| **Total Completion Time**  | 45 Minutes |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `Environment Variables`, `Configuration`, `dotenv`, `--env-file`, `process.env`, `Twelve-Factor App` |
| **Aliases** | `Env Config`, `Node.js Configuration`, `dotenv in Node` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Understand the role of environment variables in separating code from runtime configuration.
* **Objective 2:** Utilize native Node.js v20+ CLI configuration loading flags (`--env-file`) to load secrets.
* **Objective 3:** Implement structured configuration validation schemas to prevent application boots with invalid states.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Accessing operating system variables using global `process.env`.
* Loading configurations from `.env` files natively without third-party dependencies.
* Creating production-grade configuration validation wrapper modules.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[Memory Management](29-memory-management.md)` ➔ **Current Topic: Environment Variables** ➔ `[Logging](31-logging.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**Environment Variables and Configuration Management in Node.js**

## 2. Introduction
Environment variables are key-value pairs defined at the operating system or container host level. They allow applications to adapt their behavior dynamically based on the environment they are running in (e.g., local development machine, staging cluster, or live production environment) without requiring any changes to the source code.

In Node.js, environment variables are exposed globally through the global object under `process.env`. Historically, Node.js required third-party libraries (like `dotenv`) to parse configuration files. In Node.js v20.6.0+, native support was introduced, allowing developers to pass `.env` files directly via CLI flags.

## 3. Why this Topic Exists
Hardcoding secrets, database passwords, API keys, or server port numbers directly into your application code is a major security vulnerability. If the code is pushed to public repositories, your systems will be compromised.
Additionally, hardcoded configurations make deployment highly rigid. You would have to rebuild or edit the code every time you move the application from a local testing environment to a production server. Following the Twelve-Factor App methodology, configuration must be strictly separated from code, stored as environment variables, and loaded dynamically at process startup.

## 4. Real World Example
Imagine a courier shipping box:
* **The Code** is the physical box and structural partitions inside. It is standard and never changes regardless of the destination.
* **The Environment Variables** represent the shipping label pasted on the outside of the box. The label indicates the recipient's address, the shipping speed (Priority vs Standard), and safety instructions (Fragile).
* By changing the label, the delivery path of the box changes completely, but you never have to open the box or change its internal structure.

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**Node.js में पर्यावरण चर (Environment Variables) और कॉन्फ़िगरेशन प्रबंधन**

## 2. परिचय
पर्यावरण चर (Environment Variables) ऑपरेटिंग सिस्टम या कंटेनर होस्ट स्तर पर परिभाषित की-वैल्यू (key-value) जोड़े होते हैं। ये एप्लिकेशन को उसके चलने वाले वातावरण (जैसे स्थानीय विकास मशीन, परीक्षण क्लस्टर, या उत्पादन सर्वर) के आधार पर गतिशील रूप से व्यवहार बदलने की अनुमति देते हैं, और इसके लिए कोड में किसी बदलाव की आवश्यकता नहीं होती है।

Node.js में, पर्यावरण चर वैश्विक ऑब्जेक्ट `process.env` के तहत उपलब्ध होते हैं। पहले, Node.js को कॉन्फ़िगरेशन फ़ाइलों को लोड करने के लिए तीसरे पक्ष (third-party) के पुस्तकालयों (जैसे `dotenv`) की आवश्यकता होती थी। Node.js v20.6.0+ में, मूल (native) समर्थन पेश किया गया है, जिससे डेवलपर्स सीधे CLI फ़्लैग के माध्यम से `.env` फ़ाइलें पास कर सकते हैं।

## 3. यह विषय क्यों मौजूद है
एप्लिकेशन कोड के अंदर संवेदनशील जानकारी (जैसे पासवर्ड, डेटाबेस यूआरएल, एपीआई कुंजी) को सीधे लिखना (hardcoding) सुरक्षा के लिए एक बड़ा खतरा है। यदि कोड गलती से गिटहब जैसे प्लेटफॉर्म पर चला जाता है, तो सुरक्षा भंग हो सकती है।
इसके अलावा, हार्डकोडेड कॉन्फ़िगरेशन डिप्लॉयमेंट को कठिन बनाता है। जब भी आप विकास वातावरण से उत्पादन सर्वर पर स्विच करेंगे, आपको हर बार कोड में मैन्युअल बदलाव करने होंगे। 'ट्वेल्व-फैक्टर ऐप' (Twelve-Factor App) के नियमों के अनुसार, कॉन्फ़िगरेशन को कोड से पूरी तरह अलग रखा जाना चाहिए।

## 4. वास्तविक जीवन का उदाहरण
एक कूरियर बॉक्स की कल्पना करें:
* **कोड (Code)** वह भौतिक कार्डबोर्ड बॉक्स है जिसका आकार कभी नहीं बदलता।
* **पर्यावरण चर (Environment Variables)** उस बॉक्स के बाहर चिपकाया गया डिलीवरी पता (Address Label) है। यह लेबल तय करता है कि बॉक्स किस शहर में जाएगा और किस गति से पहुंचेगा।
* आप बॉक्स को खोले बिना या उसका आकार बदले बिना केवल लेबल बदलकर उसकी मंजिल बदल सकते हैं।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This diagram shows the sequence of loading environment configurations into the Node.js process:

```
+------------------+          +------------------------+
|   .env File      |          |  OS Environment Block  |
|  (PORT=5000)     |          |  (DATABASE_URL=...)    |
+--------┬---------+          +-----------┬------------+
         │                                │
         │  --env-file=.env flag          │  OS Process startup
         ▼                                ▼
+──────────────────────────────────────────────────────+
|                 Node.js C++ Startup Layer            |
|  - Reads and parses environment sources              |
|  - Allocates memory block inside process scope       |
+────────────────────────┬─────────────────────────────+
                         │
                         ▼
+──────────────────────────────────────────────────────+
|                 V8 Runtime Environment               |
|  - Maps environment keys into global process object  |
|  - Exposes properties via: process.env               |
+────────────────────────┬─────────────────────────────+
                         │
                         ▼
+──────────────────────────────────────────────────────+
|                 Your JavaScript App                  |
|  - Accesses process.env.PORT                         |
|  - Validates types, boots server                     |
+──────────────────────────────────────────────────────+
```

## 6. Internal Working
When Node.js boots up:
1. **OS Environment Read:** The operating system initializes the process, passing an environment block containing variables defined in the active shell.
2. **Native Parsing (Node.js v20.6+):** If `--env-file` is specified, Node.js parses the key-value structures from the file before any user JavaScript executes. This prevents issues where configurations are needed during initial import actions.
3. **`process.env` Proxy:** V8 represents `process.env` as a special Javascript proxy object mapping to the process environment variables. Accessing properties on `process.env` invokes C++ getters that fetch live values from the environment block.
4. **Value Conversion:** All properties fetched from the environment block are returned as strings. If you store a number like `PORT=5000`, Node.js will expose it as the string `"5000"`.

## 7. Step-by-Step Flow
1. **Developer creates** a `.env` file containing secrets.
2. **Node.js launches** using `node --env-file=.env app.js`.
3. **C++ runtime layer** opens the file, parses each line, and populates the internal environment table.
4. **User JS code executes**, reading the variables.
5. **Validation module** runs, verifying data types, checking for missing entries, and throwing an error if configuration fails checks.
6. **Application server boots** up using the verified values.

## 8. Syntax
Working with environment configurations:

```javascript
import process from 'node:process';

// Reading a variable
const databaseUrl = process.env.DATABASE_URL;

// Defining default fallback values
const serverPort = process.env.PORT || '8080';

// Command execution syntax (Node.js 20.6.0+)
// node --env-file=.env app.js
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
पर्यावरण विन्यास (environment configuration) को लोड करने का क्रमबद्ध आरेख ऊपर अंग्रेजी अनुभाग (Section 5) में प्रदर्शित है। यह दिखाता है कि कैसे बाहरी पर्यावरण स्रोतों से डेटा C++ लेयर के माध्यम से V8 इंजन के `process.env` ऑब्जेक्ट में मैप होता है।

## 6. आंतरिक कार्यप्रणाली (Internal Working)
जब Node.js शुरू होता है:
1. **ऑपरेटिंग सिस्टम एनवायरनमेंट रीड:** ओएस प्रक्रिया शुरू करता है और सक्रिय शेल में परिभाषित वेरिएबल्स की सूची भेजता है।
2. **मूल पार्सिंग (Native Parsing):** यदि `--env-file` फ़्लैग प्रदान किया गया है, तो Node.js स्क्रिप्ट निष्पादित होने से पहले ही पर्यावरण कुंजी-मूल्य (key-value) जोड़ों को लोड कर देता है।
3. **स्ट्रिंग रूपांतरण (String Conversion):** पर्यावरण चर से प्राप्त सभी मान जावास्क्रिप्ट में हमेशा स्ट्रिंग के रूप में प्राप्त होते हैं। उदाहरण के लिए, `PORT=5000` हमें `"5000"` (स्ट्रिंग) के रूप में मिलेगा।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. डेवलपर प्रोजेक्ट रूट में `.env` फ़ाइल बनाता है।
2. Node.js को `node --env-file=.env app.js` के साथ चलाया जाता है।
3. C++ रनटाइम फ़ाइल को पढ़ता है और उसे पर्यावरण तालिका में जोड़ता है।
4. यूजर कोड निष्पादित होता है और `process.env` के ज़रिए मान प्राप्त करता है।
5. सत्यापन मॉड्यूल (Validation module) जाँच करता है कि सभी ज़रूरी कुंजी मौजूद हैं या नहीं।

## 8. सिंटैक्स (Syntax)
पर्यावरण चर को पढ़ने और डिफ़ॉल्ट मान सेट करने का सिंटैक्स ऊपर अंग्रेजी अनुभाग (Section 8) में दिया गया है।

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
This example shows how to access and print variables with safe default fallbacks:

```javascript
import process from 'node:process';

function runBasicConfiguration() {
  // Read environments with default fallbacks
  const nodeEnv = process.env.NODE_ENV || 'development';
  const serverPort = parseInt(process.env.PORT || '3000', 10);
  const dbUrl = process.env.DATABASE_URL || 'mongodb://localhost:27017/dev_db';

  console.log('--- Configuration Load ---');
  console.log(`Node Environment: ${nodeEnv}`);
  console.log(`Server Port:      ${serverPort} (Type: ${typeof serverPort})`);
  console.log(`Database Location: ${dbUrl}`);
}

runBasicConfiguration();
```

### Explanation of the Basic Example:
1. We read `process.env.NODE_ENV` directly. If it is undefined, the logical OR operator (`||`) falls back to `'development'`.
2. Because environment variables are always strings, we use `parseInt()` to convert the port number to a valid integer.
3. This approach ensures the application does not crash if run without configuration files.

## 10. Intermediate Example
A production-ready validation configuration schema. It checks types, formats, and halts execution immediately if settings are invalid:

```javascript
import process from 'node:process';

class ConfigValidator {
  constructor(env) {
    this.env = env;
  }

  get(key, required = true, defaultValue = null) {
    const value = this.env[key];
    
    if (required && !value) {
      throw new Error(`[Config Error] Missing required environment variable: "${key}"`);
    }
    
    return value || defaultValue;
  }

  getNumber(key, required = true, defaultValue = null) {
    const value = this.get(key, required, defaultValue);
    const parsed = Number(value);
    
    if (isNaN(parsed)) {
      throw new Error(`[Config Error] Environment variable "${key}" must be a number. Got: "${value}"`);
    }
    
    return parsed;
  }

  getValidatedConfig() {
    return {
      port: this.getNumber('PORT', false, 3000),
      dbUrl: this.get('DATABASE_URL', true),
      nodeEnv: this.get('NODE_ENV', false, 'production'),
      apiKey: this.get('API_SECRET_KEY', true)
    };
  }
}

// Emulating validation execution
function bootApp() {
  // In real execution, this receives process.env
  // We mock variables here to demonstrate success/failure paths
  const mockEnv = {
    DATABASE_URL: 'postgres://root:password@localhost:5432/main_db',
    API_SECRET_KEY: 'secure_hash_token_abc123',
    PORT: '8080'
  };

  try {
    const validator = new ConfigValidator(mockEnv);
    const validatedConfig = validator.getValidatedConfig();
    
    console.log('✔ Configuration validated successfully.');
    console.log('Validated Settings:', validatedConfig);
  } catch (error) {
    console.error('❌ Application bootstrap failed:', error.message);
  }
}

bootApp();
```

### Explanation of the Intermediate Example:
1. `ConfigValidator` wraps the raw `process.env` object.
2. The `get` method verifies whether a key exists. If `required` is true and the value is missing, it throws a descriptive error.
3. `getNumber` performs explicit validation to ensure ports or limits are correct numbers.
4. By running this during startup, the application fails early (fails fast) instead of failing halfway through execution when a database call is triggered.

## 11. Advanced Example
An enterprise configuration module that validates using JSON schemas, masks secrets in console logs, and implements configuration freezing:

```javascript
import process from 'node:process';

class EnterpriseConfig {
  #rawConfig = {};

  constructor() {
    this.loadAndFreeze();
  }

  loadAndFreeze() {
    // Read and structure variables
    const configData = {
      port: parseInt(process.env.PORT || '3000', 10),
      dbUri: process.env.DATABASE_URL || 'mongodb://localhost/test',
      secretKey: process.env.API_KEY || 'default-secret-key',
      debugMode: (process.env.DEBUG === 'true')
    };

    // Deep Freeze configuration to prevent modifications at runtime
    this.#rawConfig = Object.freeze(configData);
  }

  get values() {
    return this.#rawConfig;
  }

  // Safe logs print configurations without exposing api credentials
  logSafeState() {
    const safeData = { ...this.#rawConfig };
    
    // Mask sensitive secrets
    if (safeData.secretKey) {
      safeData.secretKey = '*****[MASKED]*****';
    }
    
    console.log('--- Configured Application State ---');
    console.log(JSON.stringify(safeData, null, 2));
  }
}

function runEnterpriseBootstrap() {
  // Setup mock environments for standard compilation run
  process.env.DATABASE_URL = 'mongodb://prod-server:27017/prod_db';
  process.env.API_KEY = 'super-secret-aws-token';
  process.env.DEBUG = 'true';

  const config = new EnterpriseConfig();
  config.logSafeState();

  // Test object freeze state
  try {
    console.log('Testing config immutability (attempting write to port)...');
    config.values.port = 9000; // Should throw TypeError in strict mode
  } catch (err) {
    console.log('✔ Immutability check passed. Write prevented:', err.message);
  }
}

runEnterpriseBootstrap();
```

### Explanation of the Advanced Example:
1. `#rawConfig` is marked as a private class field, protecting it from direct access.
2. `Object.freeze` locks down the configuration object. If any developer attempts to alter properties during execution (e.g. modifying DB credentials dynamically), V8 throws a runtime error.
3. `logSafeState` clones the configuration and replaces sensitive secrets (like `API_KEY`) with a masked text. This prevents secrets from being exposed in logs.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
बुनियादी उदाहरण (Section 9 का कोड) दिखाता है कि सुरक्षा को बनाए रखते हुए पर्यावरण चरों को कैसे एक्सेस किया जाए। यदि `process.env.PORT` प्राप्त नहीं होता है, तो कोड में लॉजिकल OR (`||`) ऑपरेटर के ज़रिए एक सुरक्षित डिफ़ॉल्ट मान (जैसे `3000`) प्रदान किया जाता है।

## 10. मध्यम स्तर का उदाहरण
मध्यम स्तर का उदाहरण (Section 10 का कोड) दर्शाता है कि कैसे एक कॉन्फ़िगरेशन सत्यापन वर्ग (`ConfigValidator`) बनाया जाता है:
* यह सुनिश्चित करता है कि जब तक सभी आवश्यक वेरिएबल (जैसे `DATABASE_URL` और `API_SECRET_KEY`) लोड नहीं हो जाते, तब तक एप्लिकेशन बूट (शुरू) न हो।
* प्रकार (Type) सत्यापन लागू करता है ताकि यदि किसी वेरिएबल में संख्या की जगह कोई स्ट्रिंग वैल्यू हो, तो वह पहले ही एरर दे दे।

## 11. उन्नत स्तर का उदाहरण
उन्नत स्तर का उदाहरण (Section 11 का कोड) उद्यम-श्रेणी (enterprise-grade) के समाधानों के लिए सर्वोत्तम अभ्यास प्रदर्शित करता है:
* **सुरक्षित लॉगिंग:** यह कॉन्फ़िगरेशन को प्रिंट करते समय संवेदनशील कुंजियों (जैसे API_KEY) को मास्क (छिपाना) कर देता है।
* **अपरिवर्तनीयता (Immutability):** `Object.freeze` का उपयोग करके कॉन्फ़िगरेशन ऑब्जेक्ट को लॉक कर दिया जाता है ताकि रनटाइम पर कोई उसे बदल न सके।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What object is used to access environment variables in Node.js?
  * **Answer:** The global `process.env` object.
* **Medium:** How do you load `.env` variables into a Node.js process without using third-party packages?
  * **Answer:** In Node.js v20.6.0+, you can use the native `--env-file` flag when running the app, for example: `node --env-file=.env server.js`.
* **Hard:** Why are environment variables returned as strings, and how does Node.js handle OS-level type serialization?
  * **Answer:** Environment variables are inherited from the host operating system shell, which stores env environments strictly as raw string sequences. Node.js mirrors this OS-level structure, meaning any conversions to numbers, booleans, or arrays must be performed manually in JavaScript.
* **FAANG Level:** How can environment variables be injected in containerized container orchestrations (like Kubernetes), and what is the difference between configmaps and secrets?
  * **Answer:** In Kubernetes, environment variables are injected using YAML configurations. **ConfigMaps** are designed to store non-sensitive config keys like ports and environment names. **Secrets** store encrypted values (encoded in base64) like databases access passwords and token keys, which are mounted securely as environment variables or memory files in container runtimes.
* **Scenario Based:** An application crashes during runtime when trying to connect to a service because the URL environment variable was corrupted (contained a trailing space). How would you design the environment loading system to prevent this?
  * **Answer:** Implement a configuration module that sanitizes strings (e.g. calling `.trim()`) and validates configurations against a strict validation scheme (using libraries like `zod` or a custom parser class) during initialization. If validation fails, halt boot immediately.

## 13. Coding Challenge
* **Easy:** Write a helper function that trims leading and trailing spaces from all values inside `process.env`.
* **Medium:** Create a function that reads a `.env` format raw string file and parses it manually into an object, handling comments (`#`) and empty spaces.
* **Hard:** Implement a config reload utility using `fs.watch` that triggers a configuration refresh whenever the `.env` file changes on disk, without restarting the server.

## 14. Common Mistakes
* **Committing Secrets to Git:** Forgetting to add `.env` to `.gitignore`. Once a file is pushed to Github, it is permanently kept in git history.
* **Missing Default Fallbacks:** Accessing undefined variables directly without check blocks, causing errors later in application logic.
* **Storing Large Payloads:** Using environment variables to store configuration files or JSON blocks, which exceeds shell environment limits.

## 15. Best Practices
* **Always Gitignore `.env`:** Keep `.env.example` in repositories as a template showing required key formats.
* **Fail Fast:** Validate configurations during the initial application startup. If configs are invalid, terminate the process (`process.exit(1)`).
* **Consolidate Configurations:** Access `process.env` only inside a centralized config module. Avoid scattering `process.env` calls throughout your codebase.

## 16. Performance Tips
* Accessing variables from `process.env` repeatedly triggers C++ bindings calls, causing small performance overheads. Read properties once during boot, store them in a JavaScript config object, and reference that object instead.
* Avoid loading redundant variables to keep memory usage low.

## 17. Security Considerations
* **Secret Leakage via Logs:** Ensure you never print raw `process.env` objects directly during debug logs.
* **Sanitize Inputs:** Check configurations to ensure paths do not contain directories traversal characters (`../`).

## 18. Advantages
* Decoupled application configuration and source code.
* Scalable across Docker and Kubernetes systems.
* Easy configuration updates without redeploying code.

## 19. Disadvantages
* Limited to simple string types.
* Difficult to track changes over time since values are set externally.
* Easy to lose track of dependencies if configs are scattered.

## 20. When to Use
* Managing environment states (Dev, Test, Prod).
* Securing API keys, access credentials, and port allocations.

## 21. When NOT to Use
* Storing large dataset structures.
* Dynamic values that change frequently during application runtime.

## 22. Comparison Table
| Feature / Tech | Environment Variables (`process.env`) | JSON Config Files (`config.json`) | Central Vaults (AWS Secrets Manager) |
|---|---|---|---|
| **Security** | High (not stored in code repo) | Low (easily committed) | Very High (encrypted storage) |
| **Ease of Use** | High (native support) | High (simple import) | Medium (requires API integration) |
| **Dynamic Updates** | Requires restart | Requires code rebuild/commit | Supports runtime polling |
| **Type Support** | Strings only | Full JSON types | Encrypted text/JSON payloads |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
विस्तृत प्रश्न और उत्तर ऊपर अंग्रेजी खंड (Section 12) में दिए गए हैं। प्रमुख सारांश:
* **पर्यावरण चर का मूल्य प्रकार:** ये केवल स्ट्रिंग के रूप में उपलब्ध होते हैं।
* **गिट इग्नोर (.gitignore):** अपनी `.env` फ़ाइल को हमेशा रिपॉजिटरी में पुश होने से रोकें।
* **फैल फास्ट (Fail Fast):** स्टार्टअप पर ही कॉन्फ़िगरेशन की जाँच कर लें ताकि गलत कॉन्फ़िगरेशन से सर्वर क्रैश न हो।

## 13. कोडिंग चुनौती (Coding Challenge)
* **आसान:** `process.env` के सभी मानों से खाली स्थान (whitespace) हटाने के लिए एक ट्रिमर फ़ंक्शन लिखें।
* **मध्यम:** एक कस्टम फ़ंक्शन बनाएँ जो `.env` फ़ाइल की प्रत्येक पंक्ति को पार्स कर सके।
* **कठिन:** `fs.watch` का उपयोग करके एक पर्यावरण चर रिलोडर डिज़ाइन करें जो सर्वर रीस्टार्ट किए बिना नए बदलावों को लोड कर सके।

## 14. सामान्य गलतियाँ (Common Mistakes)
* **गिट में सीक्रेट्स शामिल करना:** गिट इग्नोर में `.env` को भूल जाना।
* **डिफ़ॉल्ट मानों का अभाव:** बिना चेक किए सीधे वेरिएबल्स का उपयोग करना।
* **लॉग्स में संवेदनशील डेटा:** लॉग फाइलों में सीक्रेट्स का मुद्रण।

## 15. सर्वोत्तम अभ्यास (Best Practices)
* हमेशा एक `.env.example` फ़ाइल रखें जिसमें पर्यावरण कुंजियों के प्रारूप (format) लिखे हों।
* पूरे कोड में `process.env` बिखेरने के बजाय एक केंद्रीय कॉन्फ़िगरेशन फ़ाइल (`config.js`) बनाएं।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
* `process.env` को बार-बार कॉल करने से बचें, क्योंकि यह C++ और JS के बीच ब्रिज कॉल को ट्रिगर करता है। इसे एक बार बूट में ऑब्जेक्ट में लोड करें।

## 17. सुरक्षा विचार (Security Considerations)
* लॉग्स में कभी भी पूरे `process.env` ऑब्जेक्ट को कंसोल न करें।

## 18. लाभ (Advantages)
* बिना कोड बदले एप्लिकेशन को अलग-अलग सर्वरों पर चलाना।
* सुरक्षा का स्तर बढ़ता है।

## 19. कमियां (Disadvantages)
* केवल स्ट्रिंग मानों का समर्थन करता है।

## 20. कब उपयोग करें (When to Use)
* विभिन्न वातावरणों (विकास, उत्पादन) को प्रबंधित करने में।

## 21. कब उपयोग न करें (When NOT to Use)
* जब डेटा बहुत बड़ा हो या लगातार बदल रहा हो।

## 22. तुलना तालिका (Comparison Table)
तुलना तालिका विवरण ऊपर अंग्रेजी अनुभाग (Section 22) में दिया गया है।

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1:** How do I check if a specific environment variable exists?
  * **Answer:** Use standard check: `if (process.env.MY_VAR !== undefined)`.
* **FAQ 2:** Can I run multiple `.env` files in Node.js?
  * **Answer:** Yes, by supplying multiple flags: `node --env-file=.env.common --env-file=.env.local app.js`.

## 24. Summary
Environment variables offer a secure and standard way to run configurations. Node.js natively supports loading these variables. By validating configurations at startup and protecting credentials, developers ensure security and deployment ease.

## 25. Revision Notes
* **Native CLI flag:** `node --env-file=<path>`.
* **Centralization:** Keep environments defined in one schema wrapper.
* **Strings:** Cast inputs explicitly to integers or booleans.

## 26. Cheat Sheet
```bash
# Production run
node --env-file=.env.prod server.js

# Development run
node --env-file=.env.dev server.js
```

## 27. Mind Map
```
          Configuration
                │
     ┌──────────┴──────────┐
     ▼                     ▼
  Local File            Shell Env
  (.env file)        (process.env)
     │                     │
     └──────────┬──────────┘
                ▼
         Validation Schema
         (Fail Fast Check)
                │
                ▼
        Frozen Config Object
```

## 28. Practice Assignment
Create a server script that connects to an HTTP service. Use environment variables to set the API Endpoint and timeout. Verify that the server halts with a clear error if the API Endpoint variable is missing.

## 29. Interview Notes
Highlight:
* The native CLI `--env-file` flag is standard in Node.js v20.6+.
* Validating configurations prevents silent errors down the line.

## 30. Resources
* [Twelve-Factor App Configuration](https://12factor.net/config)
* [Node.js Environment File CLI Documentation](https://nodejs.org/api/cli.html#--env-fileconfig)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **FAQ 1:** क्या मैं Node.js में एक से अधिक पर्यावरण फाइलों का उपयोग कर सकता हूँ?
  * **उत्तर:** हाँ, आप `--env-file` फ़्लैग को कई बार कॉल करके ऐसा कर सकते हैं।

## 24. सारांश (Summary)
पर्यावरण चर कॉन्फ़िगरेशन प्रबंधन को सुरक्षित और सरल बनाते हैं। स्टार्टअप पर इनका सत्यापन करना एक उत्कृष्ट कोडिंग अभ्यास माना जाता है।

## 25. रिवीजन नोट्स (Revision Notes)
* **डिफ़ॉल्ट व्यवहार:** मान हमेशा स्ट्रिंग में होते हैं।
* **फ्रीज़:** कॉन्फ़िगरेशन ऑब्जेक्ट को लॉक करने के लिए `Object.freeze` का उपयोग करें।

## 26. चीट शीट (Cheat Sheet)
रिमोट कमांड विवरण ऊपर अंग्रेजी अनुभाग (Section 26) में उपलब्ध है।

## 27. माइंड मैप (Mind Map)
माइंड मैप आरेख ऊपर अंग्रेजी अनुभाग (Section 27) में प्रदर्शित किया गया है।

## 28. अभ्यास असाइनमेंट (Practice Assignment)
एक ऐसा सर्वर मॉड्यूल विकसित करें जो पर्यावरण चर के आधार पर कनेक्शन टाइमआउट सेट करे और त्रुटि होने पर रुक जाए।

## 29. इंटरव्यू नोट्स (Interview Notes)
साक्षात्कारकर्ता को बताएं कि पर्यावरण चरों का उपयोग करने से सुरक्षा का स्तर बेहतर होता है और ऐप्स को स्केल करना आसान होता है।

## 30. संसाधन (Resources)
दस्तावेज़ लिंक्स ऊपर अंग्रेजी अनुभाग (Section 30) में दिए गए हैं।

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
* Explain how environment variables prevent hardcoding secrets. Mention Node.js v20's native feature as a modern optimization.

## 32. Common Bugs & Debugging
* **Bug:** Missing database connection credentials cause silent failures.
* **Fix:** Introduce schema validation at startup to halt process early.

## 33. Performance Notes
* Load environment variables during startup and store them in memory. Avoid reading `process.env` inside routes.

## 34. Production Use Cases
* Standardize on Docker environment variables to pass parameters across staging and production pods.

## 35. Knowledge Check Quiz
1. **Question 1 (MCQ):** How does Node.js expose environment variables to your code?
   * A) Through `process.variables`
   * B) Through `process.env`
   * C) Through `global.env`
   * D) Through `v8.getEnv()`
   * **Answer:** [B] with explanation: The standard API exposes environmental keys via the `process.env` proxy object.
2. **True/False:** Environment variable values are automatically parsed into their respective JS types (e.g. "80" becomes the number 80).
   * **Answer:** False. All environment variables are loaded as strings and must be parsed manually.

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
* संवेदनशील जानकारी को कभी भी कोड में हार्डकोड न करें। हमेशा पर्यावरण चर का उपयोग करें।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
* **त्रुटि:** गायब पर्यावरण चरों के कारण सर्वर का ठीक से न चलना।
* **समाधान:** एक इनिशियलाइज़र सत्यापन स्क्रिप्ट का उपयोग करके आवश्यक चरों की पुष्टि करें।

## 33. प्रदर्शन नोट्स (Performance Notes)
* वेरिएबल्स को केवल एक बार स्टार्टअप के दौरान लोड करें और दोबारा उपयोग के लिए सहेज लें।

## 34. प्रोडक्शन उपयोग के मामले (Production Use Cases)
* डॉकर (Docker) इमेज बनाते समय पर्यावरण चरों का उचित ढांचा तैयार करें।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
* बहुविकल्पीय प्रश्न और स्पष्टीकरण ऊपर अंग्रेजी अनुभाग (Section 35) में प्रदान किए गए हैं।

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [Memory Management](29-memory-management.md)**
* **→ [Logging](31-logging.md)**
