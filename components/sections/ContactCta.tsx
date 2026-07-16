"use client";

import { motion } from "framer-motion";
import { Smartphone, CalendarClock, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ContactCta() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2.5rem] bg-primary px-8 py-16 text-center text-white sm:px-16 sm:py-20"
        >
          <div
            aria-hidden="true"
            className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-radial-glow"
          />
          <span className="relative inline-block rounded-full border border-gold/40 bg-gold/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Let&apos;s Get Started
          </span>
          <h2 className="relative mt-6 font-display text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
            Ready to Modernise Your
            <br className="hidden sm:block" /> Jewellery Business?
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-white/60">
            Join 500+ jewellery businesses already using Lunar to showcase
            their catalogue and streamline order requests.
          </p>
          <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact" size="lg">
              <CalendarClock className="h-4 w-4" aria-hidden="true" />
              Book a Demo
            </Button>
            <Button href="/contact#callback" variant="outline" size="lg">
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              Request Callback
            </Button>
            <Button href="/download" variant="ghost" size="lg">
              <Smartphone className="h-4 w-4" aria-hidden="true" />
              Download App
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
