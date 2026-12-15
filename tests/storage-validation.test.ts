import { test } from "node:test";
import assert from "node:assert/strict";

import {
  validateFile,
  validateFileSignature,
  validateFileContent,
  isSafeFileName,
  isAllowedMimeType,
} from "../lib/storage/validation";

test("Accept valid PDF metadata", () => {
  const result = validateFile({
    name: "document.pdf",
    type: "application/pdf",
    size: 1024,
  });

  assert.equal(result.valid, true);
});

test("Accept valid PNG metadata", () => {
  assert.equal(
    validateFile({
      name: "picture.png",
      type: "image/png",
      size: 2048,
    }).valid,
    true
  );
});

test("Reject executable files", () => {
  assert.equal(
    validateFile({
      name: "malicious.exe",
      type: "application/octet-stream",
      size: 1024,
    }).valid,
    false
  );
});

test("Reject files exceeding 5 MB", () => {
  assert.equal(
    validateFile({
      name: "large.pdf",
      type: "application/pdf",
      size: 5242881,
    }).valid,
    false
  );
});

test("Accept exact size limit", () => {
  assert.equal(
    validateFile({
      name: "document.pdf",
      type: "application/pdf",
      size: 5242880,
    }).valid,
    true
  );
});

test("Reject empty files", () => {
  assert.equal(
    validateFile({
      name: "empty.pdf",
      type: "application/pdf",
      size: 0,
    }).valid,
    false
  );
});

test("Reject mismatched MIME type", () => {
  assert.equal(
    validateFile({
      name: "image.png",
      type: "application/pdf",
      size: 100,
    }).valid,
    false
  );
});

test("Reject directory traversal", () => {
  assert.equal(
    validateFile({
      name: "../document.pdf",
      type: "application/pdf",
      size: 100,
    }).valid,
    false
  );
});

test("Reject double extensions", () => {
  assert.equal(
    validateFile({
      name: "document.exe.pdf",
      type: "application/pdf",
      size: 100,
    }).valid,
    false
  );
});

test("Reject SVG files", () => {
  assert.equal(
    validateFile({
      name: "image.svg",
      type: "image/svg+xml",
      size: 100,
    }).valid,
    false
  );
});

test("Reject non-finite sizes", () => {
  assert.equal(
    validateFile({
      name: "document.pdf",
      type: "application/pdf",
      size: Infinity,
    }).valid,
    false
  );
});

test("Accept PDF signature", () => {
  const bytes = new Uint8Array([
    0x25, 0x50, 0x44, 0x46, 0x2d,
  ]);

  assert.equal(
    validateFileSignature(bytes, "application/pdf"),
    true
  );
});

test("Reject invalid PNG signature", () => {
  const bytes = new Uint8Array([
    0x00, 0x00, 0x00, 0x00,
  ]);

  assert.equal(
    validateFileSignature(bytes, "image/png"),
    false
  );
});

test("Accept JPEG signature", () => {
  const bytes = new Uint8Array([
    0xff, 0xd8, 0xff,
  ]);

  assert.equal(
    validateFileSignature(bytes, "image/jpeg"),
    true
  );
});
// M2.12.06 — Extended storage security tests

const validPdfMetadata = {
  name: "document.pdf",
  type: "application/pdf",
  size: 5,
};

const validPdfBytes = new Uint8Array([
  0x25, 0x50, 0x44, 0x46, 0x2d,
]);

// Runtime metadata validation

test("Reject null file metadata", () => {
  assert.equal(validateFile(null).valid, false);
});

test("Reject undefined file metadata", () => {
  assert.equal(validateFile(undefined).valid, false);
});

test("Reject string file metadata", () => {
  assert.equal(validateFile("document.pdf").valid, false);
});

test("Reject array file metadata", () => {
  assert.equal(validateFile([]).valid, false);
});

test("Reject missing file metadata fields", () => {
  assert.equal(validateFile({}).valid, false);
});

test("Reject non-string filename", () => {
  assert.equal(
    validateFile({
      ...validPdfMetadata,
      name: 123,
    }).valid,
    false
  );
});

test("Reject non-string MIME type", () => {
  assert.equal(
    validateFile({
      ...validPdfMetadata,
      type: 123,
    }).valid,
    false
  );
});

test("Reject string file size", () => {
  assert.equal(
    validateFile({
      ...validPdfMetadata,
      size: "1024",
    }).valid,
    false
  );
});

test("Reject negative file size", () => {
  assert.equal(
    validateFile({
      ...validPdfMetadata,
      size: -1,
    }).valid,
    false
  );
});

test("Reject fractional file size", () => {
  assert.equal(
    validateFile({
      ...validPdfMetadata,
      size: 1.5,
    }).valid,
    false
  );
});

test("Reject NaN file size", () => {
  assert.equal(
    validateFile({
      ...validPdfMetadata,
      size: NaN,
    }).valid,
    false
  );
});

// Filename security

test("Accept uppercase supported extension", () => {
  assert.equal(
    validateFile({
      ...validPdfMetadata,
      name: "DOCUMENT.PDF",
    }).valid,
    true
  );
});

