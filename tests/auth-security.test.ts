
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  APP_ROLES,
  isAppRole,
  resolveSingleRole,
  isRoleAllowed,
  type AppRole,
} from "../lib/auth/role-validation";

import {
  hasPermission,
  getPermissions,
} from "../lib/auth/permissions";

import {
  validateLoginForm,
} from "../lib/auth/login-validation";

// ROLE VALIDATION

test("Accept all four valid roles", () => {
  for (const role of APP_ROLES) {
    assert.equal(isAppRole(role), true);

    assert.equal(
      resolveSingleRole([{ role }]),
      role
    );
  }
});

test("Reject missing role assignments", () => {
  assert.equal(resolveSingleRole([]), null);
  assert.equal(resolveSingleRole(null), null);
  assert.equal(resolveSingleRole(undefined), null);
});

test("Reject multiple assigned roles", () => {
  assert.equal(
    resolveSingleRole([
      { role: "parent" },
      { role: "admin" },
    ]),
    null
  );
});

test("Reject duplicate role assignments", () => {
  assert.equal(
    resolveSingleRole([
      { role: "parent" },
      { role: "parent" },
    ]),
    null
  );
});

test("Reject unknown role values", () => {
  for (const role of [
    "owner",
    "superadmin",
    "ADMIN",
    "",
    123,
    null,
  ]) {
    assert.equal(isAppRole(role), false);

    assert.equal(
      resolveSingleRole([{ role }]),
      null
    );
  }
});

test("Reject malformed role records", () => {
  for (const value of [
    {},
    [null],
    [{}],
    ["admin"],
    [{ role: [] }],
  ]) {
    assert.equal(
      resolveSingleRole(value),
      null
    );
  }
});

test("Reject inherited role properties", () => {
  const record = Object.create({
    role: "admin",
  });

  assert.equal(
    resolveSingleRole([record]),
    null
  );
});

test("Reject unauthorized role combinations", () => {
  assert.equal(
    isRoleAllowed(
      [{ role: "parent" }],
      ["admin"]
    ),
    false
  );
});

test("Accept matching authorized role", () => {
  assert.equal(
    isRoleAllowed(
      [{ role: "parent" }],
      ["parent"]
    ),
    true
  );
});

test("Reject empty allowed role list", () => {
  assert.equal(
    isRoleAllowed(
      [{ role: "admin" }],
      []
    ),
    false
  );
});

// PERMISSION ISOLATION

test("Parent cannot access platform permissions", () => {
  assert.equal(
    hasPermission("parent", "platform:read"),
    false
  );

  assert.equal(
    hasPermission("parent", "audit:read"),
    false
  );
});

test("School cannot access parent-only permissions", () => {
  assert.equal(
    hasPermission("school", "student:read-linked"),
    false
  );
});

test("Student cannot access audit permissions", () => {
  assert.equal(
    hasPermission("student", "audit:read"),
    false
  );
});

test("Admin has no blanket student read permission", () => {
  for (const permission of [
    "student:read-own",
    "student:read-linked",
    "student:read-school",
  ] as const) {
    assert.equal(
      hasPermission("admin", permission),
      false
    );
  }
});

test("Invalid runtime roles fail closed", () => {
  for (const value of [
    "owner",
    "__proto__",
    "constructor",
    null,
    undefined,
  ]) {
    const role = value as AppRole;

    assert.equal(
      hasPermission(role, "audit:read"),
      false
    );

    assert.deepEqual(
      getPermissions(role),
      []
    );
  }
});

test("Returned permissions cannot modify policy", () => {
  const permissions =
    getPermissions("parent");

  permissions.push("audit:read");

  assert.equal(
    hasPermission("parent", "audit:read"),
    false
  );
});

test("Valid role permissions remain available", () => {
  assert.equal(
    hasPermission("parent", "student:read-linked"),
    true
  );

  assert.equal(
    hasPermission("school", "student:read-school"),
    true
  );

  assert.equal(
    hasPermission("admin", "audit:read"),
    true
  );
});

// LOGIN VALIDATION

function loginForm(
  email: string,
  password: string
) {
  const form = new FormData();

  form.set("email", email);
  form.set("password", password);

  return form;
}

test("Accept valid login input", () => {
  assert.deepEqual(
    validateLoginForm(
      loginForm(
        "test@example.com",
        "SyntheticPassword123!"
      )
    ),
    {
      email: "test@example.com",
      password: "SyntheticPassword123!",
    }
  );
});

test("Reject empty credentials", () => {
  assert.equal(
    validateLoginForm(loginForm("", "password")),
    null
  );

  assert.equal(
    validateLoginForm(
      loginForm("test@example.com", "")
    ),
    null
  );
});

test("Reject missing form fields", () => {
  assert.equal(
    validateLoginForm(new FormData()),
    null
  );
});

test("Reject duplicate email fields", () => {
  const form = loginForm(
    "test@example.com",
    "password"
  );

  form.append("email", "other@example.com");

  assert.equal(validateLoginForm(form), null);
});

test("Reject duplicate password fields", () => {
  const form = loginForm(
    "test@example.com",
    "password"
  );

  form.append("password", "another");

  assert.equal(validateLoginForm(form), null);
});

test("Reject non-string credentials", () => {
  const form = new FormData();

  form.set(
    "email",
    new Blob(["test@example.com"])
  );

  form.set("password", "password");

  assert.equal(validateLoginForm(form), null);
});

test("Reject malformed email addresses", () => {
  for (const email of [
    "invalid",
    "@example.com",
    "test@",
    "test@@example.com",
    "test user@example.com",
  ]) {
    assert.equal(
      validateLoginForm(
        loginForm(email, "password")
      ),
      null
    );
  }
});

test("Reject oversized email addresses", () => {
  assert.equal(
    validateLoginForm(
      loginForm(
        "a".repeat(255) + "@example.com",
        "password"
      )
    ),
    null
  );
});

test("Reject oversized passwords", () => {
  assert.equal(
    validateLoginForm(
      loginForm(
        "test@example.com",
        "a".repeat(1025)
      )
    ),
    null
  );
});

test("Trim email but preserve password exactly", () => {
  const password = "  Password!123  ";

  assert.deepEqual(
    validateLoginForm(
      loginForm(
        "  test@example.com  ",
        password
      )
    ),
    {
      email: "test@example.com",
      password,
    }
  );
});
