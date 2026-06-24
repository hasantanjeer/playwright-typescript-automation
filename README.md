# Playwright TypeScript Automation Framework

A scalable End-to-End (E2E) test automation framework built with Playwright and TypeScript, following industry-standard automation practices for web application testing.

## Overview

This project demonstrates modern web automation using Playwright with TypeScript. The framework is designed to be maintainable, reusable, and CI/CD ready.

### Key Features

* End-to-End UI Testing
* Cross-Browser Testing

    * Chromium
    * Firefox
    * WebKit
* TypeScript Support
* Parallel Test Execution
* HTML Test Reporting
* GitHub Actions Integration
* Easy Test Maintenance
* Scalable Project Structure

---

## Technology Stack

| Technology     | Purpose                |
| -------------- | ---------------------- |
| Playwright     | Browser Automation     |
| TypeScript     | Programming Language   |
| Node.js        | Runtime Environment    |
| Git            | Version Control        |
| GitHub         | Source Code Management |
| GitHub Actions | Continuous Integration |

---


---

## Prerequisites

Before running the project, ensure the following tools are installed:

* Node.js (LTS Version)
* Git
* Visual Studio Code / IntelliJ IDEA

Verify installation:

```bash
node -v
npm -v
git --version
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/hasantanjeer/playwright-typescript-automation.git
```

Navigate to the project:

```bash
cd playwright-typescript-automation
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run tests in debug mode:

```bash
npx playwright test --debug
```

Run a specific test file:

```bash
npx playwright test tests/example.spec.ts
```

---

## Test Reports

Generate and view the HTML report:

```bash
npx playwright show-report
```

---

## Continuous Integration

GitHub Actions is configured to automatically execute tests on:

* Push to repository
* Pull Request creation

Workflow file:

```text
.github/workflows/playwright.yml
```

---

## Best Practices Implemented

* Clean Project Structure
* TypeScript-Based Automation
* Version Controlled with Git
* CI/CD Ready
* Reusable Test Design
* Maintainable Test Suites
* Industry Standard Framework Setup

---

## Future Enhancements

* Page Object Model (POM)
* Environment Configuration
* API Testing
* Test Data Management
* Allure Reporting
* Docker Integration
* Jenkins Pipeline Integration

---

## Author

**Hasan Tanjeer**

QA Automation Engineer

GitHub: https://github.com/hasantanjeer
