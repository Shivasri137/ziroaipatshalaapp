
import "server-only";

import type {
  ReportData,
} from "./types";

export function createReportCsv(
  report: ReportData
): string {
  const rows: string[][] = [
    ["Metric", "Value"],
    ["Report role", report.role],
    ["Start date", report.range.from],
    ["End date", report.range.to],
  ];

  if (report.attendance) {
    const attendance =
      report.attendance;

    rows.push(
      [
        "Total attendance records",
        String(attendance.total),
      ],
      [
        "Present",
        String(attendance.present),
      ],
      [
        "Absent",
        String(attendance.absent),
      ],
      [
        "Late",
        String(attendance.late),
      ],
      [
        "Excused",
        String(attendance.excused),
      ],
      [
        "Attendance percentage",
        attendance.percentage === null
          ? "No data"
          : String(
              attendance.percentage
            ),
      ]
    );
  }

  if (report.platform) {
    rows.push(
      [
        "Current total schools",
        String(
          report.platform.totalSchools
        ),
      ],
      [
        "Current active schools",
        String(
          report.platform.activeSchools
        ),
      ],
      [
        "Current inactive schools",
        String(
          report.platform.inactiveSchools
        ),
      ],
      [
        "Audit events in date range",
        String(
          report.platform.auditEvents
        ),
      ]
    );
  }

  return rows
    .map((row) =>
      row
        .map((value) => {
          const safe =
            /^[\s]*[=+\-@]/.test(value)
              ? `'${value}`
              : value;

          return (
            '"' +
            safe.replace(/"/g, '""') +
            '"'
          );
        })
        .join(",")
    )
    .join("\r\n");
}
