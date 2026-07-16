import type { Metadata } from "next";
import { Smartphone, Apple, CheckCircle2 } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { QrPattern } from "@/components/ui/QrPattern";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Download the App",
  description:
    "Download the Lunar Jewellers Android app to browse the catalogue, manage wishlists and place order requests. iOS app coming soon.",
  path: "/download",
});

const highlights = [
  "Browse 10,000+ catalogue products offline-ready",
  "Instant wishlist and order request submission",
  "Real-time stock and price updates",
  "Secure Firebase-backed business login",
  "Direct WhatsApp order handoff to suppliers",
  "Multi-user access for your whole team",
];

export default function DownloadPage() {
  return (
    <>
      <PageHero
        eyebrow="Get The App"
        title="Take Lunar Jewellers Wherever Business Happens"
        description="Available now on Android. Scan the QR code, search Google Play, or tap below to install in under a minute."
      />

      <section className="py-24 sm:py-32">
        <div className="container grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-gold/15 bg-white p-8 shadow-glass dark:bg-secondary/60 dark:shadow-glass-dark">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-gradient text-primary">
                  <Smartphone className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">Android</h3>
                <p className="mt-2 text-sm text-ink/60 dark:text-white/55">
                  Available now on Google Play.
                </p>
                <Button href={siteConfig.app.androidUrl} className="mt-5 w-full" size="md">
                  Get it on Google Play
                </Button>
              </div>
              <div className="rounded-3xl border border-gold/15 bg-white p-8 opacity-70 shadow-glass dark:bg-secondary/60 dark:shadow-glass-dark">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-gold">
                  <Apple className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">iOS</h3>
                <p className="mt-2 text-sm text-ink/60 dark:text-white/55">
                  Coming soon to the App Store.
                </p>
                <Button variant="outline" className="mt-5 w-full" size="md" disabled>
                  Coming Soon
                </Button>
              </div>
            </div>

            <ul className="mt-10 space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink/70 dark:text-white/60">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="mx-auto flex flex-col items-center">
            <div className="glass rounded-3xl p-8 shadow-glass dark:shadow-glass-dark">
              <QrPattern className="w-56" />
              <p className="mt-5 text-center text-sm font-medium">
                Scan to download for Android
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-primary py-24 text-white sm:py-32">
        <div className="container">
          <SectionHeading
            eyebrow="What You'll Get"
            title="Built for Speed, Designed for Trust"
            description="Every screen in the Lunar app is designed to help your business move faster — from first browse to confirmed order."
            className="text-white [&_p]:text-white/60"
          />
        </div>
      </section>
    </>
  );
}
