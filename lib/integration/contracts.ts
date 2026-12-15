export const INTEGRATION_VERSION = "1.0.0";

export const INTEGRATION_ROLES = Object.freeze([
  "parent",
  "school",
  "admin",
] as const);

export type IntegrationRole =
  (typeof INTEGRATION_ROLES)[number];

export const LEARNING_REPORT_ROLES = Object.freeze([
  "parent",
  "school",
] as const);

export type LearningReportRole =
  (typeof LEARNING_REPORT_ROLES)[number];

export const LEARNING_METRICS = Object.freeze([
  Object.freeze({
    key: "enrollments",
    label: "Course enrollments",
  } as const),

  Object.freeze({
    key: "completedLessons",
    label: "Completed lessons",
  } as const),

  Object.freeze({
    key: "completedCourses",
    label: "Completed courses",
  } as const),

  Object.freeze({
    key: "quizResults",
    label: "Quiz performance",
  } as const),

  Object.freeze({
    key: "completedMissions",
    label: "Mission completion",
  } as const),

  Object.freeze({
    key: "projectSubmissions",
    label: "Project submissions",
  } as const),

  Object.freeze({
    key: "achievements",
    label: "Achievements",
  } as const),

  Object.freeze({
    key: "certificates",
    label: "Certificates",
  } as const),
] as const);

export type LearningMetric =
  (typeof LEARNING_METRICS)[number]["key"];

export const INTEGRATION_BLOCKERS = Object.freeze([
  "PERSISTENCE_PENDING",
  "IDENTITY_VERIFICATION_PENDING",
  "CONSENT_REVIEW_PENDING",
  "SCHOOL_ISOLATION_PENDING",
  "SECURITY_TESTING_PENDING",
] as const);

export type IntegrationBlocker =
  (typeof INTEGRATION_BLOCKERS)[number];

export interface UnavailableLearningData {
  readonly status: "unavailable";
  readonly reason: "PERSISTENCE_PENDING";
  readonly metrics: null;
  readonly source: null;
  readonly verifiedAt: null;
}

export interface IntegrationStatus {
  readonly version: string;
  readonly role: IntegrationRole;
  readonly learningDataAvailable: false;
  readonly verifiedRecordsAvailable: false;
  readonly writesEnabled: false;
  readonly status: "awaiting_integration";
  readonly blockers: readonly IntegrationBlocker[];
}