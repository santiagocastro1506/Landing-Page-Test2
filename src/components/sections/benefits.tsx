import { MapPin, Recycle, TrendingDown } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BENEFITS } from "@/lib/content";

// Icons stay out of the content module so copy has no React dependency.
const ICONS = {
  waste: Recycle,
  savings: TrendingDown,
  logistics: MapPin,
} as const;

export function Benefits() {
  return (
    <section id="benefits" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Why join"
            title="Three reasons that show up on the balance sheet"
            lede="This is not a corporate image program. It is inventory you stop throwing away, input you stop buying and freight you stop paying for."
          />
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit, index) => {
            const Icon = ICONS[benefit.id as keyof typeof ICONS];

            return (
              <Reveal key={benefit.id} delay={index * 70}>
                <Card
                  className="lift group/benefit h-full rounded-2xl bg-surface p-2 ring-0 shadow-[var(--shadow-soft)]"
                >
                  <CardHeader className="px-4 pt-3">
                    <span
                      aria-hidden
                      className="mb-4 flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand ring-1 ring-brand-line transition-transform duration-300 ease-out group-hover/benefit:scale-105"
                    >
                      <Icon className="size-5" strokeWidth={1.75} />
                    </span>
                    <CardTitle className="text-[1.0625rem] font-semibold tracking-[-0.01em]">
                      {benefit.title}
                    </CardTitle>
                    <CardDescription className="mt-1.5 leading-relaxed text-pretty">
                      {benefit.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="mt-auto px-4 pb-3">
                    <div className="flex items-baseline gap-2.5 border-t border-hairline pt-4">
                      <span className="tabular font-display text-2xl leading-none text-brand">
                        {benefit.metric}
                      </span>
                      <span className="text-[0.8125rem] leading-snug text-muted-foreground">
                        {benefit.metricLabel}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
