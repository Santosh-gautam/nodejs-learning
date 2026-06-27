# 🟠 Topic 34: Docker & Deployment | विषय 34: डॉकर और डिप्लॉयमेंट (Docker & Deployment)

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
| **Topic Number** | 34 |
| **Difficulty** | 🟠 Advanced |
| **Prerequisites** | Topic 30 (Environment Variables), Topic 31 (Logging) |
| **Required Knowledge**| Terminal shells, Node.js runtime structures, basic networking, YAML |
| **Estimated Reading Time** | 20 Minutes |
| **Estimated Practice Time**| 45 Minutes |
| **Total Completion Time**  | 1.1 Hours |
| **Node.js Version** | v20.x (LTS) |
| **Last Updated** | 2026-06-27 |
| **Keywords & Tags** | `Docker`, `Deployment`, `Dockerfile`, `Multi-Stage Build`, `Docker Compose`, `PM2`, `Container` |
| **Aliases** | `Dockerizing Node`, `Node.js Docker`, `PM2 Deployment` |

---

### 🗺️ Learning Objectives | सीखने के उद्देश्य
* **Objective 1:** Understand the role of containerization in establishing uniform runtime environments across systems.
* **Objective 2:** Construct optimized, multi-stage, non-root Dockerfiles for production Node.js applications.
* **Objective 3:** Orchestrate multi-container application infrastructures using Docker Compose and manage runtime processes with PM2.

### 🛠️ Skills You Will Learn | कौशल जो आप सीखेंगे
* Containerizing Node.js applications using `.dockerignore` filters.
* Creating minimized production images by pruning compilation dependencies.
* Configuring healthy multi-container database-linked infrastructures natively.

### 📍 Recommended Learning Order | अनुशंसित क्रम
`[GraphQL](33-graphql.md)` ➔ **Current Topic: Docker & Deployment** ➔ `[Design Patterns](35-design-patterns.md)`

---

