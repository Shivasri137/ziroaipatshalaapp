
import {
  createServerClient,
} from "@supabase/ssr";

import {
  NextRequest,
  NextResponse,
} from "next/server";

import {
  APP_ROLES,
  resolveSingleRole,
} from "../auth/role-validation";

export async function updateSession(
  request: NextRequest
) {
  let response = NextResponse.next({
    request,
  });

  function protectResponse(
    result: NextResponse
  ) {
    result.headers.set(
      "Cache-Control",
      "private, no-store, max-age=0"
    );

    result.headers.set(
      "X-Content-Type-Options",
      "nosniff"
    );

    return result;
  }

  function redirectTo(path: string) {
    const result = NextResponse.redirect(
      new URL(path, request.url)
    );

    response.cookies.getAll().forEach(
      (cookie) => {
        result.cookies.set(cookie);
      }
    );

    return protectResponse(result);
  }

  function unavailable() {
    const result = NextResponse.json(
      {
        error: "Authentication unavailable",
      },
      {
        status: 503,
      }
    );

    response.cookies.getAll().forEach(
      (cookie) => {
        result.cookies.set(cookie);
      }
    );

    return protectResponse(result);
  }

  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL;

  const key =
    process.env
      .NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    return unavailable();
  }

  try {
    const supabase = createServerClient(
      url,
      key,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },

          setAll(cookiesToSet) {
            const previousCookies =
              response.cookies.getAll();

            cookiesToSet.forEach(
              ({ name, value }) => {
                request.cookies.set(
                  name,
                  value
                );
              }
            );

            response = NextResponse.next({
              request,
            });

            previousCookies.forEach(
              (cookie) => {
                response.cookies.set(cookie);
              }
            );

            cookiesToSet.forEach(
              ({ name, value, options }) => {
                response.cookies.set(
                  name,
                  value,
                  options
                );
              }
            );
          },
        },
      }
    );

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    const pathname =
      request.nextUrl.pathname;

    const requiredRole = APP_ROLES.find(
      (role) =>
        pathname === `/${role}` ||
        pathname.startsWith(`/${role}/`)
    );

    if (requiredRole) {
      if (error || !user) {
        return redirectTo("/login");
      }

      const {
        data: roles,
        error: roleError,
      } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id);

      if (roleError) {
        return redirectTo("/access-denied");
      }

      const assignedRole =
        resolveSingleRole(roles);

      if (
        assignedRole === null ||
        assignedRole !== requiredRole
      ) {
        return redirectTo("/access-denied");
      }
    }

    return protectResponse(response);

  } catch {
    return unavailable();
  }
}
