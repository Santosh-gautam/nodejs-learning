# Contributing to the Bilingual Node.js Learning Platform

First of all, thank you for showing interest in contributing to this project! This repository is dedicated to providing the world's highest-quality, free, bilingual Node.js learning resource.

By contributing, you help make software engineering education more accessible to learners globally.

---

## 📋 Table of Contents
1. [Code of Conduct](#-code-of-conduct)
2. [How Can I Contribute?](#-how-can-i-contribute)
   - [Reporting Bugs](#reporting-bugs)
   - [Suggesting Enhancements](#suggesting-enhancements)
   - [Submitting Pull Requests](#submitting-pull-requests)
3. [Coding Standards](#%EF%B8%8F-coding-standards)
4. [Bilingual Translation Standards](#-bilingual-translation-standards)
5. [Documentation Standards](#-documentation-standards)
6. [PR Review Process](#-pr-review-process)

---

## 🤝 Code of Conduct
This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

---

## 💡 How Can I Contribute?

### Reporting Bugs
If you find a bug in any code example, explanation, or link:
1. Check the [Issues](https://github.com/your-username/your-repo/issues) to ensure it hasn't been reported yet.
2. Open a new Issue using our **Bug Report Template**.
3. Provide a clear description, reproduction steps, expected vs actual behavior, and system details (Node.js version, OS).

### Suggesting Enhancements
To suggest a new topic, section, or quiz:
1. Open an Issue using our **Feature Request Template**.
2. Explain the value of the enhancement to learners and provide examples.

### Submitting Pull Requests
1. Fork the repository and create a branch from `main` (e.g. `feature/topic-02-event-loop`).
2. Implement your changes following our repository standards.
3. Ensure all tests pass (if applicable) and links are fully functional.
4. Submit a Pull Request targeting `main`.
5. Check your PR against our [PR Governance Checklist](#-pr-review-process).

---

## 🛠️ Coding Standards
All code examples in this repository must:
* Follow the latest **Node.js LTS** version.
* Use **ES Modules** (`import`/`export`) by default, unless the topic is specifically explaining CommonJS.
* Be written with clean, descriptive naming conventions (SOLID and DRY principles).
* Include robust **error handling** (e.g., try/catch, async error wrappers).
* Be fully commented to explain *why* something is done, not just *what* it does.
* Be completely runnable out-of-the-box.

---

## 🌐 Bilingual Translation Standards
To maintain consistency across all files:
* **Separation:** Write the complete English version first, followed by the Devanagari Hindi version.
* **Strict Boundary:** Never mix English and Hindi within the same paragraph.
* **Natural Hindi:** Use natural Devanagari Hindi script (not Hinglish transliteration). Technical terms (e.g., "Event Loop", "Thread", "Callback", "Database") can be written in English or represented in Devanagari (जैसे थ्रेड, इवेंट लूप) but keep the language structure grammatically Hindi.
* **Equivalent Content:** The Hindi section must convey the exact same depth of information as the English section.

---

## 📖 Documentation Standards
Every topic file inside `topics/` must follow the locked-in **35-section format** without exception. Refer to [topics/template-topic.md](topics/template-topic.md) for the layout.
* Explanations must progress from **Beginner → Intermediate → Advanced**.
* Never skip explanations or assume prior knowledge. Explain *What, Why, How, When, Internals, and Pitfalls*.
* Include high-quality **ASCII visuals** for diagrams, workflows, and memory models.

---

## 🔍 PR Review Process
Every Pull Request will be evaluated against the following checklists before merging:

### 1. Documentation & Bilingual Checklist
- [ ] Follows the Beginner-Intermediate-Advanced structure.
- [ ] English and Hindi translations are complete and strictly separated.
- [ ] Hindi uses natural Devanagari script.
- [ ] All 35 mandatory sections are present.

### 2. Code Quality Checklist
- [ ] Code compiles and runs on Node.js LTS.
- [ ] ES Modules are used where appropriate.
- [ ] Proper error handling is implemented.
- [ ] Comments are meaningful and code is optimized.

### 3. Markdown Checklist
- [ ] Heading hierarchy (`#`, `##`, `###`) is consistent.
- [ ] Links and cross-references function.
- [ ] Alert callouts and comparison tables are structured correctly.
- [ ] No TODO or placeholder comments remain.
