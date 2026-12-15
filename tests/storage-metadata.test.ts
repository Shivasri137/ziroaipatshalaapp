import { test } from "node:test";
import assert from "node:assert/strict";

import {
  sanitizePlatformFile,
  sanitizePlatformFiles,
  MAX_STORAGE_RESULTS,
  STORAGE_METADATA_COLUMNS,
} from "../lib/storage/metadata";

const validFile = {
  id: "12345678-1234-4234-8234-123456789abc",
  scope: "personal",
  mime_type: "application/pdf",
  size_bytes: 1024,
  created_at: "2026-12-15T05:00:00Z",
};

// Valid metadata

test("Accept valid personal file metadata", () => {
  assert.deepEqual(
    sanitizePlatformFile(validFile),
    validFile
  );
});

test("Accept valid school file metadata", () => {
  const file = {
    ...validFile,
    scope: "school",
  };

  assert.deepEqual(
    sanitizePlatformFile(file),
    file
  );
});

test("Accept supported image MIME types", () => {
  for (const mimeType of [
    "image/png",
    "image/jpeg",
  ]) {
    assert.equal(
      sanitizePlatformFile({
        ...validFile,
        mime_type: mimeType,
      }).mime_type,
      mimeType
    );
  }
});

test("Accept maximum permitted file size", () => {
  assert.equal(
    sanitizePlatformFile({
      ...validFile,
      size_bytes: 5242880,
    }).size_bytes,
    5242880
  );
});

test("Accept timestamp with timezone offset", () => {
  const timestamp =
    "2026-12-15T10:30:00+05:30";

  assert.equal(
    sanitizePlatformFile({
      ...validFile,
      created_at: timestamp,
    }).created_at,
    timestamp
  );
});

test("Accept timestamp with microseconds", () => {
  const timestamp =
    "2026-12-15T05:00:00.123456+00:00";

  assert.equal(
    sanitizePlatformFile({
      ...validFile,
      created_at: timestamp,
    }).created_at,
    timestamp
  );
});

// Invalid metadata

test("Reject null metadata", () => {
  assert.throws(
    () => sanitizePlatformFile(null),
    /Invalid storage metadata/
  );
});

test("Reject array metadata", () => {
  assert.throws(
    () => sanitizePlatformFile([]),
    /Invalid storage metadata/
  );
});

test("Reject primitive metadata", () => {
  assert.throws(
    () => sanitizePlatformFile("invalid"),
    /Invalid storage metadata/
  );
});

test("Reject missing metadata fields", () => {
  assert.throws(
    () => sanitizePlatformFile({}),
    /Invalid storage metadata/
  );
});

test("Reject inherited metadata properties", () => {
  const inherited = Object.create(validFile);

  assert.throws(
    () => sanitizePlatformFile(inherited),
    /Invalid storage metadata/
  );
});

test("Reject malformed file UUID", () => {
  assert.throws(
    () => sanitizePlatformFile({
      ...validFile,
      id: "invalid-id",
    }),
    /Invalid storage metadata/
  );
});

test("Reject invalid storage scope", () => {
  assert.throws(
    () => sanitizePlatformFile({
      ...validFile,
      scope: "public",
    }),
    /Invalid storage metadata/
  );
});

test("Reject unsupported metadata MIME type", () => {
  assert.throws(
    () => sanitizePlatformFile({
      ...validFile,
      mime_type: "text/html",
    }),
    /Invalid storage metadata/
  );
});

test("Reject zero file size", () => {
  assert.throws(
    () => sanitizePlatformFile({
      ...validFile,
      size_bytes: 0,
    }),
    /Invalid storage metadata/
  );
});

test("Reject negative file size", () => {
  assert.throws(
    () => sanitizePlatformFile({
      ...validFile,
      size_bytes: -100,
    }),
    /Invalid storage metadata/
  );
});

