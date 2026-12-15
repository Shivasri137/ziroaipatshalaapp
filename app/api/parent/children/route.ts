import {
  requireRole,
} from "../../../../lib/auth/guards";

import {
  getParentDashboard,
} from "../../../../lib/parent/queries";

import {
  apiResponse,
  apiError,
} from "../../../../lib/api/responses";

import {
  validateQueryParameters,
} from "../../../../lib/api/validation";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    await requireRole(["parent"]);

    validateQueryParameters(request);

    const dashboard =
      await getParentDashboard();

    // Never expose student identifiers
    // for inaccessible relationships.

    const children = dashboard.children.map(
      ({ studentId, ...child }) => ({
        ...child,
        ...(child.accessAvailable
          ? { studentId }
          : {}),
      })
    );

    return apiResponse({
      success: true,
      children,
      summary: dashboard.summary,
    });

  } catch (error) {
    return apiError(
      error,
      "Unable to retrieve parent information"
    );
  }
}