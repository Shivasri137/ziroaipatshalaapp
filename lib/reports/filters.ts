import {
  isValidUuid,
} from "../api/validation";

import {
  getDateRange,
  ReportInputError,
} from "./date-range";

import type {
  ReportRole,
} from "./types";

const ALLOWED_FILTERS = new Set([
  "from",
  "to",
  "school",
]);

const MAX_FILTER_LENGTH = 256;

export interface ReportFilters {
  from: string;
  to: string;
  school?: string;
}

export function validateReportFilters(
  value: unknown,
  role: ReportRole
): ReportFilters {
  if (
    role !== "parent" &&
    role !== "school" &&
    role !== "admin"
  ) {
    throw new ReportInputError(
      "Invalid report role"
    );
  }

  if (
    typeof value !== "object" ||
    value === null ||
    Array.isArray(value)
  ) {
    throw new ReportInputError(
      "Invalid report filters"
    );
  }

  const params =
    value as Record<string, unknown>;

  const validated:
    Record<string, string> =
      Object.create(null);

  for (const [key, input] of Object.entries(params)) {
    if (!ALLOWED_FILTERS.has(key)) {
      throw new ReportInputError(
        "Unsupported report parameter"
      );
    }

    if (Array.isArray(input)) {
      throw new ReportInputError(
        "Duplicate report parameter"
      );
    }

    if (input === undefined) {
      continue;
    }

    if (
      typeof input !== "string" ||
      input.length === 0 ||
      input.length > MAX_FILTER_LENGTH ||
      /[\u0000-\u001f\u007f]/.test(input)
    ) {
      throw new ReportInputError(
        "Invalid report parameter"
      );
    }

    validated[key] = input;
  }

  const school = validated.school;

  if (school !== undefined) {
    if (role !== "school") {
      throw new ReportInputError(
        "School selection is not supported for this role"
      );
    }

    if (!isValidUuid(school)) {
      throw new ReportInputError(
        "Invalid school selection"
      );
    }
  }

  const range = getDateRange(
    validated.from,
    validated.to
  );

  return {
    from: range.from,
    to: range.to,
    school: school?.toLowerCase(),
  };
}