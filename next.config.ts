import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site does no server work — no route handlers, no server actions, no
  // dynamic routes — so it ships as plain files. Vercel serves the export
  // directly, and it stays portable to any static host.
  output: "export",
  // Emits `index.html` per route, which is what static hosts expect.
  trailingSlash: true,
  // No `next/image` today, but the default loader needs a server, so this
  // keeps a future image from breaking the export with a cryptic error.
  images: { unoptimized: true },
};

export default nextConfig;
