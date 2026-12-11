
import "server-only";
import { createClient } from "../supabase/server";

export type AppRole =
  | "student"
  | "parent"
  | "school"
  | "admin";

const validRoles: AppRole[] = [
  "student",
  "parent",
  "school",
  "admin",
];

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

export async function getUserRoles(): Promise<AppRole[]> {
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

  if (error || !data) {
    return [];
  }

  return data
    .map((item) => item.role as AppRole)
    .filter((role) => validRoles.includes(role));
}

export async function hasRole(
  role: AppRole
): Promise<boolean> {
  const roles = await getUserRoles();

  return roles.includes(role);
}

export function getRoleDashboard(
  role: AppRole
): string {
  const dashboards: Record<AppRole, string> = {
    student: "/student",
    parent: "/parent",
    school: "/school",
    admin: "/admin",
  };

  return dashboards[role];
}
