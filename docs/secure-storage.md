# M2.09 Secure Storage and File Management

Project: ZIRO AI PATASHALA
Module: Management and Platform Infrastructure
Branch: feat/platform-management

## Objective

Provide a secure private storage foundation without
duplicating Module 1 learning and submission workflows.

## Storage configuration

- Bucket: platform-private
- Visibility: Private
- Maximum file size: 5 MiB
- Allowed formats: PDF, JPEG and PNG
- Default metadata status: quarantined
- Public object access: Disabled

## Database

Table: public.platform_files

The table contains ownership, school scope,
internal object path, MIME type, size and status.

Row-level security is enabled.

Authenticated users receive limited read-only
access to authorized metadata columns.

## Authorization

Personal metadata is accessible only to its owner
with a valid single application role.

School metadata is accessible only to active
authorized staff of the corresponding active school.

Administrators do not receive blanket access
to personal or school files.

Parent-child file sharing is not implemented.

## API endpoints

GET /api/storage/files
Returns authorized, available file metadata.

POST /api/storage/upload
Disabled.

GET /api/storage/download
Disabled.

DELETE /api/storage/delete
Disabled.

## Security controls

- Private bucket
- Restrictive storage policies
- Row-level security
- Server-side role verification
- School isolation
- File size validation
- File extension validation
- MIME type validation
- File signature validation
- Directory traversal prevention
- No public or signed URL issuance
- No privileged credentials in browser code
- No authenticated metadata writes

## Module 1 boundary

Student project submissions and learning-related
file workflows remain under Module 1 ownership.

Storage contracts must be agreed before integration.

## Pending before production

- Review migration dependencies and ordering
- Apply migration to approved test environment
- Run structural database tests
- Test authenticated ownership isolation
- Test cross-school isolation
- Test direct Storage API access denial
- Implement trusted metadata provisioning
- Implement malware scanning
- Implement content inspection
- Implement upload rate limits
- Implement storage quotas
- Implement retention and deletion policies
- Implement trusted audit logging
- Implement secure download authorization
- Review signed URL expiry and revocation risks
- Review parental consent and child privacy
- Perform final security audit

Do not enable file operations until approved.