import "server-only";

import { requireRole } from "../auth/guards";

export async function requireStorageUser() {
  return requireRole([
    "student",
    "parent",
    "school",
    "admin",
  ]);
}