export const STORAGE_BUCKET = "platform-private";

export const MAX_FILE_SIZE = 5 * 1024 * 1024;

export const ALLOWED_MIME_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
] as const;

export type AllowedMimeType =
  (typeof ALLOWED_MIME_TYPES)[number];

export type FileScope =
  | "personal"
  | "school";

export interface PlatformFile {
  id: string;
  scope: FileScope;
  mime_type: AllowedMimeType;
  size_bytes: number;
  created_at: string;
}

export interface FileValidationInput {
  name: string;
  type: string;
  size: number;
}

export type FileValidationResult =
  | {
      valid: true;
      mimeType: AllowedMimeType;
    }
  | {
      valid: false;
      error: string;
    };

export const STORAGE_FEATURES = Object.freeze({
  metadataRead: true,
  upload: false,
  download: false,
  signedUrls: false,
  delete: false,
});