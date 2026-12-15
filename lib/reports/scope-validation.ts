import {
  isValidUuid,
} from "../api/validation";

export function validateScopeIds(
  value: unknown
): string[] {
  if (!Array.isArray(value)) {
    throw new Error(
      "Invalid report scope"
    );
  }

  const ids = new Set<string>();

  for (const id of value) {
    if (!isValidUuid(id)) {
      throw new Error(
        "Invalid report scope identifier"
      );
    }

    ids.add(id.toLowerCase());
  }

  return Array.from(ids);
}

export function assertRecordsInScope(
  records: unknown,
  field: "student_id" | "batch_id",
  allowedIds: readonly string[]
): void {
  if (!Array.isArray(records)) {
    throw new Error(
      "Invalid report records"
    );
  }

  const allowed = new Set(
    validateScopeIds(allowedIds)
  );

  for (const record of records) {
    if (
      typeof record !== "object" ||
      record === null ||
      Array.isArray(record) ||
      !Object.prototype.hasOwnProperty.call(
        record,
        field
      )
    ) {
      throw new Error(
        "Invalid report record"
      );
    }

    const id = record[field];

    if (
      !isValidUuid(id) ||
      !allowed.has(id.toLowerCase())
    ) {
      throw new Error(
        "Report record outside authorized scope"
      );
    }
  }
}