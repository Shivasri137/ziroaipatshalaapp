import { test } from "node:test";
import assert from "node:assert/strict";

import {
  API_SECURITY_HEADERS,
  createApiHeaders,
} from "../lib/api/headers";

import {
  ApiInputError,
  validateQueryParameters,
  getOptionalUuid,
  isValidUuid,
} from "../lib/api/validation";

import {
  getReportParameters,
} from "../lib/api/report-parameters";

import {
  ReportInputError,
} from "../lib/reports/date-range";

const VALID_UUID =
  "123e4567-e89b-12d3-a456-426614174000";

function request(query = ""): Request {
  return new Request(
    `http://localhost:3000/api/test${query}`
  );
}

// SECURITY HEADERS

test("API responses prevent caching", () => {
  const headers = createApiHeaders();

  assert.match(
    headers.get("Cache-Control") ?? "",
    /no-store/
  );
});

test("API responses prevent MIME sniffing", () => {
  assert.equal(
    createApiHeaders().get(
      "X-Content-Type-Options"
    ),
    "nosniff"
  );
});

test("API responses restrict cross-origin resources", () => {
  assert.equal(
    createApiHeaders().get(
      "Cross-Origin-Resource-Policy"
    ),
    "same-origin"
  );
});

test("API responses restrict referrer information", () => {
  assert.equal(
    createApiHeaders().get("Referrer-Policy"),
    "no-referrer"
  );
});

test("Mandatory security headers cannot be overridden", () => {
  const headers = createApiHeaders({
    "Cache-Control": "public, max-age=3600",
    "X-Content-Type-Options": "invalid",
  });

  assert.equal(
    headers.get("Cache-Control"),
    API_SECURITY_HEADERS["Cache-Control"]
  );

  assert.equal(
    headers.get("X-Content-Type-Options"),
    "nosniff"
  );
});

test("CSV response headers remain available", () => {
  const headers = createApiHeaders({
    "Content-Type": "text/csv; charset=utf-8",
    "Content-Disposition":
      'attachment; filename="report.csv"',
  });

  assert.equal(
    headers.get("Content-Type"),
    "text/csv; charset=utf-8"
  );

  assert.equal(
    headers.get("Content-Disposition"),
    'attachment; filename="report.csv"'
  );
});

// QUERY PARAMETER VALIDATION

test("Accept requests without query parameters", () => {
  assert.equal(
    validateQueryParameters(request()).size,
    0
  );
});

test("Accept supported query parameters", () => {
  const params = validateQueryParameters(
    request("?school=" + VALID_UUID),
    ["school"]
  );

  assert.equal(
    params.get("school"),
    VALID_UUID
  );
});

test("Reject unsupported query parameters", () => {
  assert.throws(
    () => validateQueryParameters(
      request("?unexpected=true")
    ),
    ApiInputError
  );
});

test("Reject duplicate query parameters", () => {
  assert.throws(
    () => validateQueryParameters(
      request("?school=a&school=b"),
      ["school"]
    ),
    ApiInputError
  );
});

test("Reject encoded duplicate parameter names", () => {
  assert.throws(
    () => validateQueryParameters(
      request("?school=a&%73chool=b"),
      ["school"]
    ),
    ApiInputError
  );
});

test("Reject empty parameter values", () => {
  assert.throws(
    () => validateQueryParameters(
      request("?school="),
      ["school"]
    ),
    ApiInputError
  );
});

test("Reject oversized parameter values", () => {
  assert.throws(
    () => validateQueryParameters(
      request("?school=" + "a".repeat(257)),
      ["school"]
    ),
    ApiInputError
  );
});

test("Reject oversized query strings", () => {
  assert.throws(
    () => validateQueryParameters(
      request("?school=" + "a".repeat(3000)),
      ["school"]
    ),
    ApiInputError
  );
});

test("Reject excessive query parameter count", () => {
  const keys = Array.from(
    { length: 11 },
    (_, index) => `p${index}`
  );

  const query = keys
    .map((key) => `${key}=value`)
    .join("&");

  assert.throws(
    () => validateQueryParameters(
      request("?" + query),
      keys
    ),
    ApiInputError
  );
});

