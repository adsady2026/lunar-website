"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PlayCircle, Smartphone, ArrowRight, Gem, TrendingUp, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-surface pb-20 pt-36 dark:bg-primary sm:pt-40">
      <div aria-hidden="true" className="absolute inset-0 bg-noise opacity-40" />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-radial-glow"
      />
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        className="absolute -right-32 top-24 h-72 w-72 rounded-full border border-gold/20 sm:h-96 sm:w-96"
      />
      <motion.div
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        className="absolute -left-24 bottom-0 h-56 w-56 rounded-full border border-gold/10 sm:h-80 sm:w-80"
      />

      <div className="container relative grid items-center gap-16 lg:grid-cols-2">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark dark:text-gold"
          >
            <Gem className="h-3.5 w-3.5" aria-hidden="true" />
            The B2B Jewellery Platform
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl"
          >
            Modern Jewellery
            <br />
            Business <span className="text-gradient-gold">Starts Here.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-ink/70 dark:text-white/60 sm:text-lg"
          >
            Lunar Jewellers is the digital catalogue and order platform built
            for jewellery shop owners, wholesalers, distributors and
            manufacturers — replacing paper catalogues with a single, elegant
            application.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button href="/download" size="lg">
              <Smartphone className="h-4 w-4" aria-hidden="true" />
              Download App
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Book Demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="#overview" variant="ghost" size="lg">
              <PlayCircle className="h-5 w-5" aria-hidden="true" />
              Watch Overview
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-14 flex items-center gap-8 border-t border-gold/10 pt-8"
          >
            <div>
              <p className="font-display text-2xl font-semibold text-gold">500+</p>
              <p className="text-xs text-ink/60 dark:text-white/50">Retailers</p>
            </div>
            <div className="h-8 w-px bg-gold/20" />
            <div>
              <p className="font-display text-2xl font-semibold text-gold">10K+</p>
              <p className="text-xs text-ink/60 dark:text-white/50">Products</p>
            </div>
            <div className="h-8 w-px bg-gold/20" />
            <div>
              <p className="font-display text-2xl font-semibold text-gold">99.9%</p>
              <p className="text-xs text-ink/60 dark:text-white/50">Uptime</p>
            </div>
          </motion.div>
        </div>

        <div className="relative mx-auto hidden w-full max-w-md lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: -4 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto aspect-[9/18.5] w-64 overflow-hidden rounded-[2.75rem] border-8 border-primary bg-secondary p-1.5 shadow-2xl dark:border-white/10"
          >
            <div className="relative h-full w-full overflow-hidden rounded-[2.15rem]">
              <Image
                src="/app-screens/home.jpeg"
                alt="Lunar Jewellers app home screen"
                fill
                sizes="256px"
                className="object-cover"
                priority
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="glass absolute -left-10 top-16 flex items-center gap-3 rounded-2xl p-4 shadow-glass dark:shadow-glass-dark"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 text-gold">
              <TrendingUp className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs text-ink/50 dark:text-white/50">Order Requests</p>
              <p className="font-display text-lg font-semibold">+128 today</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="glass absolute -right-8 bottom-24 flex items-center gap-3 rounded-2xl p-4 shadow-glass dark:shadow-glass-dark"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 text-gold">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs text-ink/50 dark:text-white/50">Secure Login</p>
              <p className="font-display text-sm font-semibold">Verified Business</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
