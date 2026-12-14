import type { NextConfig } from "next";

const privateHeaders = [
  {
    key: "Cache-Control",
    value: "private, no-store, max-age=0",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          {
            key: "Content-Type",
            value: "application/javascript; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'none'; " +
              "script-src 'self'; " +
              "connect-src 'self'",
          },
        ],
      },
      {
        source: "/parent/:path*",
        headers: privateHeaders,
      },
      {
        source: "/school/:path*",
        headers: privateHeaders,
      },
      {
        source: "/admin/:path*",
        headers: privateHeaders,
      },
      {
        source: "/student/:path*",
        headers: privateHeaders,
      },
      {
        source: "/auth/:path*",
        headers: privateHeaders,
      },
      {
        source: "/login",
        headers: privateHeaders,
      },
      {
        source: "/api/:path*",
        headers: privateHeaders,
      },
    ];
  },
};

export default nextConfig;