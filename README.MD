# Playwright Test Core

Reusable foundation for Playwright test automation frameworks.  
Built to serve as the **shared backbone** for multiple testing projects within an organization.

---

## Overview

In organizations that maintain multiple Playwright test suites — such as:

- different products
- micro-frontends
- legacy systems
- parallel applications

common automation infrastructure often becomes duplicated across repositories.

This package centralizes and standardizes that shared functionality into a **single, versioned core library** that can be reused everywhere.

---

## Why a Separate Core Package?

Without a shared core, teams usually end up duplicating:

- Base page objects and reusable UI components
- Custom fixtures and test extensions
- Environment-based configuration handling
- Logging utilities
- Custom matchers
- Generic helper methods

### Benefits of a Shared Core

- Consistent architecture across projects
- Faster onboarding for QA engineers
- Easier maintenance and upgrades
- Reduced code duplication
- Centralized improvements shared instantly everywhere
- Cleaner and more scalable automation frameworks

---

# What's Inside

## Base Classes

### `BasePage`
Provides common browser and page-level actions such as:

- `navigate()`
- `click()`
- `fillField()`
- `waitForElement()`
- `isElementVisible()`
- and other reusable helpers

### `BaseComponent`
Reusable abstraction for page sections and UI components.

---

## Custom Test Fixtures

Extended Playwright `test` and `expect` objects with built-in support for:

- environment-based configuration
- structured logging
- shared utilities

Example fixtures:

- `config`
- `logger`

---

## Logger

Winston-based structured logging system designed for:

- test debugging
- CI/CD visibility
- reusable logging across pages and tests

---

## Configuration Loader

Reads values from `.env` files and exposes a typed `TestConfig`.

Typical configuration includes:

- `baseURL`
- credentials
- environment names
- timeouts
- feature flags

---

## Custom Matchers

Includes reusable Playwright matchers.

Example:

- `toBeWithinRange`

Additional matchers can be added as the framework evolves.

---

# Installation

```bash
npm install @your-org/playwright-test-core