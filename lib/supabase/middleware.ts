
import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";

export async function updateSession(
  request: NextRequest
) {
  let response = NextResponse.next({
    request,
  });

  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL;

  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    return NextResponse.json(
      { error: "Authentication unavailable" },
      { status: 503 }
    );
  }

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },

      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });

        response = NextResponse.next({
          request,
        });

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
  });

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  function redirectTo(path: string) {
    const destination = new URL(
      path,
      request.url
    );

    const redirectResponse =
      NextResponse.redirect(destination);

    response.cookies.getAll().forEach((cookie) => {
      redirectResponse.cookies.set(cookie);
    });

    redirectResponse.headers.set(
      "Cache-Control",
      "no-store"
    );

    return redirectResponse;
  }

  const pathname = request.nextUrl.pathname;

  const protectedRoles = [
    "student",
    "parent",
    "school",
    "admin",
  ] as const;

  const requiredRole = protectedRoles.find(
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
    if (
      roleError ||
      !roles ||
      roles.length !== 1 ||
      roles[0].role !== requiredRole
    ) {
      return redirectTo("/access-denied");
    }
  }

  response.headers.set(
    "Cache-Control",
    "no-store"
  );

  return response;
}
