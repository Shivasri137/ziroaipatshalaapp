
# ZIRO AI PATASHALA

## M2.08 - Reports and Analytics

Developer: Mounika
Module: Management and Platform Infrastructure
Branch: feat/platform-management

## Implemented Features

- Parent attendance reports
- School attendance analytics
- Batch-wise attendance reports
- Platform-level aggregate statistics
- Daily attendance visualization
- Date-range filtering
- Protected reporting API
- Aggregate CSV exports
- Role-based report authorization
- Reporting scope verification

## Page Routes

/parent/reports
/school/reports
/admin/reports

## API Routes

GET /api/reports

GET /api/reports/export

## Query Parameters

from: YYYY-MM-DD

to: YYYY-MM-DD

school: Authorized school UUID

The school parameter is permitted only
for school accounts.

## Database Dependencies

- profiles
- user_roles
- schools
- school_memberships
- student_profiles
- parent_student_links
- consent_records
- batches
- attendance
- audit_logs

No new database migrations are introduced.

## Parent Authorization

Parent reports use verified parent-child
links and existing consent-aware RLS.

Only student profiles visible through
authorized parent access are included.

Parent reporting scope is rechecked
before returning aggregate results.

No student identifiers are returned.

## School Authorization

The authenticated account must have the
school application role.

The selected school must be active.

The caller must hold an active teacher
or school_admin membership.

Attendance queries are scoped using
authorized school batch identifiers.

Only currently active school student
memberships are included.

School and student membership scopes
are rechecked before returning results.

## Admin Authorization

Administrators receive current school
counts and audit event counts only.

Individual student attendance records
are not retrieved for admin reports.

School counts represent current state.

Audit event counts use the selected
reporting date range.

## Attendance Calculation

Attendance rate:

(present + late) /
(present + absent + late) * 100

Excused records are excluded.

Missing attendance records are not
treated as absences.

The unit is a recorded batch attendance
event, not a unique school day.

Historical batch records are included
for currently active school students.

Parent reports aggregate authorized
children's available attendance events.

## Reporting Dates

Default: Last 30 UTC calendar days.

Maximum: 90 calendar days.

Invalid dates, future dates and
reversed ranges are rejected.

## Report Exports

CSV exports contain aggregate totals.

Exports exclude:

- Student names
- Parent names
- Email addresses
- Student identifiers
- Individual attendance histories
- School codes
- Batch names
- Raw audit metadata

Authorization is checked again for
every export request.

Responses use private, no-store caching.

CSV fields are escaped.

Potential spreadsheet formula prefixes
are neutralized.

Exports are not public or anonymous data.

## Reporting Limits

Database queries use 200-row pages.

The initial record limit is 20000.

Large reports are rejected rather than
silently returning incomplete statistics.

Database-side aggregation and stronger
resource controls are required for
large-scale production deployment.

## Module 1 Dependencies

- Course completion
- Quiz scores
- Mission progress
- Academic performance
- Assignment completion

No duplicate learning tables exist.

No fabricated statistics are displayed.

## Security Limitations

Separate queries do not provide an
atomic authorization snapshot.

Existing RLS and consent policy
limitations remain applicable.

Teachers and school administrators
share current school read permissions.

Small-group aggregate data may still
be sensitive.

Production exports require approved
retention, audit logging, rate limiting
and privacy policies.

## Testing Status

Pending:

- TypeScript verification
- Production build
- Dependency audit
- Attendance calculation tests
- Date validation tests
- Parent consent testing
- Cross-school isolation testing
- Unauthorized export testing
- CSV privacy verification
- Report limit testing
- Responsive browser testing

## Next Module

M2.09 - Secure Storage
