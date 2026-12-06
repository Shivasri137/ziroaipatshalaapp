
-- ZIRO AI PATASHALA
-- Module 2: Authentication and Session Management
-- Developer: Mounika

BEGIN;

-- 1. Allow limited authenticated read access

GRANT SELECT ON TABLE
    public.profiles,
    public.user_roles
TO authenticated;

GRANT USAGE ON TYPE public.app_role
TO authenticated;


-- 2. Users can read only their own profile

CREATE POLICY profiles_read_own
ON public.profiles
FOR SELECT
TO authenticated
USING (
    id = (SELECT auth.uid())
);


-- 3. Users can read only their assigned roles

CREATE POLICY user_roles_read_own
ON public.user_roles
FOR SELECT
TO authenticated
USING (
    user_id = (SELECT auth.uid())
);


-- 4. Prevent client-side privilege escalation

REVOKE INSERT, UPDATE, DELETE, TRUNCATE
ON TABLE public.user_roles
FROM PUBLIC, anon, authenticated;


-- 5. Prevent anonymous access

REVOKE ALL ON TABLE
    public.profiles,
    public.user_roles
FROM PUBLIC, anon;


-- 6. Account provisioning remains restricted
-- to trusted administrative operations.
--
-- No automatic role assignment.
-- No public role selection.
-- No client-side administrator creation.
--
-- Auth accounts, profiles and roles must be
-- provisioned through a trusted workflow.

COMMIT;
