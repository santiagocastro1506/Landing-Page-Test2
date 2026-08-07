import { EarlyAccessForm } from "@/components/shared/early-access-form";
import { Reveal } from "@/components/shared/reveal";
import { Badge } from "@/components/ui/badge";
import { HERO_STATS } from "@/lib/content";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden">
      {/*
        Backdrop is two flat, low-contrast layers: a single-hue wash and a
        hairline dot grid, both masked out before they reach the content.
        No multi-hue blobs — a saturated gradient would read as generic.
      */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 65% 50% at 50% -12%, var(--brand-soft), transparent 72%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, var(--border) 1px, transparent 0)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse 72% 58% at 50% 0%, black 10%, transparent 72%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 72% 58% at 50% 0%, black 10%, transparent 72%)",
            opacity: 0.55,
          }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          {/*
            Nothing above the fold animates in.

            The headline is the LCP element: wrapping it in a scroll reveal
            means it renders at opacity 0 and only becomes visible after
            hydration and the observer fire, which pushes LCP back for no
            benefit the visitor asked for. Emil's first question is "should
            this animate at all?" — for the one thing people came to read,
            the answer is no. Motion starts below the fold.
          */}
          <Badge
            variant="outline"
            className="h-7 gap-2 rounded-full border-brand-line bg-surface px-3 text-[0.8125rem] font-medium text-foreground shadow-[var(--shadow-soft-sm)]"
          >
            <span aria-hidden className="size-1.5 rounded-full bg-brand" />
            Programa piloto abierto · Cupo limitado por región
          </Badge>

          <h1 className="mt-7 font-display text-[clamp(2.5rem,1.6rem+3.8vw,4.25rem)] leading-[1.06] tracking-[-0.02em] text-balance">
            Lo que sobra en tu planta es{" "}
            <span className="marker">materia prima</span> en la de al lado
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground text-pretty sm:text-lg">
            El mercado B2B donde empresas de manufactura y construcción venden o
            intercambian sus excedentes de material. Menos residuo que pagar por
            retirar, menos insumo que comprar a precio de lista, y todo dentro de
            tu propio radio logístico.
          </p>

          <div id="acceso" className="mt-9 w-full max-w-md scroll-mt-28 text-left">
            <EarlyAccessForm />
          </div>
        </div>

        {/* The stats strip sits at or below the fold, so it can afford motion. */}
        <Reveal className="mt-16 sm:mt-20">
          <dl className="mx-auto grid max-w-3xl grid-cols-1 gap-px overflow-hidden rounded-2xl bg-hairline ring-1 ring-hairline sm:grid-cols-3">
            {HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                // Reversed so the figure reads first while the DOM keeps the
                // required <dt> → <dd> order.
                className="flex flex-col-reverse items-center gap-1 bg-surface px-6 py-6 text-center"
              >
                <dt className="text-sm text-muted-foreground">{stat.label}</dt>
                <dd className="tabular font-display text-3xl leading-none tracking-[-0.01em]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
