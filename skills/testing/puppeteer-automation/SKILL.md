---
name: puppeteer-automation
description: Automate headless Chrome with Puppeteer for scraping, PDF generation, or E2E checks. Use when the user wants browser automation in a Puppeteer project.
---

# Puppeteer Automation

1. `await page.waitForSelector(...)`/`waitForResponse(...)` — never an
   arbitrary `setTimeout`. Puppeteer's waits resolve as soon as the condition
   is true instead of always paying the fixed delay.
2. Launching Chrome is the expensive part — reuse one browser instance across
   tasks, opening/closing pages rather than relaunching the browser each time.
3. `page.pdf()`/`page.screenshot()` need `printBackground`/an explicit full
   viewport set — the defaults often clip content or drop backgrounds
   silently.
4. When scraping, block unneeded resource types (images, fonts, stylesheets)
   via request interception — cuts load time significantly when you only
   need the DOM/text.
