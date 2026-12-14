import "server-only";

import { NextResponse } from "next/server";

type StorageOperation =
  | "upload"
  | "download"
  | "delete";

export function disabledStorageOperation(
  operation: StorageOperation
) {
  return NextResponse.json(
    {
      success: false,
      operation,
      error: "This storage operation is disabled",
    },
    {
      status: 503,
      headers: {
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    }
  );
}