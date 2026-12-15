
import {
  NextRequest,
  NextResponse,
} from "next/server";

import {
  createClient,
} from "../../../lib/supabase/server";

export const dynamic = "force-dynamic";

const headers = {
  "Cache-Control":
    "private, no-store, max-age=0",

  "X-Content-Type-Options":
    "nosniff",
};

export async function POST(
  request: NextRequest
) {
  const origin =
    request.headers.get("origin");

  const expectedOrigin =
    new URL(request.url).origin;

  if (
    !origin ||
    origin !== expectedOrigin
  ) {
    return NextResponse.json(
      { error: "Forbidden" },
      {
        status: 403,
        headers,
      }
    );
  }

  try {
    const supabase = await createClient();

    const { error } =
      await supabase.auth.signOut({
        scope: "local",
      });

    if (error) {
      return NextResponse.json(
        { error: "Unable to sign out" },
        {
          status: 500,
          headers,
        }
      );
    }

    return NextResponse.redirect(
      new URL("/login", request.url),
      {
        status: 303,
        headers,
      }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to sign out" },
      {
        status: 503,
        headers,
      }
    );
  }
}
