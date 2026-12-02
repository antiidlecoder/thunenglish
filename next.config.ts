import type { NextConfig } from "next";

// Wird auf GitHub Pages unter /thunenglish ausgeliefert.
// Für eine eigene Domain (z. B. englisch-thun.ch) BASE_PATH leer setzen.
const basePath = process.env.BASE_PATH ?? "/thunenglish";

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  trailingSlash: true,
  images: { unoptimized: true },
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