test("Reject Windows reserved filenames", () => {
  const names = [
    "CON.pdf",
    "PRN.pdf",
    "AUX.pdf",
    "NUL.pdf",
    "COM1.pdf",
    "LPT1.pdf",
  ];

  for (const name of names) {
    assert.equal(isSafeFileName(name), false);
  }
});

test("Reject lowercase reserved filename", () => {
  assert.equal(isSafeFileName("con.pdf"), false);
});

test("Reject Windows directory traversal", () => {
  assert.equal(
    isSafeFileName("..\\document.pdf"),
    false
  );
});

test("Reject absolute file paths", () => {
  assert.equal(
    isSafeFileName("/documents/document.pdf"),
    false
  );
});

test("Reject null character in filename", () => {
  assert.equal(
    isSafeFileName("document\u0000.pdf"),
    false
  );
});

test("Reject newline in filename", () => {
  assert.equal(
    isSafeFileName("document\n.pdf"),
    false
  );
});

test("Reject leading and trailing spaces", () => {
  assert.equal(isSafeFileName(" document.pdf"), false);
  assert.equal(isSafeFileName("document.pdf "), false);
});

test("Accept exact filename length limit", () => {
  const name = "a".repeat(146) + ".pdf";
  assert.equal(isSafeFileName(name), true);
});

test("Reject filename exceeding length limit", () => {
  const name = "a".repeat(147) + ".pdf";
  assert.equal(isSafeFileName(name), false);
});

test("Reject encoded path traversal filename", () => {
  assert.equal(
    isSafeFileName("%2e%2e%2fdocument.pdf"),
    false
  );
});

// MIME type security

test("Accept all supported MIME types", () => {
  assert.equal(
    isAllowedMimeType("application/pdf"),
    true
  );

  assert.equal(
    isAllowedMimeType("image/jpeg"),
    true
  );

  assert.equal(
    isAllowedMimeType("image/png"),
    true
  );
});

test("Reject unsupported MIME types", () => {
  assert.equal(isAllowedMimeType("text/html"), false);
  assert.equal(isAllowedMimeType("image/svg+xml"), false);
  assert.equal(isAllowedMimeType(null), false);
});

test("Reject prototype property as MIME type", () => {
  assert.equal(isAllowedMimeType("__proto__"), false);
  assert.equal(isAllowedMimeType("constructor"), false);
});

// Signature validation

test("Reject invalid signature input type", () => {
  assert.equal(
    validateFileSignature(
      "invalid",
      "application/pdf"
    ),
    false
  );
});

test("Reject unsupported signature MIME type", () => {
  assert.equal(
    validateFileSignature(
      validPdfBytes,
      "text/html"
    ),
    false
  );
});

test("Reject empty signature bytes", () => {
  assert.equal(
    validateFileSignature(
      new Uint8Array(0),
      "application/pdf"
    ),
    false
  );
});

test("Reject truncated PDF signature", () => {
  assert.equal(
    validateFileSignature(
      new Uint8Array([0x25, 0x50]),
      "application/pdf"
    ),
    false
  );
});

test("Accept matching PNG signature", () => {
  const bytes = new Uint8Array([
    0x89, 0x50, 0x4e, 0x47,
    0x0d, 0x0a, 0x1a, 0x0a,
  ]);

  assert.equal(
    validateFileSignature(bytes, "image/png"),
    true
  );
});

test("Reject mismatched file signature", () => {
  assert.equal(
    validateFileSignature(
      validPdfBytes,
      "image/jpeg"
    ),
    false
  );
});

test("Reject oversized signature content", () => {
  const bytes = new Uint8Array(5242881);
  bytes.set(validPdfBytes);

  assert.equal(
    validateFileSignature(
      bytes,
      "application/pdf"
    ),
    false
  );
});

// Combined metadata and content validation

test("Accept matching PDF metadata and signature bytes", () => {
  assert.equal(
    validateFileContent(
      validPdfMetadata,
      validPdfBytes
    ).valid,
    true
  );
});

test("Reject declared size larger than actual size", () => {
  assert.equal(
    validateFileContent(
      {
        ...validPdfMetadata,
        size: 100,
      },
      validPdfBytes
    ).valid,
    false
  );
});

test("Reject declared size smaller than actual size", () => {
  assert.equal(
    validateFileContent(
      {
        ...validPdfMetadata,
        size: 1,
      },
      validPdfBytes
    ).valid,
    false
  );
});

test("Reject invalid content object", () => {
  assert.equal(
    validateFileContent(
      validPdfMetadata,
      {}
    ).valid,
    false
  );
});

test("Reject empty file content", () => {
  assert.equal(
    validateFileContent(
      validPdfMetadata,
      new Uint8Array(0)
    ).valid,
    false
  );
});

test("Reject invalid metadata with matching signature", () => {
  assert.equal(
    validateFileContent(
      {
        ...validPdfMetadata,
        name: "../document.pdf",
      },
      validPdfBytes
    ).valid,
    false
  );
});

test("Reject matching size with invalid signature", () => {
  assert.equal(
    validateFileContent(
      validPdfMetadata,
      new Uint8Array([0, 0, 0, 0, 0])
    ).valid,
    false
  );
});

test("Reject oversized actual file content", () => {
  assert.equal(
    validateFileContent(
      validPdfMetadata,
      new Uint8Array(5242881)
    ).valid,
    false
  );
});