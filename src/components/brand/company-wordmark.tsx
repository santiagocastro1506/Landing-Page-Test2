import { cn } from "@/lib/utils";

/**
 * Placeholder wordmarks for the fictional member companies.
 *
 * Real customer logos would be SVGs supplied by each brand; until then a
 * geometric glyph plus the company name keeps the row visually varied
 * without faking anyone's identity or shipping blurry raster mockups.
 */
const GLYPHS = [
  // Stacked planks — timber
  <g key="a">
    <rect x="3" y="5" width="14" height="3" rx="1.5" />
    <rect x="3" y="10.5" width="14" height="3" rx="1.5" opacity="0.55" />
    <rect x="3" y="16" width="9" height="3" rx="1.5" opacity="0.3" />
  </g>,
  // Beam cross-section — steel
  <g key="b">
    <path d="M4 4h12M4 20h12M10 4v16" strokeWidth="2.5" strokeLinecap="round" fill="none" stroke="currentColor" />
  </g>,
  // Nested arcs — construction
  <g key="c">
    <path d="M3 19a9 9 0 0 1 18 0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M8 19a4 4 0 0 1 8 0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
  </g>,
  // Weave — textiles
  <g key="d">
    <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <path d="M9 4v16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" fill="none" />
  </g>,
  // Hexagon — polymers
  <g key="e">
    <path
      d="M12 3.5 19.5 7.75v8.5L12 20.5 4.5 16.25v-8.5z"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
  </g>,
  // Aggregate blocks — cement
  <g key="f">
    <rect x="3.5" y="12.5" width="7" height="7" rx="1.5" />
    <rect x="13.5" y="12.5" width="7" height="7" rx="1.5" opacity="0.55" />
    <rect x="8.5" y="4" width="7" height="7" rx="1.5" opacity="0.3" />
  </g>,
];

export function CompanyWordmark({
  name,
  index,
  className,
}: {
  name: string;
  index: number;
  className?: string;
}) {
  const glyph = GLYPHS[index % GLYPHS.length];

  return (
    <div
      className={cn(
        "flex items-center gap-2.5 text-muted-foreground transition-colors duration-300 ease-out hover:text-foreground",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" aria-hidden className="size-5 shrink-0 fill-current">
        {glyph}
      </svg>
      <span className="text-sm font-semibold tracking-[-0.01em] whitespace-nowrap">
        {name}
      </span>
    </div>
  );
}
