import {
  requireRole,
  AuthorizationError,
} from "../../../../lib/auth/guards";

import {
  getPermissions,
} from "../../../../lib/auth/permissions";

import {
  apiResponse,
  apiError,
} from "../../../../lib/api/responses";

import {
  validateQueryParameters,
} from "../../../../lib/api/validation";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { user, role } = await requireRole([
      "student",
      "parent",
      "school",
      "admin",
    ]);

    validateQueryParameters(request);

    return apiResponse({
      authenticated: true,
      user: {
        id: user.id,
        role,
      },
      permissions: getPermissions(role),
    });

  } catch (error) {
    if (error instanceof AuthorizationError) {
      return apiResponse(
        {
          error:
            error.status === 401
              ? "Authentication required"
              : "Access denied",
        },
        error.status
      );
    }

    return apiError(
      error,
      "Unable to verify authorization"
    );
  }
}