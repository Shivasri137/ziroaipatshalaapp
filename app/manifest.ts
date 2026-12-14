import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "ZIRO AI PATASHALA",
    short_name: "ZIRO AI",

    description:
      "Learn, build and launch with responsible AI education.",

    start_url: "/",
    scope: "/",
    display: "standalone",

    background_color: "#F5F7F4",
    theme_color: "#153D32",

    lang: "en",
    dir: "ltr",

    categories: [
      "education",
      "productivity",
    ],

    icons: [
      {
        src: "/pwa/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/pwa/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/pwa/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],

    prefer_related_applications: false,
  };
}