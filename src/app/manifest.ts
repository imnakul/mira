import type { MetadataRoute } from "next";
import { SITE } from "@/library/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.name,
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#1d2024",
    theme_color: "#1d2024",
    icons: [
      { src: "/brand/mira-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/mira-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
