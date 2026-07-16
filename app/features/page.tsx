import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { Features } from "@/components/sections/Features";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Comparison } from "@/components/sections/Comparison";
import { ContactCta } from "@/components/sections/ContactCta";

export const metadata: Metadata = buildMetadata({
  title: "Features",
  description:
    "Explore every feature of the Lunar Jewellers platform — digital catalogues, order requests, WhatsApp integration, admin dashboard, cloud sync and more.",
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform Features"
        title="A Complete Toolkit for the Modern Jewellery Business"
        description="Every feature in Lunar Jewellers is designed around one goal: helping jewellery businesses showcase, sell and grow with less friction."
      />
      <Features />
      <HowItWorks />
      <Comparison />
      <ContactCta />
    </>
  );
}