test("Reject null control characters", () => {
  assert.throws(
    () => validateQueryParameters(
      request("?school=%00"),
      ["school"]
    ),
    ApiInputError
  );
});

test("Reject encoded newline characters", () => {
  assert.throws(
    () => validateQueryParameters(
      request("?school=%0A"),
      ["school"]
    ),
    ApiInputError
  );
});

test("Reject unexpected parameter casing", () => {
  assert.throws(
    () => validateQueryParameters(
      request("?School=value"),
      ["school"]
    ),
    ApiInputError
  );
});

// UUID VALIDATION

test("Accept valid UUID", () => {
  assert.equal(
    isValidUuid(VALID_UUID),
    true
  );
});

test("Reject malformed UUID", () => {
  assert.equal(
    isValidUuid("invalid-school-id"),
    false
  );
});

test("Reject non-string UUID values", () => {
  assert.equal(isValidUuid(null), false);
  assert.equal(isValidUuid(123), false);
  assert.equal(isValidUuid({}), false);
});

test("Reject UUID containing extra characters", () => {
  assert.equal(
    isValidUuid(VALID_UUID + "\n"),
    false
  );
});

test("Normalize uppercase UUID values", () => {
  const params = new URLSearchParams({
    school: VALID_UUID.toUpperCase(),
  });

  assert.equal(
    getOptionalUuid(params, "school"),
    VALID_UUID
  );
});

test("Missing optional UUID remains undefined", () => {
  assert.equal(
    getOptionalUuid(
      new URLSearchParams(),
      "school"
    ),
    undefined
  );
});

test("Reject invalid optional UUID", () => {
  assert.throws(
    () => getOptionalUuid(
      new URLSearchParams({
        school: "invalid",
      }),
      "school"
    ),
    ApiInputError
  );
});

// REPORT VALIDATION

test("Accept default report parameters", () => {
  const result = getReportParameters(
    request(),
    "parent"
  );

  assert.match(
    result.from,
    /^\d{4}-\d{2}-\d{2}$/
  );

  assert.match(
    result.to,
    /^\d{4}-\d{2}-\d{2}$/
  );
});

test("Accept valid school report selection", () => {
  const result = getReportParameters(
    request("?school=" + VALID_UUID),
    "school"
  );

  assert.equal(result.school, VALID_UUID);
});

test("Reject school selection for parent reports", () => {
  assert.throws(
    () => getReportParameters(
      request("?school=" + VALID_UUID),
      "parent"
    ),
    ApiInputError
  );
});

test("Reject school selection for admin reports", () => {
  assert.throws(
    () => getReportParameters(
      request("?school=" + VALID_UUID),
      "admin"
    ),
    ApiInputError
  );
});

test("Reject invalid report dates", () => {
  assert.throws(
    () => getReportParameters(
      request("?from=invalid-date"),
      "parent"
    ),
    ReportInputError
  );
});

test("Reject impossible calendar dates", () => {
  assert.throws(
    () => getReportParameters(
      request("?from=2024-02-30&to=2024-03-01"),
      "parent"
    ),
    ReportInputError
  );
});

test("Reject reversed report date range", () => {
  assert.throws(
    () => getReportParameters(
      request("?from=2024-02-01&to=2024-01-01"),
      "parent"
    ),
    ReportInputError
  );
});

test("Reject future report dates", () => {
  const future = new Date();

  future.setUTCDate(
    future.getUTCDate() + 1
  );

  const date = future
    .toISOString()
    .slice(0, 10);

  assert.throws(
    () => getReportParameters(
      request(`?from=${date}&to=${date}`),
      "parent"
    ),
    ReportInputError
  );
});

test("Reject report ranges exceeding 90 days", () => {
  assert.throws(
    () => getReportParameters(
      request("?from=2024-01-01&to=2024-03-31"),
      "parent"
    ),
    ReportInputError
  );
});

test("Accept exact 90-day report range", () => {
  const result = getReportParameters(
    request("?from=2024-01-01&to=2024-03-30"),
    "parent"
  );

  assert.equal(result.from, "2024-01-01");
  assert.equal(result.to, "2024-03-30");
});