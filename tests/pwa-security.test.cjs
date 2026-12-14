const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(
  path.join(__dirname, "../public/sw.js"),
  "utf8"
);

function createWorker(network) {
  const listeners = {};

  const context = {
    URL,
    Response,
    fetch: network,

    self: {
      location: {
        origin: "https://ziro.example",
      },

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
        "Cache Storage access is prohibited"
      );
    },
  };

  vm.runInNewContext(source, context);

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

function navigation(url) {
  return {
    url,
    method: "GET",
    mode: "navigate",
  };
}

test("Worker registers lifecycle handlers", () => {
  const listeners = createWorker(fetch);

  assert.equal(
    typeof listeners.install,
    "function"
  );

  assert.equal(
    typeof listeners.activate,
    "function"
  );
});

test("Public navigation uses network only", async () => {
  let calls = 0;

  const listeners = createWorker(
    async (request, options) => {
      calls++;

      assert.equal(options.cache, "no-store");

      return new Response("Public");
    }
  );

  const result = await dispatch(
    listeners,
    navigation("https://ziro.example/")
  );

  assert.equal(await result.text(), "Public");
  assert.equal(calls, 1);
});

test("Private portals use network without caching", async () => {
  const listeners = createWorker(
    async (request, options) => {
      assert.equal(options.cache, "no-store");

      return new Response("Network response");
    }
  );

  for (const role of [
    "parent",
    "school",
    "admin",
    "student",
  ]) {
    const result = await dispatch(
      listeners,
      navigation(`https://ziro.example/${role}`)
    );

    assert.equal(
      await result.text(),
      "Network response"
    );
  }
});

test("Offline fallback contains no private records", async () => {
  const listeners = createWorker(async () => {
    throw new Error("Offline");
  });

  const result = await dispatch(
    listeners,
    navigation(
      "https://ziro.example/parent?studentId=secret"
    )
  );

  const html = await result.text();

  assert.equal(result.status, 503);

  assert.match(html, /You are offline/);

  assert.doesNotMatch(html, /studentId=secret/);

  assert.match(
    result.headers.get("cache-control"),
    /no-store/
  );
});

test("API fetches are not intercepted", () => {
  const listeners = createWorker(fetch);

  const result = dispatch(listeners, {
    url: "https://ziro.example/api/reports",
    method: "GET",
    mode: "cors",
  });

  assert.equal(result, undefined);
});

test("RSC requests are not intercepted", () => {
  const listeners = createWorker(fetch);

  const result = dispatch(listeners, {
    url: "https://ziro.example/parent?_rsc=test",
    method: "GET",
    mode: "same-origin",
  });

  assert.equal(result, undefined);
});

test("Supabase requests are not intercepted", () => {
  const listeners = createWorker(fetch);

  const result = dispatch(listeners, {
    url: "https://example.supabase.co/rest/v1/profiles",
    method: "GET",
    mode: "cors",
  });

  assert.equal(result, undefined);
});

test("Cross-origin navigations are not intercepted", () => {
  const listeners = createWorker(fetch);

  const result = dispatch(
    listeners,
    navigation("https://external.example/")
  );

  assert.equal(result, undefined);
});

test("Mutation requests are not intercepted", () => {
  const listeners = createWorker(fetch);

  for (const method of [
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
  ]) {
    const result = dispatch(listeners, {
      url: "https://ziro.example/api/storage",
      method,
      mode: "navigate",
    });

    assert.equal(result, undefined);
  }
});

test("Static assets are not intercepted", () => {
  const listeners = createWorker(fetch);

  const result = dispatch(listeners, {
    url: "https://ziro.example/_next/static/app.js",
    method: "GET",
    mode: "no-cors",
  });

  assert.equal(result, undefined);
});

test("HTTP errors are preserved", async () => {
  const listeners = createWorker(async () => {
    return new Response("Denied", {
      status: 403,
    });
  });

  const result = await dispatch(
    listeners,
    navigation("https://ziro.example/admin")
  );

  assert.equal(result.status, 403);
  assert.equal(await result.text(), "Denied");
});

test("Worker contains no cache write operations", () => {
  assert.doesNotMatch(
    source,
    /caches\s*\.\s*open\s*\(/
  );

  assert.doesNotMatch(
    source,
    /\.addAll\s*\(/
  );

  assert.doesNotMatch(
    source,
    /\.put\s*\(/
  );
});