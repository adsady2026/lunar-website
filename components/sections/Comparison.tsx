"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";
import { comparisonRows } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Comparison() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Why Choose Lunar"
          title="Traditional Catalogues vs. Lunar Jewellers"
          description="See exactly why forward-thinking jewellery businesses are making the switch."
        />

        <div className="mx-auto mt-16 max-w-4xl overflow-hidden rounded-3xl border border-gold/15 shadow-glass dark:shadow-glass-dark">
          <div className="grid grid-cols-2 bg-primary text-white">
            <div className="p-5 text-center font-display text-sm font-semibold sm:text-base">
              Traditional Catalogue
            </div>
            <div className="p-5 text-center font-display text-sm font-semibold text-gold sm:text-base">
              Lunar Jewellers
            </div>
          </div>
          {comparisonRows.map((row, i) => (
            <motion.div
              key={row.traditional}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="grid grid-cols-2 border-t border-gold/10 bg-white dark:bg-secondary/60"
            >
              <div className="flex items-center justify-center gap-2 p-5 text-center text-sm text-ink/50 dark:text-white/45">
                <X className="h-4 w-4 shrink-0 text-red-400/70" aria-hidden="true" />
                <span>{row.traditional}</span>
              </div>
              <div className="flex items-center justify-center gap-2 border-l border-gold/10 bg-gold/[0.04] p-5 text-center text-sm font-medium">
                <Check className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{row.lunar}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
