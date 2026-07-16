"use client";

import { useState } from "react";
import Image from "next/image";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { appScreens } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function AppShowcase() {
  const [active, setActive] = useState(0);
  const activeScreen = appScreens[active];

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial-glow"
      />
      <div className="container relative">
        <SectionHeading
          eyebrow="Mobile App"
          title="Your Entire Catalogue, In Their Pocket"
          description="A native mobile experience your buyers will actually enjoy using — fast, elegant and built for daily business."
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 mx-auto lg:order-1">
            <div className="relative mx-auto aspect-[9/18.5] w-64 overflow-hidden rounded-[2.75rem] border-8 border-primary bg-secondary p-1.5 shadow-2xl dark:border-white/10">
              <div className="relative h-full w-full overflow-hidden rounded-[2.15rem]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    {activeScreen && (
                      <Image
                        src={activeScreen.image}
                        alt={`Lunar Jewellers app — ${activeScreen.title} screen`}
                        fill
                        sizes="256px"
                        className="object-cover"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="order-1 grid grid-cols-2 gap-3 lg:order-2">
            {appScreens.map((screen, i) => {
              const Icon = (Icons[screen.icon as keyof typeof Icons] as LucideIcon) ?? Icons.Smartphone;
              const isActive = active === i;
              return (
                <button
                  key={screen.title}
                  onClick={() => setActive(i)}
                  className={cn(
                    "flex flex-col items-start gap-3 rounded-2xl border p-5 text-left transition-all duration-300",
                    isActive
                      ? "border-gold bg-gold/10 shadow-gold"
                      : "border-gold/10 hover:border-gold/30 hover:bg-gold/5"
                  )}
                >
                  <Icon
                    className={cn("h-5 w-5", isActive ? "text-gold" : "text-ink/40 dark:text-white/40")}
                    aria-hidden="true"
                  />
                  <span className="font-display text-sm font-semibold">{screen.title}</span>
                  <span className="text-xs leading-relaxed text-ink/55 dark:text-white/50">
                    {screen.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
