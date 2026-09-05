/*
  Renders the Open Graph card to src/app/opengraph-image.png.

  Why a build script instead of an `opengraph-image.tsx` route: under
  `output: "export"` Next writes that route to `out/opengraph-image` with no
  file extension, so a static host has nothing to infer the type from and
  serves it as application/octet-stream. Social scrapers reject that, and the
  preview silently never renders. A literal `.png` in the app directory is
  copied out verbatim, keeps its extension and is typed correctly by any host.

  Run via `npm run og`; `prebuild` runs it automatically before `next build`.
*/
import { createElement as h } from "react";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
// Node's ESM resolver needs the explicit file here; the bare "next/og"
// specifier only resolves inside Next's own bundler.
import { ImageResponse } from "next/og.js";

const ROOT = process.cwd();

// sRGB equivalents of the oklch tokens in globals.css — satori has no oklch.
const PAPER = "#FAF9F5";
const INK = "#1D2A23";
const PINE = "#2C4A3A";
const SAGE = "#E2EFE6";
const SAGE_LINE = "#C9DFD0";
const MUTED = "#6B7A70";

const SIZE = { width: 1200, height: 630 };
const HEADLINE =
  "What is surplus at your plant is raw material at the one next door";
const SUBTITLE = "B2B marketplace for manufacturing and construction surplus";

/** Single-sources the product name from the content module. */
async function readBrandName() {
  const source = await readFile(join(ROOT, "src/lib/content.ts"), "utf8");
  return source.match(/export const BRAND_NAME = "([^"]+)"/)?.[1] ?? "Circular Economy";
}

const [serif, sans, mark, brandName] = await Promise.all([
  readFile(join(ROOT, "src/assets/fonts/InstrumentSerif-Regular.ttf")),
  readFile(join(ROOT, "src/assets/fonts/Geist-Medium.ttf")),
  // Reuse the favicon so the card can never drift from the site's mark.
  readFile(join(ROOT, "src/app/icon.svg")),
  readBrandName(),
]);

const markSrc = `data:image/svg+xml;base64,${mark.toString("base64")}`;

const card = h(
  "div",
  {
    style: {
      position: "relative",
      height: "100%",
      width: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      backgroundColor: PAPER,
      padding: "76px 80px 84px",
      fontFamily: "Geist",
    },
  },
  h(
    "div",
    { style: { display: "flex", alignItems: "center" } },
    h("img", { src: markSrc, width: 46, height: 46 }),
    h(
      "div",
      { style: { marginLeft: 16, fontSize: 30, color: INK, letterSpacing: -0.5 } },
      brandName,
    ),
  ),
  h(
    "div",
    {
      style: {
        display: "flex",
        fontFamily: "Instrument Serif",
        fontSize: 78,
        lineHeight: 1.08,
        letterSpacing: -1.5,
        color: INK,
        maxWidth: 960,
      },
    },
    HEADLINE,
  ),
  h(
    "div",
    { style: { display: "flex", alignItems: "center", justifyContent: "space-between" } },
    /*
      Serif here is a workaround, not only a style choice. Rendered in Geist,
      satori opened uneven gaps between words — every other space came out
      roughly double width. It is the font's space metrics, not the layout:
      neither nowrap nor display:block changed it, and the same string in
      Instrument Serif spaces evenly. Geist stays on the short strings, where
      it does not show.
    */
    h(
      "div",
      {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          fontFamily: "Instrument Serif",
          fontSize: 30,
          color: MUTED,
        },
      },
      SUBTITLE,
    ),
    // The card is what actually gets shared, so the demo label travels with it.
    h(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          borderRadius: 999,
          border: `1px solid ${SAGE_LINE}`,
          backgroundColor: SAGE,
          padding: "9px 20px",
          fontSize: 20,
          letterSpacing: 1.6,
          color: PINE,
        },
      },
      "DEMO",
    ),
  ),
  h("div", {
    style: {
      position: "absolute",
      bottom: 0,
      left: 0,
      width: SIZE.width,
      height: 14,
      backgroundColor: PINE,
    },
  }),
);

const response = new ImageResponse(card, {
  ...SIZE,
  fonts: [
    { name: "Instrument Serif", data: serif, weight: 400, style: "normal" },
    { name: "Geist", data: sans, weight: 500, style: "normal" },
  ],
});

const png = Buffer.from(await response.arrayBuffer());
const target = join(ROOT, "src/app/opengraph-image.png");
await writeFile(target, png);

console.log(
  `opengraph-image.png  ${SIZE.width}x${SIZE.height}  ${(png.length / 1024).toFixed(1)} KB`,
);
