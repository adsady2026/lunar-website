import Link from "next/link";
import Image from "next/image";
import { Instagram, Linkedin, Twitter, Facebook, Youtube, Mail, Phone, MapPin, Sparkles } from "lucide-react";
import { footerLinks } from "@/lib/data";
import { siteConfig } from "@/lib/site";

const socialLinks = [
  { icon: Instagram, href: siteConfig.social.instagram, label: "Instagram" },
  { icon: Linkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: siteConfig.social.twitter, label: "Twitter" },
  { icon: Facebook, href: siteConfig.social.facebook, label: "Facebook" },
  { icon: Youtube, href: siteConfig.social.youtube, label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/10 bg-primary text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-gold/10 blur-[120px]"
      />
      <div className="container relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Link href="/" className="inline-flex rounded-2xl bg-white px-5 py-3.5">
              <Image
                src="/logo-horizontal.png"
                alt="Lunar Jewellers"
                width={2354}
                height={680}
                className="h-10 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              {siteConfig.description}
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  {siteConfig.address.line1}, {siteConfig.address.line2},
                  <br />
                  {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={`mailto:${siteConfig.email.sales}`} className="hover:text-gold">
                  {siteConfig.email.sales}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:text-gold">
                  {siteConfig.phone}
                </a>
              </li>
            </ul>
            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold hover:text-gold"
                >
                  <social.icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerLinks.map((group) => (
              <div key={group.title}>
                <h3 className="font-display text-sm font-semibold uppercase tracking-[0.15em] text-gold">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/60 transition-colors hover:text-gold"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            <span>Designed for the modern jewellery trade.</span>
            <span className="hidden text-white/15 sm:inline" aria-hidden="true">
              |
            </span>
            <a
              href="https://www.aidlyaitechsolution.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-white/60 transition-colors hover:border-gold/40 hover:text-white"
            >
              <Sparkles className="h-3 w-3 text-gold" aria-hidden="true" />
              Made by&nbsp;<span className="font-semibold text-gradient-gold">Aidly AI</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
