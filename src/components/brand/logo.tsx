import { BRAND_NAME } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Brand mark: two counter-rotating open rings — circulation, not a leaf.
 * Purely geometric so it stays crisp at 20px in the header and at 32px
 * in the footer, and inherits colour from its container.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("size-6", className)}
    >
      <path
        d="M12 3.5A8.5 8.5 0 1 1 3.5 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 16.5A4.5 4.5 0 1 1 16.5 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
}

export function Logo({
  className,
  markClassName,
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className={cn("size-6 text-brand", markClassName)} />
      <span className="text-[0.9375rem] leading-none font-semibold tracking-[-0.01em]">
        {BRAND_NAME}
      </span>
    </span>
  );
}
