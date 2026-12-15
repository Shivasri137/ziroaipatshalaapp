
export const APP_ROLES = [
  "student",
  "parent",
  "school",
  "admin",
] as const;

export type AppRole =
  (typeof APP_ROLES)[number];

export function isAppRole(
  value: unknown
): value is AppRole {
  return APP_ROLES.some(
    (role) => role === value
  );
}

export function resolveSingleRole(
  rows: unknown
): AppRole | null {
  if (
    !Array.isArray(rows) ||
    rows.length !== 1
  ) {
    return null;
  }

  const row = rows[0];

  if (
    typeof row !== "object" ||
    row === null ||
    !Object.prototype.hasOwnProperty.call(
      row,
      "role"
    )
  ) {
    return null;
  }

  return isAppRole(row.role)
    ? row.role
    : null;
}

export function isRoleAllowed(
  rows: unknown,
  allowedRoles: readonly AppRole[]
): boolean {
  const role = resolveSingleRole(rows);

  return (
    role !== null &&
    allowedRoles.includes(role)
  );
}
