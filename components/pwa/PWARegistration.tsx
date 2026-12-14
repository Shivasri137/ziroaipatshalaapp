"use client";

import { useEffect } from "react";

export default function PWARegistration() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      return;
    }

    if (
      !window.isSecureContext ||
      !("serviceWorker" in navigator)
    ) {
      return;
    }

    async function register() {
      try {
        const existing =
          await navigator.serviceWorker.getRegistration("/");

        const worker =
          existing?.active ??
          existing?.waiting ??
          existing?.installing;

        if (worker) {
          const workerUrl = new URL(worker.scriptURL);

          if (workerUrl.pathname !== "/sw.js") {
            console.warn(
              "Existing service worker requires review."
            );
            return;
          }
        }

        await navigator.serviceWorker.register(
          "/sw.js",
          {
            scope: "/",
            updateViaCache: "none",
          }
        );
      } catch {
        console.warn(
          "ZIRO service worker registration failed."
        );
      }
    }

    void register();
  }, []);

  return null;
}