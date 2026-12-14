BEGIN;

-- =====================================================
-- M2.09 PRIVATE PLATFORM STORAGE
-- =====================================================

INSERT INTO storage.buckets (
    id,
    name,
    public,
    file_size_limit,
    allowed_mime_types
)
VALUES (
    'platform-private',
    'platform-private',
    FALSE,
    5242880,
    ARRAY[
        'application/pdf',
        'image/jpeg',
        'image/png'
    ]::TEXT[]
);

-- =====================================================
-- FILE METADATA
-- =====================================================

CREATE TABLE public.platform_files (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    owner_id UUID NOT NULL
        REFERENCES public.profiles(id)
        ON DELETE RESTRICT,

    school_id UUID
        REFERENCES public.schools(id)
        ON DELETE RESTRICT,

    scope TEXT NOT NULL
        CHECK (scope IN ('personal', 'school')),

    bucket_id TEXT NOT NULL
        DEFAULT 'platform-private'
        CHECK (bucket_id = 'platform-private'),

    object_path TEXT NOT NULL UNIQUE,

    mime_type TEXT NOT NULL
        CHECK (
            mime_type IN (
                'application/pdf',
                'image/jpeg',
                'image/png'
            )
        ),

    size_bytes BIGINT NOT NULL
        CHECK (
            size_bytes > 0
            AND size_bytes <= 5242880
        ),

    status TEXT NOT NULL DEFAULT 'quarantined'
        CHECK (
            status IN (
                'quarantined',
                'available',
                'blocked'
            )
        ),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CHECK (
        (scope = 'personal' AND school_id IS NULL)
        OR
        (scope = 'school' AND school_id IS NOT NULL)
    ),

    CHECK (
        object_path =
            owner_id::TEXT || '/' || id::TEXT
    )
);

CREATE INDEX idx_platform_files_owner
    ON public.platform_files(owner_id);

CREATE INDEX idx_platform_files_school
    ON public.platform_files(school_id);

ALTER TABLE public.platform_files
    ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.platform_files
    FROM PUBLIC, anon, authenticated;

-- Only safe metadata columns are exposed.

GRANT SELECT (
    id,
    scope,
    mime_type,
    size_bytes,
    created_at
)
ON public.platform_files
TO authenticated;

-- =====================================================
-- METADATA ACCESS POLICY
-- =====================================================

CREATE POLICY platform_files_metadata_read
ON public.platform_files
FOR SELECT
TO authenticated
USING (
    status = 'available'

    AND

    (
        (
            scope = 'personal'
            AND owner_id = (SELECT auth.uid())

            AND (
                private.has_role('student'::public.app_role)
                OR private.has_role('parent'::public.app_role)
                OR private.has_role('school'::public.app_role)
                OR private.has_role('admin'::public.app_role)
            )
        )

        OR

        (
            scope = 'school'
            AND school_id IS NOT NULL
            AND private.is_school_staff(school_id)
        )
    )
);

-- =====================================================
-- BLOCK ALL CLIENT OBJECT OPERATIONS
-- =====================================================

-- Restrictive policies protect this bucket even if
-- another permissive storage policy exists.

CREATE POLICY platform_storage_block_select
ON storage.objects
AS RESTRICTIVE
FOR SELECT
TO anon, authenticated
USING (
    bucket_id <> 'platform-private'
);

CREATE POLICY platform_storage_block_insert
ON storage.objects
AS RESTRICTIVE
FOR INSERT
TO anon, authenticated
WITH CHECK (
    bucket_id <> 'platform-private'
);

CREATE POLICY platform_storage_block_update
ON storage.objects
AS RESTRICTIVE
FOR UPDATE
TO anon, authenticated
USING (
    bucket_id <> 'platform-private'
)
WITH CHECK (
    bucket_id <> 'platform-private'
);

CREATE POLICY platform_storage_block_delete
ON storage.objects
AS RESTRICTIVE
FOR DELETE
TO anon, authenticated
USING (
    bucket_id <> 'platform-private'
);

COMMIT;