## 🌐 Quick Language Navigation | त्वरित भाषा नेविगेशन
* [🇺🇸 Read in English (US)](#part-a-core-conceptual-foundation-us)
* [🇮🇳 हिंदी में पढ़ें (HI)](#part-a-core-conceptual-foundation-hi)

---

# 🇺🇸 Part A: Core Conceptual Foundation (US)

## 1. Title
**Containerization, Dockerization, and Process Management in Node.js**

## 2. Introduction
Containerization is a virtualization method where an application, its dependencies, libraries, configuration settings, and runtime engine are packaged into a single, isolated execution package called a **Container**. Docker is the industry-standard software tool used to create, distribute, and execute these containers.

In traditional deployments, developers faced discrepancies in OS packages or node versions, leading to runtime failures. Docker fixes this by executing applications inside standardized, isolated environments. In production environments, container scaling is often supplemented by process managers like **PM2** to handle clusters and automatic restarts.

## 3. Why this Topic Exists
The classic development dilemma—"it works on my machine"—occurs because developer machines, staging clusters, and production servers run different operating systems, Node.js versions, and file structures. 

By containerizing Node.js applications, you guarantee that the codebase runs in the exact same environment everywhere. However, standard Docker containerization can result in massive, insecure images if build tools (like npm, compilers, git) are left in the production layer. Implementing **Multi-Stage builds** allows developers to compile their source code in a heavy container, but run the final application in a minimal, secure container, reducing container footprints and protecting systems from threats.

## 4. Real World Example
Imagine international cargo shipping:
* Before **Standardized Containers**, goods of all shapes (cars, grain, boxes) were loaded directly onto ships. Loading was slow, items collided, and different ships required different handling crews.
* Standardized shipping containers resolved this. As long as cargo fits inside a standard container, any ship, crane, or truck can carry it, without knowing or caring what is inside. Docker is the shipping container for your code.

---

# 🇮🇳 भाग A: बुनियादी वैचारिक ढांचा (HI)

## 1. शीर्षक
**Node.js में कंटेनराइजेशन, डॉक्युमेंटेशन (Dockerization) और प्रोसेस मैनेजमेंट**

## 2. परिचय
कंटेनराइजेशन (Containerization) वर्चुअलाइजेशन का एक तरीका है जिसके तहत किसी एप्लिकेशन, उसकी डिपेंडेंसीज़ (dependencies), लाइब्रेरीज़ और रनटाइम एनवायरनमेंट को एक साथ जोड़कर एक सुरक्षित बॉक्स में रखा जाता है, जिसे **कंटेनर (Container)** कहते हैं। डॉकर (Docker) इन कंटेनरों को बनाने और चलाने का उद्योग-मानक टूल है।

पारंपरिक डिप्लॉयमेंट में अलग-अलग ऑपरेटिंग सिस्टम या नोड संस्करणों के कारण सर्वर पर एरर आ जाते थे। डॉकर इन सभी विसंगतियों को दूर करता है। प्रोडक्शन में सर्वर की स्थिरता सुनिश्चित करने के लिए प्रोसेस मैनेजर्स जैसे **PM2** का भी बड़े पैमाने पर उपयोग किया जाता है।

## 3. यह विषय क्यों मौजूद है
"मेरे सिस्टम पर चल रहा था, सर्वर पर नहीं चल रहा" (it works on my machine) जैसी आम विकास समस्याओं को दूर करने के लिए डॉकर की आवश्यकता होती है। यह स्थानीय मशीन और प्रोडक्शन सर्वर के बीच की दूरियों को समाप्त करता है।

हालांकि, अगर हम साधारण डॉकर फाइल बनाते हैं, तो इमेज साइज बहुत बड़ी हो जाती है और उसमें कई अनावश्यक फाइलें (जैसे बिल्ड टूल्स, कंपाइलर) रह जाती हैं। **मल्टी-स्टेज बिल्ड (Multi-Stage builds)** तकनीक हमें कोड कंपाइल करने के लिए बड़े बेस इमेज का उपयोग करने की अनुमति देती है, लेकिन चलने वाले अंतिम कंटेनर में केवल आवश्यक प्रोडक्शन कोड ही जाता है, जिससे इमेज हल्की और अधिक सुरक्षित हो जाती है।

## 4. वास्तविक जीवन का उदाहरण
अंतर्राष्ट्रीय मालवाहक जहाजों की कल्पना करें:
* **मानक कंटेनरों से पहले:** सामान (जैसे कार, कपड़े, अनाज) को सीधे जहाज पर लादा जाता था। इससे सामान आपस में टकराते थे और चोरी होने का खतरा रहता था।
* **मानक शिपिंग कंटेनर:** कंटेनरों के आने से आकार की समस्या हल हो गई। अब क्रेन या जहाज को यह जानने की आवश्यकता नहीं है कि अंदर क्या है। वे केवल कंटेनर उठाते हैं और रख देते हैं। डॉकर आपके कोड के लिए एक ऐसा ही शिपिंग कंटेनर है।

---

# 🇺🇸 Part B: Implementation & Execution (US)

## 5. Visual Diagram
This diagram outlines the flow of a multi-stage Docker build, separating compilation from final execution:

```
+───────────────────────────────────────────────────────────────+
|                       Build Stage (Heavy)                     |
|  - FROM node:20-alpine AS builder                             |
|  - Copies all source files, config files                      |
|  - Runs: npm ci (installs devDependencies & production tools) |
|  - Compiles TypeScript / builds assets                        |
+───────────────────────────────┬───────────────────────────────+
                                │
                                │ Copies compiled build artifacts &
                                │ production node_modules ONLY
                                ▼
+───────────────────────────────────────────────────────────────+
|                      Runtime Stage (Slim)                     |
|  - FROM node:20-alpine AS runner                              |
|  - Sets NODE_ENV=production                                   |
|  - Runs under non-root "node" user (Security Hardening)       |
|  - Exposes port 3000                                          |
|  - Command: node dist/app.js                                  |
+───────────────────────────────────────────────────────────────+
```

## 6. Internal Working
1. **Layer Caching:** Docker builds images in read-only layer sequences. If a layer configuration does not change (e.g. `package.json` stays unmodified), Docker reuses cached layers, speeding up builds.
2. **Multi-Stage Segregation:** The `AS builder` alias creates a temporary compilation context. Build modules, unit tests, and source codes are kept in this container. The final runner stage pulls only compiled outputs, discarding developer configurations.
3. **Non-Root Hardening:** By default, containers execute under the `root` user privilege. If an attacker breaches the application process, they get root access to the host server. Using the native `node` user limits container privileges.
4. **PM2 Clustering:** PM2 scales applications by spawning multiple instances matching the server's CPU cores, sharing ports using a built-in load balancer.

## 7. Step-by-Step Flow
1. **Dockerfile authored** with multi-stage directives.
2. **Docker CLI command** `docker build` runs.
3. **Build image compiles** dependencies and builds the project.
4. **Runner image loads**, copying only the production files.
5. **Non-root user privileges** are activated.
6. **Container executes** in host environments.
7. **Docker Compose mounts** volume blocks and binds networks.

## 8. Syntax
Multi-Stage Dockerfile configurations and PM2 process configurations:

```dockerfile
# Dockerfile Multi-Stage syntax structure
# Stage 1: Build compilation
FROM node:20-alpine AS builder
WORKDIR /usr/src/app
# Compile steps go here

# Stage 2: Minimal runtime image
FROM node:20-alpine AS runner
WORKDIR /usr/src/app
# Copy only compiled outputs from builder stage
COPY --from=builder /usr/src/app/dist ./dist
```

---

# 🇮🇳 भाग B: कार्यान्वयन और निष्पादन (HI)

## 5. विजुअल आरेख (Visual Diagram)
मल्टी-स्टेज डॉकर बिल्ड का विजुअल फ्लोचार्ट ऊपर अंग्रेजी अनुभाग (Section 5) में प्रदर्शित किया गया है। यह दर्शाता है कि कैसे कोडिंग और टेस्टिंग बड़े कंटेनर में होती है और चलने वाला अंतिम कंटेनर बहुत हल्का होता है।

## 6. आंतरिक कार्यप्रणाली (Internal Working)
1. **लेयर कैशिंग:** डॉकर इमेज को लेयर्स (layers) में बनाता है। यदि कोड या फ़ाइलों में कोई बदलाव नहीं हुआ है, तो डॉकर कैश से पुरानी लेयर्स का उपयोग करके तेज़ी से इमेज बनाता है।
2. **मल्टी-स्टेज पृथक्करण:** `AS builder` का उपयोग करके केवल बिल्ड समय की फाइलों (devDependencies) को अलग रखा जाता है और उत्पादन कंटेनर में केवल संकलित (compiled) कोड ही ले जाया जाता है।
3. **गैर-रूट उपयोगकर्ता (Non-Root User):** सुरक्षा बढ़ाने के लिए कंटेनर के डिफ़ॉल्ट 'root' विशेषाधिकारों को हटाकर 'node' यूजर का उपयोग किया जाता है।
4. **PM2 क्लस्टरिंग:** यह मुख्य सर्वर के सीपीयू कोर के अनुसार प्रक्रियाएं बनाता है और लोड वितरित करता है।

## 7. चरण-दर-चरण प्रवाह (Step-by-Step Flow)
1. मल्टी-स्टेज निर्देशों के साथ Dockerfile लिखी जाती है।
2. `docker build` कमांड इमेज निर्माण शुरू करती है।
3. बिल्ड कंटेनर निर्भरताओं को संकलित करता है।
4. धावक (runner) कंटेनर केवल संकलित कोड कॉपी करता है।
5. गैर-रूट उपयोगकर्ता सक्षम होता है।
6. कंटेनर लॉन्च होता है।

## 8. सिंटैक्स (Syntax)
मल्टी-स्टेज Dockerfile का सिंटैक्स ढांचा ऊपर अंग्रेजी अनुभाग (Section 8) में दिया गया है।

---

# 🇺🇸 Part C: Runnable Examples (US)

## 9. Basic Example
A standard single-stage `Dockerfile` alongside a `.dockerignore` file for wrapping basic projects:

```dockerfile
# -- .dockerignore --
node_modules
npm-debug.log
dist
.env
```

```dockerfile
# -- Dockerfile --
FROM node:20-alpine

# Set execution directory
WORKDIR /usr/src/app

# Copy package configurations first to leverage layer cache
COPY package*.json ./

# Install only production dependencies
RUN npm ci --only=production

# Copy application source files
COPY . .

# Expose port
EXPOSE 3000

# Start process
CMD [ "node", "app.js" ]
```

### Explanation of the Basic Example:
1. `.dockerignore` prevents uploading local environments (`.env`) or heavy directories (`node_modules`) to the Docker daemon.
2. `COPY package*.json ./` is run before copying the entire directory. This ensures `npm ci` is only re-run if package files change, optimizing build times.
3. `RUN npm ci --only=production` bypasses development dependencies like testing libraries.

## 10. Intermediate Example
A production-ready, security-hardened multi-stage `Dockerfile` that uses Alpine base images and configures a non-root user:

```dockerfile
# Stage 1: Build compilation
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

COPY package*.json ./

# Install ALL dependencies (including devDependencies for TypeScript build)
RUN npm ci

COPY . .

# Build typescript project (compiles to dist/ folder)
RUN npm run build

# Prune devDependencies to keep only production packages
RUN npm prune --production

# Stage 2: Final runtime container
FROM node:20-alpine AS runner

ENV NODE_ENV=production
WORKDIR /usr/src/app

# Copy only production dependencies and compiled files
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/dist ./dist
COPY --from=builder /usr/src/app/package.json ./package.json

# Hardening: Run as the default non-root node user
USER node

EXPOSE 3000

CMD [ "node", "dist/app.js" ]
```

### Explanation of the Intermediate Example:
1. `AS builder` stage compiles TypeScript code into JavaScript in the `dist` folder.
2. `npm prune --production` removes development packages from the builder workspace.
3. The `runner` stage starts from a fresh, light Alpine base. We copy only the compiled `dist` folder and the production `node_modules` from the builder stage.
4. `USER node` switches container permissions from root to a restricted user, preventing host server access if the container is compromised.

## 11. Advanced Example
A Docker Compose configuration (`docker-compose.yml`) orchestrating a Node.js API, a Redis cache instance, and a PostgreSQL database complete with health checks and persistent volume mounts:

```yaml
# -- docker-compose.yml --
version: '3.8'

services:
  api-service:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://db_user:db_pass@postgres-db:5432/main_db
      - REDIS_URL=redis://redis-cache:6379
    depends_on:
      postgres-db:
        condition: service_healthy
      redis-cache:
        condition: service_started

  postgres-db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=db_user
      - POSTGRES_PASSWORD=db_pass
      - POSTGRES_DB=main_db
    volumes:
      - pg-data:/var/lib/postgresql/data
    ports:
      - "5432:5432"
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U db_user -d main_db"]
      interval: 5s
      timeout: 5s
      retries: 5

  redis-cache:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  pg-data:
```

### Explanation of the Advanced Example:
1. `api-service` compiles local project code dynamically. It links to sibling services via environment variables using service names as hosts (e.g. `postgres-db`).
2. `postgres-db` configures database schemas and secures data persistence using local named volumes (`pg-data`).
3. The `healthcheck` block runs `pg_isready` to verify database readiness before the Node.js API launches, avoiding database connection failures during startup.

---

# 🇮🇳 भाग C: रन-योग्य उदाहरण (HI)

## 9. बुनियादी उदाहरण
बुनियादी उदाहरण (Section 9 का कोड) एक बुनियादी Dockerfile और `.dockerignore` फ़ाइल दिखाता है:
* `.dockerignore` सुनिश्चित करता है कि स्थानीय फ़ोल्डर जैसे `node_modules` और सीक्रेट फ़ाइलें `.env` इमेज में न जाएं।
* `npm ci --only=production` केवल मुख्य उत्पादन पैकेजों को इंस्टॉल करता है जिससे इमेज हल्की रहती है।

## 10. मध्यम स्तर का उदाहरण
मध्यम स्तर का उदाहरण (Section 10 का कोड) सर्वोत्तम उत्पादन अभ्यास (best production practice) दिखाता है:
* **प्रथम चरण (builder):** यह आवश्यक विकास पैकेजों को इंस्टॉल करता है, टाइपस्क्रिप्ट कोड कंपाइल करता है, और फिर अनावश्यक पैकेजों को हटा (prune) देता है।
* **द्वितीय चरण (runner):** यह एक हल्की अल्पाइन (alpine) इमेज का उपयोग करता है और संकलित फ़ाइलों को कॉपी करता है।
* **सुरक्षा हार्डनिंग:** `USER node` कमांड रूट उपयोगकर्ता विशेषाधिकारों को हटाकर ऐप चलाती है।

## 11. उन्नत स्तर का उदाहरण
उन्नत स्तर का उदाहरण (Section 11 का कोड) `docker-compose.yml` फ़ाइल है:
* यह नोड सर्विस, पोस्टग्रे SQL डेटाबेस और रेडिस कैश को एक साथ जोड़ता है।
* **हेल्थचेक (Healthcheck):** यह नोड ऐप को तब तक शुरू होने से रोकता है जब तक कि डेटाबेस पूरी तरह से चालू (healthy) नहीं हो जाता।
* **डेटा दृढ़ता (Data Persistence):** `volumes` ब्लॉक सुनिश्चित करता है कि कंटेनर डिलीट होने पर भी डेटा नष्ट न हो।

---

# 🇺🇸 Part D: Guidelines & Optimization (US)

## 12. Interview Questions
* **Easy:** What is the purpose of a `.dockerignore` file?
  * **Answer:** It prevents large directories (like `node_modules`) and sensitive files (like `.env` or build logs) from being sent to the Docker daemon, reducing image size and protecting credentials.
* **Medium:** Why should you use `npm ci` instead of `npm install` inside a Dockerfile?
  * **Answer:** `npm ci` (clean install) is designed for automated pipelines. It requires a `package-lock.json` file and installs the exact versions listed in the lock file. If there are version mismatches, it throws an error instead of updating the lockfile, ensuring build consistency.
* **Hard:** Explain how Docker layer caching works. How should you structure a Dockerfile to maximize cache efficiency?
  * **Answer:** Docker executes Dockerfile commands sequentially, caching the resulting image layer for each command. If a file copied in a layer changes, that cache layer and all subsequent layers are invalidated. To maximize cache efficiency, place commands that change infrequently (like copying `package.json` and running `npm ci`) at the top, and commands that change frequently (like copying source code) at the bottom.
* **FAANG Level:** How would you design a container breakout prevention strategy for Node.js workloads running on shared host infrastructure?
  * **Answer:** First, enforce non-root execution inside Dockerfiles using `USER node`. Second, restrict container capabilities (e.g., dropping `--cap-drop=ALL` and enabling only necessary syscalls). Third, run containers with read-only root filesystems (`--read-only`), using temporary in-memory directories (`tmpfs`) for writes. Finally, enforce pod security standards in Kubernetes to run workloads inside isolated sandboxes (like gVisor or Kata Containers).
* **Scenario Based:** Your team complains that their Node.js Docker image size is 1.2GB, slowing down deployment pipelines. How would you optimize the image size to under 150MB?
  * **Answer:** First, switch to light Alpine base images (e.g. `node:20-alpine`). Second, implement a multi-stage build to isolate compilation tools and copy only the compiled JS files. Third, run `npm prune --production` to discard development dependencies. Finally, ensure `.dockerignore` blocks node_modules and local assets from bloating the context size.

## 13. Coding Challenge
* **Easy:** Write a simple `.dockerignore` file that ignores all git repositories, logs, and development configurations.
* **Medium:** Create a Dockerfile template that configures environmental variables, sets the working directory, and installs only production dependencies.
* **Hard:** Write a Docker Compose file that spins up a Node.js web server behind an Nginx reverse-proxy container, configuring volume mounts and private networks.

## 14. Common Mistakes
* **Running as Root User:** Leaving the default root privileges active inside containers, exposing host systems to exploits.
* **Committing Local Modules:** Forgetting to gitignore or dockerignore `node_modules`, causing local OS packages to conflict with container OS architectures.
* **Storing Secrets in Dockerfiles:** Hardcoding API keys or credentials in `ENV` commands inside Dockerfiles. These secrets are saved in the image layers and can be retrieved using `docker history`.

## 15. Best Practices
* **Use Alpine Base Images:** Start from minimized, lightweight bases to reduce deployment overhead.
* **Implement Multi-stage Builds:** Separate the compilation environment from the execution environment.
* **Leverage Layer Cache:** Copy package files and install dependencies before copying the rest of the source code.

## 16. Performance Tips
* Configure CPU and memory resource limits in Docker Compose or container orchestrators to prevent containers from exhausting host resources.
* Avoid running dev commands like `nodemon` in production images.

## 17. Security Considerations
* **Dependency Scanning:** Use vulnerability scanners (like Snyk, Trivy, or `docker scout`) to inspect images for security vulnerabilities before deploying them.
* **Avoid Raw Env Commits:** Never commit `.env` files. Inject environment variables dynamically during runtime instead.

## 18. Advantages
* Identical execution environments across all stages of deployment.
* Easy isolation of application dependencies.
* Simplified scaling and container orchestration on platforms like Kubernetes.

## 19. Disadvantages
* Added virtualization and container networking overhead.
* Steep learning curve for managing containers and networking.
* Complex debugging when issues occur inside isolated environments.

## 20. When to Use
* Production-ready microservices architectures.
* CI/CD automation pipelines.
* Applications requiring strict resource isolation.

## 21. When NOT to Use
* Small, simple projects, or serverless functions (like AWS Lambda) where containerization overhead is unnecessary.

## 22. Comparison Table
| Feature / Tech | Docker Containers | Bare-Metal Node.js Server | PM2 Process Manager |
|---|---|---|---|
| **Virtualization** | Operating System level | None | Process level |
| **Isolation** | High (isolated namespaces) | Low (shares all resources) | Low (shares user environment) |
| **Portability** | Very High (standard images) | Low (depends on host config) | Medium (depends on host config) |
| **Clustering** | Orchestrator level | Manual forks | Built-in cluster mode |

---

# 🇮🇳 भाग D: दिशानिर्देश और अनुकूलन (HI)

## 12. साक्षात्कार प्रश्न (Interview Questions)
विस्तृत प्रश्न और उत्तर ऊपर अंग्रेजी अनुभाग (Section 12) में शामिल किए गए हैं। मुख्य निष्कर्ष:
* **npm ci का उपयोग:** ऑटोमेशन में स्वच्छ और सुसंगत इंस्टॉलेशन के लिए किया जाता है।
* **इमेज साइज कम करना:** अल्पाइन इमेज का उपयोग करें, देव डिपेंडेंसी हटाएं और मल्टी-स्टेज बिल्ड अपनाएं।

## 13. कोडिंग चुनौती (Coding Challenge)
* **आसान:** अवांछित फ़ाइलों को ब्लॉक करने वाली `.dockerignore` फ़ाइल लिखें।
* **मध्यम:** उत्पादन के अनुकूल पर्यावरण चरों के साथ एक Dockerfile बनाएं।
* **कठिन:** Nginx रिवर्स प्रॉक्सी के पीछे नोड ऐप चलाने के लिए Docker Compose लिखें।

## 14. सामान्य गलतियाँ (Common Mistakes)
* **रूट यूजर में चलाना:** डिफ़ॉल्ट रूट यूजर का उपयोग करना जिससे सुरक्षा खतरे बढ़ते हैं।
* **Dockerfile में सीक्रेट्स स्टोर करना:** `ENV API_KEY=xyz` लिखने से इतिहास (history) में डेटा रिकॉर्ड हो जाता है।

## 15. सर्वोत्तम अभ्यास (Best Practices)
* इमेज साइज कम रखने के लिए अल्पाइन (Alpine) बेस इमेज का चयन करें।
* `package.json` को पहले कॉपी करें ताकि डॉकर लेयर कैश का पूरा लाभ मिल सके।

## 16. प्रदर्शन युक्तियाँ (Performance Tips)
* लाइव इमेज में `nodemon` का उपयोग न करें; केवल सीधे नोड कमांड `node dist/app.js` का उपयोग करें।

## 17. सुरक्षा विचार (Security Considerations)
* उत्पादन में इमेज भेजने से पहले `Trivy` या `Snyk` से इमेज सुरक्षा की जांच करें।

## 18. लाभ (Advantages)
* सभी सर्वरों पर समान और स्थिर निष्पादन वातावरण।
* माइक्रोसर्विसेज को आसानी से स्केल करना।

## 19. कमियां (Disadvantages)
* अतिरिक्त नेटवर्किंग और डॉकर कॉन्फ़िगरेशन ओवरहेड।

## 20. कब उपयोग करें (When to Use)
* जब क्लाउड स्केल (Kubernetes, AWS ECS) पर बड़े एप्लिकेशन चलाने हों।

## 21. कब उपयोग न करें (When NOT to Use)
* छोटी व्यक्तिगत वेबसाइटों या सर्वरलेस फंक्शन्स (Serverless Functions) के निर्माण में।

## 22. तुलना तालिका (Comparison Table)
तुलना तालिका विवरण ऊपर अंग्रेजी अनुभाग (Section 22) में उपलब्ध है।

---

# 🇺🇸 Part E: Quick Reference & Validation (US)

## 23. FAQs
* **FAQ 1:** How do we pass environment variables during docker run?
  * **Answer:** Use the `-e` flag: `docker run -e NODE_ENV=production my-node-app`.
* **FAQ 2:** What is the difference between `EXPOSE` and publishing ports `-p`?
  * **Answer:** `EXPOSE` is documentary metadata inside the Dockerfile. Publishing ports `-p` binds a port on the host machine to a port inside the container, enabling traffic routing.

## 24. Summary
Docker containerization ensures consistent application deployment environments. Multi-stage builds compile code efficiently and keep production images lightweight. Incorporating non-root configurations and health checks secures runtime workloads.

## 25. Revision Notes
* **Multi-stage:** Keep compilation packages isolated from runner images.
* **Cache:** Structure Dockerfile commands from least-changing to most-changing.
* **Non-Root:** Never run production containers under root privileges.

## 26. Cheat Sheet
```bash
# Build Docker image
docker build -t node-app:1.0 .

# Run Docker container with port mapping and env file
docker run -d -p 3000:3000 --env-file .env node-app:1.0

# Start services using Docker Compose in detached mode
docker-compose up -d
```

## 27. Mind Map
```
                  Docker Deployment
                          │
         ┌────────────────┴────────────────┐
         ▼                                 ▼
   Build Pipeline                    Runtime Config
  - Multi-stage builds              - Health checks
  - Layer caching                   - Volume mounts
  - Non-root user setup             - Composition link
```

## 28. Practice Assignment
Write a multi-stage Dockerfile for a Node.js application that compiles TypeScript code. Configure it to run under the `node` non-root user and expose port 3000. Create a Docker Compose file to link this service with a PostgreSQL database.

## 29. Interview Notes
Highlight:
* How layered architectures reuse unchanged steps to speed up builds.
* Non-root configurations are critical for secure cloud-native environments.

## 30. Resources
* [Official Docker Documentation for Node.js](https://docs.docker.com/language/nodejs)
* [Node.js Docker Best Practices Guide](https://github.com/nodejs/docker-node/blob/main/docs/BestPractices.md)

---

# 🇮🇳 भाग E: त्वरित संदर्भ और सत्यापन (HI)

## 23. अक्सर पूछे जाने वाले प्रश्न (FAQs)
* **FAQ 1:** `EXPOSE` और पोर्ट मैपिंग `-p` में क्या अंतर है?
  * **उत्तर:** `EXPOSE` केवल प्रलेखन (documentation) के लिए है; वास्तविक पोर्ट फ़ॉरवर्डिंग के लिए `-p` फ़्लैग का उपयोग किया जाता है।

## 24. सारांश (Summary)
डॉक्यूमेंटेशन और डॉकर कंटेनर सुसंगत डिप्लॉयमेंट वातावरण प्रदान करते हैं। मल्टी-स्टेज इमेज साइज घटाती है और सुरक्षा नियमों का पालन सरल बनाती है।

## 25. रिवीजन नोट्स (Revision Notes)
* **लेयर:** कोड कॉपी करने से पहले पैकेज फाइलों को कॉपी करें।
* **गैर-रूट:** कंटेनर को हमेशा 'node' यूजर से चलाएं।

## 26. चीट शीट (Cheat Sheet)
मुख्य कमांड्स का विवरण ऊपर अंग्रेजी अनुभाग (Section 26) में दिया गया है।

## 27. माइंड मैप (Mind Map)
माइंड मैप आरेख ऊपर अंग्रेजी अनुभाग (Section 27) में प्रदर्शित किया गया है।

## 28. अभ्यास असाइनमेंट (Practice Assignment)
टाइपस्क्रिप्ट कोड कंपाइल करने वाली एक डॉकरफाइल तैयार करें और उसे डॉकर कंपोज़ के माध्यम से डेटाबेस से जोड़ें।

## 29. इंटरव्यू नोट्स (Interview Notes)
साक्षात्कार में समझाएं कि लेयर्ड फाइल सिस्टम कैसे कैश का लाभ उठाकर इमेज निर्माण को तेज़ बनाता है।

## 30. संसाधन (Resources)
संसाधन संदर्भ लिंक्स ऊपर अंग्रेजी अनुभाग (Section 30) में दिए गए हैं।

---

# 🇺🇸 Part F: Production Learning Kit (US)

## 31. Interview Tips
* Explain layer caching using copy ordering logic. Discuss how multi-stage builds prune development packages to reduce vulnerabilities.

## 32. Common Bugs & Debugging
* **Bug:** Database connection fails on startup.
* **Fix:** Add a health check command (`pg_isready`) and configure dependencies.

## 33. Performance Notes
* Use light base images (like Alpine) to optimize host memory and network transfer times.

## 34. Production Use Cases
* Enterprise deployments use Kubernetes clusters to orchestrate container nodes dynamically.

## 35. Knowledge Check Quiz
1. **Question 1 (MCQ):** Which directive switches container permissions from root to a restricted user inside a Dockerfile?
   * A) RUN useradd
   * B) USER node
   * C) ENV USER=node
   * D) WORKDIR /node
   * **Answer:** [B] with explanation: The `USER` command instructs Docker to run all subsequent commands and execution entry points under the specified non-root user.
