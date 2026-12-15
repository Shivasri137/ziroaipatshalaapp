import {
  INTEGRATION_VERSION,
  INTEGRATION_ROLES,
  LEARNING_REPORT_ROLES,
  INTEGRATION_BLOCKERS,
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
  return LEARNING_REPORT_ROLES.some(
    (allowedRole) => allowedRole === role
  );
}

export function getIntegrationStatus(
  role: unknown
): IntegrationStatus {
  if (!isIntegrationRole(role)) {
    throw new Error("Invalid integration role");
  }

  return Object.freeze({
    version: INTEGRATION_VERSION,
    role,
    learningDataAvailable: false,
    verifiedRecordsAvailable: false,
    writesEnabled: false,
    status: "awaiting_integration",
    blockers: INTEGRATION_BLOCKERS,
  });
}

export function getUnavailableLearningData():
  UnavailableLearningData {
  return Object.freeze({
    status: "unavailable",
    reason: "PERSISTENCE_PENDING",
    metrics: null,
    source: null,
    verifiedAt: null,
  });
}