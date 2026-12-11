
import "server-only";

import {
  requireRole,
  AuthorizationError,
} from "../auth/guards";

import type {
  SchoolInfo,
  SchoolStudent,
  SchoolBatch,
  SchoolAttendance,
  SchoolDashboardData,
} from "./types";

const PAGE_SIZE = 200;
const MAX_ROWS = 20000;

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function readAll<T>(
  fetchPage: (
    from: number,
    to: number
  ) => PromiseLike<{
    data: T[] | null;
    error: unknown;
  }>
): Promise<T[]> {
  const rows: T[] = [];

  for (
    let offset = 0;
    offset <= MAX_ROWS;
    offset += PAGE_SIZE
  ) {
    const { data, error } = await fetchPage(
      offset,
      offset + PAGE_SIZE - 1
    );

    if (error || !data) {
      throw new Error(
        "Unable to retrieve school records"
      );
    }

    rows.push(...data);

    if (rows.length > MAX_ROWS) {
      throw new Error(
        "School reporting limit exceeded"
      );
    }

    if (data.length < PAGE_SIZE) {
      return rows;
    }
  }

  throw new Error(
    "School reporting limit exceeded"
  );
}

function emptyAttendance(): SchoolAttendance {
  return {
    total: 0,
    present: 0,
    absent: 0,
    late: 0,
    excused: 0,
    percentage: null,
  };
}

function calculateAttendance(
  records: { status: string }[]
): SchoolAttendance {
  const result = emptyAttendance();

  result.total = records.length;

  for (const record of records) {
    switch (record.status) {
      case "present":
        result.present++;
        break;

      case "absent":
        result.absent++;
        break;

      case "late":
        result.late++;
        break;

      case "excused":
        result.excused++;
        break;
    }
  }

  const counted =
    result.present +
    result.absent +
    result.late;

  result.percentage =
    counted > 0
      ? Math.round(
          ((result.present + result.late) /
            counted) *
            100
        )
      : null;

  return result;
}