2. **True/False:** Committing local `node_modules` inside the Docker build context is recommended because it saves installation times.
   * **Answer:** False. Committing local modules can cause compiled architecture conflicts if the host OS differs from the container OS. Always let the container build run its own `npm ci` command.

---

# 🇮🇳 भाग F: प्रोडक्शन लर्निंग किट (HI)

## 31. इंटरव्यू टिप्स (Interview Tips)
* इमेज सुरक्षा हार्डनिंग (user privileges, slim bases) पर विस्तृत चर्चा करने के लिए तैयार रहें।

## 32. सामान्य कीड़े और डिबगिंग (Common Bugs & Debugging)
* **त्रुटि:** डेटाबेस रेडी होने से पहले नोड सर्विस के चालू होने से कनेक्शन फेल होना।
* **समाधान:** डॉकर कंपोज़ में `healthcheck` ब्लॉक का उपयोग करें।

## 33. प्रदर्शन नोट्स (Performance Notes)
* इमेज के पेलोड साइज को 150MB से नीचे रखने के लिए अल्पाइन बेस का उपयोग करें।

## 34. प्रोडक्शन उपयोग के मामले (Production Use Cases)
* बड़े क्लाउड डिप्लॉयमेंट (AWS ECS, Kubernetes) ऑटो-स्केलिंग के लिए पूरी तरह से कंटेनर इमेज पर निर्भर रहते हैं।

## 35. ज्ञान जांच प्रश्नोत्तरी (Knowledge Check Quiz)
* बहुविकल्पीय प्रश्न और स्पष्टीकरण ऊपर अंग्रेजी अनुभाग में दिए गए हैं।

---

## 🏠 Navigation | नेविगेशन
* **🏠 [Home](../README.md)**
* **← [GraphQL](33-graphql.md)**
* **→ [Design Patterns](35-design-patterns.md)**
