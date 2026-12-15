import { NextResponse } from "next/server";

import {
  requireRole,
  AuthorizationError,
} from "../../../../lib/auth/guards";

import {
  getReport,
} from "../../../../lib/reports/queries";

import {
  ReportInputError,
} from "../../../../lib/reports/date-range";

import {
  createReportCsv,
} from "../../../../lib/reports/csv";

import {
  apiResponse,
  apiError,
} from "../../../../lib/api/responses";

import {
  createApiHeaders,
} from "../../../../lib/api/headers";

import {
  getReportParameters,
} from "../../../../lib/api/report-parameters";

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
      throw new AuthorizationError(403);
    }

    const csv = createReportCsv(report);

    const filename =
      `ziro-${role}-report-${report.range.from}-${report.range.to}.csv`;

    return new NextResponse(csv, {
      status: 200,

      headers: createApiHeaders({
        "Content-Type":
          "text/csv; charset=utf-8",

        "Content-Disposition":
          `attachment; filename="${filename}"`,
      }),
    });

  } catch (error) {
    if (error instanceof AuthorizationError) {
      return apiResponse(
        {
          success: false,
          error:
            error.status === 401
              ? "Authentication required"
              : "Export access denied",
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
      "Unable to export report"
    );
  }
}