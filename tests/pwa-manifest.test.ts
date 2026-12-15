import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import manifest from "../app/manifest";

const config = manifest();

test("Manifest has stable application identity", () => {
  assert.equal(config.id, "/");
});

test("Manifest has correct application name", () => {
  assert.equal(config.name, "ZIRO AI PATASHALA");
});

test("Manifest has correct short name", () => {
  assert.equal(config.short_name, "ZIRO AI");
});

test("Manifest has a public start URL", () => {
  assert.equal(config.start_url, "/");
});

test("Manifest uses the expected root scope", () => {
  assert.equal(config.scope, "/");
});

test("Manifest supports standalone display", () => {
  assert.equal(config.display, "standalone");
});

test("Manifest preserves ZIRO brand colors", () => {
  assert.equal(config.theme_color, "#153D32");
  assert.equal(config.background_color, "#F5F7F4");
});

test("Manifest declares document language", () => {
  assert.equal(config.lang, "en");
  assert.equal(config.dir, "ltr");
});

test("Manifest identifies educational purpose", () => {
  assert.ok(config.categories?.includes("education"));
});

test("Manifest does not prefer external applications", () => {
  assert.equal(config.prefer_related_applications, false);
});

test("Manifest does not expose private route shortcuts", () => {
  assert.equal(config.shortcuts?.length ?? 0, 0);
});

test("Manifest declares exactly three icons", () => {
  assert.equal(config.icons?.length, 3);
});

const expectedIcons = [
  {
    src: "/pwa/icon-192.png",
    size: 192,
    purpose: "any",
  },
  {
    src: "/pwa/icon-512.png",
    size: 512,
    purpose: "any",
  },
  {
    src: "/pwa/icon-maskable-512.png",
    size: 512,
    purpose: "maskable",
  },
];

const pngSignature = Buffer.from([
  0x89,
  0x50,
  0x4e,
  0x47,
  0x0d,
  0x0a,
  0x1a,
  0x0a,
]);

for (const expected of expectedIcons) {
  test(`Validate manifest icon ${expected.src}`, () => {
    const icon = config.icons?.find(
      (item) => item.src === expected.src
    );

    assert.ok(icon);

    assert.equal(icon.type, "image/png");

    assert.equal(
      icon.sizes,
      `${expected.size}x${expected.size}`
    );

    assert.equal(icon.purpose, expected.purpose);
  });

  test(`Validate PNG signature ${expected.src}`, () => {
    const file = resolve(
      process.cwd(),
      "public",
      expected.src.slice(1)
    );

    const bytes = readFileSync(file);

    assert.ok(bytes.length >= 33);

    assert.deepEqual(
      bytes.subarray(0, 8),
      pngSignature
    );

    assert.equal(
      bytes.toString("ascii", 12, 16),
      "IHDR"
    );
  });

  test(`Validate PNG dimensions ${expected.src}`, () => {
    const file = resolve(
      process.cwd(),
      "public",
      expected.src.slice(1)
    );

    const bytes = readFileSync(file);

    assert.ok(bytes.length >= 33);

    assert.equal(
      bytes.readUInt32BE(16),
      expected.size
    );

    assert.equal(
      bytes.readUInt32BE(20),
      expected.size
    );
  });
}

test("Manifest icon paths are unique", () => {
  const paths = config.icons?.map(
    (icon) => icon.src
  ) ?? [];

  assert.equal(
    new Set(paths).size,
    paths.length
  );
});