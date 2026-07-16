"use client";

import * as Icons from "lucide-react";
import { motion } from "framer-motion";
import { features } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, staggerItem } from "@/components/ui/Reveal";
import type { LucideIcon } from "lucide-react";

export function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Platform Features"
          title="Everything Your Catalogue Business Needs"
          description="Built specifically for the jewellery trade — from catalogue management to order fulfilment, in one elegant workspace."
        />

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = (Icons[feature.icon as keyof typeof Icons] as LucideIcon) ?? Icons.Sparkles;
            return (
              <motion.div
                key={feature.title}
                variants={staggerItem}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-3xl border border-gold/10 bg-white p-7 shadow-glass dark:border-white/5 dark:bg-secondary/60 dark:shadow-glass-dark"
              >
                <div
                  aria-hidden="true"
                  className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gold/5 transition-transform duration-500 group-hover:scale-150"
                />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-gradient text-primary">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="relative mt-5 font-display text-lg font-semibold">
                  {feature.title}
                </h3>
                <p className="relative mt-2.5 text-sm leading-relaxed text-ink/65 dark:text-white/55">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
