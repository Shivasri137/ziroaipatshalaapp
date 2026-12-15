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

    let cancelled = false;

    async function register() {
      try {
        const expectedScope = new URL(
          "/",
          window.location.origin
        ).href;

        const expectedScript = new URL(
          "/sw.js",
          window.location.origin
        ).href;

        const registrations =
          await navigator.serviceWorker.getRegistrations();

        if (cancelled) {
          return;
        }

        for (const registration of registrations) {
          const workers = [
            registration.active,
            registration.waiting,
            registration.installing,
          ];

          if (registration.scope !== expectedScope) {
            console.warn(
              "Existing service worker scope requires review."
            );

            return;
          }

          for (const worker of workers) {
            if (
              worker &&
              worker.scriptURL !== expectedScript
            ) {
              console.warn(
                "Existing service worker requires review."
              );

              return;
            }
          }
        }

        const controller =
          navigator.serviceWorker.controller;

        if (
          controller &&
          controller.scriptURL !== expectedScript
        ) {
          console.warn(
            "Existing service worker controller requires review."
          );

          return;
        }

        if (cancelled) {
          return;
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

    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}