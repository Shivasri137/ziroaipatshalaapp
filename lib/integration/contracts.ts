export const INTEGRATION_VERSION = "1.0.0";

export const INTEGRATION_ROLES = [
  "parent",
  "school",
  "admin",
] as const;

export type IntegrationRole =
  (typeof INTEGRATION_ROLES)[number];

export type LearningReportRole =
  "parent" | "school";

export const LEARNING_METRICS = [
  {
    key: "enrollments",
    label: "Course enrollments",
  },
  {
    key: "completedLessons",
    label: "Completed lessons",
  },
  {
    key: "completedCourses",
    label: "Completed courses",
  },
  {
    key: "quizResults",
    label: "Quiz performance",
  },
  {
    key: "completedMissions",
    label: "Mission completion",
  },
  {
    key: "projectSubmissions",
    label: "Project submissions",
  },
  {
    key: "achievements",
    label: "Achievements",
  },
  {
    key: "certificates",
    label: "Certificates",
  },
] as const;

export type LearningMetric =
  (typeof LEARNING_METRICS)[number]["key"];

export type IntegrationBlocker =
  | "PERSISTENCE_PENDING"
  | "IDENTITY_VERIFICATION_PENDING"
  | "CONSENT_REVIEW_PENDING"
  | "SCHOOL_ISOLATION_PENDING"
  | "SECURITY_TESTING_PENDING";

export interface UnavailableLearningData {
  status: "unavailable";
  reason: "PERSISTENCE_PENDING";
  metrics: null;
  source: null;
  verifiedAt: null;
}

export interface IntegrationStatus {
  version: string;
  role: IntegrationRole;
  learningDataAvailable: false;
  verifiedRecordsAvailable: false;
  writesEnabled: false;
  status: "awaiting_integration";
  blockers: readonly IntegrationBlocker[];
}