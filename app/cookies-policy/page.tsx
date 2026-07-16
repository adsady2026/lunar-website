import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { LegalLayout } from "@/components/sections/LegalLayout";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Cookies Policy",
  description:
    "Learn how Lunar Jewellers uses cookies and similar technologies on our website, and how you can manage your preferences.",
  path: "/cookies-policy",
});

const sections = [
  { id: "what-are-cookies", title: "1. What Are Cookies" },
  { id: "how-we-use", title: "2. How We Use Cookies" },
  { id: "types", title: "3. Types of Cookies We Use" },
  { id: "third-party", title: "4. Third-Party Cookies" },
  { id: "managing", title: "5. Managing Your Preferences" },
  { id: "changes", title: "6. Changes to This Policy" },
  { id: "contact", title: "7. Contact Us" },
];

export default function CookiesPolicyPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Cookies Policy"
      lastUpdated="July 15, 2026"
      sections={sections}
    >
      <h2 id="what-are-cookies">1. What Are Cookies</h2>
      <p>
        Cookies are small text files placed on your device when you visit a
        website. They are widely used to make websites work efficiently, to
        remember your preferences, and to provide information to the owners
        of the site. Similar technologies include local storage and pixel
        tags, which we refer to collectively as &quot;cookies&quot; in this
        policy.
      </p>

      <h2 id="how-we-use">2. How We Use Cookies</h2>
      <p>
        We use cookies on {siteConfig.url} to keep you signed in where
        applicable, remember your theme preference (light or dark mode),
        understand how visitors use our website, and improve site
        performance and content relevance.
      </p>

      <h2 id="types">3. Types of Cookies We Use</h2>
      <ul>
        <li>
          <strong>Strictly Necessary Cookies:</strong> required for the
          website to function correctly, such as security and load-balancing
          cookies. These cannot be disabled.
        </li>
        <li>
          <strong>Preference Cookies:</strong> remember choices you make,
          such as your light/dark theme selection, to improve your
          experience on return visits.
        </li>
        <li>
          <strong>Analytics Cookies:</strong> help us understand how visitors
          interact with our website so we can improve content and usability.
        </li>
        <li>
          <strong>Marketing Cookies:</strong> may be used, where enabled, to
          measure the effectiveness of our marketing campaigns.
        </li>
      </ul>

      <h2 id="third-party">4. Third-Party Cookies</h2>
      <p>
        Some cookies on our website may be set by third-party services we
        use for analytics, maps embedding, or marketing measurement. These
        third parties have their own privacy and cookie policies, and we
        encourage you to review them.
      </p>

      <h2 id="managing">5. Managing Your Preferences</h2>
      <p>
        Most web browsers allow you to control cookies through their
        settings, including blocking or deleting cookies. Please note that
        disabling certain cookies may affect the functionality of our
        website. You can typically find these controls in your browser&apos;s
        &quot;Settings&quot; or &quot;Privacy&quot; menu.
      </p>

      <h2 id="changes">6. Changes to This Policy</h2>
      <p>
        We may update this Cookies Policy from time to time to reflect
        changes in technology, regulation, or our business practices. Any
        changes will be posted on this page with an updated revision date.
      </p>

      <h2 id="contact">7. Contact Us</h2>
      <p>
        Questions about our use of cookies can be sent to{" "}
        <a href={`mailto:${siteConfig.email.privacy}`}>{siteConfig.email.privacy}</a>.
      </p>
    </LegalLayout>
  );
}
