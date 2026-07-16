"use client";

import * as Icons from "lucide-react";
import { motion } from "framer-motion";
import { howItWorks } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { LucideIcon } from "lucide-react";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative bg-primary py-24 text-white sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 bg-noise opacity-20" />
      <div className="container relative">
        <SectionHeading
          eyebrow="How It Works"
          title="From Download to Delivery in Five Steps"
          description="A streamlined workflow designed to take your business from sign up to your first order request in a single session."
          className="text-white [&_p]:text-white/60"
        />

        <div className="relative mt-20">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-8 hidden h-px w-full max-w-5xl -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/30 to-transparent lg:block"
          />
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {howItWorks.map((step, i) => {
              const Icon = (Icons[step.icon as keyof typeof Icons] as LucideIcon) ?? Icons.Circle;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex flex-col items-center text-center lg:items-center"
                >
                  <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-gold/30 bg-primary shadow-gold">
                    <Icon className="h-6 w-6 text-gold" aria-hidden="true" />
                  </span>
                  <span className="mt-4 font-display text-xs text-gold/60">{step.number}</span>
                  <h3 className="mt-1 font-display text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 max-w-[220px] text-sm text-white/55">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
