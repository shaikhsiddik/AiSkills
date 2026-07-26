---
name: owasp-security-testing
description: Test a web app for OWASP Top 10 vulnerabilities. Use when the user asks for a security test/audit of their own app. Only for systems the user owns or is explicitly authorized to test.
---

# OWASP Security Testing

Only against a system the user owns or has explicit authorization to test.

1. Test the auth/authz boundary first: can user A read or modify user B's
   data by changing an ID or token? This is the most common real-world break,
   more so than any single injection class.
2. Check input handling at every trust boundary (form fields, query params,
   headers, file uploads) with actual malicious payloads (SQLi, XSS, path
   traversal strings) — type/schema validation passing doesn't mean the
   boundary is safe.
3. Verify security headers (CSP, HSTS, X-Content-Type-Options,
   X-Frame-Options) are actually present in responses — don't assume a
   framework default covers them.
4. Never run active scans (fuzzing, injection attempts) against a system
   without clear authorization — that crosses from testing into unauthorized
   access.
