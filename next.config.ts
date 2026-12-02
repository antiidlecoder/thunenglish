import type { NextConfig } from "next";

// Die Seite liegt im Hauptverzeichnis der Domain. Nur für ein Unterverzeichnis
// (z. B. GitHub Pages unter /thunenglish) BASE_PATH setzen.
const basePath = process.env.BASE_PATH ?? "";

// Öffentliche Adresse für Canonical, Sitemap & Co.: NEXT_PUBLIC_SITE_URL, sonst die
// Produktions-Domain, die Vercel beim Build mitgibt, sonst localhost.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_SITE_URL: siteUrl },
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
