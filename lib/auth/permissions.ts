
import {
  isAppRole,
  type AppRole,
} from "./role-validation";

export type Permission =
  | "profile:read"
  | "student:read-own"
  | "student:read-linked"
  | "student:read-school"
  | "attendance:read-own"
  | "attendance:read-linked"
  | "attendance:read-school"
  | "school:read"
  | "batch:read"
  | "platform:read"
  | "audit:read";

const rolePermissions: Record<
  AppRole,
  readonly Permission[]
> = {
  student: [
    "profile:read",
    "student:read-own",
    "attendance:read-own",
    "school:read",
    "batch:read",
  ],

  parent: [
    "profile:read",
    "student:read-linked",
    "attendance:read-linked",
  ],

  school: [
    "profile:read",
    "student:read-school",
    "attendance:read-school",
    "school:read",
    "batch:read",
  ],

  admin: [
    "profile:read",
    "platform:read",
    "school:read",
    "audit:read",
  ],
};

export function hasPermission(
  role: AppRole,
  permission: Permission
): boolean {
  if (!isAppRole(role)) {
    return false;
  }

  return rolePermissions[role]
    .includes(permission);
}

export function getPermissions(
  role: AppRole
): Permission[] {
  if (!isAppRole(role)) {
    return [];
  }

  return [...rolePermissions[role]];
}
