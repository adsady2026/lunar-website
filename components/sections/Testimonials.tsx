"use client";

import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, staggerItem } from "@/components/ui/Reveal";
import { motion } from "framer-motion";

export function Testimonials() {
  return (
    <section className="relative bg-primary py-24 text-white sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 bg-noise opacity-20" />
      <div className="container relative">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by Businesses Across India"
          description="Hear from the retailers, wholesalers and distributors who've made the switch to Lunar."
          className="text-white [&_p]:text-white/60"
        />

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <motion.figure
              key={t.name}
              variants={staggerItem}
              className="glass relative rounded-3xl p-8"
            >
              <Quote className="h-8 w-8 text-gold/40" aria-hidden="true" />
              <blockquote className="mt-4 text-base leading-relaxed text-white/80">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-gradient font-display text-sm font-semibold text-primary">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-white/50">
                    {t.role}, {t.company}
                  </p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
