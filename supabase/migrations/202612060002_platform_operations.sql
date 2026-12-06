
-- ZIRO AI PATASHALA
-- Module 2: Management and Platform Infrastructure
-- M2.02 Part 2: Platform Operations
-- Developer: Mounika

BEGIN;

-- 1. School batches

CREATE TABLE public.batches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    school_id UUID NOT NULL
        REFERENCES public.schools(id) ON DELETE RESTRICT,

    name TEXT NOT NULL
        CHECK (char_length(name) BETWEEN 1 AND 150),

    grade_level SMALLINT NOT NULL
        CHECK (grade_level BETWEEN 1 AND 12),

    academic_year TEXT NOT NULL,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE (school_id, name, academic_year),

    UNIQUE (id, school_id)
);


-- 2. Batch memberships

CREATE TABLE public.batch_memberships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    batch_id UUID NOT NULL,

    school_id UUID NOT NULL,

    student_id UUID NOT NULL
        REFERENCES public.student_profiles(id)
        ON DELETE RESTRICT,

    membership_role TEXT NOT NULL DEFAULT 'student'
        CHECK (membership_role = 'student'),

    joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    FOREIGN KEY (batch_id, school_id)
        REFERENCES public.batches(id, school_id)
        ON DELETE RESTRICT,

    FOREIGN KEY (school_id, student_id, membership_role)
        REFERENCES public.school_memberships(
            school_id, user_id, membership_role
        ) ON DELETE RESTRICT,

    UNIQUE (batch_id, student_id)
);


-- 3. Student attendance

CREATE TABLE public.attendance (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    batch_id UUID NOT NULL,

    student_id UUID NOT NULL,

    attendance_date DATE NOT NULL,

    status TEXT NOT NULL
        CHECK (
            status IN (
                'present',
                'absent',
                'late',
                'excused'
            )
        ),

    marked_by UUID
        REFERENCES public.profiles(id)
        ON DELETE SET NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    FOREIGN KEY (batch_id, student_id)
        REFERENCES public.batch_memberships(
            batch_id, student_id
        ) ON DELETE RESTRICT,

    UNIQUE (
        batch_id,
        student_id,
        attendance_date
    )
);


-- 4. Platform audit logs
-- Only trusted server operations may create logs.
-- Never store passwords, tokens or children's
-- sensitive information in metadata.

CREATE TABLE public.audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    actor_id UUID
        REFERENCES public.profiles(id)
        ON DELETE SET NULL,

    school_id UUID
        REFERENCES public.schools(id)
        ON DELETE SET NULL,

    action TEXT NOT NULL,

    entity_type TEXT NOT NULL,

    entity_id UUID,

    metadata JSONB NOT NULL DEFAULT '{}'::JSONB
        CHECK (jsonb_typeof(metadata) = 'object'),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- 5. Performance indexes

CREATE INDEX idx_batches_school
    ON public.batches(school_id);

CREATE INDEX idx_batch_memberships_student
    ON public.batch_memberships(student_id);

CREATE INDEX idx_attendance_student_date
    ON public.attendance(
        student_id,
        attendance_date DESC
    );

CREATE INDEX idx_attendance_batch_date
    ON public.attendance(
        batch_id,
        attendance_date
    );

CREATE INDEX idx_audit_logs_actor
    ON public.audit_logs(actor_id);

CREATE INDEX idx_audit_logs_school_date
    ON public.audit_logs(
        school_id,
        created_at DESC
    );


-- 6. Automatic timestamp updates

CREATE TRIGGER batches_updated_at
BEFORE UPDATE ON public.batches
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER attendance_updated_at
BEFORE UPDATE ON public.attendance
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();


-- 7. Enable Row Level Security

ALTER TABLE public.batches
    ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.batch_memberships
    ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.attendance
    ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.audit_logs
    ENABLE ROW LEVEL SECURITY;


-- 8. Deny unauthorized client access

REVOKE ALL ON TABLE
    public.batches,
    public.batch_memberships,
    public.attendance,
    public.audit_logs
FROM PUBLIC, anon, authenticated;

COMMIT;
