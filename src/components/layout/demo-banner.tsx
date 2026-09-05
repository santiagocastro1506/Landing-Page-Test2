import { ArrowUpRight } from "lucide-react";

import { REPO_URL } from "@/lib/content";

/**
 * Honesty bar.
 *
 * The page is a design exercise: the testimonials name people who do not
 * exist and the metrics are invented. Presented on a public URL without a
 * label, that reads as a real company making real claims. This states what
 * the page is before anyone scrolls, and links to the source.
 *
 * Deliberately not sticky — it does its job on arrival, and the footer
 * repeats the disclaimer for anyone who lands mid-page.
 */
export function DemoBanner() {
  return (
    <div className="bg-brand-deep text-primary-foreground">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2.5 sm:px-8">
        <p className="text-[0.8125rem] leading-snug text-primary-foreground/80">
          <span className="font-medium text-primary-foreground">
            Proyecto de demostración.
          </span>{" "}
          <span className="hidden sm:inline">
            Las empresas, los testimonios y las cifras son ficticios.
          </span>
          <span className="sm:hidden">Contenido ficticio.</span>
        </p>

        <a
          href={REPO_URL}
          target="_blank"
          rel="noreferrer noopener"
          className="-m-2 inline-flex shrink-0 items-center gap-1 rounded-lg p-2 text-[0.8125rem] font-medium whitespace-nowrap text-primary-foreground/80 transition-colors duration-200 hover:text-primary-foreground focus-visible:ring-3 focus-visible:ring-white/30 focus-visible:outline-none"
        >
          Ver el código
          <ArrowUpRight aria-hidden className="size-3.5" />
        </a>
      </div>
    </div>
  );
}
