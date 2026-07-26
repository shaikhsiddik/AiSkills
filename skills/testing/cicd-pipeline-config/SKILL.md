---
name: cicd-pipeline-config
description: Wire a test suite into CI (GitHub Actions, Jenkins, GitLab CI). Use when the user wants tests running in a CI pipeline, or the pipeline config reviewed.
---

# CI/CD Pipeline Config for Testing

1. Cache dependencies (keyed on the lockfile hash) so runs don't reinstall
   everything from scratch every time.
2. Run cheap checks before expensive ones: unit tests before E2E, lint/
   typecheck before either — fail fast instead of paying for a full E2E run
   only to fail on a lint error.
3. Matrix the versions/browsers you actually support, not every combination
   that exists — an unused matrix cell is pure CI cost.
4. Upload test artifacts (screenshots, traces, coverage) on failure so a red
   build is debuggable from the CI UI, not only by re-running locally.
5. Pin action/tool versions. A floating `@latest` breaks a build with no
   corresponding code change to point at.
