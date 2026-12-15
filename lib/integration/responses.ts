import "server-only";

import {
  apiResponse,
  apiError,
} from "../api/responses";

import {
  ApiInputError,
  validateQueryParameters,
} from "../api/validation";

export function integrationResponse(
  body: unknown,
  status = 200
) {
  return apiResponse(body, status);
}

export function integrationError(
  error: unknown
) {
  return apiError(
    error,
    "Integration service unavailable"
  );
}

export function rejectQueryParameters(
  request: Request
) {
  try {
    validateQueryParameters(request);

    return null;

  } catch (error) {
    if (error instanceof ApiInputError) {
      return integrationResponse(
        {
          success: false,
          error: "Unsupported query parameters",
        },
        400
      );
    }

    throw error;
  }
}