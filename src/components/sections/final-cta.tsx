import { EarlyAccessForm } from "@/components/shared/early-access-form";
import { Reveal } from "@/components/shared/reveal";

export function FinalCta() {
  return (
    <section id="join" className="scroll-mt-24 px-5 pb-20 sm:px-8 sm:pb-28">
      <Reveal>
        <div className="relative isolate mx-auto max-w-5xl overflow-hidden rounded-3xl bg-brand-deep px-6 py-16 text-primary-foreground shadow-[var(--shadow-soft-lg)] sm:px-14 sm:py-20">
          {/* Same dot grid as the hero, inverted — bookends the page. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, oklch(1 0 0 / 0.16) 1px, transparent 0)",
              backgroundSize: "28px 28px",
              maskImage:
                "radial-gradient(ellipse 70% 70% at 50% 0%, black, transparent 70%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 70% 70% at 50% 0%, black, transparent 70%)",
            }}
          />

          <div className="mx-auto max-w-xl text-center">
            <h2 className="font-display text-[clamp(2rem,1.5rem+2.2vw,3rem)] leading-[1.1] tracking-[-0.02em] text-balance">
              Your surplus already has a buyer. They just have not met yet.
            </h2>
            <p className="mx-auto mt-5 max-w-md text-[1.0625rem] leading-relaxed text-primary-foreground/70 text-pretty">
              Leave your work email and we will open your account on the
              network. No lock-in, no signup fee, and your first catalog
              configured the same day.
            </p>

            <div className="mx-auto mt-9 max-w-md text-left">
              <EarlyAccessForm tone="inverted" />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
