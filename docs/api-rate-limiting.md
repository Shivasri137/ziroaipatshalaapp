# ZIRO AI PATASHALA

## API Rate-Limiting Architecture

**Module:** M2.12.05 — API Security and Input Validation
**Owner:** Module 2 — Platform Management
**Date:** 15 December 2026
**Status:** Architecture proposed — runtime enforcement pending

## 1. Objective

Protect ZIRO API endpoints against excessive requests, automated abuse, denial-of-service attempts and unnecessary infrastructure consumption.

## 2. Proposed Architecture

Use two complementary protection layers:

- Edge-level request filtering and anonymous traffic protection.
- Application-level distributed rate limiting for authenticated users.

A shared distributed counter service should be used across server instances.

In-memory counters must not be treated as production-grade distributed rate limiting.

## 3. Proposed Rate Limits

| Endpoint category | Requests per minute | Identifier |
|---|---:|---|
| Health API | 60 | Trusted client IP |
| Authentication status | 30 | User ID |
| Parent dashboard | 30 | User ID |
| School dashboard | 30 | User ID |
| Admin dashboard | 30 | User ID |
| Reports | 15 | User ID |
| CSV export | 5 | User ID |
| Integration status | 30 | User ID |
| Integration learning | 20 | User ID |
| Storage metadata | 30 | User ID |

These limits are initial proposals and require load testing and team approval.

Storage upload, download and delete remain disabled.

## 4. Security Requirements

- Use atomic distributed counters.
- Apply expiration to counter records.
- Do not trust arbitrary client-supplied forwarding headers.
- Do not store passwords, authentication tokens or student records in rate-limiting storage.
- Prevent unauthorized users from consuming another user's quota.
- Apply additional infrastructure-level limits to unauthenticated traffic.
- Keep authorization and database RLS independent of rate limiting.

## 5. Rate Limit Response

When a request exceeds its permitted quota:

- HTTP status: 429 Too Many Requests.
- Retry-After header indicating the retry interval.
- Generic error message.
- Standard API security headers.
- No internal infrastructure details.

## 6. Provider Failure Policy

Sensitive and resource-intensive operations should fail closed when distributed rate-limiting enforcement is unavailable.

Public health checks may remain available under infrastructure-level traffic protection.

The final failure policy requires operational review.

## 7. Implementation Requirements

- Select and approve a distributed counter provider.
- Configure server-only credentials.
- Implement reusable rate-limiting middleware or server utilities.
- Integrate limits with protected API endpoints.
- Test concurrent requests across multiple instances.
- Verify quota isolation between accounts.
- Test counter expiration and provider failures.
- Verify HTTP 429 responses.
- Perform controlled load testing in a non-production environment.

## 8. Current Status

The API security utilities and input validation have been implemented.

Distributed rate limiting has not been implemented or verified.

No additional infrastructure provider, paid service or production configuration has been introduced during M2.12.05.

Production release approval remains subject to completing the outstanding security requirements.