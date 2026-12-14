import "server-only";

import { NextResponse } from "next/server";

import {
  AuthorizationError,
} from "../auth/guards";

const SECURITY_HEADERS = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
  "Cross-Origin-Resource-Policy": "same-origin",
};

export function integrationResponse(
  body: unknown,
  status = 200
) {
  return NextResponse.json(body, {
    status,
    headers: SECURITY_HEADERS,
  });
}

export function integrationError(
  error: unknown
) {
  if (error instanceof AuthorizationError) {
    return integrationResponse(
      {
        success: false,
        error:
          error.status === 401
            ? "Authentication required"
            : "Access denied",
      },
      error.status
    );
  }

  return integrationResponse(
    {
      success: false,
      error: "Integration service unavailable",
    },
    500
  );
}

export function rejectQueryParameters(
  request: Request
) {
  const url = new URL(request.url);

  if (url.searchParams.size > 0) {
    return integrationResponse(
      {
        success: false,
        error: "Unsupported query parameters",
      },
      400
    );
  }

  return null;
}