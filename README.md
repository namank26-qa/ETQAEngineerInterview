# Securian Retirement Calculator – UI Automation Framework

## Overview

This project is a UI automation framework developed to test the [Securian Retirement Calculator](https://www.securian.com/insights-tools/retirement-calculator.html).

The framework automates key user workflows, validates application functionality, and verifies form behaviour, conditional fields, and retirement calculator settings.

## Technology Stack

- **WebDriverIO** – Browser automation
- **TypeScript** – Programming language
- **Jasmine** – Test framework
- **Page Object Model (POM)** – Test architecture and maintainability
- **Allure** – Test execution reporting
- **JSON** – Data-driven test execution
- **Git & GitHub** – Version control

## Framework Components

- **Page Objects:** Maintain page elements, locators, and reusable actions separately from test scripts.
- **Test Specs:** Contain test scenarios, execution flow, and assertions.
- **Test Data:** External JSON files provide reusable and data-driven test inputs.
- **Logger Utility:** Maintains timestamped execution logs with INFO, PASS, WARN, and ERROR levels.
- **Screenshot Utility:** Captures screenshots at important checkpoints and on test failures, attaching them to Allure reports.
- **Allure Reporter:** Generates detailed HTML reports with test results, execution details, and screenshot evidence.

## Test Coverage

The framework covers:

- Calculator page navigation and validation.
- Retirement calculator form submission.
- Required and optional field validation.
- Social Security benefits toggle and conditional fields.
- Marital status and Social Security override amount.
- Updating default calculator values.
- Retirement calculation results verification.

## Project Setup

**Prerequisites**
- Node.js and npm
- Google Chrome
- IntelliJ IDEA (or another TypeScript-compatible IDE)

**Install dependencies**

```bash
npm install
```

## Test Execution

**Run all tests**

```bash
npm run wdio
```

**Run selected test files**

```bash
npx wdio run ./wdio.conf.ts --spec ./test/specs/<filename>.ts
```

## Allure Reporting

**Generate the HTML report**

```bash
npm run report:generate
```

**Open the report**

```bash
npm run report:open
```

Execution logs and screenshots are stored locally in the `logs/` and `screenshots/` directories.

## Author

Naman Kumar

---

*This framework is designed with reusability, maintainability, and scalable test automation practices in mind.*