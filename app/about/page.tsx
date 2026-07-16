import type { Metadata } from "next";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, StaggerGroup, staggerItem } from "@/components/ui/Reveal";
import { ContactCta } from "@/components/sections/ContactCta";
import { coreValues } from "@/lib/data";
import { MotionDiv } from "@/components/ui/MotionPrimitives";
import Image from "next/image";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "Learn the story behind Lunar Jewellers — our mission, vision, core values and the journey to becoming India's modern B2B jewellery catalogue platform.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Lunar Jewellers"
        title="Building the Operating System for Jewellery Trade"
        description="We're a team of jewellery-industry veterans and product engineers on a mission to bring the trade into the digital age — without losing what makes it timeless."
      />

      <div className="flex justify-center pt-16 sm:pt-20">
        <Reveal className="rounded-3xl bg-white px-10 py-8 shadow-glass">
          <Image
            src="/logo-stacked.png"
            alt="Lunar Jewellers — Symbolising Constant and Changing"
            width={1380}
            height={1289}
            className="h-40 w-auto sm:h-48"
          />
        </Reveal>
      </div>

      <section className="py-24 sm:py-32">
        <div className="container grid gap-16 lg:grid-cols-2">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Our Story
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">
              Founded on a Simple Observation
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/70 dark:text-white/60">
              <p>
                Lunar Jewellers began in {"2021"} when our founders — veterans
                of India&apos;s jewellery manufacturing and wholesale trade —
                noticed a persistent gap: while nearly every industry had
                moved to digital catalogues and structured ordering, jewellery
                businesses were still relying on printed books, courier
                samples and endless phone calls.
              </p>
              <p>
                We built Lunar to close that gap without compromising the
                trust and relationships the trade is built on. Every design
                decision — from our minimal interface to our WhatsApp order
                handoff — was made to feel like a natural extension of how
                jewellery businesses already work, just faster and more
                reliable.
              </p>
              <p>
                Today, Lunar powers catalogue and order workflows for over
                500 retail partners and a growing network of distributors and
                manufacturers across India.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2">
            <Reveal delay={0.1} className="rounded-3xl border border-gold/15 bg-white p-8 shadow-glass dark:bg-secondary/60 dark:shadow-glass-dark">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-gradient text-primary">
                <Icons.Target className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold">Our Mission</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/65 dark:text-white/55">
                To give every jewellery business — regardless of size — access
                to a modern, trustworthy digital catalogue and ordering
                platform built for their trade.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="rounded-3xl border border-gold/15 bg-white p-8 shadow-glass dark:bg-secondary/60 dark:shadow-glass-dark">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-gradient text-primary">
                <Icons.Eye className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold">Our Vision</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/65 dark:text-white/55">
                A future where every jewellery transaction between businesses
                — from browsing to order confirmation — happens on a single,
                elegant platform.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-primary py-24 text-white sm:py-32">
        <div className="container">
          <SectionHeading
            eyebrow="Core Values"
            title="What Guides Us Every Day"
            className="text-white [&_p]:text-white/60"
          />
          <StaggerGroup className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value) => {
              const Icon = (Icons[value.icon as keyof typeof Icons] as LucideIcon) ?? Icons.Sparkles;
              return (
                <MotionDiv
                  key={value.title}
                  variants={staggerItem}
                  className="glass rounded-3xl p-7 text-center"
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/10 text-gold">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-semibold">{value.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/55">
                    {value.description}
                  </p>
                </MotionDiv>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
