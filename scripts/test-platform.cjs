const { spawnSync } = require("node:child_process");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

const tsHook = "./scripts/register-platform-ts.cjs";

const checks = [
  {
    name: "Authentication security tests",
    args: [
      "--require",
      tsHook,
      "--test",
      "tests/auth-security.test.ts",
    ],
  },
  {
    name: "API security tests",
    args: [
      "--require",
      tsHook,
      "--test",
      "tests/api-security.test.ts",
    ],
  },
  {
    name: "Service worker syntax",
    args: [
      "--check",
      "public/sw.js",
    ],
  },
  {
    name: "PWA security tests",
    args: [
      "--test",
      "tests/pwa-security.test.cjs",
    ],
  },
  {
    name: "PWA hardening tests",
    args: [
      "--test",
      "tests/pwa-hardening.test.cjs",
    ],
  },
  {
    name: "PWA manifest and icon tests",
    args: [
      "--require",
      tsHook,
      "--test",
      "tests/pwa-manifest.test.ts",
    ],
  },
  {
    name: "Storage validation tests",
    args: [
      "--require",
      tsHook,
      "--test",
      "tests/storage-validation.test.ts",
    ],
  },
  {
    name: "Storage metadata security tests",
    args: [
      "--require",
      tsHook,
      "--test",
      "tests/storage-metadata.test.ts",
    ],
  },
  {
    name: "Integration contract tests",
    args: [
      "--require",
      tsHook,
      "--test",
      "tests/integration.test.ts",
    ],
  },
  {
    name: "Reports and analytics security tests",
    args: [
      "--require",
      tsHook,
      "--test",
      "tests/reports-security.test.ts",
    ],
  },
  {
    name: "CSV export security tests",
    args: [
      "--conditions=react-server",
      "--require",
      tsHook,
      "--test",
      "tests/reports-csv.test.ts",
    ],
  },
];

const results = [];

const startedAt = Date.now();

console.log("\nZIRO AI PATASHALA");
console.log("Module 2 Regression Test Suite");
console.log("================================\n");

for (const check of checks) {
  console.log(`\nRunning: ${check.name}\n`);

  const start = Date.now();

  const result = spawnSync(
    process.execPath,
    check.args,
    {
      cwd: root,
      stdio: "inherit",
      timeout: 120000,
    }
  );

  const passed =
    !result.error &&
    result.status === 0;

  results.push({
    name: check.name,
    status: passed ? "PASSED" : "FAILED",
    duration: `${(
      (Date.now() - start) / 1000
    ).toFixed(2)}s`,
  });

  if (result.error) {
    console.error(result.error.message);
  }
}

console.log("\n================================");
console.log("FINAL REGRESSION SUMMARY");
console.log("================================");

console.table(results);

const failed = results.filter(
  (result) => result.status === "FAILED"
);

console.log(
  `\nVerification groups: ${
    results.length - failed.length
  }/${results.length}`
);

console.log(
  `Total duration: ${(
    (Date.now() - startedAt) / 1000
  ).toFixed(2)} seconds`
);

if (failed.length > 0) {
  console.error(
    `\n${failed.length} verification group(s) failed.`
  );

  process.exitCode = 1;
} else {
  console.log(
    "\nAll regression verification groups passed."
  );

  process.exitCode = 0;
}