test("Reject oversized file metadata", () => {
  assert.throws(
    () => sanitizePlatformFile({
      ...validFile,
      size_bytes: 5242881,
    }),
    /Invalid storage metadata/
  );
});

test("Reject fractional file size", () => {
  assert.throws(
    () => sanitizePlatformFile({
      ...validFile,
      size_bytes: 1.5,
    }),
    /Invalid storage metadata/
  );
});

test("Reject string file size", () => {
  assert.throws(
    () => sanitizePlatformFile({
      ...validFile,
      size_bytes: "1024",
    }),
    /Invalid storage metadata/
  );
});

test("Reject invalid timestamp", () => {
  assert.throws(
    () => sanitizePlatformFile({
      ...validFile,
      created_at: "invalid-date",
    }),
    /Invalid storage metadata/
  );
});

test("Reject timestamp without timezone", () => {
  assert.throws(
    () => sanitizePlatformFile({
      ...validFile,
      created_at: "2026-12-15T05:00:00",
    }),
    /Invalid storage metadata/
  );
});

// Sensitive metadata exposure

test("Remove sensitive database fields", () => {
  const result = sanitizePlatformFile({
    ...validFile,
    owner_id: "private-owner",
    school_id: "private-school",
    object_path: "private/document.pdf",
    bucket_id: "platform-private",
    status: "available",
    internal_notes: "private information",
  });

  assert.deepEqual(result, validFile);
});

test("Return exactly five approved metadata fields", () => {
  const result = sanitizePlatformFile(validFile);

  assert.deepEqual(
    Object.keys(result).sort(),
    [
      "id",
      "scope",
      "mime_type",
      "size_bytes",
      "created_at",
    ].sort()
  );
});

test("Database projection contains only approved fields", () => {
  assert.deepEqual(
    STORAGE_METADATA_COLUMNS
      .split(",")
      .map((column) => column.trim())
      .sort(),
    [
      "id",
      "scope",
      "mime_type",
      "size_bytes",
      "created_at",
    ].sort()
  );
});

// Collection security

test("Accept empty metadata collection", () => {
  assert.deepEqual(
    sanitizePlatformFiles([]),
    []
  );
});

test("Accept valid metadata collection", () => {
  assert.deepEqual(
    sanitizePlatformFiles([validFile]),
    [validFile]
  );
});

test("Reject null metadata collection", () => {
  assert.throws(
    () => sanitizePlatformFiles(null),
    /Invalid storage metadata/
  );
});

test("Reject duplicate file identifiers", () => {
  assert.throws(
    () => sanitizePlatformFiles([
      validFile,
      validFile,
    ]),
    /Invalid storage metadata/
  );
});

test("Reject case-insensitive duplicate identifiers", () => {
  assert.throws(
    () => sanitizePlatformFiles([
      validFile,
      {
        ...validFile,
        id: validFile.id.toUpperCase(),
      },
    ]),
    /Invalid storage metadata/
  );
});

test("Reject collection containing invalid metadata", () => {
  assert.throws(
    () => sanitizePlatformFiles([
      validFile,
      { id: "invalid" },
    ]),
    /Invalid storage metadata/
  );
});

test("Accept exact metadata collection limit", () => {
  const files = Array.from(
    { length: MAX_STORAGE_RESULTS },
    (_, index) => ({
      ...validFile,
      id:
        "12345678-1234-4234-8234-" +
        index.toString(16).padStart(12, "0"),
    })
  );

  assert.equal(
    sanitizePlatformFiles(files).length,
    100
  );
});

test("Reject oversized metadata collection", () => {
  const files = Array.from(
    { length: MAX_STORAGE_RESULTS + 1 },
    (_, index) => ({
      ...validFile,
      id:
        "12345678-1234-4234-8234-" +
        index.toString(16).padStart(12, "0"),
    })
  );

  assert.throws(
    () => sanitizePlatformFiles(files),
    /Invalid storage metadata/
  );
});
