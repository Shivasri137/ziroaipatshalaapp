import {
  requireRole,
} from "../../../../lib/auth/guards";

import {
  listAuthorizedFiles,
} from "../../../../lib/storage/queries";

import {
  STORAGE_FEATURES,
} from "../../../../lib/storage/types";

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
    await requireRole([
      "student",
      "parent",
      "school",
      "admin",
    ]);

    validateQueryParameters(request);

    const files = await listAuthorizedFiles();

    return apiResponse({
      success: true,
      files,
      count: files.length,
      limit: 100,
      features: STORAGE_FEATURES,
    });

  } catch (error) {
    return apiError(
      error,
      "Unable to retrieve files"
    );
  }
}