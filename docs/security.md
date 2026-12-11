
# ZIRO AI PATASHALA

## M2.04 - Role-Based Access Control and Security

Developer: Mounika
Module: Management and Platform Infrastructure
Branch: feat/platform-management

## Authorization Architecture

1. Supabase authentication
2. Next.js proxy protection
3. Server-side authorization guards
4. Role-based permissions
5. PostgreSQL Row Level Security

## Supported Roles

- Student
- Parent
- School
- Admin

## Implemented Controls

- Centralized role permission definitions
- Server-side authorization guards
- Single-role authorization
- Student record isolation
- Verified parent-child access
- Parent dashboard consent checks
- School membership validation
- School-level data isolation
- Restricted administrator audit access
- Client-side privilege escalation prevention
- Deny-by-default write permissions

## API Endpoint

GET /api/auth/me

Returns the authenticated user's ID,
assigned role and role permissions.

401: Authentication required
403: Access denied
500: Authorization verification failed

## Consent Contract

Proposed consent type:

parent_dashboard_access

Parent access requires a verified relationship
and the latest granted consent record.

Missing or revoked consent denies access.

This contract requires team approval.

## Security Requirements

- Never trust client-supplied roles.
- Never expose Supabase service-role credentials.
- Verify authorization on every protected API.
- Use user-scoped database clients.
- Do not bypass RLS for ordinary user requests.
- Never store credentials or tokens in audit logs.
- Never use real student data for development.

## Module 1 Integration

Module 1 should use the shared authorization
guards for protected student features.

Learning content and student activity tables
require their own approved RLS policies.

## Testing

Structural SQL tests are provided in:

supabase/tests/platform_rbac.sql

Pending behavioral tests:

- Anonymous access denial
- Student-to-student isolation
- Parent-to-unlinked-student isolation
- Pending and revoked parent links
- Missing and revoked consent
- School-to-school isolation
- Inactive school membership
- Multiple-role account rejection
- Unauthorized role modification
- Audit log access restrictions

## Pending Implementation

- Trusted account provisioning
- Verified parent linking workflow
- Consent collection and policy version enforcement
- School and administrator write workflows
- Trusted append-only audit event logging
- Database migration execution
- Runtime authorization testing
- Security review before student onboarding

## Next Module

M2.05 - Parent Dashboard
