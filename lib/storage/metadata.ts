import { isValidUuid } from "../api/validation";

import {
  MAX_FILE_SIZE,
  type PlatformFile,
  type FileScope,
} from "./types";

import { isAllowedMimeType } from "./validation";

export const MAX_STORAGE_RESULTS = 100;

export const STORAGE_METADATA_COLUMNS =
  "id, scope, mime_type, size_bytes, created_at";

function isValidScope(
  value: unknown
): value is FileScope {
  return value === "personal" || value === "school";
}

function isValidTimestamp(
  value: unknown
): value is string {
  if (
    typeof value !== "string" ||
    value.length > 64
  ) {
    return false;
  }

  const timestampPattern =
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,6})?(?:Z|[+-]\d{2}:\d{2})$/;

  return (
    timestampPattern.test(value) &&
    Number.isFinite(Date.parse(value))
  );
}

function invalidMetadata(): never {
  throw new Error("Invalid storage metadata");
}

export function sanitizePlatformFile(
  value: unknown
): PlatformFile {
  if (
    typeof value !== "object" ||
    value === null ||
    Array.isArray(value)
  ) {
    return invalidMetadata();
  }

  const row = value as Record<string, unknown>;

  const requiredFields = [
    "id",
    "scope",
    "mime_type",
    "size_bytes",
    "created_at",
  ];

  for (const field of requiredFields) {
    if (
      !Object.prototype.hasOwnProperty.call(
        row,
        field
      )
    ) {
      return invalidMetadata();
    }
  }

  const {
    id,
    scope,
    mime_type,
    size_bytes,
    created_at,
  } = row;

  if (
    !isValidUuid(id) ||
    !isValidScope(scope) ||
    !isAllowedMimeType(mime_type) ||
    typeof size_bytes !== "number" ||
    !Number.isSafeInteger(size_bytes) ||
    size_bytes <= 0 ||
    size_bytes > MAX_FILE_SIZE ||
    !isValidTimestamp(created_at)
  ) {
    return invalidMetadata();
  }

  // Explicit allowlist. Never spread the database row.
  return {
    id,
    scope,
    mime_type,
    size_bytes,
    created_at,
  };
}

export function sanitizePlatformFiles(
  value: unknown
): PlatformFile[] {
  if (
    !Array.isArray(value) ||
    value.length > MAX_STORAGE_RESULTS
  ) {
    return invalidMetadata();
  }

  const files = value.map(sanitizePlatformFile);

  const seenIds = new Set<string>();

  for (const file of files) {
    const normalizedId = file.id.toLowerCase();

    if (seenIds.has(normalizedId)) {
      return invalidMetadata();
    }

    seenIds.add(normalizedId);
  }

  return files;
}