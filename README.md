# E-Commerce End-to-End UI Automation Framework (Playwright + TypeScript)

Production-grade E2E UI test automation framework targeting [SauceDemo](https://www.saucedemo.com), built with **Playwright**, **TypeScript**, **Page Object Model (POM)**, **Parallel Execution**, **Allure & HTML Reporting**, and **GitHub Actions CI/CD**.

## Test Execution Demo
<!-- After running `npm run test:record`, convert test-results/*/video.webm to docs/demo.gif -->
![Test Execution Demo](./docs/demo.gif)

## Architecture
![Architecture Diagram](./docs/architecture.png)

### Folder Structure
```text
01-ecommerce-ui-framework/
├── .github/workflows/ci.yml      # GitHub Actions CI pipeline (parallel run + report artifacts)
├── fixtures/baseTest.ts          # Custom Playwright fixtures injecting Page Objects
├── pages/                        # Page Object Model classes (Login, Inventory, Cart, Checkout)
├── test-data/                    # Externalized JSON test data
├── tests/                        # Modular specs (auth, inventory/filter, cart & checkout)
├── playwright.config.ts          # Multi-browser, parallel workers, HTML + Allure reporters
└── package.json
```

## Test Coverage
- **Authentication (`auth.spec.ts`)**: Valid login, locked-out user error, invalid credentials, empty fields, unauthorized route protection.
- **Catalog & Filtering (`inventory.spec.ts`)**: Price sorting (Low→High, High→Low), alphabetical sorting (Z→A), keyword-based product discovery.
- **Cart & Checkout (`checkout.spec.ts`)**: Multi-item E2E checkout, cart item removal, negative checkout validation (missing postal code).

## Setup & Installation
```bash
# 1. Install dependencies
npm install

# 2. Install Playwright browsers
npx playwright install
```

## Running Tests & Reports
```bash
# Run all tests in parallel across Chromium, Firefox, and WebKit
npm test

# Run Chromium only (fast local check)
npm run test:chromium

# Run in headed mode (watch browser execute)
npm run test:headed

# Open Playwright HTML Report
npm run report:html

# Generate and open Allure Report (requires Java installed for Allure CLI)
npm run report:allure
```

## How to Generate Your Real Test Run GIF (`docs/demo.gif`)
1. Run tests with video recording enabled:
   ```bash
   npm run test:record
   ```
2. Find the recorded `.webm` file inside `test-results/` (e.g., `test-results/checkout-.../video.webm`).
3. Convert it to a lightweight GIF using `ffmpeg` (or upload to [ezgif.com/video-to-gif](https://ezgif.com/video-to-gif)):
   ```bash
   ffmpeg -i test-results/*/video.webm -vf "fps=12,scale=800:-1:flags=lanczos" docs/demo.gif
   ```
4. Commit `docs/demo.gif` and push to GitHub.
