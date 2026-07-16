import type { ReactNode } from "react";
import { PageHero } from "./PageHero";

interface LegalSection {
  id: string;
  title: string;
}

interface LegalLayoutProps {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  sections: LegalSection[];
  children: ReactNode;
}

export function LegalLayout({ eyebrow, title, lastUpdated, sections, children }: LegalLayoutProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={`Last updated: ${lastUpdated}`} />
      <section className="py-20 sm:py-24">
        <div className="container grid gap-12 lg:grid-cols-[260px_1fr]">
          <aside className="hidden lg:block">
            <nav aria-label="Table of contents" className="sticky top-32 space-y-1 border-l border-gold/15 pl-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-gold">
                On this page
              </p>
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block py-1.5 text-sm text-ink/60 transition-colors hover:text-gold dark:text-white/55"
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>
          <div className="prose prose-neutral max-w-none dark:prose-invert prose-headings:font-display prose-a:text-gold prose-h2:scroll-mt-32 prose-h2:text-2xl prose-h2:font-semibold prose-p:leading-relaxed prose-p:text-ink/70 dark:prose-p:text-white/60 prose-li:text-ink/70 dark:prose-li:text-white/60 prose-strong:text-inherit">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
