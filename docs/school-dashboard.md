
# ZIRO AI PATASHALA

## M2.06 - School Dashboard and Management

Developer: Mounika
Module: Management and Platform Infrastructure
Branch: feat/platform-management

## Implemented Features

- Protected school management dashboard
- Active school membership verification
- Authorized school selection
- School profile overview
- Student directory
- Student search and pagination
- Batch overview
- Attendance statistics
- Staff membership statistics
- Responsive navigation
- Loading and error states
- Read-only school dashboard API

## Routes

Page:

/school

Optional school selection:

/school?school=SCHOOL_UUID

API:

GET /api/school/dashboard

GET /api/school/dashboard?school=SCHOOL_UUID

## Database Dependencies

- profiles
- user_roles
- schools
- school_memberships
- student_profiles
- batches
- batch_memberships
- attendance

No new database tables are introduced.

## Authorization

The authenticated account must have the
school application role.

The selected school must be active.

The caller must have an active teacher
or school_admin membership in that school.

School identifiers supplied by the client
are validated against authorized memberships.

All database queries use the authenticated
user-scoped Supabase client.

Existing row-level security remains enabled.

No service-role credentials are used.

## School Isolation

School membership queries are scoped by
the selected school ID.

Student IDs originate from active school
student memberships.

Student profile access is subject to RLS.

Batch records are scoped by school ID.

Attendance is scoped through authorized
batch IDs and active student memberships.

The selected staff membership is checked
again before returning dashboard results.

Separate database queries are not a single
transactional authorization snapshot.

## Attendance Reporting

Window: Last 30 UTC calendar days.

Percentage:

(present + late) /
(present + absent + late) * 100

Excused attendance is excluded.

The unit is a recorded batch attendance
event, not a unique student school day.

Historical records are included for
currently active student memberships.

Missing data is not treated as zero percent.

These reporting rules require team approval.

## Pagination and Limits

Database list queries use bounded pagination.

The reporting limit is 20000 records.

Student profile queries use chunks of 100 IDs.

Student directory display uses 10 rows per page.

The initial implementation retrieves
authorized student directory data into
the browser for client-side search.

Server-side directory pagination and
database aggregation are required before
large-scale production deployment.

## Disabled Operations

- Add students
- Remove students
- Create batches
- Update batches
- Mark attendance
- Assign staff roles
- Modify school information

No management write endpoints are exposed.

## Module 1 Dependencies

- Course completion
- Quiz performance
- Assignment completion
- Mission progress
- Learning analytics

Learning performance integration is pending.

## Testing Status

Pending:

- TypeScript verification
- Production build
- Dependency audit
- Supabase migration execution
- School account authentication
- Cross-school isolation testing
- Inactive school testing
- Revoked membership testing
- Attendance accuracy testing
- Pagination testing
- Responsive browser testing

## Production Blockers

Trusted school and staff provisioning
must be implemented.

Management write operations require
transactional authorization, validation
and audit logging.

Teacher versus school administrator
permission differences require approval.

Database behavioral security tests
must pass before real student onboarding.

## Next Module

M2.07 - Admin Dashboard and Management
