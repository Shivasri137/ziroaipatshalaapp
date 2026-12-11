
import { NextResponse } from "next/server";

import {
  AuthorizationError,
} from "../../../../lib/auth/guards";

import {
  getParentDashboard,
} from "../../../../lib/parent/queries";

export const dynamic = "force-dynamic";

export async function GET() {
  const headers = {
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  };

  try {
    const dashboard =
      await getParentDashboard();

    // Do not expose student identifiers
    // for inaccessible child relationships.

    const children = dashboard.children.map(
      ({ studentId, ...child }) => ({
        ...child,
        ...(child.accessAvailable
          ? { studentId }
          : {}),
      })
    );

    return NextResponse.json(
      {
        success: true,
        children,
        summary: dashboard.summary,
      },
      {
        status: 200,
        headers,
      }
    );

  } catch (error) {
    if (error instanceof AuthorizationError) {
      return NextResponse.json(
        {
          success: false,
          error: error.message,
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
        error: "Unable to retrieve parent information",
      },
      {
        status: 500,
        headers,
      }
    );
  }
}
