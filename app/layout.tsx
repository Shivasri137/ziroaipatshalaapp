import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import PWARegistration from "../components/pwa/PWARegistration";
import ConnectionStatus from "../components/pwa/ConnectionStatus";

import "./globals.css";

export const metadata: Metadata = {
  title: "ZIRO AI PATASHALA",

  description:
    "Learn, build and launch with responsible AI education.",

  manifest: "/manifest.webmanifest",

  appleWebApp: {
    capable: true,
    title: "ZIRO AI",
    statusBarStyle: "default",
  },

  icons: {
    apple: "/pwa/icon-192.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#153D32",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <PWARegistration />
        <ConnectionStatus />

        {children}
      </body>
    </html>
  );
}