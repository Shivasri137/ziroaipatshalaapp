import "server-only";

import { apiResponse } from "../api/responses";

type StorageOperation =
  | "upload"
  | "download"
  | "delete";

export function disabledStorageOperation(
  operation: StorageOperation
) {
  return apiResponse(
    {
      success: false,
      operation,
      error: "This storage operation is disabled",
    },
    503
  );
}