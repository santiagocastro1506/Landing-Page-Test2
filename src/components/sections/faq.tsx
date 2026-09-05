import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/lib/content";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Questions"
            title="What companies ask before joining"
            lede="If something is not covered here, write to us and we will answer it on the onboarding call."
          />
        </Reveal>

        <Reveal delay={80} className="mt-12">
          {/*
            Single-open accordion: with six items, allowing several open at
            once turns the section into a wall of text and buries the CTA.
          */}
          <Accordion
            type="single"
            collapsible
            className="overflow-hidden rounded-2xl bg-surface px-5 shadow-[var(--shadow-soft)] sm:px-6"
          >
            {FAQS.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="border-hairline"
              >
                <AccordionTrigger className="gap-6 py-5 text-[0.9375rem] font-medium text-balance transition-colors duration-200 hover:text-brand hover:no-underline **:data-[slot=accordion-trigger-icon]:mt-0.5 **:data-[slot=accordion-trigger-icon]:transition-colors **:data-[slot=accordion-trigger-icon]:duration-200">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pr-8 pb-6 leading-relaxed text-muted-foreground text-pretty">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
