import {
  requireRole,
  AuthorizationError,
} from "../../../../lib/auth/guards";

import {
  getSchoolDashboard,
} from "../../../../lib/school/queries";

import {
  apiResponse,
  apiError,
} from "../../../../lib/api/responses";

import {
  validateQueryParameters,
  getOptionalUuid,
} from "../../../../lib/api/validation";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    await requireRole(["school"]);

    const params = validateQueryParameters(
      request,
      ["school"]
    );

    const schoolId = getOptionalUuid(
      params,
      "school"
    );

    const dashboard =
      await getSchoolDashboard(schoolId);

    return apiResponse({
      success: true,

      school: dashboard.school,

      schools: dashboard.schools,

      summary: dashboard.summary,

      attendance: dashboard.attendance,

      batches: dashboard.batches,
    });

  } catch (error) {
    if (error instanceof AuthorizationError) {
      return apiResponse(
        {
          success: false,
          error:
            error.status === 401
              ? "Authentication required"
              : "School access denied",
        },
        error.status
      );
    }

    return apiError(
      error,
      "Unable to retrieve school information"
    );
  }
}