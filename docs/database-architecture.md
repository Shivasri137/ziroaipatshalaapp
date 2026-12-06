
# ZIRO AI PATASHALA - Database Architecture

## Module 2: Management and Platform Infrastructure

Developer: Mounika
Branch: feat/platform-management
Database: Supabase PostgreSQL

## M2.02 - Core Database Schema

### Implemented Tables

1. profiles
2. user_roles
3. schools
4. school_memberships
5. student_profiles
6. parent_student_links
7. consent_records

### Supported Roles

- Student
- Parent
- School
- Admin

### Security Foundation

- Row Level Security enabled on all core tables.
- Client access denied by default.
- Role assignment restricted to trusted operations.
- Parent-student links require verification.
- School memberships require activation.
- Parental consent records retain policy versions.
- Foreign key constraints maintain data integrity.
- Indexes support common database queries.

### Module 1 Integration Contract

Proposed shared identifiers:

- profiles.id: authenticated user identity
- student_profiles.id: student identity
- schools.id: school identity

Module 1 owns learning content, quizzes, missions,
submissions and student learning progress.

Shared database contracts require team approval.

### Pending Implementation

- Batches and batch memberships
- Attendance management
- Audit logs
- Authentication provisioning
- Role-based access policies
- Parent verification workflow
- Consent enforcement
- Database migration testing

### Deployment Status

Migration source created.
Not yet applied to the Supabase database.

## M2.02 Part 2 - Platform Operations

### Additional Tables

8. batches
9. batch_memberships
10. attendance
11. audit_logs

### Implemented Database Constraints

- School-specific batch management.
- School membership required for batch allocation.
- Batch membership required for attendance.
- Duplicate daily attendance prevention.
- Administrative audit log structure.
- Automatic timestamp updates.
- Performance indexes.
- Row Level Security enabled.
- Client access denied by default.

### Pending Security and Verification

- Active school and batch membership validation.
- Staff authorization for attendance updates.
- Trusted audit logging and retention policies.
- Role-based access policies.
- Database migration execution and testing.

### Total Core Tables

11 tables defined in migration source.
