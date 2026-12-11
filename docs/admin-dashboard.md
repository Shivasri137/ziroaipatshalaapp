
# ZIRO AI PATASHALA

## M2.07 - Admin Dashboard and Platform Management

Developer: Mounika
Module: Management and Platform Infrastructure
Branch: feat/platform-management

## Implemented Features

- Protected administration dashboard
- Server-side admin authorization
- Platform school statistics
- Active and inactive school overview
- Read-only school directory
- School search and status filtering
- Client-side directory pagination
- Restricted audit event viewer
- User management interface
- Role management interface
- Curriculum management interface
- Security overview
- Loading and error states
- Protected aggregate statistics API

Management interfaces do not perform
privileged database writes.

## Routes

Page:

/admin

API:

GET /api/admin/dashboard

## Database Dependencies

- profiles
- user_roles
- schools
- audit_logs

No new database tables or migrations
are introduced.

## Authorization

The authenticated account must have
exactly one application role: admin.

The existing server authorization guard
is used for the layout, page and API
data retrieval.

The authenticated user-scoped Supabase
client is used for database queries.

Admin authorization is rechecked before
returning assembled dashboard data.

No service-role credentials are used.

Existing RLS policies and database grants
remain unchanged.

## Student Privacy

The admin dashboard does not retrieve:

- Student profile directories
- Student contact information
- Parent contact information
- Authentication credentials
- Learning submissions
- Individual learning progress

Unrestricted access to child information
is not granted.

## Audit Privacy

Only the following audit columns
are queried:

- id
- action
- entity_type
- created_at

Actor IDs, entity IDs, school IDs
and raw audit metadata are not queried
by this dashboard.

Action names and entity types are
restricted to approved display labels.

Unrecognized values are displayed
as generic event categories.

The latest 50 available audit events
are displayed.

Audit timestamps use Asia/Kolkata.

Trusted audit event collection and
retention policies remain pending.

An empty audit log does not establish
that the platform is incident-free.

## Statistics

School statistics are retrieved using
database count queries.

Inactive schools are not automatically
classified as pending approval.

Audit event statistics use a rolling
30-day reporting window.

Total user and student counts are not
included because approved aggregate
access has not been implemented.

Separate count queries may differ
temporarily during concurrent updates.

## Pagination

School queries use pages of 200 records.

The directory retrieves a maximum of
5000 school records.

The interface displays 10 schools
per page.

A notice is shown when the directory
may be incomplete.

Server-side search and pagination are
required before large-scale deployment.

## Disabled Operations

- Create school
- Approve school
- Activate school
- Deactivate school
- Create user
- Suspend user
- Reactivate user
- Assign role
- Revoke role
- Provision administrator
- Modify curriculum

No privileged write endpoints exist
in this implementation.

## Module 1 Dependencies

- Course management
- Quiz management
- Mission management
- Content review
- Learning analytics

Learning content integration is pending.

## Testing Status

Pending:

- TypeScript verification
- Production build
- Dependency audit
- Admin authentication testing
- Unauthorized role testing
- Database RLS verification
- Audit metadata restriction testing
- Privileged write rejection testing
- School directory pagination testing
- Responsive browser testing

## Production Blockers

- Supabase configuration and migration tests
- Trusted admin provisioning
- Privileged operation authorization
- Transactional management workflows
- Audit event collection
- Audit retention policy
- Administrator MFA and abuse protection
- Behavioral database security testing
- Module 1 integration
- Student privacy and security review

## Next Module

M2.08 - Reports and Analytics
