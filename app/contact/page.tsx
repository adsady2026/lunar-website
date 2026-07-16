import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Get in touch with the Lunar Jewellers team. Book a demo, request a callback, or reach us by email, phone or our Chennai office.",
  path: "/contact",
});

const infoCards = [
  {
    icon: Mail,
    title: "Email",
    value: siteConfig.email.sales,
    href: `mailto:${siteConfig.email.sales}`,
  },
  {
    icon: Phone,
    title: "Phone",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
  },
  {
    icon: MapPin,
    title: "Office",
    value: `${siteConfig.address.city}, ${siteConfig.address.state}`,
    href: "#map",
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: siteConfig.hours,
    href: undefined,
  },
];

export default function ContactPage() {
  const mapQuery = encodeURIComponent(
    `${siteConfig.address.line1}, ${siteConfig.address.line2}, ${siteConfig.address.city}, ${siteConfig.address.state}`
  );

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Talk About Your Business"
        description="Whether you want a demo, have a question, or want to request a callback — our team typically responds within one business day."
      />

      <section id="callback" className="py-24 sm:py-32">
        <div className="container grid gap-16 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Reveal className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {infoCards.map((card) => (
                <a
                  key={card.title}
                  href={card.href}
                  className="rounded-3xl border border-gold/15 bg-white p-6 shadow-glass transition-colors hover:border-gold/40 dark:bg-secondary/60 dark:shadow-glass-dark"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold-gradient text-primary">
                    <card.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-sm font-semibold">{card.title}</h3>
                  <p className="mt-1.5 text-sm text-ink/60 dark:text-white/55">{card.value}</p>
                </a>
              ))}
            </Reveal>

            <div id="map" className="mt-6 scroll-mt-28">
              <Reveal delay={0.15} className="overflow-hidden rounded-3xl border border-gold/15 shadow-glass dark:shadow-glass-dark">
                <iframe
                  title="Lunar Jewellers office location"
                  src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                  loading="lazy"
                  className="h-72 w-full grayscale-[20%]"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
