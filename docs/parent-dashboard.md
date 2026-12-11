
# ZIRO AI PATASHALA

## M2.05 - Parent Dashboard

Developer: Mounika
Module: Management and Platform Infrastructure
Branch: feat/platform-management

## Implemented Features

- Protected parent dashboard
- Responsive navigation
- Parent profile retrieval
- Existing child relationship overview
- Authorized student profile cards
- Attendance statistics
- Read-only consent status
- Loading and error states
- Secure parent children API
- Empty dashboard state

## Routes

Page:

/parent

API:

GET /api/parent/children

## Database Dependencies

- profiles
- user_roles
- student_profiles
- parent_student_links
- consent_records
- attendance

## Authorization

The parent role is verified server-side.

Student details require a verified relationship,
granted dashboard consent and database RLS access.

User-scoped Supabase clients are used.

No service-role credentials are used.

## Attendance Calculation

Reporting window:

Last 30 UTC calendar days, including today.

Attendance percentage:

(present + late) / (present + absent + late) * 100

Excused absences are excluded.

Missing attendance data is not reported as zero percent.

Average attendance is the arithmetic mean of
available child attendance percentages.

These reporting rules require team approval.

## Consent Management

Consent type:

parent_dashboard_access

Consent information is read-only.

Conflicting consent records at the latest
timestamp are treated as denied.

Child linking and consent modifications are disabled.

## Module 1 Dependencies

Learning progress requires approved contracts for:

- Course completion
- Quiz results
- Mission completion
- Learning activity
- Student performance

No duplicate student learning tables are created.

## Security Restrictions

- No public child registration
- No unverified parent-child linking
- No client-side consent modifications
- No fabricated student data
- No cross-role dashboard access
- No caching of parent API responses

## Testing Status

Pending:

- TypeScript verification
- Production build
- Dependency audit
- Database migration execution
- Parent account authentication
- Parent-child isolation testing
- Consent revocation testing
- Attendance accuracy testing
- Responsive browser testing
- Large dataset and pagination testing

## Production Blockers

Trusted account provisioning and parent verification
must be implemented before onboarding real students.

Consent collection and revocation workflows
require approval and security testing.

Database migrations and RLS behavioral tests
must pass before production deployment.

## Next Module

M2.06 - School Dashboard and Management
