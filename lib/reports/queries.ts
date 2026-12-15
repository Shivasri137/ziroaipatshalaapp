import "server-only";
import {
  validateReportPage,
  validateReportCollection,
} from "./pagination";
import { createPlatformSummary } from "./platform-summary";

import { requireRole, AuthorizationError } from "../auth/guards";

import {
  getDateRange,
  getExclusiveEnd,
  ReportInputError,
} from "./date-range";

import {
  summarizeAttendance,
  summarizeDaily,
} from "./calculations";

import {
  validateScopeIds,
  assertRecordsInScope,
} from "./scope-validation";

import type {
  AttendanceRecord,
  ReportData,
  ReportRole,
  ReportSchool,
} from "./types";

const PAGE_SIZE = 200;
const MAX_ROWS = 20000;

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type ReportClient = Awaited<
  ReturnType<typeof requireRole>
>["supabase"];

interface ReportOptions {
  from?: string;
  to?: string;
  school?: string;
}

interface SchoolAttendanceRecord extends AttendanceRecord {
  batch_id: string;
  student_id: string;
}

interface ParentAttendanceRecord extends AttendanceRecord {
  student_id: string;
}

async function readAll<T>(
  fetchPage: (
    from: number,
    to: number
  ) => PromiseLike<{
    data: T[] | null;
    error: unknown;
  }>
): Promise<T[]> {
  const records: T[] = [];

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
      throw new Error("Unable to retrieve report records");
    }

    validateReportPage(data, records.length);
    records.push(...data);

    if (records.length > MAX_ROWS) {
      throw new ReportInputError(
        "Report limit exceeded. Select a shorter date range."
      );
    }

    if (data.length < PAGE_SIZE) {
      return records;
    }
  }

  throw new ReportInputError("Report limit exceeded");
}

function appendBounded<T>(
  target: T[],
  source: T[]
): void {
  if (target.length + source.length > MAX_ROWS) {
    throw new ReportInputError(
      "Report limit exceeded. Select a shorter date range."
    );
  }

  validateReportCollection(target.length, source.length);
  target.push(...source);
}

function sameIds(
  first: string[],
  second: string[]
): boolean {
  const a = new Set(first);
  const b = new Set(second);

  return (
    a.size === b.size &&
    Array.from(a).every((id) => b.has(id))
  );
}

// PARENT AUTHORIZATION

async function getParentStudentIds(
  supabase: ReportClient,
  parentId: string
): Promise<string[]> {
  const links = await readAll<{
    student_id: string;
  }>((from, to) =>
    supabase
      .from("parent_student_links")
      .select("student_id")
      .eq("parent_id", parentId)
      .eq("status", "verified")
      .order("id")
      .range(from, to)
  );

  const linkedIds = validateScopeIds(
    links.map((link) => link.student_id)
  );

  const authorizedIds: string[] = [];

  // Student profile RLS enforces parent access and consent.

  for (
    let index = 0;
    index < linkedIds.length;
    index += 100
  ) {
    const ids = linkedIds.slice(index, index + 100);

    const profiles = await readAll<{
      id: string;
    }>((from, to) =>
      supabase
        .from("student_profiles")
        .select("id")
        .in("id", ids)
        .order("id")
        .range(from, to)
    );

    appendBounded(
      authorizedIds,
      profiles.map((profile) => profile.id)
    );
  }

  assertRecordsInScope(
    authorizedIds.map((id) => ({
      student_id: id,
    })),
    "student_id",
    linkedIds
  );

  return validateScopeIds(authorizedIds);
}

// SCHOOL AUTHORIZATION

async function getAuthorizedSchools(
  supabase: ReportClient,
  userId: string
): Promise<ReportSchool[]> {
  const memberships = await readAll<{
    school_id: string;
  }>((from, to) =>
    supabase
      .from("school_memberships")
      .select("school_id")
      .eq("user_id", userId)
      .eq("is_active", true)
      .in("membership_role", [
        "teacher",
        "school_admin",
      ])
      .order("id")
      .range(from, to)
  );

  const allowedIds = new Set(
    validateScopeIds(
      memberships.map((member) => member.school_id)
    )
  );

  const schools = await readAll<{
    id: string;
    name: string;
  }>((from, to) =>
    supabase
      .from("schools")
      .select("id, name")
      .eq("is_active", true)
      .order("id")
      .range(from, to)
  );

  return schools
    .filter((school) => allowedIds.has(school.id))
    .sort((a, b) => a.name.localeCompare(b.name));
}

