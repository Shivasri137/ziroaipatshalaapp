
-- ZIRO AI PATASHALA
-- M2.04: Role-Based Access Control
-- Developer: Mounika

BEGIN;

-- 1. Private authorization schema

CREATE SCHEMA IF NOT EXISTS private;

REVOKE ALL ON SCHEMA private FROM PUBLIC, anon;

GRANT USAGE ON SCHEMA private TO authenticated;


-- 2. Verify the current user's assigned role.
-- Accounts with multiple roles fail closed.

CREATE FUNCTION private.has_role(
    required_role public.app_role
)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT
        COUNT(*) = 1
        AND COALESCE(
            BOOL_OR(role = required_role),
            FALSE
        )
    FROM public.user_roles
    WHERE user_id = (SELECT auth.uid());
$$;


-- 3. Verify active school membership

CREATE FUNCTION private.is_school_member(
    target_school UUID
)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.school_memberships sm
        JOIN public.schools s
            ON s.id = sm.school_id
        WHERE sm.school_id = target_school
          AND sm.user_id = (SELECT auth.uid())
          AND sm.is_active = TRUE
          AND s.is_active = TRUE
          AND (
              (
                  sm.membership_role = 'student'
                  AND private.has_role('student')
              )
              OR
              (
                  sm.membership_role IN (
                      'school_admin', 'teacher'
                  )
                  AND private.has_role('school')
              )
          )
    );
$$;


-- 4. Verify authorized school staff

CREATE FUNCTION private.is_school_staff(
    target_school UUID
)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT private.has_role('school')
    AND EXISTS (
        SELECT 1
        FROM public.school_memberships sm
        JOIN public.schools s
            ON s.id = sm.school_id
        WHERE sm.school_id = target_school
          AND sm.user_id = (SELECT auth.uid())
          AND sm.membership_role IN (
              'school_admin', 'teacher'
          )
          AND sm.is_active = TRUE
          AND s.is_active = TRUE
    );
$$;


-- 5. Verify parent-child access and consent.
-- Latest consent record determines permission.
-- Missing or ambiguous consent denies access.

CREATE FUNCTION private.is_verified_parent(
    target_student UUID
)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT private.has_role('parent')
    AND EXISTS (
        SELECT 1
        FROM public.parent_student_links p
        WHERE p.parent_id = (SELECT auth.uid())
          AND p.student_id = target_student
          AND p.status = 'verified'
          AND p.verified_at IS NOT NULL
    )
    AND COALESCE(
        (
            SELECT BOOL_AND(c.granted)
            FROM public.consent_records c
            WHERE c.parent_id = (SELECT auth.uid())
              AND c.student_id = target_student
              AND c.consent_type = 'parent_dashboard_access'
              AND c.recorded_at = (
                  SELECT MAX(c2.recorded_at)
                  FROM public.consent_records c2
                  WHERE c2.parent_id = c.parent_id
                    AND c2.student_id = c.student_id
                    AND c2.consent_type = c.consent_type
              )
        ),
        FALSE
    );
$$;


-- 6. Verify school access to a student

CREATE FUNCTION private.is_school_student(
    target_student UUID
)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.school_memberships sm
        WHERE sm.user_id = target_student
          AND sm.membership_role = 'student'
          AND sm.is_active = TRUE
          AND private.is_school_staff(sm.school_id)
    );
$$;


-- 7. Central student access verification

CREATE FUNCTION private.can_read_student(
    target_student UUID
)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT
        (
            private.has_role('student')
            AND target_student = (SELECT auth.uid())
        )
        OR private.is_verified_parent(target_student)
        OR private.is_school_student(target_student);
$$;


-- 8. Verify attendance access within its own school

CREATE FUNCTION private.can_read_attendance(
    target_batch UUID,
    target_student UUID
)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT
        (
            private.has_role('student')
            AND target_student = (SELECT auth.uid())
        )
        OR private.is_verified_parent(target_student)
        OR EXISTS (
            SELECT 1
            FROM public.batches b
            JOIN public.school_memberships sm
              ON sm.school_id = b.school_id
            WHERE b.id = target_batch
              AND sm.user_id = target_student
              AND sm.membership_role = 'student'
              AND sm.is_active = TRUE
              AND private.is_school_staff(b.school_id)
        );
$$;


-- 9. Restrict function execution

REVOKE ALL ON FUNCTION
    private.has_role(public.app_role),
    private.is_school_member(UUID),
    private.is_school_staff(UUID),
    private.is_verified_parent(UUID),
    private.is_school_student(UUID),
    private.can_read_student(UUID),
    private.can_read_attendance(UUID, UUID)
FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION
    private.has_role(public.app_role),
    private.is_school_member(UUID),
    private.is_school_staff(UUID),
    private.is_verified_parent(UUID),
    private.is_school_student(UUID),
    private.can_read_student(UUID),
    private.can_read_attendance(UUID, UUID)
TO authenticated;


-- 10. Grant limited read access

GRANT SELECT ON TABLE
    public.schools,
    public.school_memberships,
    public.student_profiles,
    public.parent_student_links,
    public.consent_records,
    public.batches,
    public.batch_memberships,
    public.attendance
TO authenticated;

-- Audit metadata remains inaccessible.

GRANT SELECT (
    id,
    actor_id,
    school_id,
    action,
    entity_type,
    entity_id,
    created_at
)
ON public.audit_logs
TO authenticated;


-- 11. Student profile policies

CREATE POLICY student_profiles_read_authorized
ON public.student_profiles
FOR SELECT
TO authenticated
USING (
    private.can_read_student(id)
);


-- 12. Basic profile access
-- Existing own-profile policy remains active.

CREATE POLICY profiles_read_authorized_student
ON public.profiles
FOR SELECT
TO authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.student_profiles sp
        WHERE sp.id = profiles.id
          AND private.can_read_student(sp.id)
    )
);


-- 13. School policies

CREATE POLICY schools_read_authorized
ON public.schools
FOR SELECT
TO authenticated
USING (
    private.is_school_member(id)
    OR private.has_role('admin')
);


-- 14. School membership policies

CREATE POLICY school_memberships_read_authorized
ON public.school_memberships
FOR SELECT
TO authenticated
USING (
    private.is_school_member(school_id)
    AND (
        user_id = (SELECT auth.uid())
        OR private.is_school_staff(school_id)
    )
);


-- 15. Parent-child link policies

CREATE POLICY parent_links_read_own
ON public.parent_student_links
FOR SELECT
TO authenticated
USING (
    (
        private.has_role('parent')
        AND parent_id = (SELECT auth.uid())
    )
    OR
    (
        private.has_role('student')
        AND student_id = (SELECT auth.uid())
    )
);


-- 16. Consent record policies

CREATE POLICY consent_records_read_own
ON public.consent_records
FOR SELECT
TO authenticated
USING (
    (
        private.has_role('parent')
        AND parent_id = (SELECT auth.uid())
    )
    OR
    (
        private.has_role('student')
        AND student_id = (SELECT auth.uid())
    )
);


-- 17. Batch policies

CREATE POLICY batches_read_authorized
ON public.batches
FOR SELECT
TO authenticated
USING (
    private.is_school_staff(school_id)
    OR (
        private.has_role('student')
        AND private.is_school_member(school_id)
        AND EXISTS (
            SELECT 1
            FROM public.batch_memberships bm
            WHERE bm.batch_id = batches.id
              AND bm.student_id = (SELECT auth.uid())
              AND bm.is_active = TRUE
        )
    )
);


-- 18. Batch membership policies

CREATE POLICY batch_memberships_read_authorized
ON public.batch_memberships
FOR SELECT
TO authenticated
USING (
    private.is_school_staff(school_id)
    OR (
        private.has_role('student')
        AND private.is_school_member(school_id)
        AND student_id = (SELECT auth.uid())
    )
);


-- 19. Attendance policies

CREATE POLICY attendance_read_authorized
ON public.attendance
FOR SELECT
TO authenticated
USING (
    private.can_read_attendance(
        batch_id,
        student_id
    )
);


-- 20. Administrator audit access

CREATE POLICY audit_logs_read_admin
ON public.audit_logs
FOR SELECT
TO authenticated
USING (
    private.has_role('admin')
);


-- 21. Prevent unauthorized client writes

REVOKE INSERT, UPDATE, DELETE, TRUNCATE
ON TABLE
    public.profiles,
    public.user_roles,
    public.schools,
    public.school_memberships,
    public.student_profiles,
    public.parent_student_links,
    public.consent_records,
    public.batches,
    public.batch_memberships,
    public.attendance,
    public.audit_logs
FROM PUBLIC, anon, authenticated;


-- 22. Additional security query indexes

CREATE INDEX idx_school_memberships_active_lookup
ON public.school_memberships (
    school_id,
    user_id,
    membership_role
)
WHERE is_active = TRUE;

CREATE INDEX idx_parent_links_verified
ON public.parent_student_links (
    parent_id,
    student_id
)
WHERE status = 'verified';

COMMIT;
