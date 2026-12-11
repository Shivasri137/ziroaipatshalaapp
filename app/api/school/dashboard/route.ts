
import {
  NextRequest,
  NextResponse,
} from "next/server";

import {
  AuthorizationError,
} from "../../../../lib/auth/guards";

import {
  getSchoolDashboard,
} from "../../../../lib/school/queries";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest
) {
  const headers = {
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  };

  try {
    const schoolIds =
      request.nextUrl.searchParams.getAll(
        "school"
      );

    if (schoolIds.length > 1) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid school selection",
        },
        {
          status: 400,
          headers,
        }
      );
    }

    const dashboard =
      await getSchoolDashboard(
        schoolIds[0]
      );

    return NextResponse.json(
      {
        success: true,

        school: dashboard.school,

        schools: dashboard.schools,

        summary: dashboard.summary,

        attendance: dashboard.attendance,

        batches: dashboard.batches,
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
              : "School access denied",
        },
        {
          status: error.status,
          headers,
        }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error:
          "Unable to retrieve school information",
      },
      {
        status: 500,
        headers,
      }
    );
  }
}