export async function getSchoolDashboard(
  requestedSchoolId?: string
): Promise<SchoolDashboardData> {
  const { user, supabase } =
    await requireRole(["school"]);

  if (
    requestedSchoolId !== undefined &&
    !UUID_PATTERN.test(requestedSchoolId)
  ) {
    throw new AuthorizationError(403);
  }

  // Retrieve the caller's active staff memberships.

  const memberships = await readAll<{
    school_id: string;
    membership_role: string;
  }>((from, to) =>
    supabase
      .from("school_memberships")
      .select("school_id, membership_role")
      .eq("user_id", user.id)
      .eq("is_active", true)
      .in("membership_role", [
        "school_admin",
        "teacher",
      ])
      .order("id")
      .range(from, to)
  );

  const allowedIds = new Set(
    memberships.map(
      (membership) => membership.school_id
    )
  );

  // RLS restricts schools to authorized memberships.

  const schoolRows = await readAll<{
    id: string;
    name: string;
    school_code: string;
    city: string | null;
    state: string | null;
  }>((from, to) =>
    supabase
      .from("schools")
      .select(
        "id, name, school_code, city, state"
      )
      .eq("is_active", true)
      .order("id")
      .range(from, to)
  );

  const schools: SchoolInfo[] = schoolRows
    .filter((school) =>
      allowedIds.has(school.id)
    )
    .map((school) => ({
      id: school.id,
      name: school.name,
      schoolCode: school.school_code,
      city: school.city,
      state: school.state,
    }))
    .sort((a, b) =>
      a.name.localeCompare(b.name)
    );

  const selectedSchool = requestedSchoolId
    ? schools.find(
        (school) =>
          school.id === requestedSchoolId
      )
    : schools[0];

  if (
    requestedSchoolId &&
    !selectedSchool
  ) {
    throw new AuthorizationError(403);
  }

  if (!selectedSchool) {
    return {
      schools,
      school: null,
      students: [],
      batches: [],
      attendance: emptyAttendance(),

      summary: {
        totalStudents: 0,
        activeBatches: 0,
        totalStaff: 0,
        teachers: 0,
        schoolAdmins: 0,
      },
    };
  }

  const schoolId = selectedSchool.id;

  // Every management query is school-scoped.

  const schoolMembers = await readAll<{
    user_id: string;
    membership_role: string;
  }>((from, to) =>
    supabase
      .from("school_memberships")
      .select("user_id, membership_role")
      .eq("school_id", schoolId)
      .eq("is_active", true)
      .order("id")
      .range(from, to)
  );

  const studentIds = [
    ...new Set(
      schoolMembers
        .filter(
          (member) =>
            member.membership_role === "student"
        )
        .map((member) => member.user_id)
    ),
  ];

  const teachers = new Set(
    schoolMembers
      .filter(
        (member) =>
          member.membership_role === "teacher"
      )
      .map((member) => member.user_id)
  );

  const schoolAdmins = new Set(
    schoolMembers
      .filter(
        (member) =>
          member.membership_role ===
          "school_admin"
      )
      .map((member) => member.user_id)
  );

  const students: SchoolStudent[] = [];

  // Retrieve student profiles in bounded chunks.
  // The IDs originate from the selected school,
  // never from arbitrary client input.

  for (
    let index = 0;
    index < studentIds.length;
    index += 100
  ) {
    const ids = studentIds.slice(
      index,
      index + 100
    );

    const {
      data: profiles,
      error: profilesError,
    } = await supabase
      .from("student_profiles")
      .select(
        "id, grade_level, learning_track"
      )
      .in("id", ids);

    if (profilesError) {
      throw new Error(
        "Unable to retrieve students"
      );
    }

    const authorizedIds = (
      profiles ?? []
    ).map((profile) => profile.id);

    if (authorizedIds.length === 0) {
      continue;
    }

    const {
      data: names,
      error: namesError,
    } = await supabase
      .from("profiles")
      .select("id, full_name")
      .in("id", authorizedIds);

    if (namesError) {
      throw new Error(
        "Unable to retrieve student names"
      );
    }

    const nameMap = new Map(
      (names ?? []).map((profile) => [
        profile.id,
        profile.full_name,
      ])
    );

    for (const profile of profiles ?? []) {
      students.push({
        id: profile.id,
        fullName:
          nameMap.get(profile.id) ?? null,
        gradeLevel: profile.grade_level,
        learningTrack: profile.learning_track,
      });
    }
  }

  students.sort((a, b) =>
    (a.fullName ?? "").localeCompare(
      b.fullName ?? ""
    )
  );

  const batchRows = await readAll<{
    id: string;
    name: string;
    grade_level: number;
    academic_year: string;
    is_active: boolean;
  }>((from, to) =>
    supabase
      .from("batches")
      .select(
        "id, name, grade_level, academic_year, is_active"
      )
      .eq("school_id", schoolId)
      .order("id")
      .range(from, to)
  );

  const batchMembers = await readAll<{
    batch_id: string;
    student_id: string;
  }>((from, to) =>
    supabase
      .from("batch_memberships")
      .select("batch_id, student_id")
      .eq("school_id", schoolId)
      .eq("is_active", true)
      .order("id")
      .range(from, to)
  );

  const activeStudentIds = new Set(
    studentIds
  );

  const batchCounts = new Map<
    string,
    number
  >();

  for (const member of batchMembers) {
    if (
      !activeStudentIds.has(
        member.student_id
      )
    ) {
      continue;
    }

    batchCounts.set(
      member.batch_id,
      (batchCounts.get(member.batch_id) ??
        0) + 1
    );
  }

  const batches: SchoolBatch[] =
    batchRows.map((batch) => ({
      id: batch.id,
      name: batch.name,
      gradeLevel: batch.grade_level,
      academicYear: batch.academic_year,
      isActive: batch.is_active,
      studentCount:
        batchCounts.get(batch.id) ?? 0,
    }));

  // Attendance has no direct school_id column.
  // Scope attendance through authorized batch IDs.

  const batchIds = batches.map(
    (batch) => batch.id
  );

  const today = new Date();
  const startDate = new Date(today);

  startDate.setUTCDate(
    startDate.getUTCDate() - 29
  );

  const fromDate = startDate
    .toISOString()
    .slice(0, 10);

  const toDate = today
    .toISOString()
    .slice(0, 10);

  const attendanceRows: {
    student_id: string;
    status: string;
  }[] = [];

  for (
    let index = 0;
    index < batchIds.length;
    index += 100
  ) {
    const ids = batchIds.slice(
      index,
      index + 100
    );

    const records = await readAll<{
      student_id: string;
      status: string;
    }>((from, to) =>
      supabase
        .from("attendance")
        .select("student_id, status")
        .in("batch_id", ids)
        .gte("attendance_date", fromDate)
        .lte("attendance_date", toDate)
        .order("id")
        .range(from, to)
    );

    attendanceRows.push(
      ...records.filter((record) =>
        activeStudentIds.has(
          record.student_id
        )
      )
    );

    if (
      attendanceRows.length > MAX_ROWS
    ) {
      throw new Error(
        "Attendance reporting limit exceeded"
      );
    }
  }

  // Recheck the selected membership before
  // returning the assembled dashboard.

  const {
    data: currentMembership,
    error: membershipError,
  } = await supabase
    .from("school_memberships")
    .select("id")
    .eq("school_id", schoolId)
    .eq("user_id", user.id)
    .eq("is_active", true)
    .in("membership_role", [
      "school_admin",
      "teacher",
    ])
    .limit(1)
    .maybeSingle();

  if (membershipError) {
    throw new Error(
      "Unable to verify school access"
    );
  }

  if (!currentMembership) {
   throw new AuthorizationError(403);
  }

  return {
    schools,
    school: selectedSchool,
    students,
    batches,

    attendance: calculateAttendance(
      attendanceRows
    ),

    summary: {
      totalStudents: studentIds.length,

      activeBatches: batches.filter(
        (batch) => batch.isActive
      ).length,

      totalStaff: new Set([
        ...teachers,
        ...schoolAdmins,
      ]).size,

      teachers: teachers.size,

      schoolAdmins: schoolAdmins.size,
    },
  };
}
