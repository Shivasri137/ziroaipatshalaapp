
export interface SchoolInfo {
  id: string;
  name: string;
  schoolCode: string;
  city: string | null;
  state: string | null;
}

export interface SchoolStudent {
  id: string;
  fullName: string | null;
  gradeLevel: number | null;
  learningTrack: string | null;
}

export interface SchoolBatch {
  id: string;
  name: string;
  gradeLevel: number;
  academicYear: string;
  isActive: boolean;
  studentCount: number;
}

export interface SchoolAttendance {
  total: number;
  present: number;
  absent: number;
  late: number;
  excused: number;
  percentage: number | null;
}

export interface SchoolDashboardData {
  schools: SchoolInfo[];
  school: SchoolInfo | null;
  students: SchoolStudent[];
  batches: SchoolBatch[];

  attendance: SchoolAttendance;

  summary: {
    totalStudents: number;
    activeBatches: number;
    totalStaff: number;
    teachers: number;
    schoolAdmins: number;
  };
}
