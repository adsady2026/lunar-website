import type { Metadata } from "next";
import { Briefcase, MapPin, Clock3, Heart, TrendingUp, Users, Sparkles } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, StaggerGroup, staggerItem } from "@/components/ui/Reveal";
import { MotionDiv } from "@/components/ui/MotionPrimitives";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Careers",
  description:
    "Join the team building the modern operating system for the jewellery trade. Explore open roles at Lunar Jewellers.",
  path: "/careers",
});

const perks = [
  { icon: Heart, title: "Health Coverage", description: "Comprehensive medical insurance for you and your family." },
  { icon: TrendingUp, title: "Growth Budget", description: "Annual learning and development budget for every team member." },
  { icon: Users, title: "Collaborative Culture", description: "A small, high-trust team that ships fast and owns outcomes." },
  { icon: Sparkles, title: "Modern Tools", description: "Work with a best-in-class product and engineering stack." },
];

const openRoles = [
  {
    title: "Senior Frontend Engineer",
    department: "Engineering",
    location: "Chennai / Remote",
    type: "Full-time",
  },
  {
    title: "Mobile Engineer (Android)",
    department: "Engineering",
    location: "Chennai",
    type: "Full-time",
  },
  {
    title: "Product Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
  },
  {
    title: "B2B Sales Executive",
    department: "Sales",
    location: "Chennai / Surat / Jaipur",
    type: "Full-time",
  },
  {
    title: "Customer Success Associate",
    department: "Operations",
    location: "Chennai",
    type: "Full-time",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers at Lunar"
        title="Help Us Build the Future of Jewellery Trade"
        description="We're a small, focused team solving a real problem for a trade that deserves better software. Come build it with us."
      />

      <section className="py-24 sm:py-32">
        <div className="container">
          <SectionHeading eyebrow="Why Lunar" title="A Team That Cares About Craft" />
          <StaggerGroup className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((perk) => (
              <MotionDiv
                key={perk.title}
                variants={staggerItem}
                className="rounded-3xl border border-gold/15 bg-white p-7 text-center shadow-glass dark:bg-secondary/60 dark:shadow-glass-dark"
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-gradient text-primary">
                  <perk.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-base font-semibold">{perk.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/65 dark:text-white/55">
                  {perk.description}
                </p>
              </MotionDiv>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-primary py-24 text-white sm:py-32">
        <div className="container">
          <SectionHeading
            eyebrow="Open Roles"
            title="Current Openings"
            className="text-white [&_p]:text-white/60"
          />
          <div className="mx-auto mt-16 max-w-3xl divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/10">
            {openRoles.map((role, i) => (
              <Reveal key={role.title} delay={i * 0.05}>
                <div className="flex flex-col gap-4 bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                  <div>
                    <h3 className="font-display text-lg font-semibold">{role.title}</h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-white/50">
                      <span className="flex items-center gap-1.5">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        {role.department}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {role.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                        {role.type}
                      </span>
                    </div>
                  </div>
                  <Button
                    href={`mailto:${siteConfig.email.sales}?subject=${encodeURIComponent(`Application: ${role.title}`)}`}
                    variant="outline"
                    size="md"
                  >
                    Apply Now
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-white/50">
            Don&apos;t see a role that fits?{" "}
            <a href={`mailto:${siteConfig.email.sales}`} className="text-gold hover:underline">
              Send us your resume
            </a>{" "}
            anyway.
          </p>
        </div>
      </section>
    </>
  );
}