async function getSchoolStudentIds(
  supabase: ReportClient,
  schoolId: string
): Promise<string[]> {
  const members = await readAll<{
    user_id: string;
  }>((from, to) =>
    supabase
      .from("school_memberships")
      .select("user_id")
      .eq("school_id", schoolId)
      .eq("membership_role", "student")
      .eq("is_active", true)
      .order("id")
      .range(from, to)
  );

  return validateScopeIds(
    members.map((member) => member.user_id)
  );
}

// SCHOOL BATCH AUTHORIZATION

async function getSchoolBatches(
  supabase: ReportClient,
  schoolId: string
): Promise<{ id: string; name: string }[]> {
  const batches = await readAll<{
    id: string;
    name: string;
    school_id: string;
  }>((from, to) =>
    supabase
      .from("batches")
      .select("id, name, school_id")
      .eq("school_id", schoolId)
      .order("id")
      .range(from, to)
  );

  const allowedSchools = validateScopeIds([schoolId]);

  for (const batch of batches) {
    if (
      !batch ||
      typeof batch.school_id !== "string" ||
      !allowedSchools.includes(
        batch.school_id.toLowerCase()
      ) ||
      typeof batch.name !== "string" ||
      batch.name.trim().length === 0 ||
      batch.name.length > 150
    ) {
      throw new Error("Invalid school batch record");
    }
  }

  const ids = validateScopeIds(
    batches.map((batch) => batch.id)
  );

  if (ids.length !== batches.length) {
    throw new Error("Duplicate school batch identifier");
  }

  return batches.map((batch) => ({
    id: batch.id.toLowerCase(),
    name: batch.name,
  }));
}

// MAIN REPORT ENGINE

