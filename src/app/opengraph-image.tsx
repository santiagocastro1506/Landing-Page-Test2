import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { BRAND_NAME } from "@/lib/content";

export const alt =
  "Circular Economy — the B2B marketplace for surplus manufacturing and construction material";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/*
  Required by `output: "export"`: an image route is a Route Handler, and the
  static export needs to be told it renders once at build time rather than
  per request.
*/
export const dynamic = "force-static";

/*
  Link preview card, generated at build time.

  Satori only implements flexbox and a subset of CSS, so every container here
  declares `display: flex` explicitly and the palette is written as hex —
  the oklch tokens the site uses are not supported. Values below are the
  sRGB equivalents of the same tokens in globals.css.

  Fonts must be ttf/otf/woff: `next/font` serves woff2, so the two faces are
  committed under src/assets/fonts and read from disk instead.
*/
const PAPER = "#FAF9F5";
const INK = "#1D2A23";
const PINE = "#2C4A3A";
const SAGE = "#E2EFE6";
const SAGE_LINE = "#C9DFD0";
const MUTED = "#6B7A70";

export default async function OpengraphImage() {
  const [serif, sans, mark] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/fonts/InstrumentSerif-Regular.ttf")),
    readFile(join(process.cwd(), "src/assets/fonts/Geist-Medium.ttf")),
    // Reuse the favicon so the mark can never drift from the one on the site.
    readFile(join(process.cwd(), "src/app/icon.svg")),
  ]);

  const markSrc = `data:image/svg+xml;base64,${mark.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: PAPER,
          padding: "76px 80px 84px",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={markSrc} width={46} height={46} alt="" />
          <div
            style={{
              marginLeft: 16,
              fontSize: 30,
              color: INK,
              letterSpacing: -0.5,
            }}
          >
            {BRAND_NAME}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontFamily: "Instrument Serif",
            fontSize: 78,
            lineHeight: 1.08,
            letterSpacing: -1.5,
            color: INK,
            maxWidth: 960,
          }}
        >
          What is surplus at your plant is raw material at the one next door
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/*
            Serif here is a workaround, not only a style choice. Rendered in
            Geist, satori opened uneven gaps between words — every other space
            came out roughly double width. It is the font's space metrics, not
            the layout: neither nowrap nor display:block changed it, and the
            same string in Instrument Serif spaces evenly. Geist stays on the
            short strings (wordmark, chip) where it does not show.
          */}
          <div
            style={{
              display: "block",
              whiteSpace: "nowrap",
              fontFamily: "Instrument Serif",
              fontSize: 30,
              color: MUTED,
            }}
          >
            B2B marketplace for manufacturing and construction surplus
          </div>

          {/* The card is what gets shared, so the demo label travels with it. */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: 999,
              border: `1px solid ${SAGE_LINE}`,
              backgroundColor: SAGE,
              padding: "9px 20px",
              fontSize: 20,
              letterSpacing: 1.6,
              color: PINE,
            }}
          >
            DEMO
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: size.width,
            height: 14,
            backgroundColor: PINE,
          }}
        />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Instrument Serif", data: serif, weight: 400, style: "normal" },
        { name: "Geist", data: sans, weight: 500, style: "normal" },
      ],
    },
  );
}
