"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type RevealProps = React.ComponentProps<"div"> & {
  /** Stagger offset in ms. Keep between 40–80ms per sibling. */
  delay?: number;
};

/**
 * Fades content up as it enters the viewport, once.
 *
 * Enter-only by design: re-hiding content when the user scrolls back up
 * reads as a rendering bug, not as polish. The observer disconnects after
 * the first intersection so there is no scroll listener left running.
 */
export function Reveal({ delay = 0, className, style, ...props }: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      // Fire slightly before the element is fully in view so the motion
      // finishes around the moment it reaches comfortable reading position.
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible}
      className={cn("reveal", className)}
      style={{ ...style, "--reveal-delay": `${delay}ms` } as React.CSSProperties}
      {...props}
    />
  );
}
