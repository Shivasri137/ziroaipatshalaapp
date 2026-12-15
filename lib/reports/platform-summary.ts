import type { PlatformSummary } from "./types";

function validateCount(value: unknown): number {
  if (
    typeof value !== "number" ||
    !Number.isSafeInteger(value) ||
    value < 0
  ) {
    throw new Error("Invalid platform report count");
  }

  return value;
}

export function createPlatformSummary(
  totalSchools: unknown,
  activeSchools: unknown,
  inactiveSchools: unknown,
  auditEvents: unknown
): PlatformSummary {
  const total = validateCount(totalSchools);
  const active = validateCount(activeSchools);
  const inactive = validateCount(inactiveSchools);
  const audit = validateCount(auditEvents);

  if (total !== active + inactive) {
    throw new Error("Inconsistent platform report counts");
  }

  return {
    totalSchools: total,
    activeSchools: active,
    inactiveSchools: inactive,
    auditEvents: audit,
  };
}