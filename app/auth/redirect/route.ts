
import {
  NextRequest,
  NextResponse,
} from "next/server";

import {
  requireRole,
  AuthorizationError,
} from "../../../lib/auth/guards";

import {
  getRoleDashboard,
} from "../../../lib/auth/session";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  let destination: string;

  try {
    const { role } = await requireRole([
      "student",
      "parent",
      "school",
      "admin",
    ]);

    destination = getRoleDashboard(role);

  } catch (error) {
    if (error instanceof AuthorizationError) {
      destination =
        error.status === 401
          ? "/login"
          : "/access-denied";
    } else {
      return NextResponse.json(
        {
          error: "Authorization unavailable",
        },
        {
          status: 503,
          headers: {
            "Cache-Control": "no-store",
          },
        }
      );
    }
  }

  const response = NextResponse.redirect(
    new URL(destination, request.url)
  );

  response.headers.set(
    "Cache-Control",
    "no-store"
  );

  return response;
}
