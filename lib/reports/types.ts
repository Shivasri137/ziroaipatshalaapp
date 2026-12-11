
export type ReportRole =
  | "parent"
  | "school"
  | "admin";

export interface DateRange {
  from: string;
  to: string;
}

export interface AttendanceRecord {
  attendance_date: string;
  status: string;
}

export interface AttendanceSummary {
  total: number;
  present: number;
  absent: number;
  late: number;
  excused: number;
  percentage: number | null;
}

export interface DailyAttendance {
  date: string;
  summary: AttendanceSummary;
}

export interface BatchReport {
  name: string;
  summary: AttendanceSummary;
}

export interface ReportSchool {
  id: string;
  name: string;
}

export interface PlatformSummary {
  totalSchools: number;
  activeSchools: number;
  inactiveSchools: number;
  auditEvents: number;
}

export interface ReportData {
  role: ReportRole;
  range: DateRange;
  schools: ReportSchool[];
  selectedSchool: ReportSchool | null;
  scopeAvailable: boolean;
  attendance: AttendanceSummary | null;
  daily: DailyAttendance[];
  batches: BatchReport[];
  platform: PlatformSummary | null;
}
