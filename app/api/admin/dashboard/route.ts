
import { NextResponse } from "next/server";

import {
  AuthorizationError,
} from "../../../../lib/auth/guards";

import {
  getAdminDashboard,
} from "../../../../lib/admin/queries";

export const dynamic = "force-dynamic";

export async function GET() {

  const headers = {
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  };

  try {

    const dashboard =
      await getAdminDashboard();

    return NextResponse.json(
      {
        success: true,

        summary: dashboard.summary,

        managementMode: "read_only",

        privilegedWritesEnabled: false,

        schoolDirectoryTruncated:
          dashboard.schoolDirectoryTruncated,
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
              : "Admin access denied",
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
          "Unable to retrieve platform information",
      },
      {
        status: 500,
        headers,
      }
    );
  }
}
