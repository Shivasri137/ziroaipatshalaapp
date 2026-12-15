import { test } from "node:test";
import assert from "node:assert/strict";

import {
  getIntegrationStatus,
  getUnavailableLearningData,
  isIntegrationRole,
  isLearningReportRole,
} from "../lib/integration/availability";

import {
  INTEGRATION_VERSION,
  INTEGRATION_ROLES,
  LEARNING_REPORT_ROLES,
  INTEGRATION_BLOCKERS,
  LEARNING_METRICS,
} from "../lib/integration/contracts";

import {
  validateQueryParameters,
  ApiInputError,
} from "../lib/api/validation";

// ============================================
// Integration role validation
// ============================================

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

test("Reject invalid integration roles", () => {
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

test("Parent is a learning report role", () => {
  assert.equal(isLearningReportRole("parent"), true);
});

test("School is a learning report role", () => {
  assert.equal(isLearningReportRole("school"), true);
});

test("Admin and student cannot access learning reports", () => {
  assert.equal(isLearningReportRole("admin"), false);
  assert.equal(isLearningReportRole("student"), false);
});

test("Reject malformed learning report roles", () => {
  for (const role of [
    null,
    undefined,
    123,
    {},
    ["parent"],
    true,
  ]) {
    assert.equal(isLearningReportRole(role), false);
  }
});

test("Reject whitespace and case variations", () => {
  for (const role of [
    " parent",
    "parent ",
    "PARENT",
    "School",
    "ADMIN",
  ]) {
    assert.equal(isIntegrationRole(role), false);
    assert.equal(isLearningReportRole(role), false);
  }
});

test("Reject prototype property names as roles", () => {
  for (const role of [
    "__proto__",
    "constructor",
    "prototype",
    "toString",
  ]) {
    assert.equal(isIntegrationRole(role), false);
    assert.equal(isLearningReportRole(role), false);
  }
});

test("Integration role allowlist is exact", () => {
  assert.deepEqual(INTEGRATION_ROLES, [
    "parent",
    "school",
    "admin",
  ]);
});

test("Learning report role allowlist is exact", () => {
  assert.deepEqual(LEARNING_REPORT_ROLES, [
    "parent",
    "school",
  ]);
});

// ============================================
// Runtime contract validation
// ============================================

test("Reject invalid integration status roles", () => {
  for (const role of [
    "student",
    "owner",
    null,
    undefined,
    {},
    ["admin"],
    123,
  ]) {
    assert.throws(
      () => getIntegrationStatus(role),
      /Invalid integration role/
    );
  }
});

test("Preserve authorized role in status response", () => {
  for (const role of INTEGRATION_ROLES) {
    assert.equal(
      getIntegrationStatus(role).role,
      role
    );
  }
});

test("All management roles fail closed", () => {
  for (const role of INTEGRATION_ROLES) {
    const status = getIntegrationStatus(role);

    assert.equal(
      status.learningDataAvailable,
      false
    );

    assert.equal(
      status.verifiedRecordsAvailable,
      false
    );

    assert.equal(status.writesEnabled, false);

    assert.equal(
      status.status,
      "awaiting_integration"
    );
  }
});

test("Integration contract version is stable", () => {
  assert.equal(INTEGRATION_VERSION, "1.0.0");

  assert.equal(
    getIntegrationStatus("parent").version,
    "1.0.0"
  );
});

test("All integration blockers are present", () => {
  assert.deepEqual(
    getIntegrationStatus("admin").blockers,
    [
      "PERSISTENCE_PENDING",
      "IDENTITY_VERIFICATION_PENDING",
      "CONSENT_REVIEW_PENDING",
      "SCHOOL_ISOLATION_PENDING",
      "SECURITY_TESTING_PENDING",
    ]
  );
});

test("Status contains only approved fields", () => {
  const status = getIntegrationStatus("parent");

  assert.deepEqual(
    Object.keys(status).sort(),
    [
      "version",
      "role",
      "learningDataAvailable",
      "verifiedRecordsAvailable",
      "writesEnabled",
      "status",
      "blockers",
    ].sort()
  );
});

test("Status does not expose student identifiers", () => {
  for (const role of INTEGRATION_ROLES) {
    const status = getIntegrationStatus(role);

    for (const field of [
      "studentId",
      "student_id",
      "userId",
      "schoolId",
      "parentId",
      "email",
      "fullName",
    ]) {
      assert.equal(
        Object.prototype.hasOwnProperty.call(
          status,
          field
        ),
        false
      );
    }
  }
});

// ============================================
// Learning data privacy
// ============================================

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

test("Unavailable learning contract is exact", () => {
  assert.deepEqual(
    getUnavailableLearningData(),
    {
      status: "unavailable",
      reason: "PERSISTENCE_PENDING",
      metrics: null,
      source: null,
      verifiedAt: null,
    }
  );
});

test("Unavailable metrics are not zero", () => {
  const data = getUnavailableLearningData();

  assert.notEqual(data.metrics, 0);
  assert.equal(data.metrics, null);
});

test("Unavailable response contains no private fields", () => {
  const data = getUnavailableLearningData();

  assert.deepEqual(
    Object.keys(data).sort(),
    [
      "status",
      "reason",
      "metrics",
      "source",
      "verifiedAt",
    ].sort()
  );
});

test("Learning metric keys are unique", () => {
  const keys = LEARNING_METRICS.map(
    (metric) => metric.key
  );

  assert.equal(keys.length, 8);
  assert.equal(new Set(keys).size, keys.length);
});

test("Learning metric definitions are exact", () => {
  assert.deepEqual(
    LEARNING_METRICS.map((metric) => metric.key),
    [
      "enrollments",
      "completedLessons",
      "completedCourses",
      "quizResults",
      "completedMissions",
      "projectSubmissions",
      "achievements",
      "certificates",
    ]
  );
});

// ============================================
// Runtime mutation protection
// ============================================

test("Integration role allowlist is frozen", () => {
  assert.equal(
    Object.isFrozen(INTEGRATION_ROLES),
    true
  );
});

test("Learning report role allowlist is frozen", () => {
  assert.equal(
    Object.isFrozen(LEARNING_REPORT_ROLES),
    true
  );
});

test("Integration blocker list is frozen", () => {
  assert.equal(
    Object.isFrozen(INTEGRATION_BLOCKERS),
    true
  );
});

test("Learning metric collection is frozen", () => {
  assert.equal(
    Object.isFrozen(LEARNING_METRICS),
    true
  );
});

test("Individual learning metric definitions are frozen", () => {
  for (const metric of LEARNING_METRICS) {
    assert.equal(Object.isFrozen(metric), true);
  }
});

test("Integration status response is frozen", () => {
  const status = getIntegrationStatus("parent");

  assert.equal(Object.isFrozen(status), true);

  assert.equal(
    Reflect.set(status, "writesEnabled", true),
    false
  );

  assert.equal(status.writesEnabled, false);
});

test("Unavailable learning response is frozen", () => {
  const data = getUnavailableLearningData();

  assert.equal(Object.isFrozen(data), true);

  assert.equal(
    Reflect.set(data, "metrics", 100),
    false
  );

  assert.equal(data.metrics, null);
});

test("Role mutation cannot grant student access", () => {
  assert.equal(
    Reflect.set(INTEGRATION_ROLES, "0", "student"),
    false
  );

  assert.equal(isIntegrationRole("student"), false);
  assert.equal(isIntegrationRole("parent"), true);
});

test("Blocker mutation cannot remove release requirements", () => {
  const status = getIntegrationStatus("admin");

  assert.equal(
    Reflect.deleteProperty(status.blockers, "0"),
    false
  );

  assert.equal(status.blockers.length, 5);
});

// ============================================
// Integration query parameter restrictions
// ============================================

const BASE_URL =
  "http://localhost/api/integration/learning";

test("Accept integration request without parameters", () => {
  assert.doesNotThrow(() => {
    validateQueryParameters(new Request(BASE_URL));
  });
});

test("Reject caller-supplied student identifiers", () => {
  for (const key of [
    "student",
    "studentId",
    "student_id",
    "childId",
  ]) {
    assert.throws(
      () => validateQueryParameters(
        new Request(`${BASE_URL}?${key}=123`)
      ),
      ApiInputError
    );
  }
});

test("Reject caller-supplied school identifiers", () => {
  for (const key of [
    "school",
    "schoolId",
    "school_id",
    "batchId",
  ]) {
    assert.throws(
      () => validateQueryParameters(
        new Request(`${BASE_URL}?${key}=123`)
      ),
      ApiInputError
    );
  }
});

test("Reject caller-supplied role and identity overrides", () => {
  for (const query of [
    "role=admin",
    "userId=123",
    "parentId=123",
    "admin=true",
    "includePrivate=true",
    "writesEnabled=true",
  ]) {
    assert.throws(
      () => validateQueryParameters(
        new Request(`${BASE_URL}?${query}`)
      ),
      ApiInputError
    );
  }
});