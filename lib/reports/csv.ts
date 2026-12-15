import "server-only";

import type { ReportData } from "./types";

type CsvValue = string | number | null;

export function escapeCsvValue(value: CsvValue): string {
  let text = value === null ? "" : String(value);

  // Prevent spreadsheet formula injection.
  if (/^[\s\uFEFF]*[=+\-@]/u.test(text)) {
    text = "'" + text;
  } else if (/^[\t\r\n]/.test(text)) {
    text = "'" + text;
  }

  // Escape embedded double quotes.
  text = text.replace(/"/g, '""');

  return `"${text}"`;
}

export function createReportCsv(
  report: ReportData
): string {
  if (!report.scopeAvailable) {
    throw new Error("Report scope unavailable");
  }

  if (
    report.role !== "parent" &&
    report.role !== "school" &&
    report.role !== "admin"
  ) {
    throw new Error("Invalid report role");
  }

  const rows: CsvValue[][] = [
    ["Metric", "Value"],
    ["Report role", report.role],
    ["Start date", report.range.from],
    ["End date", report.range.to],
  ];

  // Parent and school attendance aggregates only.
  if (
    report.role === "parent" ||
    report.role === "school"
  ) {
    if (!report.attendance) {
      throw new Error("Attendance report unavailable");
    }

    const attendance = report.attendance;

    rows.push(
      ["Total attendance records", attendance.total],
      ["Present", attendance.present],
      ["Absent", attendance.absent],
      ["Late", attendance.late],
      ["Excused", attendance.excused],
      [
        "Attendance percentage",
        attendance.percentage === null
          ? "No data"
          : attendance.percentage,
      ]
    );
  }

  // Admin receives platform aggregates only.
  if (report.role === "admin") {
    if (!report.platform) {
      throw new Error("Platform report unavailable");
    }

    const platform = report.platform;

    rows.push(
      ["Current total schools", platform.totalSchools],
      ["Current active schools", platform.activeSchools],
      ["Current inactive schools", platform.inactiveSchools],
      ["Audit events in date range", platform.auditEvents]
    );
  }

  return rows
    .map((row) => row.map(escapeCsvValue).join(","))
    .join("\r\n");
}