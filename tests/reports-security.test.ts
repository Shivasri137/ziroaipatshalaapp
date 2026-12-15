import { test } from "node:test";
import assert from "node:assert/strict";

import {
  summarizeAttendance,
  summarizeDaily,
  validateAttendanceRecords,
} from "../lib/reports/calculations";

import {
  validateReportFilters,
} from "../lib/reports/filters";

import {
  validateScopeIds,
  assertRecordsInScope,
} from "../lib/reports/scope-validation";

import {
  createPlatformSummary,
} from "../lib/reports/platform-summary";

import {
  validateReportPage,
  validateReportCollection,
} from "../lib/reports/pagination";

const ID1 = "11111111-1111-4111-8111-111111111111";
const ID2 = "22222222-2222-4222-8222-222222222222";

const DATE = "2025-01-01";

const records = [
  { attendance_date: DATE, status: "present" },
  { attendance_date: DATE, status: "absent" },
  { attendance_date: DATE, status: "late" },
  { attendance_date: DATE, status: "excused" },
];

// REPORT FILTER TESTS

test("Accept default parent report filters", () => {
  const result = validateReportFilters({}, "parent");
  assert.ok(result.from);
  assert.ok(result.to);
});

test("Accept valid school selection", () => {
  const result = validateReportFilters(
    { school: ID1 },
    "school"
  );

  assert.equal(result.school, ID1);
});

test("Reject school selection for parent", () => {
  assert.throws(() =>
    validateReportFilters({ school: ID1 }, "parent")
  );
});

test("Reject school selection for admin", () => {
  assert.throws(() =>
    validateReportFilters({ school: ID1 }, "admin")
  );
});

test("Reject unsupported report filter", () => {
  assert.throws(() =>
    validateReportFilters({ unknown: "value" }, "parent")
  );
});

test("Reject duplicate report filters", () => {
  assert.throws(() =>
    validateReportFilters(
      { from: [DATE, DATE] },
      "parent"
    )
  );
});

test("Reject malformed school UUID", () => {
  assert.throws(() =>
    validateReportFilters({ school: "invalid" }, "school")
  );
});

test("Reject impossible report date", () => {
  assert.throws(() =>
    validateReportFilters(
      { from: "2025-02-30" },
      "parent"
    )
  );
});

test("Reject reversed report dates", () => {
  assert.throws(() =>
    validateReportFilters(
      {
        from: "2025-01-20",
        to: "2025-01-01",
      },
      "parent"
    )
  );
});

test("Reject empty report filter", () => {
  assert.throws(() =>
    validateReportFilters({ from: "" }, "parent")
  );
});

// SCOPE VALIDATION TESTS

test("Accept valid scope identifiers", () => {
  assert.deepEqual(
    validateScopeIds([ID1, ID2]),
    [ID1, ID2]
  );
});

test("Remove duplicate scope identifiers", () => {
  assert.deepEqual(
    validateScopeIds([ID1, ID1]),
    [ID1]
  );
});

test("Reject invalid scope identifiers", () => {
  assert.throws(() =>
    validateScopeIds(["invalid"])
  );
});

test("Reject malformed scope collection", () => {
  assert.throws(() =>
    validateScopeIds(null)
  );
});

test("Accept authorized student record", () => {
  assert.doesNotThrow(() =>
    assertRecordsInScope(
      [{ student_id: ID1 }],
      "student_id",
      [ID1]
    )
  );
});

test("Reject unauthorized student record", () => {
  assert.throws(() =>
    assertRecordsInScope(
      [{ student_id: ID2 }],
      "student_id",
      [ID1]
    )
  );
});

test("Reject unauthorized batch record", () => {
  assert.throws(() =>
    assertRecordsInScope(
      [{ batch_id: ID2 }],
      "batch_id",
      [ID1]
    )
  );
});

test("Reject missing scope identifier", () => {
  assert.throws(() =>
    assertRecordsInScope(
      [{}],
      "student_id",
      [ID1]
    )
  );
});

test("Reject inherited scope identifier", () => {
  const record = Object.create({
    student_id: ID1,
  });

  assert.throws(() =>
    assertRecordsInScope(
      [record],
      "student_id",
      [ID1]
    )
  );
});

// ATTENDANCE AGGREGATION TESTS

test("Calculate correct attendance totals", () => {
  assert.deepEqual(
    summarizeAttendance(records),
    {
      total: 4,
      present: 1,
      absent: 1,
      late: 1,
      excused: 1,
      percentage: 67,
    }
  );
});

test("Return null percentage for empty attendance", () => {
  assert.equal(
    summarizeAttendance([]).percentage,
    null
  );
});

test("Exclude excused attendance from percentage", () => {
  const result = summarizeAttendance([
    {
      attendance_date: DATE,
      status: "excused",
    },
  ]);

  assert.equal(result.percentage, null);
});

