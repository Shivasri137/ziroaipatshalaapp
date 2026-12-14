import "server-only";

import {
  requireRole,
  AuthorizationError,
} from "../auth/guards";

import {
  INTEGRATION_ROLES,
} from "./contracts";

import {
  isIntegrationRole,
  isLearningReportRole,
} from "./availability";

export async function requireIntegrationUser() {
  const context = await requireRole(
    INTEGRATION_ROLES
  );

  if (!isIntegrationRole(context.role)) {
    throw new AuthorizationError(403);
  }

  return {
    ...context,
    role: context.role,
  };
}

export async function requireLearningReportUser() {
  const context = await requireRole([
    "parent",
    "school",
  ]);

  if (!isLearningReportRole(context.role)) {
    throw new AuthorizationError(403);
  }

  return {
    ...context,
    role: context.role,
  };
}
