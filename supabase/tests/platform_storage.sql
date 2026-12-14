BEGIN;

DO $$
DECLARE
    policy_count INTEGER;
BEGIN

    -- Bucket must exist and must be private.

    IF NOT EXISTS (
        SELECT 1
        FROM storage.buckets
        WHERE id = 'platform-private'
          AND public = FALSE
          AND file_size_limit = 5242880
          AND allowed_mime_types @> ARRAY[
              'application/pdf',
              'image/jpeg',
              'image/png'
          ]::TEXT[]
          AND allowed_mime_types <@ ARRAY[
              'application/pdf',
              'image/jpeg',
              'image/png'
          ]::TEXT[]
    ) THEN
        RAISE EXCEPTION
            'FAIL: Private bucket configuration';
    END IF;

    -- Metadata RLS must be enabled.

    IF NOT EXISTS (
        SELECT 1
        FROM pg_class c
        JOIN pg_namespace n
            ON n.oid = c.relnamespace
        WHERE n.nspname = 'public'
          AND c.relname = 'platform_files'
          AND c.relrowsecurity = TRUE
    ) THEN
        RAISE EXCEPTION
            'FAIL: Metadata RLS disabled';
    END IF;

    -- Storage object RLS must be enabled.

    IF NOT EXISTS (
        SELECT 1
        FROM pg_class c
        JOIN pg_namespace n
            ON n.oid = c.relnamespace
        WHERE n.nspname = 'storage'
          AND c.relname = 'objects'
          AND c.relrowsecurity = TRUE
    ) THEN
        RAISE EXCEPTION
            'FAIL: Storage RLS disabled';
    END IF;

    -- Anonymous users cannot read metadata.

    IF has_any_column_privilege(
        'anon',
        'public.platform_files',
        'SELECT'
    ) THEN
        RAISE EXCEPTION
            'FAIL: Anonymous metadata access';
    END IF;

    -- Authenticated users cannot mutate metadata.

    IF has_any_column_privilege(
        'authenticated',
        'public.platform_files',
        'INSERT'
    )
    OR has_any_column_privilege(
        'authenticated',
        'public.platform_files',
        'UPDATE'
    )
    OR has_table_privilege(
        'authenticated',
        'public.platform_files',
        'DELETE'
    )
    OR has_table_privilege(
        'authenticated',
        'public.platform_files',
        'TRUNCATE'
    ) THEN
        RAISE EXCEPTION
            'FAIL: Unauthorized metadata writes';
    END IF;

    -- Internal paths and identities must be hidden.

    IF has_column_privilege(
        'authenticated',
        'public.platform_files',
        'object_path',
        'SELECT'
    )
    OR has_column_privilege(
        'authenticated',
        'public.platform_files',
        'owner_id',
        'SELECT'
    )
    OR has_column_privilege(
        'authenticated',
        'public.platform_files',
        'school_id',
        'SELECT'
    ) THEN
        RAISE EXCEPTION
            'FAIL: Sensitive metadata exposed';
    END IF;

    -- Verify restrictive storage policies exist.

    SELECT COUNT(*)
    INTO policy_count
    FROM pg_policies
    WHERE schemaname = 'storage'
      AND tablename = 'objects'
      AND permissive = 'RESTRICTIVE'
      AND policyname IN (
          'platform_storage_block_select',
          'platform_storage_block_insert',
          'platform_storage_block_update',
          'platform_storage_block_delete'
      );

    IF policy_count <> 4 THEN
        RAISE EXCEPTION
            'FAIL: Restrictive policies missing';
    END IF;

    RAISE NOTICE
        'PASS: Storage structural security checks';

END $$;

ROLLBACK;