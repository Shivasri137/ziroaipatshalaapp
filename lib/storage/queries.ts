import "server-only";

import { requireStorageUser } from "./authorization";

import type { PlatformFile } from "./types";

import {
  MAX_STORAGE_RESULTS,
  STORAGE_METADATA_COLUMNS,
  sanitizePlatformFiles,
} from "./metadata";

export async function listAuthorizedFiles(): Promise<
  PlatformFile[]
> {
  const {
    supabase,
    user,
    role,
  } = await requireStorageUser();

  const { data, error } = await supabase
    .from("platform_files")
    .select(STORAGE_METADATA_COLUMNS)
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .limit(MAX_STORAGE_RESULTS);

  if (error) {
    throw new Error(
      "Unable to retrieve file metadata"
    );
  }

  const files = sanitizePlatformFiles(data);

  // Recheck the authenticated account and role
  // before returning private metadata.
  const current = await requireStorageUser();

  if (
    current.user.id !== user.id ||
    current.role !== role
  ) {
    throw new Error(
      "Storage authorization changed"
    );
  }

  return files;
}