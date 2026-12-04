import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TenderLoc · টেন্ডারলক",
    short_name: "TenderLoc",
    description: "Check your e-GP tender papers before you submit.",
    start_url: "/",
    display: "standalone",
    background_color: "#1c3faa",
    theme_color: "#1c3faa",
    lang: "bn",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
