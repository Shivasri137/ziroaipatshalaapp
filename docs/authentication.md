
# ZIRO AI PATASHALA

## M2.03 - Authentication and Session Management

Developer: Mounika
Module: Management and Platform Infrastructure
Branch: feat/platform-management

## Authentication Provider

Supabase Auth

## Implemented Features

- Email and password login
- Server-side authentication
- Cookie-based session refresh
- Authenticated user verification
- Database-backed role verification
- Role-based dashboard redirection
- Protected portal routes
- POST-based logout
- Access denied page
- Restricted profile and role read policies

## Application Routes

| Route | Purpose |
|---|---|
| /login | User login |
| /auth/redirect | Role-based redirection |
| /auth/logout | Session termination |
| /access-denied | Unauthorized access page |
| /student | Student portal |
| /parent | Parent portal |
| /school | School portal |
| /admin | Administrator portal |

## Security Rules

- Never trust browser-provided roles.
- Never allow users to assign privileged roles.
- Verify authentication on the server.
- Enforce database Row Level Security.
- Restrict users to their assigned portals.
- Do not expose authentication tokens.
- Do not commit actual environment credentials.
- Middleware does not replace server authorization.

## Account Provisioning

Public registration is not implemented.

Auth accounts, profiles and roles must be created
through a trusted administrative workflow.

Public signup must be disabled in Supabase until
approved onboarding is implemented.

Accounts with multiple roles are denied automatic
dashboard redirection until a secure role selector
is available.

## Module 1 Integration

Module 1 owns the student learning interface.

Module 2 provides shared authentication,
session management and role verification.

## Pending Verification

- Supabase environment configuration
- Database migration execution
- Trusted account provisioning
- Login and logout testing
- Session expiration testing
- Role isolation testing
- Login abuse protection
- Password recovery workflow
- Parental consent enforcement
- Type checking and production build

## Next Module

M2.04 - Role-Based Access Control and Security
