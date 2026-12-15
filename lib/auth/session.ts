
import "server-only";

import {
  createClient,
} from "../supabase/server";

import {
  resolveSingleRole,
  type AppRole,
} from "./role-validation";

export type {
  AppRole,
} from "./role-validation";

export async function getSessionUser() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  return user;
}

export async function getUserRoles():
  Promise<AppRole[]> {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return [];
  }

  const { data, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id);

  if (error) {
    return [];
  }

  const role = resolveSingleRole(data);

  return role === null ? [] : [role];
}

export async function hasRole(
  role: AppRole
): Promise<boolean> {
  const roles = await getUserRoles();

  return (
    roles.length === 1 &&
    roles[0] === role
  );
}

export function getRoleDashboard(
  role: AppRole
): string {
  const dashboards: Record<
    AppRole,
    string
  > = {
    student: "/student",
    parent: "/parent",
    school: "/school",
    admin: "/admin",
  };

  return dashboards[role];
}
