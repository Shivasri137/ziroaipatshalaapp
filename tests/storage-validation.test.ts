import { test } from "node:test";
import assert from "node:assert/strict";

import {
  validateFile,
  validateFileSignature,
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