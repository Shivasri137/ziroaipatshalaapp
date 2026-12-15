import { ReportInputError } from "./date-range";

export const REPORT_PAGE_SIZE = 200;
export const MAX_REPORT_ROWS = 20000;

export function validateReportPage(
  page: unknown,
  currentCount: number
): void {
  if (
    !Number.isSafeInteger(currentCount) ||
    currentCount < 0 ||
    currentCount > MAX_REPORT_ROWS
  ) {
    throw new Error("Invalid report record count");
  }

  if (!Array.isArray(page)) {
    throw new Error("Invalid report page");
  }

  if (page.length > REPORT_PAGE_SIZE) {
    throw new Error("Invalid report page size");
  }

  if (currentCount + page.length > MAX_REPORT_ROWS) {
    throw new ReportInputError(
      "Report limit exceeded. Select a shorter date range."
    );
  }
}

export function validateReportCollection(
  currentCount: number,
  incomingCount: number
): void {
  if (
    !Number.isSafeInteger(currentCount) ||
    !Number.isSafeInteger(incomingCount) ||
    currentCount < 0 ||
    incomingCount < 0
  ) {
    throw new Error("Invalid report collection size");
  }

  if (currentCount + incomingCount > MAX_REPORT_ROWS) {
    throw new ReportInputError(
      "Report limit exceeded. Select a shorter date range."
    );
  }
}