import type {
  AttendanceRecord,
  AttendanceSummary,
  DailyAttendance,
} from "./types";

const VALID_STATUSES = new Set([
  "present",
  "absent",
  "late",
  "excused",
]);

const MAX_ATTENDANCE_RECORDS = 20000;

function isValidAttendanceDate(value: unknown): boolean {
  if (
    typeof value !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(value)
  ) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
}

export function validateAttendanceRecords(
  records: unknown
): asserts records is AttendanceRecord[] {
  if (
    !Array.isArray(records) ||
    records.length > MAX_ATTENDANCE_RECORDS
  ) {
    throw new Error("Invalid attendance collection");
  }

  for (const record of records) {
    if (
      typeof record !== "object" ||
      record === null ||
      Array.isArray(record) ||
      !Object.prototype.hasOwnProperty.call(
        record,
        "attendance_date"
      ) ||
      !Object.prototype.hasOwnProperty.call(
        record,
        "status"
      ) ||
      !isValidAttendanceDate(record.attendance_date) ||
      typeof record.status !== "string" ||
      !VALID_STATUSES.has(record.status)
    ) {
      throw new Error("Invalid attendance record");
    }
  }
}

export function summarizeAttendance(
  records: AttendanceRecord[]
): AttendanceSummary {
  validateAttendanceRecords(records);

  const summary: AttendanceSummary = {
    total: 0,
    present: 0,
    absent: 0,
    late: 0,
    excused: 0,
    percentage: null,
  };

  for (const record of records) {
    switch (record.status) {
      case "present":
        summary.present++;
        break;

      case "absent":
        summary.absent++;
        break;

      case "late":
        summary.late++;
        break;

      case "excused":
        summary.excused++;
        break;

      default:
        throw new Error("Invalid attendance status");
    }

    summary.total++;
  }

  const denominator =
    summary.present +
    summary.absent +
    summary.late;

  if (denominator > 0) {
    summary.percentage = Math.round(
      ((summary.present + summary.late) /
        denominator) *
        100
    );
  }

  return summary;
}

export function summarizeDaily(
  records: AttendanceRecord[]
): DailyAttendance[] {
  validateAttendanceRecords(records);

  const grouped = new Map<
    string,
    AttendanceRecord[]
  >();

  for (const record of records) {
    const existing =
      grouped.get(record.attendance_date) ?? [];

    existing.push(record);

    grouped.set(
      record.attendance_date,
      existing
    );
  }

  return Array.from(grouped.entries())
    .sort(([first], [second]) =>
      first.localeCompare(second)
    )
    .map(([date, entries]) => ({
      date,
      summary: summarizeAttendance(entries),
    }));
}