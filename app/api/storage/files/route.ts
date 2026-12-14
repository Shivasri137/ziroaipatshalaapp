import { NextResponse } from "next/server";

import {
  AuthorizationError,
} from "../../../../lib/auth/guards";

import {
  listAuthorizedFiles,
} from "../../../../lib/storage/queries";

import {
  STORAGE_FEATURES,
} from "../../../../lib/storage/types";

export const dynamic = "force-dynamic";

const headers = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
};

export async function GET() {
  try {
    const files = await listAuthorizedFiles();

    return NextResponse.json(
      {
        success: true,
        files,
        count: files.length,
        limit: 100,
        features: STORAGE_FEATURES,
      },
      {
        status: 200,
        headers,
      }
    );
  } catch (error) {
    if (error instanceof AuthorizationError) {
      return NextResponse.json(
        {
          success: false,
          error:
            error.status === 401
              ? "Authentication required"
              : "Access denied",
        },
        {
          status: error.status,
          headers,
        }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: "Unable to retrieve files",
      },
      {
        status: 500,
        headers,
      }
    );
  }
}