
import {
  NextRequest,
  NextResponse,
} from "next/server";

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
          "Invalid export parameters"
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
      throw new AuthorizationError(403);
    }

    const csv = createReportCsv(report);

    const filename =
      `ziro-${role}-report-${report.range.from}-${report.range.to}.csv`;

    return new NextResponse(csv, {
      status: 200,

      headers: {
        ...headers,

        "Content-Type":
          "text/csv; charset=utf-8",

        "Content-Disposition":
          `attachment; filename="${filename}"`,

        "Cross-Origin-Resource-Policy":
          "same-origin",
      },
    });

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
              : "Export access denied",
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
          "Unable to export report",
      },
      {
        status: 500,
        headers,
      }
    );
  }
}
