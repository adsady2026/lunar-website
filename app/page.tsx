import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { Hero } from "@/components/sections/Hero";
import { TrustStats } from "@/components/sections/TrustStats";
import { Features } from "@/components/sections/Features";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { AppShowcase } from "@/components/sections/AppShowcase";
import { Comparison } from "@/components/sections/Comparison";
import { Testimonials } from "@/components/sections/Testimonials";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactCta } from "@/components/sections/ContactCta";

export const metadata: Metadata = buildMetadata({
  title: "Lunar Jewellers — Modern Jewellery Business Starts Here.",
  description:
    "Lunar Jewellers is the B2B digital catalogue and order-request platform for jewellery retailers, wholesalers, distributors and manufacturers.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStats />
      <Features />
      <HowItWorks />
      <AppShowcase />
      <Comparison />
      <Testimonials />
      <FaqSection />
      <ContactCta />
    </>
  );
}
