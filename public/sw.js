"use strict";

const OFFLINE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport"
        content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#153D32">
  <title>Offline | ZIRO AI PATASHALA</title>

  <style>
    * { box-sizing: border-box; }

    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      background: #F5F7F4;
      color: #202923;
      font-family: Arial, sans-serif;
    }

    main {
      width: 100%;
      max-width: 460px;
      background: white;
      padding: 32px;
      border: 1px solid #DCE4DF;
      border-radius: 24px;
    }

    h1 { color: #153D32; }

    p { line-height: 1.7; }

    a {
      display: inline-block;
      background: #153D32;
      color: white;
      padding: 14px 22px;
      border-radius: 10px;
      text-decoration: none;
    }

    a:focus-visible {
      outline: 3px solid #239B70;
      outline-offset: 4px;
    }

    small { color: #53645A; }
  </style>
</head>

<body>
  <main>
    <small>ZIRO AI PATASHALA</small>

    <h1>You are offline</h1>

    <p>
      An internet connection is required to access
      ZIRO learning and management services.
    </p>

    <p>
      Private information is not available offline.
      Reconnect to continue securely.
    </p>

    <a href="/">Return to ZIRO</a>
  </main>
</body>
</html>`;

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

function isSameOriginNavigation(request) {
  if (request.method !== "GET") {
    return false;
  }

  if (request.mode !== "navigate") {
    return false;
  }

  const url = new URL(request.url);

  return url.origin === self.location.origin;
}

function offlineResponse() {
  return new Response(OFFLINE_HTML, {
    status: 503,

    headers: {
      "Content-Type":
        "text/html; charset=utf-8",

      "Cache-Control":
        "private, no-store",

      "X-Content-Type-Options":
        "nosniff",

      "Referrer-Policy":
        "no-referrer",

      "Content-Security-Policy":
        "default-src 'none'; " +
        "style-src 'unsafe-inline'; " +
        "base-uri 'none'; " +
        "form-action 'none'; " +
        "frame-ancestors 'none'",
    },
  });
}

self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (!isSameOriginNavigation(request)) {
    return;
  }

  event.respondWith(
    fetch(request, {
      cache: "no-store",
    }).catch(() => offlineResponse())
  );
});