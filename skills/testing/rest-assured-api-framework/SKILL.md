---
name: rest-assured-api-framework
description: Build a Java REST API automation framework with REST Assured. Use when the user wants API tests written or reviewed in a Java/REST Assured project.
---

# REST Assured API Framework

1. `given()/when()/then()` chains should map to one test intent each — don't
   pack unrelated assertions about different endpoints into one chain.
2. Serialize/deserialize request and response bodies to POJOs (GSON/Jackson)
   instead of asserting on raw JSON paths everywhere — a shape regression
   (renamed/removed field) shows up as a compile or mapping error, not a
   silently-passing path assertion.
3. Centralize base URI, auth, and default headers in one
   `RequestSpecification` built once and reused, instead of repeating setup
   per test class.
4. Log request/response only on failure
   (`RestAssured.filters(RequestLoggingFilter, ResponseLoggingFilter)` scoped
   to failing cases) — logging every call floods CI output and hides the
   actual failure.
