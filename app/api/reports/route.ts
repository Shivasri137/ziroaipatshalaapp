import {
  requireRole,
  AuthorizationError,
} from "../../../lib/auth/guards";

import {
  getReport,
} from "../../../lib/reports/queries";

import {
  ReportInputError,
} from "../../../lib/reports/date-range";

import {
  apiResponse,
  apiError,
} from "../../../lib/api/responses";

import {
  getReportParameters,
} from "../../../lib/api/report-parameters";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { role } = await requireRole([
      "parent",
      "school",
      "admin",
    ]);

    if (role === "student") {
      throw new AuthorizationError(403);
    }

    const options = getReportParameters(
      request,
      role
    );

    const report = await getReport(
      role,
      options
    );

    if (!report.scopeAvailable) {
      return apiResponse(
        {
          success: false,
          error: "Reporting access unavailable",
        },
        403
      );
    }

    return apiResponse({
      success: true,
      role: report.role,
      range: report.range,
      attendance: report.attendance,
      daily: report.daily,
      batches: report.batches,
      platform: report.platform,
    });

  } catch (error) {
    if (error instanceof AuthorizationError) {
      return apiResponse(
        {
          success: false,
          error:
            error.status === 401
              ? "Authentication required"
              : "Report access denied",
        },
        error.status
      );
    }

    if (error instanceof ReportInputError) {
      return apiResponse(
        {
          success: false,
          error: error.message,
        },
        400
      );
    }

    return apiError(
      error,
      "Unable to generate report"
    );
  }
}