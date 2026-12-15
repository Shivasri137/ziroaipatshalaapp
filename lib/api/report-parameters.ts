import {
  ApiInputError,
  validateQueryParameters,
  getOptionalUuid,
} from "./validation";

import {
  getDateRange,
} from "../reports/date-range";

import type {
  ReportRole,
} from "../reports/types";

export function getReportParameters(
  request: Request,
  role: ReportRole
) {
  const params = validateQueryParameters(
    request,
    ["from", "to", "school"]
  );

  const school = getOptionalUuid(
    params,
    "school"
  );

  if (
    school !== undefined &&
    role !== "school"
  ) {
    throw new ApiInputError();
  }

  const range = getDateRange(
    params.get("from") ?? undefined,
    params.get("to") ?? undefined
  );

  return {
    from: range.from,
    to: range.to,
    school,
  };
}