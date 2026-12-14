import {
  INTEGRATION_VERSION,
  INTEGRATION_ROLES,
  type IntegrationRole,
  type LearningReportRole,
  type IntegrationStatus,
  type UnavailableLearningData,
} from "./contracts";

export function isIntegrationRole(
  role: unknown
): role is IntegrationRole {
  return INTEGRATION_ROLES.some(
    (allowedRole) => allowedRole === role
  );
}

export function isLearningReportRole(
  role: unknown
): role is LearningReportRole {
  return role === "parent" || role === "school";
}

export function getIntegrationStatus(
  role: IntegrationRole
): IntegrationStatus {
  return {
    version: INTEGRATION_VERSION,
    role,
    learningDataAvailable: false,
    verifiedRecordsAvailable: false,
    writesEnabled: false,
    status: "awaiting_integration",
    blockers: [
      "PERSISTENCE_PENDING",
      "IDENTITY_VERIFICATION_PENDING",
      "CONSENT_REVIEW_PENDING",
      "SCHOOL_ISOLATION_PENDING",
      "SECURITY_TESTING_PENDING",
    ],
  };
}

export function getUnavailableLearningData():
  UnavailableLearningData {
  return {
    status: "unavailable",
    reason: "PERSISTENCE_PENDING",
    metrics: null,
    source: null,
    verifiedAt: null,
  };
}