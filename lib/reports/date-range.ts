
import type { DateRange } from "./types";

const DAY_MS = 86400000;

export class ReportInputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ReportInputError";
  }
}

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(
    `${value}T00:00:00.000Z`
  );

  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
}

export function getDateRange(
  from?: string,
  to?: string
): DateRange {
  const now = new Date();

  const today = now
    .toISOString()
    .slice(0, 10);

  const defaultStart = new Date(now);

  defaultStart.setUTCDate(
    defaultStart.getUTCDate() - 29
  );

  const start =
    from ??
    defaultStart.toISOString().slice(0, 10);

  const end = to ?? today;

  if (
    !isValidDate(start) ||
    !isValidDate(end)
  ) {
    throw new ReportInputError(
      "Invalid report dates"
    );
  }

  if (start > end) {
    throw new ReportInputError(
      "Start date must precede end date"
    );
  }

  if (end > today) {
    throw new ReportInputError(
      "Future dates are not supported"
    );
  }

  const days =
    (
      new Date(end).getTime() -
      new Date(start).getTime()
    ) / DAY_MS + 1;

  if (days > 90) {
    throw new ReportInputError(
      "Maximum report range is 90 days"
    );
  }

  return {
    from: start,
    to: end,
  };
}

export function getExclusiveEnd(
  value: string
): string {
  const date = new Date(
    `${value}T00:00:00.000Z`
  );

  date.setUTCDate(
    date.getUTCDate() + 1
  );

  return date.toISOString();
}

export function getSingleParam(
  value: string | string[] | undefined
): string | undefined {
  if (Array.isArray(value)) {
    throw new ReportInputError(
      "Duplicate report parameter"
    );
  }

  return value;
}
