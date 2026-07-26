---
name: selenium-advanced-pom
description: Structure a Selenium WebDriver suite with Page Object Model, explicit waits, retries, and reporting. Use when the user wants Selenium tests written or reviewed.
---

# Selenium Advanced Page Object Model

1. Page Objects expose intent-named methods (`login()`, not raw
   `findElement` chains) — assertions stay in the test, not the page object.
2. Explicit waits always (`WebDriverWait` + `ExpectedConditions`), never
   `Thread.sleep()` — a fixed sleep is either too slow (wasted CI time) or
   too fast (flaky) depending on the environment.
3. Centralize retry logic for known-flaky steps (animation settle, network
   hiccups) at the framework level — scattered per-test try/catch retries
   hide how flaky the suite actually is.
4. Use a grid (Selenium Grid/Selenoid) for parallel cross-browser runs
   instead of running the same suite sequentially per browser.
5. Attach screenshots and logs to the report (e.g. Allure) automatically on
   failure — a failure with no artifact means re-running to even see what broke.
