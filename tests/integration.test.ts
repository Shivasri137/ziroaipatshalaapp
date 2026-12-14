import { test } from "node:test";
import assert from "node:assert/strict";

import {
  getIntegrationStatus,
  getUnavailableLearningData,
  isIntegrationRole,
  isLearningReportRole,
} from "../lib/integration/availability";

import {
  LEARNING_METRICS,
} from "../lib/integration/contracts";

test("Parent is a valid integration role", () => {
  assert.equal(isIntegrationRole("parent"), true);
});

test("School is a valid integration role", () => {
  assert.equal(isIntegrationRole("school"), true);
});

test("Admin is a valid integration role", () => {
  assert.equal(isIntegrationRole("admin"), true);
});

test("Student is not a management integration role", () => {
  assert.equal(isIntegrationRole("student"), false);
});

test("Invalid roles are rejected", () => {
  for (const role of [
    null,
    undefined,
    "",
    "owner",
    "Parent",
    123,
    ["admin"],
  ]) {
    assert.equal(isIntegrationRole(role), false);
  }
});

test("Parents are learning report roles", () => {
  assert.equal(
    isLearningReportRole("parent"),
    true
  );
});

test("School staff are learning report roles", () => {
  assert.equal(
    isLearningReportRole("school"),
    true
  );
});

test("Admin and student are not learning report roles", () => {
  assert.equal(
    isLearningReportRole("admin"),
    false
  );

  assert.equal(
    isLearningReportRole("student"),
    false
  );
});

test("Learning records remain unavailable", () => {
  const data = getUnavailableLearningData();

  assert.equal(data.status, "unavailable");
  assert.equal(data.reason, "PERSISTENCE_PENDING");
  assert.equal(data.metrics, null);
});

test("No fabricated source or verification date", () => {
  const data = getUnavailableLearningData();

  assert.equal(data.source, null);
  assert.equal(data.verifiedAt, null);
});

test("All management roles fail closed", () => {
  for (
    const role of ["parent", "school", "admin"] as const
  ) {
    const status = getIntegrationStatus(role);

    assert.equal(
      status.learningDataAvailable,
      false
    );

    assert.equal(
      status.verifiedRecordsAvailable,
      false
    );

    assert.equal(
      status.writesEnabled,
      false
    );

    assert.equal(
      status.status,
      "awaiting_integration"
    );
  }
});

test("All integration blockers are present", () => {
  const status = getIntegrationStatus("admin");

  assert.deepEqual(status.blockers, [
    "PERSISTENCE_PENDING",
    "IDENTITY_VERIFICATION_PENDING",
    "CONSENT_REVIEW_PENDING",
    "SCHOOL_ISOLATION_PENDING",
    "SECURITY_TESTING_PENDING",
  ]);
});

test("Learning metric keys are unique", () => {
  const keys = LEARNING_METRICS.map(
    (metric) => metric.key
  );

  assert.equal(keys.length, 8);
  assert.equal(new Set(keys).size, keys.length);
});

test("Integration contract version is stable", () => {
  const status = getIntegrationStatus("parent");

  assert.equal(status.version, "1.0.0");
  assert.equal(status.role, "parent");
});