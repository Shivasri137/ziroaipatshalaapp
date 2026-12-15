import {
  ALLOWED_MIME_TYPES,
  MAX_FILE_SIZE,
  type AllowedMimeType,
  type FileValidationInput,
  type FileValidationResult,
} from "./types";

const MAX_FILENAME_LENGTH = 150;

const EXTENSIONS: Record<
  AllowedMimeType,
  readonly string[]
> = {
  "application/pdf": ["pdf"],
  "image/jpeg": ["jpg", "jpeg"],
  "image/png": ["png"],
};

const SIGNATURES: Record<
  AllowedMimeType,
  readonly number[]
> = {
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

const RESERVED_FILENAME =
  /^(CON|PRN|AUX|NUL|COM[0-9]|LPT[0-9])$/i;

function invalid(
  error: string
): FileValidationResult {
  return {
    valid: false,
    error,
  };
}

export function isAllowedMimeType(
  value: unknown
): value is AllowedMimeType {
  return (
    typeof value === "string" &&
    ALLOWED_MIME_TYPES.some(
      (mimeType) => mimeType === value
    )
  );
}

export function isSafeFileName(
  value: unknown
): value is string {
  if (
    typeof value !== "string" ||
    value.length === 0 ||
    value.length > MAX_FILENAME_LENGTH
  ) {
    return false;
  }

  if (/[\u0000-\u001f\u007f]/.test(value)) {
    return false;
  }

  if (
    !/^[a-zA-Z0-9_-]+\.[a-zA-Z0-9]+$/.test(
      value
    )
  ) {
    return false;
  }

  const baseName = value.split(".")[0];

  if (RESERVED_FILENAME.test(baseName)) {
    return false;
  }

  return true;
}

export function validateFile(
  file: unknown
): FileValidationResult {
  if (
    typeof file !== "object" ||
    file === null ||
    Array.isArray(file)
  ) {
    return invalid("Invalid file metadata");
  }

  const candidate =
    file as Partial<FileValidationInput>;

  if (!isSafeFileName(candidate.name)) {
    return invalid("Invalid file name");
  }

  if (
    typeof candidate.size !== "number" ||
    !Number.isSafeInteger(candidate.size) ||
    candidate.size <= 0 ||
    candidate.size > MAX_FILE_SIZE
  ) {
    return invalid(
      "File size must be between 1 byte and 5 MB"
    );
  }

  if (!isAllowedMimeType(candidate.type)) {
    return invalid("Unsupported file type");
  }

  const mimeType = candidate.type;

  const extension =
    candidate.name
      .split(".")
      .pop()
      ?.toLowerCase() ?? "";

  if (!EXTENSIONS[mimeType].includes(extension)) {
    return invalid(
      "File extension does not match MIME type"
    );
  }

  return {
    valid: true,
    mimeType,
  };
}

export function validateFileSignature(
  bytes: unknown,
  mimeType: unknown
): boolean {
  if (
    !(bytes instanceof Uint8Array) ||
    !isAllowedMimeType(mimeType)
  ) {
    return false;
  }

  if (
    bytes.byteLength === 0 ||
    bytes.byteLength > MAX_FILE_SIZE
  ) {
    return false;
  }

  const signature = SIGNATURES[mimeType];

  if (bytes.byteLength < signature.length) {
    return false;
  }

  return signature.every(
    (value, index) => bytes[index] === value
  );
}

export function validateFileContent(
  file: unknown,
  bytes: unknown
): FileValidationResult {
  const metadata = validateFile(file);

  if (!metadata.valid) {
    return metadata;
  }

  if (!(bytes instanceof Uint8Array)) {
    return invalid("Invalid file content");
  }

  if (
    bytes.byteLength === 0 ||
    bytes.byteLength > MAX_FILE_SIZE
  ) {
    return invalid("Invalid file content size");
  }

  const candidate =
    file as FileValidationInput;

  if (candidate.size !== bytes.byteLength) {
    return invalid(
      "File content size does not match metadata"
    );
  }

  if (
    !validateFileSignature(
      bytes,
      metadata.mimeType
    )
  ) {
    return invalid(
      "File signature does not match MIME type"
    );
  }

  return metadata;
}