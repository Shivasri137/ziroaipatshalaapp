
export interface AdminSchool {
  id: string;
  name: string;
  schoolCode: string;
  city: string | null;
  state: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface AdminAuditEvent {
  id: string;
  action: string;
  entityType: string;
  createdAt: string;
}

export interface AdminSummary {
  totalSchools: number;
  activeSchools: number;
  inactiveSchools: number;
  auditEventsLast30Days: number;
}

export interface AdminDashboardData {
  summary: AdminSummary;
  schools: AdminSchool[];
  auditEvents: AdminAuditEvent[];
  schoolDirectoryTruncated: boolean;
}
