import type { Metadata } from "next";
import { Mail, MessageCircle, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SupportTicketForm } from "@/components/sections/SupportTicketForm";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { faqItems } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Support",
  description:
    "Get help from the Lunar Jewellers support team — submit a ticket, reach us via email or WhatsApp, or browse frequently asked questions.",
  path: "/support",
});

const channels = [
  {
    icon: Mail,
    title: "Email Support",
    description: siteConfig.email.support,
    href: `mailto:${siteConfig.email.support}`,
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: siteConfig.whatsapp,
    href: `https://wa.me/${siteConfig.whatsapp.replace(/\s|\+/g, "")}`,
  },
  {
    icon: Clock,
    title: "Business Hours",
    description: siteConfig.hours,
    href: undefined,
  },
];

export default function SupportPage() {
  return (
    <>
      <PageHero
        eyebrow="Support Center"
        title="We're Here to Help Your Business Run Smoothly"
        description="Submit a support ticket, reach us directly, or find quick answers in our FAQ below."
      />

      <section className="py-24 sm:py-32">
        <div className="container">
          <Reveal className="mx-auto grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
            {channels.map((channel) => (
              <a
                key={channel.title}
                href={channel.href}
                target={channel.href?.startsWith("http") ? "_blank" : undefined}
                rel={channel.href?.startsWith("http") ? "noopener noreferrer" : undefined}
                className="rounded-3xl border border-gold/15 bg-white p-6 text-center shadow-glass transition-colors hover:border-gold/40 dark:bg-secondary/60 dark:shadow-glass-dark"
              >
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-gold-gradient text-primary">
                  <channel.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-sm font-semibold">{channel.title}</h3>
                <p className="mt-1.5 text-sm text-ink/60 dark:text-white/55">
                  {channel.description}
                </p>
              </a>
            ))}
          </Reveal>

          <div className="mx-auto mt-16 max-w-3xl">
            <SectionHeading
              eyebrow="Submit a Ticket"
              title="Open a Support Ticket"
              description="Fill out the form below with as much detail as possible — our team typically responds within one business day."
              align="left"
            />
            <div className="mt-10">
              <SupportTicketForm />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary py-24 text-white sm:py-32">
        <div className="container">
          <SectionHeading
            eyebrow="Quick Answers"
            title="Frequently Asked Questions"
            className="text-white [&_p]:text-white/60"
          />
          <Reveal delay={0.15} className="mt-16">
            <FaqAccordion items={faqItems} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
