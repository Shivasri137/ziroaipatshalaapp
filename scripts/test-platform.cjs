const { spawnSync } = require("node:child_process");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

const checks = [
  {
    name: "Authentication security tests",
    args: [
      "--require",
      "./scripts/register-platform-ts.cjs",
      "--test",
      "tests/auth-security.test.ts",
    ],
  },
  {
    name: "API security tests",
    args: [
      "--require",
      "./scripts/register-platform-ts.cjs",
      "--test",
      "tests/api-security.test.ts",
    ],
  },
  {
    name: "Service worker syntax",
    args: ["--check", "public/sw.js"],
  },
  {
    name: "PWA security tests",
    args: [
      "--test",
      "tests/pwa-security.test.cjs",
    ],
  },
  {
    name: "Storage validation tests",
    args: [
      "--require",
      "./scripts/register-platform-ts.cjs",
      "--test",
      "tests/storage-validation.test.ts",
    ],
  },
  {
    name: "Storage metadata security tests",
    args: [
      "--require",
      "./scripts/register-platform-ts.cjs",
      "--test",
      "tests/storage-metadata.test.ts",
    ],
  },
  {
    name: "Integration contract tests",
    args: [
      "--require",
      "./scripts/register-platform-ts.cjs",
      "--test",
      "tests/integration.test.ts",
    ],
  },
  {
    name: "Reports and analytics security tests",
    args: [
      "--require",
      "./scripts/register-platform-ts.cjs",
      "--test",
      "tests/reports-security.test.ts",
    ],
  },
  {
    name: "CSV export security tests",
    args: [
      "--conditions=react-server",
      "--require",
      "./scripts/register-platform-ts.cjs",
      "--test",
      "tests/reports-csv.test.ts",
    ],
  },
];

const results = [];

console.log("\nZIRO AI PATASHALA");
console.log("Module 2 Regression Test Suite");
console.log("================================\n");

for (const check of checks) {
  console.log(`\nRunning: ${check.name}\n`);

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
    !result.error && result.status === 0;

  results.push({
    name: check.name,
    status: passed ? "PASSED" : "FAILED",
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