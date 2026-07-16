"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Gem, Home, LifeBuoy } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-primary px-6 text-center text-white">
      <div aria-hidden="true" className="absolute inset-0 bg-noise opacity-20" />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial-glow"
      />
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-gold/30 bg-gold/5"
        >
          <Gem className="h-9 w-9 text-gold" aria-hidden="true" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-8 font-display text-7xl font-semibold text-gradient-gold sm:text-8xl"
        >
          404
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-4 font-display text-2xl font-semibold sm:text-3xl"
        >
          This Page Has Been Misplaced
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mx-auto mt-3 max-w-md text-sm text-white/55"
        >
          The page you&apos;re looking for doesn&apos;t exist or may have
          been moved. Let&apos;s get you back on track.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button href="/" size="lg">
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Button>
          <Button href="/support" variant="outline" size="lg">
            <LifeBuoy className="h-4 w-4" aria-hidden="true" />
            Contact Support
          </Button>
        </motion.div>

        <p className="mt-12 text-xs text-white/30">
          Or explore:{" "}
          <Link href="/features" className="text-gold hover:underline">
            Features
          </Link>
          {" · "}
          <Link href="/about" className="text-gold hover:underline">
            About
          </Link>
          {" · "}
          <Link href="/download" className="text-gold hover:underline">
            Download
          </Link>
        </p>
      </div>
    </section>
  );
}
