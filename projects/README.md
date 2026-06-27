# Progressive Learning Projects | प्रैक्टिकल लर्निंग प्रोजेक्ट्स

This folder contains progressive backend development projects designed to move from basic concepts to production-grade system architectures.

---

## 🟢 Level 1: Basic Exercises
Focus: Command Line Interface (CLI) interaction and Core APIs.
* **CLI System Monitor:** Build a tool using native `os` and `process` modules that logs server uptime, memory usage, and CPU percentages to a local log file every 5 seconds.
* **Graceful Exit:** Implement signal handlers (`SIGINT`) to clean up log files before exit.

---

## 🟡 Level 2: Mini Projects
Focus: Routing, middleware integration, and database operations.
* **REST Task Manager API:** Establish a fully functional CRUD API using Express.js.
* **Database Connection:** Connect Express routes to MongoDB (using Mongoose) or PostgreSQL (using pg/Prisma).
* **Validation Middleware:** Add inputs parsing using library constraints (e.g. `zod` or custom validation schema).

---

## 🟠 Level 3: Production Components
Focus: Asynchronous operations, security integrations, and performance.
* **Secure File Upload Service:** Design an endpoint using Express and `multer` that accepts image uploads, checks file size, validates mime types, and compresses images asynchronously before saving.
* **Session Guard:** Add user logins utilizing JWT (JSON Web Tokens) with Secure, HttpOnly, and SameSite cookie configurations.

---

## 🔴 Level 4: Complete Backend Applications
Focus: High concurrency, real-time message sync, scaling, and deployment.
* **Real-time Chat Platform:** Build a chat hub using WebSockets (`socket.io` or `ws`) on Node.js.
* **Cluster scale-out:** Run cluster modules or Docker scaling to run Node on multiple cores, utilizing a Redis adapter to coordinate chat streams across workers.
