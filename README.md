# QATestHubexo

## 🚀 Overview
This repository contains a Playwright-based automation suite for the Sauce Demo web application (https://www.saucedemo.com). The suite is organized using a Page Object Model (POM) structure and includes examples covering login, add-to-cart, and checkout flows.

---

## 🛠️ Tools & Frameworks
- **Playwright Test** (v1.58+)
- **Node.js** (>=16)
- **JavaScript (CommonJS)**

---

## ⚙️ Setup / Install
1. Install Node.js (recommended 16+).
2. Open a terminal in the repository root.
3. Install dependencies:

```bash
npm install
```

---

## ▶️ Run Tests
### Run the full suite
```bash
npm test
```

### Run a specific spec
```bash
npx playwright test e2e/specs/login.spec.js
```

### Run with a single worker (serial)
```bash
npx playwright test --workers=1
```

---

## 🧱 Project Structure
```
├── e2e/
│   ├── data/                  # test data fixtures (login cases, etc.)
│   ├── fixtures/              # Playwright fixtures (page object injection)
│   ├── pages/                 # Page objects (POM)
│   ├── specs/                 # Test specs
│   ├── utils/                 # Utility helpers (random data, etc.)
├── playwright.config.js       # Playwright config (baseURL, projects, etc.)
├── package.json              # NPM scripts + dependencies
└── README.md                 # This file
```

---

## 🧩 Notes
- The framework uses **Page Objects** to keep interactions reusable and maintainable.
- Login credentials are managed via test data and can be customized via environment variables.
- Tests are written to be easy to extend with new flows and validation cases.
