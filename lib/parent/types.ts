
export type LinkStatus =
  | "pending"
  | "verified"
  | "revoked";

export type ConsentStatus =
  | "granted"
  | "revoked"
  | "not_recorded";

export interface AttendanceSummary {
  total: number;
  present: number;
  absent: number;
  late: number;
  excused: number;
  percentage: number | null;
}

export interface ParentChild {
  studentId: string;
  fullName: string | null;
  relationship: string;
  linkStatus: LinkStatus;
  consentStatus: ConsentStatus;
  gradeLevel: number | null;
  learningTrack: string | null;
  attendance: AttendanceSummary | null;
  accessAvailable: boolean;
}

export interface ParentDashboardData {
  parentName: string;
  children: ParentChild[];
  summary: {
    linkedChildren: number;
    verifiedChildren: number;
    accessibleChildren: number;
    pendingLinks: number;
    averageAttendance: number | null;
  };
}
