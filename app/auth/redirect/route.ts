
import { NextRequest, NextResponse } from "next/server";

import {
  getSessionUser,
  getUserRoles,
  getRoleDashboard,
} from "../../../lib/auth/session";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const user = await getSessionUser();

  if (!user) {
    return NextResponse.redirect(
      new URL("/login", request.url)
    );
  }

  const roles = await getUserRoles();

  // Until a secure role selector is implemented,
  // accounts must have exactly one assigned role.
  if (roles.length !== 1) {
    return NextResponse.redirect(
      new URL("/access-denied", request.url)
    );
  }

  return NextResponse.redirect(
    new URL(
      getRoleDashboard(roles[0]),
      request.url
    )
  );
}
