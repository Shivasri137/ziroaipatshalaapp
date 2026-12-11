
import type {
  AttendanceRecord,
  AttendanceSummary,
  DailyAttendance,
} from "./types";

export function summarizeAttendance(
  records: AttendanceRecord[]
): AttendanceSummary {
  const result: AttendanceSummary = {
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

      default:
        throw new Error(
          "Invalid attendance record"
        );
    }

    result.total++;
  }

  const denominator =
    result.present +
    result.absent +
    result.late;

  if (denominator > 0) {
    result.percentage = Math.round(
      (
        (result.present + result.late) /
        denominator
      ) * 100
    );
  }

  return result;
}

export function summarizeDaily(
  records: AttendanceRecord[]
): DailyAttendance[] {
  const grouped = new Map<
    string,
    AttendanceRecord[]
  >();

  for (const record of records) {
    const existing =
      grouped.get(
        record.attendance_date
      ) ?? [];

    existing.push(record);

    grouped.set(
      record.attendance_date,
      existing
    );
  }

  return Array.from(grouped.entries())
    .sort(([a], [b]) =>
      a.localeCompare(b)
    )
    .map(([date, entries]) => ({
      date,
      summary:
        summarizeAttendance(entries),
    }));
}
