# M2.10 Phase A - Module Integration and APIs

Project: ZIRO AI PATASHALA
Developer: Mounika
Branch: feat/platform-management
Baseline: 84a1322
Date: 14 December 2026

## Objective

Provide secure management-side learning integration
contracts without duplicating Module 1 learning engines
or displaying unverified learning statistics.

## Audited branches

- feat/platform-management
- feat/student-learning-ai
- integration/student-platform-preview

Integration preview baseline: 26557f9

## Compatibility findings

The integration preview contains a student profile
implementation using shared Supabase authentication.

It retrieves profiles.full_name and
student_profiles.learning_track using the authenticated
student identifier.

This implementation must not be duplicated.

Module 1 has no Supabase migrations in the inspected
branch tree.

The integration preview contains the first four
platform migrations but does not contain the M2.09
private storage migration.

Persistent verified learning records remain pending.

## Security correction

Commit 84a1322 restores strict single-role authorization
in the Module 2 middleware.

Accounts with zero or multiple assigned roles must
not enter protected role portals.

The integration preview must preserve this correction
during future integration.

## Ownership

Module 1 owns learning content, courses, lessons,
quizzes, missions, projects and learning workflows.

Module 2 owns shared identity, authorization,
management portals, reporting and infrastructure.

## Integration contract

Contract version: 1.0.0

Unavailable learning data must use null metrics.
Unavailable data must never be converted to zero.

Phase A does not query or modify learning records.

## API endpoints

GET /api/integration/status

Allowed roles:
- parent
- school
- admin

Returns integration readiness information.

GET /api/integration/learning

Allowed roles:
- parent
- school

Returns HTTP 503 while verified learning records
are unavailable.

Unauthenticated requests return HTTP 401.
Unauthorized roles return HTTP 403.
Unsupported query parameters return HTTP 400
after successful authorization.
Unsupported POST requests return HTTP 405.

Responses use private, no-store cache control.

## Management pages

- /parent/learning
- /school/learning
- /admin/integration

Each page independently requires its assigned role.

## Database changes

No new migrations are introduced in Phase A.

Existing shared student identifiers must use
student_profiles.id.

## Phase B requirements

1. Approve the persistent learning schema.
2. Verify student identity and provisioning.
3. Define trusted enrollment and completion records.
4. Define verified quiz and assessment results.
5. Establish learning-specific consent requirements.
6. Establish school ownership of learning records.
7. Enforce database-level scope authorization.
8. Verify revocation and inactive memberships.
9. Align framework versions and dependency lockfiles.
10. Verify migration ordering and execution.
11. Run authenticated cross-account security tests.
12. Integrate verified parent and school metrics.
13. Perform combined application testing.

## Release restrictions

No fabricated learning metrics.
No real child learning data before security approval.
No unapproved learning writes.
No duplicate Module 1 learning tables.
No automatic administrator access to child records.

Phase A is an integration foundation, not completed
persistent learning integration.