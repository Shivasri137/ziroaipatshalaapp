import "server-only";

import { requireStorageUser } from "./authorization";
import type { PlatformFile } from "./types";

const MAX_RESULTS = 100;

export async function listAuthorizedFiles(): Promise<
  PlatformFile[]
> {
  const { supabase } = await requireStorageUser();

  const { data, error } = await supabase
    .from("platform_files")
    .select(
      "id, scope, mime_type, size_bytes, created_at"
    )
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .limit(MAX_RESULTS);

  if (error) {
    throw new Error("Unable to retrieve file metadata");
  }

  return (data ?? []) as PlatformFile[];
}