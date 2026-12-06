
import { NextResponse } from "next/server";

import {
  requireRole,
  AuthorizationError,
} from "../../../../lib/auth/guards";

import {
  getPermissions,
} from "../../../../lib/auth/permissions";

export const dynamic = "force-dynamic";

export async function GET() {
  const headers = {
    "Cache-Control": "no-store",
  };

  try {
    const { user, role } = await requireRole([
      "student",
      "parent",
      "school",
      "admin",
    ]);

    return NextResponse.json(
      {
        authenticated: true,
        user: {
          id: user.id,
          role,
        },
        permissions: getPermissions(role),
      },
      { headers }
    );

  } catch (error) {
    if (error instanceof AuthorizationError) {
      return NextResponse.json(
        {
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
        error: "Unable to verify authorization",
      },
      {
        status: 500,
        headers,
      }
    );
  }
}
