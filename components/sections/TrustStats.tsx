"use client";

import { trustStats } from "@/lib/data";
import { Reveal, StaggerGroup, staggerItem } from "@/components/ui/Reveal";
import { motion } from "framer-motion";

export function TrustStats() {
  return (
    <section id="overview" className="relative border-y border-gold/10 bg-primary py-16 text-white sm:py-20">
      <div className="container">
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Trusted by Jewellery Businesses Nationwide
          </p>
        </Reveal>
        <StaggerGroup className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {trustStats.map((stat) => (
            <motion.div key={stat.label} variants={staggerItem} className="text-center">
              <p className="font-display text-4xl font-semibold text-gradient-gold sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-white/60">{stat.label}</p>
            </motion.div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
