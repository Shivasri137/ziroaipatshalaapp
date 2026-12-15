
import "server-only";

import { redirect } from "next/navigation";

import {
  createClient,
} from "../supabase/server";

import {
  APP_ROLES,
  resolveSingleRole,
  type AppRole,
} from "./role-validation";

import {
  hasPermission,
  type Permission,
} from "./permissions";

export class AuthorizationError
  extends Error {
  constructor(
    public readonly status: 401 | 403
  ) {
    super(
      status === 401
        ? "Authentication required"
        : "Access denied"
    );

    this.name = "AuthorizationError";
  }
}

export async function requireUser() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw new AuthorizationError(401);
  }

  return { user, supabase };
}

export async function requireRole(
  allowedRoles: readonly AppRole[]
) {
  const {
    user,
    supabase,
  } = await requireUser();

  const { data, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id);

  if (error) {
    throw new AuthorizationError(403);
  }

  const role = resolveSingleRole(data);

  if (
    role === null ||
    !allowedRoles.includes(role)
  ) {
    throw new AuthorizationError(403);
  }

  return {
    user,
    role,
    supabase,
  };
}

export async function requirePermission(
  permission: Permission
) {
  const context = await requireRole(
    APP_ROLES
  );

  if (
    !hasPermission(
      context.role,
      permission
    )
  ) {
    throw new AuthorizationError(403);
  }

  return context;
}

export async function requirePageRole(
  allowedRoles: readonly AppRole[]
) {
  try {
    return await requireRole(
      allowedRoles
    );
  } catch (error) {
    if (
      error instanceof AuthorizationError
    ) {
      redirect(
        error.status === 401
          ? "/login"
          : "/access-denied"
      );
    }

    throw error;
  }
}
