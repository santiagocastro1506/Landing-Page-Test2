import type { NextConfig } from "next";

/**
 * GitHub Pages serves project sites from `/<repo>`, and Next inlines that
 * prefix into the client bundle at build time, so it cannot be resolved at
 * runtime. The deploy workflow sets these; both stay empty for `npm run dev`
 * and for any host that serves the site from a root domain.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // The site does no server work — no route handlers, no server actions, no
  // dynamic routes — so it ships as plain files.
  output: "export",
  basePath,
  // Emits `index.html` per route, which is what static hosts expect.
  trailingSlash: true,
  // No `next/image` today, but the default loader needs a server, so this
  // keeps a future image from breaking the export with a cryptic error.
  images: { unoptimized: true },
};

export default nextConfig;
