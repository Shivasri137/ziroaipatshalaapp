"use client";

import { useEffect, useState } from "react";

export default function ConnectionStatus() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    function updateConnection() {
      setOffline(!navigator.onLine);
    }

    updateConnection();

    window.addEventListener(
      "online",
      updateConnection
    );

    window.addEventListener(
      "offline",
      updateConnection
    );

    return () => {
      window.removeEventListener(
        "online",
        updateConnection
      );

      window.removeEventListener(
        "offline",
        updateConnection
      );
    };
  }, []);

  if (!offline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="border-b border-amber-300
                 bg-amber-50 px-4 py-3
                 text-center text-sm
                 font-medium text-amber-950"
    >
      You appear to be offline. Reconnect to access
      current information securely.
    </div>
  );
}