export async function getReport(
  expectedRole: ReportRole,
  options: ReportOptions = {}
): Promise<ReportData> {
  const { user, supabase } = await requireRole([
    expectedRole,
  ]);

  const range = getDateRange(
    options.from,
    options.to
  );

  if (
    options.school !== undefined &&
    expectedRole !== "school"
  ) {
    throw new ReportInputError(
      "School selection is not supported for this role"
    );
  }

  if (
    options.school !== undefined &&
    (
      typeof options.school !== "string" ||
      options.school.length !== 36 ||
      !UUID_PATTERN.test(options.school)
    )
  ) {
    throw new ReportInputError(
      "Invalid school selection"
    );
  }

  const selectedSchoolId = options.school?.toLowerCase();

  const result: ReportData = {
    role: expectedRole,
    range,
    schools: [],
    selectedSchool: null,
    scopeAvailable: false,
    attendance: null,
    daily: [],
    batches: [],
    platform: null,
  };

  // PARENT REPORTS

  if (expectedRole === "parent") {
    const studentIds = await getParentStudentIds(
      supabase,
      user.id
    );

    const records: ParentAttendanceRecord[] = [];

    for (
      let index = 0;
      index < studentIds.length;
      index += 100
    ) {
      const ids = studentIds.slice(
        index,
        index + 100
      );

      const rows = await readAll<ParentAttendanceRecord>(
        (from, to) =>
          supabase
            .from("attendance")
            .select(
              "student_id, attendance_date, status"
            )
            .in("student_id", ids)
            .gte("attendance_date", range.from)
            .lte("attendance_date", range.to)
            .order("id")
            .range(from, to)
      );

      assertRecordsInScope(
        rows,
        "student_id",
        ids
      );

      appendBounded(records, rows);
    }

    // Recheck parent access and consent.

    const currentIds = await getParentStudentIds(
      supabase,
      user.id
    );

    if (!sameIds(studentIds, currentIds)) {
      throw new AuthorizationError(403);
    }

    result.scopeAvailable = studentIds.length > 0;

    if (result.scopeAvailable) {
      result.attendance = summarizeAttendance(records);
      result.daily = summarizeDaily(records);
    }
  }

  // SCHOOL REPORTS

  if (expectedRole === "school") {
    const schools = await getAuthorizedSchools(
      supabase,
      user.id
    );

    result.schools = schools;

    const selected = selectedSchoolId
      ? schools.find(
          (school) => school.id === selectedSchoolId
        )
      : schools[0];

    if (
      selectedSchoolId !== undefined &&
      !selected
    ) {
      throw new AuthorizationError(403);
    }

    if (selected) {
      const schoolId = selected.id;

      const studentIds = await getSchoolStudentIds(
        supabase,
        schoolId
      );

      const studentSet = new Set(studentIds);

      const batches = await getSchoolBatches(
        supabase,
        schoolId
      );

      const batchIds = batches.map(
        (batch) => batch.id
      );

      const batchSet = new Set(batchIds);

      const records: SchoolAttendanceRecord[] = [];

      for (
        let index = 0;
        index < batchIds.length;
        index += 100
      ) {
        const ids = batchIds.slice(
          index,
          index + 100
        );

        const rows =
          await readAll<SchoolAttendanceRecord>(
            (from, to) =>
              supabase
                .from("attendance")
                .select(
                  "batch_id, student_id, attendance_date, status"
                )
                .in("batch_id", ids)
                .gte("attendance_date", range.from)
                .lte("attendance_date", range.to)
                .order("id")
                .range(from, to)
          );

        assertRecordsInScope(
          rows,
          "batch_id",
          ids
        );

        validateScopeIds(
          rows.map((record) => record.student_id)
        );

        appendBounded(
          records,
          rows.filter(
            (record) =>
              studentSet.has(record.student_id) &&
              batchSet.has(record.batch_id)
          )
        );
      }

      const grouped = new Map<
        string,
        AttendanceRecord[]
      >();

      for (const record of records) {
        const entries =
          grouped.get(record.batch_id) ?? [];

        entries.push(record);

        grouped.set(
          record.batch_id,
          entries
        );
      }

      // Recheck school, student and batch scope.

      const currentSchools =
        await getAuthorizedSchools(
          supabase,
          user.id
        );

      const currentStudentIds =
        await getSchoolStudentIds(
          supabase,
          schoolId
        );

      const currentBatches =
        await getSchoolBatches(
          supabase,
          schoolId
        );

      const currentBatchIds = currentBatches.map(
        (batch) => batch.id
      );

      if (
        !currentSchools.some(
          (school) => school.id === schoolId
        ) ||
        !sameIds(studentIds, currentStudentIds) ||
        !sameIds(batchIds, currentBatchIds)
      ) {
        throw new AuthorizationError(403);
      }

      result.schools = currentSchools;

      result.selectedSchool =
        currentSchools.find(
          (school) => school.id === schoolId
        ) ?? null;

      result.scopeAvailable = true;

      result.attendance =
        summarizeAttendance(records);

      result.daily =
        summarizeDaily(records);

      result.batches = batches.map(
        (batch) => ({
          name: batch.name,
          summary: summarizeAttendance(
            grouped.get(batch.id) ?? []
          ),
        })
      );
    }
  }

  // ADMIN REPORTS

  if (expectedRole === "admin") {
    const [total, active, inactive, audit] =
      await Promise.all([
        supabase
          .from("schools")
          .select("id", {
            count: "exact",
            head: true,
          }),

        supabase
          .from("schools")
          .select("id", {
            count: "exact",
            head: true,
          })
          .eq("is_active", true),

        supabase
          .from("schools")
          .select("id", {
            count: "exact",
            head: true,
          })
          .eq("is_active", false),

        supabase
          .from("audit_logs")
          .select("id", {
            count: "exact",
            head: true,
          })
          .gte(
            "created_at",
            `${range.from}T00:00:00.000Z`
          )
          .lt(
            "created_at",
            getExclusiveEnd(range.to)
          ),
      ]);

    if (
      total.error ||
      active.error ||
      inactive.error ||
      audit.error ||
      total.count === null ||
      active.count === null ||
      inactive.count === null ||
      audit.count === null
    ) {
      throw new Error(
        "Unable to retrieve platform reports"
      );
    }

    result.scopeAvailable = true;

    result.platform = createPlatformSummary(
      total.count,
      active.count,
      inactive.count,
      audit.count
    );
  }

  // FINAL ACCOUNT AND ROLE VERIFICATION

  const current = await requireRole([
    expectedRole,
  ]);

  if (current.user.id !== user.id) {
    throw new AuthorizationError(403);
  }

  return result;
}
