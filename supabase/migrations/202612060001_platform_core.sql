
-- ZIRO AI PATASHALA
-- Module 2: Management and Platform Infrastructure
-- M2.02: Core Database Architecture
-- Developer: Mounika

BEGIN;

-- 1. Application roles

CREATE TYPE public.app_role AS ENUM (
    'student',
    'parent',
    'school',
    'admin'
);

-- 2. User profiles

CREATE TABLE public.profiles (
    id UUID PRIMARY KEY
        REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL
        CHECK (char_length(full_name) BETWEEN 1 AND 150),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. User roles
-- Roles must be assigned by trusted server operations.

CREATE TABLE public.user_roles (
    user_id UUID NOT NULL
        REFERENCES public.profiles(id) ON DELETE CASCADE,
    role public.app_role NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, role)
);

-- 4. Schools

CREATE TABLE public.schools (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL
        CHECK (char_length(name) BETWEEN 1 AND 200),
    school_code TEXT NOT NULL UNIQUE,
    city TEXT,
    state TEXT,
    is_active BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. School memberships

CREATE TABLE public.school_memberships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL
        REFERENCES public.schools(id) ON DELETE RESTRICT,
    user_id UUID NOT NULL
        REFERENCES public.profiles(id) ON DELETE CASCADE,
    membership_role TEXT NOT NULL
        CHECK (
            membership_role IN (
                'school_admin',
                'teacher',
                'student'
            )
        ),
    is_active BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (school_id, user_id, membership_role)
);

-- 6. Student profiles
-- Avoid collecting unnecessary personal information.

CREATE TABLE public.student_profiles (
    id UUID PRIMARY KEY
        REFERENCES public.profiles(id) ON DELETE CASCADE,
    grade_level SMALLINT
        CHECK (grade_level BETWEEN 1 AND 12),
    learning_track TEXT
        CHECK (
            learning_track IN (
                'explorer',
                'creator',
                'innovator'
            )
        ),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Parent-student relationships
-- Pending relationships must not grant access.

CREATE TABLE public.parent_student_links (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    parent_id UUID NOT NULL
        REFERENCES public.profiles(id) ON DELETE RESTRICT,
    student_id UUID NOT NULL
        REFERENCES public.student_profiles(id)
        ON DELETE RESTRICT,
    relationship TEXT NOT NULL
        CHECK (
            relationship IN (
                'mother',
                'father',
                'guardian'
            )
        ),
    status TEXT NOT NULL DEFAULT 'pending'
        CHECK (
            status IN (
                'pending',
                'verified',
                'revoked'
            )
        ),
    verified_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (parent_id, student_id),
    CHECK (parent_id <> student_id),
    CHECK (
        status <> 'verified'
        OR verified_at IS NOT NULL
    )
);

-- 8. Parental consent records

CREATE TABLE public.consent_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    parent_id UUID NOT NULL,
    student_id UUID NOT NULL,
    consent_type TEXT NOT NULL,
    policy_version TEXT NOT NULL,
    granted BOOLEAN NOT NULL,
    recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    FOREIGN KEY (parent_id, student_id)
        REFERENCES public.parent_student_links(
            parent_id,
            student_id
        ) ON DELETE RESTRICT
);

-- 9. Performance indexes

CREATE INDEX idx_school_memberships_user
    ON public.school_memberships(user_id);

CREATE INDEX idx_parent_links_student
    ON public.parent_student_links(student_id);

CREATE INDEX idx_consent_student
    ON public.consent_records(student_id);

CREATE INDEX idx_consent_lookup
    ON public.consent_records(
        parent_id,
        student_id,
        consent_type,
        recorded_at DESC
    );

-- 10. Automatic updated_at timestamps

CREATE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

CREATE TRIGGER profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER schools_updated_at
BEFORE UPDATE ON public.schools
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER student_profiles_updated_at
BEFORE UPDATE ON public.student_profiles
FOR EACH ROW
EXECUTE FUNCTION public.set_updated_at();

-- 11. Enable Row Level Security

ALTER TABLE public.profiles
    ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.user_roles
    ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.schools
    ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_memberships
    ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.student_profiles
    ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.parent_student_links
    ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.consent_records
    ENABLE ROW LEVEL SECURITY;

-- 12. Deny client access until authorization
-- policies are implemented and tested in M2.04.

REVOKE ALL ON TABLE
    public.profiles,
    public.user_roles,
    public.schools,
    public.school_memberships,
    public.student_profiles,
    public.parent_student_links,
    public.consent_records
FROM PUBLIC, anon, authenticated;

COMMIT;