test("Count late attendance as present", () => {
  const result = summarizeAttendance([
    {
      attendance_date: DATE,
      status: "late",
    },
  ]);

  assert.equal(result.percentage, 100);
});

test("Calculate zero percentage for absent attendance", () => {
  const result = summarizeAttendance([
    {
      attendance_date: DATE,
      status: "absent",
    },
  ]);

  assert.equal(result.percentage, 0);
});

test("Reject invalid attendance status", () => {
  assert.throws(() =>
    validateAttendanceRecords([
      {
        attendance_date: DATE,
        status: "unknown",
      },
    ])
  );
});

test("Reject impossible attendance date", () => {
  assert.throws(() =>
    validateAttendanceRecords([
      {
        attendance_date: "2025-02-30",
        status: "present",
      },
    ])
  );
});

test("Reject null attendance collection", () => {
  assert.throws(() =>
    validateAttendanceRecords(null)
  );
});

test("Reject missing attendance status", () => {
  assert.throws(() =>
    validateAttendanceRecords([
      { attendance_date: DATE },
    ])
  );
});

test("Reject oversized attendance collection", () => {
  assert.throws(() =>
    validateAttendanceRecords(
      Array(20001).fill(records[0])
    )
  );
});

test("Sort daily attendance chronologically", () => {
  const result = summarizeDaily([
    {
      attendance_date: "2025-01-02",
      status: "present",
    },
    {
      attendance_date: "2025-01-01",
      status: "absent",
    },
  ]);

  assert.equal(result[0].date, "2025-01-01");
  assert.equal(result[1].date, "2025-01-02");
});

test("Aggregate attendance by day", () => {
  const result = summarizeDaily(records);

  assert.equal(result.length, 1);
  assert.equal(result[0].summary.total, 4);
  assert.equal(result[0].summary.percentage, 67);
});

// ADMIN PLATFORM SUMMARY TESTS

test("Accept consistent platform counts", () => {
  assert.deepEqual(
    createPlatformSummary(10, 7, 3, 25),
    {
      totalSchools: 10,
      activeSchools: 7,
      inactiveSchools: 3,
      auditEvents: 25,
    }
  );
});

test("Accept empty platform counts", () => {
  assert.equal(
    createPlatformSummary(0, 0, 0, 0).totalSchools,
    0
  );
});

test("Reject inconsistent school totals", () => {
  assert.throws(() =>
    createPlatformSummary(10, 8, 3, 25)
  );
});

test("Reject negative platform counts", () => {
  assert.throws(() =>
    createPlatformSummary(-1, 0, 0, 0)
  );
});

test("Reject fractional platform counts", () => {
  assert.throws(() =>
    createPlatformSummary(1.5, 1, 0, 0)
  );
});

test("Reject string platform counts", () => {
  assert.throws(() =>
    createPlatformSummary("10", 7, 3, 25)
  );
});

test("Reject null platform counts", () => {
  assert.throws(() =>
    createPlatformSummary(null, 0, 0, 0)
  );
});

test("Reject unsafe integer platform counts", () => {
  assert.throws(() =>
    createPlatformSummary(
      Number.MAX_SAFE_INTEGER + 1,
      0,
      0,
      0
    )
  );
});

test("Reject infinite audit event count", () => {
  assert.throws(() =>
    createPlatformSummary(10, 7, 3, Infinity)
  );
});

// PAGINATION SECURITY TESTS

test("Accept valid report page", () => {
  assert.doesNotThrow(() =>
    validateReportPage(Array(200).fill({}), 0)
  );
});

test("Accept empty report page", () => {
  assert.doesNotThrow(() =>
    validateReportPage([], 0)
  );
});

test("Reject oversized report page", () => {
  assert.throws(() =>
    validateReportPage(Array(201).fill({}), 0)
  );
});

test("Reject invalid report page", () => {
  assert.throws(() =>
    validateReportPage(null, 0)
  );
});

test("Accept exact report collection limit", () => {
  assert.doesNotThrow(() =>
    validateReportCollection(19800, 200)
  );
});

test("Reject excessive report collection", () => {
  assert.throws(() =>
    validateReportCollection(20000, 1)
  );
});

test("Reject negative report collection count", () => {
  assert.throws(() =>
    validateReportCollection(-1, 10)
  );
});

test("Reject fractional report collection count", () => {
  assert.throws(() =>
    validateReportCollection(10.5, 10)
  );
});

test("Reject report page exceeding total limit", () => {
  assert.throws(() =>
    validateReportPage(
      Array(200).fill({}),
      19900
    )
  );
});

test("Reject invalid current report count", () => {
  assert.throws(() =>
    validateReportPage([], -1)
  );
});