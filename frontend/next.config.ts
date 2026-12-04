import type { NextConfig } from "next";

// Static mockup: no server, no backend (Aethermind rule: no backend/AI code before Dec 11).
// cacheComponents and partialPrefetching are not supported with output: "export".
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Dev only: let phones on the same Wi-Fi open the dev server by IP.
  // Put your own IP in frontend/.env.local (git-ignored), e.g. DEV_ORIGINS=192.168.0.10
  allowedDevOrigins: (process.env.DEV_ORIGINS ?? "").split(",").filter(Boolean),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
