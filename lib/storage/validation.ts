import {
  ALLOWED_MIME_TYPES,
  MAX_FILE_SIZE,
  type AllowedMimeType,
  type FileValidationInput,
  type FileValidationResult,
} from "./types";

const EXTENSIONS: Record<AllowedMimeType, string[]> = {
  "application/pdf": ["pdf"],
  "image/jpeg": ["jpg", "jpeg"],
  "image/png": ["png"],
};

export function validateFile(
  file: FileValidationInput
): FileValidationResult {
  if (
    !file.name ||
    file.name.length > 150 ||
    !/^[a-zA-Z0-9_-]+\.[a-zA-Z0-9]+$/.test(file.name)
  ) {
    return {
      valid: false,
      error: "Invalid file name",
    };
  }

  if (
    !Number.isSafeInteger(file.size) ||
    file.size <= 0 ||
    file.size > MAX_FILE_SIZE
  ) {
    return {
      valid: false,
      error: "File size must be between 1 byte and 5 MB",
    };
  }

  if (
    !ALLOWED_MIME_TYPES.includes(
      file.type as AllowedMimeType
    )
  ) {
    return {
      valid: false,
      error: "Unsupported file type",
    };
  }

  const mimeType = file.type as AllowedMimeType;

  const extension =
    file.name.split(".").pop()?.toLowerCase() ?? "";

  if (!EXTENSIONS[mimeType].includes(extension)) {
    return {
      valid: false,
      error: "File extension does not match MIME type",
    };
  }

  return {
    valid: true,
    mimeType,
  };
}

export function validateFileSignature(
  bytes: Uint8Array,
  mimeType: AllowedMimeType
): boolean {
  const signatures: Record<AllowedMimeType, number[]> = {
    "application/pdf": [
      0x25, 0x50, 0x44, 0x46, 0x2d,
    ],
    "image/jpeg": [
      0xff, 0xd8, 0xff,
    ],
    "image/png": [
      0x89, 0x50, 0x4e, 0x47,
      0x0d, 0x0a, 0x1a, 0x0a,
    ],
  };

  const signature = signatures[mimeType];

  if (!signature || bytes.length < signature.length) {
    return false;
  }

  return signature.every(
    (value, index) => bytes[index] === value
  );
}