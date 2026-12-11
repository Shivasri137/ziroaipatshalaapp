
import {
  NextRequest,
  NextResponse,
} from "next/server";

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

export const dynamic = "force-dynamic";

const headers = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
};

export async function GET(
  request: NextRequest
) {
  try {
    const { role } = await requireRole([
      "parent",
      "school",
      "admin",
    ]);

    if (role === "student") {
      throw new AuthorizationError(403);
    }

    const params =
      request.nextUrl.searchParams;

    for (const key of params.keys()) {
      if (
        !["from", "to", "school"].includes(key) ||
        params.getAll(key).length > 1
      ) {
        throw new ReportInputError(
          "Invalid report parameters"
        );
      }
    }

    const report = await getReport(
      role,
      {
        from:
          params.get("from") ?? undefined,

        to:
          params.get("to") ?? undefined,

        school:
          params.get("school") ?? undefined,
      }
    );

    if (!report.scopeAvailable) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Reporting access unavailable",
        },
        {
          status: 403,
          headers,
        }
      );
    }

    return NextResponse.json(
      {
        success: true,
        role: report.role,
        range: report.range,
        attendance: report.attendance,
        daily: report.daily,
        batches: report.batches,
        platform: report.platform,
      },
      {
        status: 200,
        headers,
      }
    );

  } catch (error) {
    if (
      error instanceof AuthorizationError
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            error.status === 401
              ? "Authentication required"
              : "Report access denied",
        },
        {
          status: error.status,
          headers,
        }
      );
    }

    if (
      error instanceof ReportInputError
    ) {
      return NextResponse.json(
        {
          success: false,
          error: error.message,
        },
        {
          status: 400,
          headers,
        }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error:
          "Unable to generate report",
      },
      {
        status: 500,
        headers,
      }
    );
  }
}
