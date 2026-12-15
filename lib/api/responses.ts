import "server-only";

import { NextResponse } from "next/server";

import { AuthorizationError } from "../auth/guards";

import { createApiHeaders } from "./headers";

import { ApiInputError } from "./validation";

export function apiResponse(
  body: unknown,
  status = 200,
  additionalHeaders?: HeadersInit
) {
  return NextResponse.json(body, {
    status,
    headers: createApiHeaders(additionalHeaders),
  });
}

export function apiError(
  error: unknown,
  fallbackMessage = "Unable to process request"
) {
  if (error instanceof AuthorizationError) {
    return apiResponse(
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

  if (error instanceof ApiInputError) {
    return apiResponse(
      {
        success: false,
        error: "Invalid request parameters",
      },
      400
    );
  }

  return apiResponse(
    {
      success: false,
      error: fallbackMessage,
    },
    500
  );
}