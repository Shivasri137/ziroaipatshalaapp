import { test } from "node:test";
import assert from "node:assert/strict";

import {
  escapeCsvValue,
  createReportCsv,
} from "../lib/reports/csv";

import type { ReportData } from "../lib/reports/types";

function createReport(
  role: ReportData["role"]
): ReportData {
  return {
    role,
    range: {
      from: "2025-01-01",
      to: "2025-01-30",
    },
    schools: [],
    selectedSchool: null,
    scopeAvailable: true,
    attendance:
      role === "admin"
        ? null
        : {
            total: 10,
            present: 7,
            absent: 2,
            late: 1,
            excused: 0,
            percentage: 80,
          },
    daily: [],
    batches: [],
    platform:
      role === "admin"
        ? {
            totalSchools: 10,
            activeSchools: 7,
            inactiveSchools: 3,
            auditEvents: 25,
          }
        : null,
  };
}

// CSV FORMATTING

test("Escape ordinary CSV text", () => {
  assert.equal(
    escapeCsvValue("Present"),
    '"Present"'
  );
});

test("Escape embedded double quotes", () => {
  assert.equal(
    escapeCsvValue('School "A"'),
    '"School ""A"""'
  );
});

test("Escape comma-separated text", () => {
  assert.equal(
    escapeCsvValue("School A, School B"),
    '"School A, School B"'
  );
});

test("Serialize numeric CSV values", () => {
  assert.equal(escapeCsvValue(100), '"100"');
});

test("Serialize null CSV values", () => {
  assert.equal(escapeCsvValue(null), '""');
});

// FORMULA INJECTION

for (const value of [
  "=1+1",
  "+1+1",
  "-1+1",
  "@SUM(A1)",
  "   =1+1",
  "\t=1+1",
  "\r=1+1",
  "\n=1+1",
  "\uFEFF=1+1",
]) {
  test(
    `Neutralize formula input ${JSON.stringify(value)}`,
    () => {
      assert.equal(
        escapeCsvValue(value),
        `" '${value}"`.replace('" ', '"')
      );
    }
  );
}

// REPORT EXPORT AUTHORIZATION

test("Reject unavailable report scope", () => {
  const report = createReport("parent");
  report.scopeAvailable = false;

  assert.throws(() => createReportCsv(report));
});

test("Reject missing parent attendance summary", () => {
  const report = createReport("parent");
  report.attendance = null;

  assert.throws(() => createReportCsv(report));
});

test("Reject missing school attendance summary", () => {
  const report = createReport("school");
  report.attendance = null;

  assert.throws(() => createReportCsv(report));
});

test("Reject missing admin platform summary", () => {
  const report = createReport("admin");
  report.platform = null;

  assert.throws(() => createReportCsv(report));
});

// ROLE-SPECIFIC EXPORT PRIVACY

test("Export parent attendance aggregates", () => {
  const csv = createReportCsv(createReport("parent"));

  assert.ok(csv.includes('"Present","7"'));
  assert.ok(csv.includes('"Attendance percentage","80"'));
});

test("Export school attendance aggregates", () => {
  const csv = createReportCsv(createReport("school"));

  assert.ok(csv.includes('"Total attendance records","10"'));
});

test("Export admin platform aggregates", () => {
  const csv = createReportCsv(createReport("admin"));

  assert.ok(csv.includes('"Current total schools","10"'));
  assert.ok(csv.includes('"Audit events in date range","25"'));
});

test("Admin export excludes attendance statistics", () => {
  const csv = createReportCsv(createReport("admin"));

  assert.ok(!csv.includes("Attendance percentage"));
  assert.ok(!csv.includes("Total attendance records"));
});

test("Parent export excludes platform statistics", () => {
  const csv = createReportCsv(createReport("parent"));

  assert.ok(!csv.includes("Current total schools"));
  assert.ok(!csv.includes("Audit events"));
});

test("School export excludes private identifiers", () => {
  const report = createReport("school");

  report.schools = [
    {
      id: "11111111-1111-4111-8111-111111111111",
      name: "Private School Name",
    },
  ];

  const csv = createReportCsv(report);

  assert.ok(!csv.includes(report.schools[0].id));
  assert.ok(!csv.includes(report.schools[0].name));
});

test("Export no-data attendance percentage correctly", () => {
  const report = createReport("parent");

  report.attendance!.percentage = null;

  assert.ok(
    createReportCsv(report).includes(
      '"Attendance percentage","No data"'
    )
  );
});

test("Use CRLF CSV row separators", () => {
  const csv = createReportCsv(createReport("admin"));

  assert.ok(csv.includes("\r\n"));
  assert.ok(!csv.replace(/\r\n/g, "").includes("\n"));
});