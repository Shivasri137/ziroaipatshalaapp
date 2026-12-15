import {
  AuthorizationError,
  requireRole,
} from "../../../../lib/auth/guards";

import {
  getAdminDashboard,
} from "../../../../lib/admin/queries";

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
    await requireRole(["admin"]);

    validateQueryParameters(request);

    const dashboard = await getAdminDashboard();

    return apiResponse({
      success: true,

      summary: dashboard.summary,

      managementMode: "read_only",

      privilegedWritesEnabled: false,

      schoolDirectoryTruncated:
        dashboard.schoolDirectoryTruncated,
    });

  } catch (error) {
    if (error instanceof AuthorizationError) {
      return apiResponse(
        {
          success: false,

          error:
            error.status === 401
              ? "Authentication required"
              : "Admin access denied",
        },
        error.status
      );
    }

    return apiError(
      error,
      "Unable to retrieve platform information"
    );
  }
}