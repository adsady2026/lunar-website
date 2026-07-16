import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { LegalLayout } from "@/components/sections/LegalLayout";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "Read the Terms & Conditions governing your use of the Lunar Jewellers website and mobile application.",
  path: "/terms",
});

const sections = [
  { id: "acceptance", title: "1. Acceptance of Terms" },
  { id: "eligibility", title: "2. Eligibility & Account Registration" },
  { id: "nature-of-service", title: "3. Nature of the Service" },
  { id: "acceptable-use", title: "4. Acceptable Use" },
  { id: "orders", title: "5. Order Requests & Transactions" },
  { id: "content", title: "6. Content & Intellectual Property" },
  { id: "fees", title: "7. Fees & Subscriptions" },
  { id: "third-party", title: "8. Third-Party Services" },
  { id: "termination", title: "9. Suspension & Termination" },
  { id: "disclaimers", title: "10. Disclaimers" },
  { id: "liability", title: "11. Limitation of Liability" },
  { id: "indemnification", title: "12. Indemnification" },
  { id: "governing-law", title: "13. Governing Law & Disputes" },
  { id: "changes", title: "14. Changes to These Terms" },
  { id: "contact", title: "15. Contact Us" },
];

export default function TermsPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Terms & Conditions"
      lastUpdated="July 15, 2026"
      sections={sections}
    >
      <h2 id="acceptance">1. Acceptance of Terms</h2>
      <p>
        These Terms &amp; Conditions (&quot;Terms&quot;) govern your access
        to and use of the Lunar Jewellers website and mobile application
        (together, the &quot;Service&quot;), operated by{" "}
        {siteConfig.legalName}. By accessing or using the Service, you agree
        to be bound by these Terms. If you are using the Service on behalf
        of a business, you represent that you have the authority to bind
        that business to these Terms.
      </p>

      <h2 id="eligibility">2. Eligibility &amp; Account Registration</h2>
      <p>
        The Service is intended solely for registered jewellery businesses,
        including shop owners, wholesalers, distributors, retailers and
        manufacturers. You must be at least 18 years old and legally capable
        of entering into binding contracts to create an account. You agree
        to provide accurate, current and complete business information
        during registration and to keep it updated. You are responsible for
        maintaining the confidentiality of your account credentials and for
        all activity that occurs under your account.
      </p>

      <h2 id="nature-of-service">3. Nature of the Service</h2>
      <p>
        Lunar Jewellers is a B2B digital catalogue and order-request
        platform. <strong>The Service is not an ecommerce platform</strong>{" "}
        — we do not process consumer sales, and we do not process payments
        for jewellery products between businesses. Order requests submitted
        through the Service are facilitation tools only; the resulting sale,
        pricing, delivery and payment terms are agreed directly between the
        buyer business and the supplier business, outside of the Service.
      </p>

      <h2 id="acceptable-use">4. Acceptable Use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>Use the Service for any unlawful purpose or in violation of any applicable law;</li>
        <li>Upload false, misleading, or infringing catalogue content;</li>
        <li>Attempt to gain unauthorised access to any part of the Service or another user&apos;s account;</li>
        <li>Reverse engineer, decompile, or attempt to extract source code from the Service;</li>
        <li>Use automated means (bots, scrapers) to access the Service without our written consent;</li>
        <li>Interfere with or disrupt the integrity or performance of the Service.</li>
      </ul>

      <h2 id="orders">5. Order Requests &amp; Transactions</h2>
      <p>
        Order requests submitted through the Service constitute an
        expression of interest from a buyer business to a supplier business.
        Lunar Jewellers is not a party to the resulting transaction and does
        not guarantee order fulfilment, pricing accuracy, product quality,
        or delivery timelines. Any disputes arising from a transaction
        between businesses must be resolved directly between those
        businesses.
      </p>

      <h2 id="content">6. Content &amp; Intellectual Property</h2>
      <p>
        All Lunar Jewellers branding, software, design and platform content
        are the exclusive property of {siteConfig.legalName} and are
        protected by applicable intellectual property laws. Suppliers retain
        ownership of the catalogue content they upload but grant Lunar
        Jewellers a non-exclusive, worldwide licence to host, display and
        distribute that content within the Service for the purpose of
        operating the platform.
      </p>

      <h2 id="fees">7. Fees &amp; Subscriptions</h2>
      <p>
        Access to certain features of the Service may require a paid
        subscription plan, the pricing and terms of which will be
        communicated to you separately during onboarding or via our sales
        team. Subscription fees, where applicable, are billed in advance and
        are subject to our{" "}
        <a href="/refund-policy">Refund Policy</a>. We reserve the right to
        change subscription pricing with reasonable prior notice.
      </p>

      <h2 id="third-party">8. Third-Party Services</h2>
      <p>
        The Service integrates with third-party services, including Firebase
        (authentication, cloud storage, notifications) and WhatsApp
        (order-request messaging). Your use of these integrations is also
        subject to the respective third party&apos;s terms of service. We
        are not responsible for the availability, content or practices of
        third-party services.
      </p>

      <h2 id="termination">9. Suspension &amp; Termination</h2>
      <p>
        We may suspend or terminate your access to the Service, with or
        without notice, if we reasonably believe you have violated these
        Terms, engaged in fraudulent or unlawful activity, or posed a
        security risk to the Service or other users. You may terminate your
        account at any time by contacting{" "}
        <a href={`mailto:${siteConfig.email.support}`}>{siteConfig.email.support}</a>.
      </p>

      <h2 id="disclaimers">10. Disclaimers</h2>
      <p>
        The Service is provided on an &quot;as is&quot; and &quot;as
        available&quot; basis without warranties of any kind, whether
        express or implied, including but not limited to warranties of
        merchantability, fitness for a particular purpose, and
        non-infringement. We do not warrant that the Service will be
        uninterrupted, error-free, or completely secure.
      </p>

      <h2 id="liability">11. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by law, {siteConfig.legalName} shall
        not be liable for any indirect, incidental, special, consequential
        or punitive damages, or any loss of profits or revenues, arising
        from your use of the Service or any transaction facilitated through
        it. Our aggregate liability for any claim arising from these Terms
        shall not exceed the amount, if any, paid by you to us in the twelve
        (12) months preceding the claim.
      </p>

      <h2 id="indemnification">12. Indemnification</h2>
      <p>
        You agree to indemnify and hold harmless {siteConfig.legalName}, its
        officers, employees and affiliates from any claims, damages,
        liabilities and expenses arising from your breach of these Terms,
        your misuse of the Service, or your violation of any applicable law
        or third-party right.
      </p>

      <h2 id="governing-law">13. Governing Law &amp; Disputes</h2>
      <p>
        These Terms are governed by the laws of India, without regard to
        conflict of law principles. Any dispute arising out of or relating
        to these Terms or the Service shall be subject to the exclusive
        jurisdiction of the courts of Chennai, Tamil Nadu, India.
      </p>

      <h2 id="changes">14. Changes to These Terms</h2>
      <p>
        We may revise these Terms from time to time. Material changes will
        be communicated via the Service or by email, and will take effect
        from the date specified in the notice. Continued use of the Service
        after changes take effect constitutes acceptance of the revised
        Terms.
      </p>

      <h2 id="contact">15. Contact Us</h2>
      <p>
        Questions about these Terms can be sent to{" "}
        <a href={`mailto:${siteConfig.email.support}`}>{siteConfig.email.support}</a>.
      </p>
    </LegalLayout>
  );
}
