const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(
  path.join(__dirname, "../public/sw.js"),
  "utf8"
);

const origin = "https://ziro.example";

function createWorker(network) {
  const listeners = {};

  vm.runInNewContext(source, {
    URL,
    Response,

    fetch: network,

    self: {
      location: { origin },

      addEventListener(name, callback) {
        listeners[name] = callback;
      },

      skipWaiting: async () => {},

      clients: {
        claim: async () => {},
      },
    },

    get caches() {
      throw new Error(
        "Cache Storage access prohibited"
      );
    },
  });

  return listeners;
}

function dispatch(listeners, request) {
  let response;

  listeners.fetch({
    request,

    respondWith(value) {
      response = value;
    },
  });

  return response;
}

function navigation(pathname, headers = {}) {
  return {
    url: origin + pathname,
    method: "GET",
    mode: "navigate",
    headers: new Headers(headers),
  };
}

const excludedPaths = [
  "/api",
  "/api/reports",
  "/api/reports/export",
  "/auth",
  "/auth/logout",
  "/auth/redirect",
  "/login",
  "/access-denied",
  "/_next",
  "/_next/static/example.js",
  "/pwa/icon-192.png",
  "/%61pi/reports",
  "/API/reports",
];

for (const pathname of excludedPaths) {
  test(
    `Exclude direct navigation to ${pathname}`,
    () => {
      const worker = createWorker(() => {
        throw new Error(
          "Excluded request was intercepted"
        );
      });

      assert.equal(
        dispatch(worker, navigation(pathname)),
        undefined
      );
    }
  );
}

test("Exclude RSC query requests", () => {
  const worker = createWorker(fetch);

  assert.equal(
    dispatch(
      worker,
      navigation("/parent?_rsc=example")
    ),
    undefined
  );
});

for (const header of [
  "RSC",
  "Next-Router-Prefetch",
  "Next-Router-State-Tree",
]) {
  test(`Exclude ${header} requests`, () => {
    const worker = createWorker(fetch);

    assert.equal(
      dispatch(
        worker,
        navigation("/parent", {
          [header]: "1",
        })
      ),
      undefined
    );
  });
}

test("Reject malformed encoded navigation", () => {
  const worker = createWorker(fetch);

  assert.equal(
    dispatch(worker, navigation("/%ZZ")),
    undefined
  );
});

test("Reject malformed request URL", () => {
  const worker = createWorker(fetch);

  assert.equal(
    dispatch(worker, {
      url: "invalid-url",
      method: "GET",
      mode: "navigate",
    }),
    undefined
  );
});

test("Preserve ordinary management navigation", async () => {
  const worker = createWorker(
    async (request, options) => {
      assert.equal(options.cache, "no-store");

      return new Response("Authorized response");
    }
  );

  const response = await dispatch(
    worker,
    navigation("/parent/reports")
  );

  assert.equal(
    await response.text(),
    "Authorized response"
  );
});

async function getOfflineResponse() {
  const worker = createWorker(async () => {
    throw new Error("Network unavailable");
  });

  return dispatch(
    worker,
    navigation("/parent/reports")
  );
}

test("Offline response returns 503", async () => {
  const response = await getOfflineResponse();

  assert.equal(response.status, 503);
});

test("Offline response prohibits caching", async () => {
  const response = await getOfflineResponse();

  assert.equal(
    response.headers.get("Cache-Control"),
    "private, no-store, max-age=0"
  );
});

test("Offline response restricts cross-origin resources", async () => {
  const response = await getOfflineResponse();

  assert.equal(
    response.headers.get(
      "Cross-Origin-Resource-Policy"
    ),
    "same-origin"
  );
});

test("Offline response prohibits framing", async () => {
  const response = await getOfflineResponse();

  assert.equal(
    response.headers.get("X-Frame-Options"),
    "DENY"
  );
});

test("Offline response disables sensitive permissions", async () => {
  const response = await getOfflineResponse();

  assert.equal(
    response.headers.get("Permissions-Policy"),
    "camera=(), microphone=(), geolocation=()"
  );
});

test("Offline response restricts executable content", async () => {
  const response = await getOfflineResponse();

  const policy = response.headers.get(
    "Content-Security-Policy"
  );

  assert.ok(policy.includes("default-src 'none'"));
  assert.ok(policy.includes("object-src 'none'"));
  assert.ok(policy.includes("form-action 'none'"));
  assert.ok(policy.includes("frame-ancestors 'none'"));
});

test("Offline HTML contains no request-specific information", async () => {
  const worker = createWorker(async () => {
    throw new Error("Network unavailable");
  });

  const response = await dispatch(
    worker,
    navigation("/parent?private=synthetic-secret")
  );

  const html = await response.text();

  assert.ok(html.includes("You are offline"));
  assert.ok(!html.includes("synthetic-secret"));
  assert.ok(!html.includes("<script"));
  assert.ok(!html.includes("<iframe"));
  assert.ok(!html.includes("<form"));
});

test("Offline page has accessible heading", async () => {
  const response = await getOfflineResponse();

  const html = await response.text();

  assert.ok(
    html.includes('aria-labelledby="offline-heading"')
  );

  assert.ok(
    html.includes('id="offline-heading"')
  );
});