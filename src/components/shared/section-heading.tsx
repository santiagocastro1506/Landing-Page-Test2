import { cn } from "@/lib/utils";

/**
 * Shared section header so eyebrow → title → lede keeps the same rhythm
 * and the same type scale everywhere on the page.
 */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  align?: "center" | "start";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className,
      )}
    >
      <span
        className={cn(
          "inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase",
          align === "center" && "justify-center",
        )}
      >
        <span aria-hidden className="h-px w-6 bg-brand-line" />
        {eyebrow}
      </span>

      <h2 className="font-display text-[clamp(1.875rem,1.35rem+2.2vw,2.75rem)] leading-[1.12] tracking-[-0.015em] text-balance">
        {title}
      </h2>

      {lede ? (
        <p className="text-[1.0625rem] leading-relaxed text-muted-foreground text-pretty">
          {lede}
        </p>
      ) : null}
    </div>
  );
}
