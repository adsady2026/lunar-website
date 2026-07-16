import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { LegalLayout } from "@/components/sections/LegalLayout";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Data Deletion Policy",
  description:
    "Learn how to request deletion of your Lunar Jewellers account and data, what gets removed, and how long the process takes.",
  path: "/data-deletion",
});

const sections = [
  { id: "overview", title: "1. Overview" },
  { id: "how-to-request", title: "2. How to Request Deletion" },
  { id: "what-is-deleted", title: "3. What Data Is Deleted" },
  { id: "what-is-retained", title: "4. What May Be Retained" },
  { id: "timeline", title: "5. Deletion Timeline" },
  { id: "contact", title: "6. Contact Us" },
];

const steps = [
  {
    title: "In-App Request",
    description: "Open the Lunar Jewellers app, go to Profile → Account Settings → Delete Account, and confirm your request.",
  },
  {
    title: "Email Request",
    description: `Alternatively, email ${siteConfig.email.privacy} from your registered email address with the subject line "Account Deletion Request".`,
  },
  {
    title: "Verification",
    description: "Our team verifies your identity and business account ownership to prevent unauthorised deletion requests.",
  },
  {
    title: "Processing",
    description: "Your account and associated personal data are deleted or anonymised within the timeline described below.",
  },
];

export default function DataDeletionPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Data Deletion Policy"
      lastUpdated="July 15, 2026"
      sections={sections}
    >
      <h2 id="overview">1. Overview</h2>
      <p>
        You have the right to request the deletion of your Lunar Jewellers
        account and associated personal data at any time. This page explains
        how to submit a deletion request, what data is removed, what we may
        be required to retain, and how long the process takes.
      </p>

      <h2 id="how-to-request">2. How to Request Deletion</h2>
      <div className="not-prose my-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {steps.map((step, i) => (
          <Reveal key={step.title} delay={i * 0.06} className="rounded-2xl border border-gold/15 bg-white p-6 shadow-glass dark:bg-secondary/60 dark:shadow-glass-dark">
            <span className="font-display text-xs font-semibold text-gold">
              Step {i + 1}
            </span>
            <h3 className="mt-2 font-display text-base font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/65 dark:text-white/55">
              {step.description}
            </p>
          </Reveal>
        ))}
      </div>

      <h2 id="what-is-deleted">3. What Data Is Deleted</h2>
      <p>Upon a verified deletion request, we permanently delete or irreversibly anonymise:</p>
      <ul>
        <li>Your account profile, login credentials and authentication records;</li>
        <li>Your business profile information and contact details;</li>
        <li>Wishlists and saved preferences associated with your account;</li>
        <li>Device tokens used for push notifications.</li>
      </ul>

      <h2 id="what-is-retained">4. What May Be Retained</h2>
      <p>
        We may retain limited data where required by law or for legitimate
        business purposes, including:
      </p>
      <ul>
        <li>
          Transaction and order-request records needed for tax, accounting,
          or legal compliance, retained for the statutory period required
          under applicable law;
        </li>
        <li>
          Records necessary to investigate fraud, abuse, or violations of
          our Terms &amp; Conditions;
        </li>
        <li>
          Aggregated or fully anonymised data that can no longer be linked
          back to you.
        </li>
      </ul>

      <h2 id="timeline">5. Deletion Timeline</h2>
      <p>
        We aim to complete verified deletion requests within{" "}
        <strong>30 days</strong> of receipt. Data may persist in encrypted
        backups for up to an additional 60 days before being permanently
        purged as part of our standard backup rotation cycle. You will
        receive email confirmation once your deletion request has been
        completed.
      </p>

      <h2 id="contact">6. Contact Us</h2>
      <p>
        To request account deletion or ask questions about this policy,
        email{" "}
        <a href={`mailto:${siteConfig.email.privacy}`}>{siteConfig.email.privacy}</a>.
      </p>
    </LegalLayout>
  );
}
