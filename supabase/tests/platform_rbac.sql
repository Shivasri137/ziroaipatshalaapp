
-- ZIRO AI PATASHALA
-- M2.04 Structural Security Tests
-- Run only against a test database
-- after applying all migrations.

BEGIN;

DO $$
DECLARE
    table_name TEXT;

    protected_tables TEXT[] := ARRAY[
        'profiles',
        'user_roles',
        'schools',
        'school_memberships',
        'student_profiles',
        'parent_student_links',
        'consent_records',
        'batches',
        'batch_memberships',
        'attendance',
        'audit_logs'
    ];

BEGIN

    FOREACH table_name IN ARRAY protected_tables
    LOOP

        -- Verify Row Level Security.

        IF NOT EXISTS (
            SELECT 1
            FROM pg_class c
            JOIN pg_namespace n
                ON n.oid = c.relnamespace
            WHERE n.nspname = 'public'
              AND c.relname = table_name
              AND c.relrowsecurity = TRUE
        ) THEN
            RAISE EXCEPTION
                'RLS disabled on %', table_name;
        END IF;


        -- Verify anonymous read access is denied.

        IF has_any_column_privilege(
            'anon',
            'public.' || table_name,
            'SELECT'
        ) THEN
            RAISE EXCEPTION
                'Anonymous read access on %',
                table_name;
        END IF;


        -- Verify authenticated writes are denied.

        IF has_any_column_privilege(
            'authenticated',
            'public.' || table_name,
            'INSERT'
        )
        OR has_any_column_privilege(
            'authenticated',
            'public.' || table_name,
            'UPDATE'
        )
        OR has_table_privilege(
            'authenticated',
            'public.' || table_name,
            'DELETE'
        )
        OR has_table_privilege(
            'authenticated',
            'public.' || table_name,
            'TRUNCATE'
        ) THEN

            RAISE EXCEPTION
                'Unexpected client write access on %',
                table_name;

        END IF;

        RAISE NOTICE
            'Structural security checks passed: %',
            table_name;

    END LOOP;


    -- Audit metadata must remain private.

    IF has_column_privilege(
        'authenticated',
        'public.audit_logs',
        'metadata',
        'SELECT'
    ) THEN

        RAISE EXCEPTION
            'Audit metadata is exposed';

    END IF;


    -- Anonymous users cannot execute role checks.

    IF has_function_privilege(
        'anon',
        'private.has_role(public.app_role)',
        'EXECUTE'
    ) THEN

        RAISE EXCEPTION
            'Anonymous authorization function access';

    END IF;

    RAISE NOTICE
        'All structural RBAC checks passed';

END;
$$;

ROLLBACK;
