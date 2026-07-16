import { faqItems } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "./FaqAccordion";
import { Reveal } from "@/components/ui/Reveal";

export function FaqSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Everything you need to know about the Lunar Jewellers platform."
        />
        <Reveal delay={0.15} className="mt-16">
          <FaqAccordion items={faqItems.slice(0, 6)} />
        </Reveal>
      </div>
    </section>
  );
}
