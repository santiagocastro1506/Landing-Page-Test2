import { CompanyWordmark } from "@/components/brand/company-wordmark";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { TESTIMONIALS, TRUSTED_COMPANIES } from "@/lib/content";

export function SocialProof() {
  return (
    <section
      id="confianza"
      className="scroll-mt-24 border-y border-hairline bg-surface-sunken py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-center text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
            Industrias locales que ya confían en nosotros
          </p>
        </Reveal>

        <Reveal delay={80}>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
            {TRUSTED_COMPANIES.map((company, index) => (
              <li key={company}>
                <CompanyWordmark name={company} index={index} />
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} className="mt-20">
          <SectionHeading
            eyebrow="Lo que dicen"
            title="Operaciones reales, no intenciones"
            lede="Tres socios de la red describen qué cambió desde que su excedente dejó de ser un costo de disposición."
          />
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial, index) => (
            <Reveal key={testimonial.id} delay={index * 70}>
              <Card className="lift h-full rounded-2xl bg-surface p-2 ring-0 shadow-[var(--shadow-soft)]">
                {/*
                  min-w-0 all the way down: a flex item defaults to
                  min-width:auto, so any nowrap descendant inflates the
                  minimum size and pushes the whole column past the card.
                */}
                <CardContent className="flex min-w-0 flex-1 px-4 py-3">
                  <figure className="flex min-w-0 flex-1 flex-col gap-6">
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden
                      className="size-6 shrink-0 fill-brand-line"
                    >
                      <path d="M9.5 5.5C6.4 7 4.5 9.7 4.5 13.2c0 3.2 1.9 5.3 4.5 5.3 2.2 0 3.9-1.6 3.9-3.7 0-2-1.4-3.5-3.3-3.5-.4 0-.8.1-1 .2.4-1.7 2-3.3 4-4.2l-3.1-1.8Zm10 0C16.4 7 14.5 9.7 14.5 13.2c0 3.2 1.9 5.3 4.5 5.3 2.2 0 3.9-1.6 3.9-3.7 0-2-1.4-3.5-3.3-3.5-.4 0-.8.1-1 .2.4-1.7 2-3.3 4-4.2l-3.1-1.8Z" />
                    </svg>

                    <blockquote className="flex-1 text-[0.9375rem] leading-relaxed text-pretty">
                      {testimonial.quote}
                    </blockquote>

                    <figcaption className="flex items-center gap-3 border-t border-hairline pt-5">
                      <Avatar className="size-9 shrink-0">
                        <AvatarFallback className="bg-brand-soft text-[0.8125rem] font-semibold text-brand">
                          {testimonial.initials}
                        </AvatarFallback>
                      </Avatar>
                      {/*
                        Names and job titles wrap, never truncate — cutting
                        "Grupo Rivas Construcció…" is worse than a second line.
                      */}
                      <div className="min-w-0 leading-tight">
                        <p className="text-sm font-medium">{testimonial.name}</p>
                        <p className="text-[0.8125rem] text-muted-foreground text-pretty">
                          {testimonial.role}, {testimonial.company}
                        </p>
                      </div>
                    </figcaption>
                  </figure>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
