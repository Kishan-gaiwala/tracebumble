import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TraceBumble — Printable Kids Worksheets",
    short_name: "TraceBumble",
    description:
      "Free, ad-free printable name tracing, emergency phone number, sight words, and alphabet worksheets for kids ages 3–6.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF8F5",
    theme_color: "#F59E0B",
    icons: [
      {
        src: "/favicon.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
