import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { LegalLayout } from "@/components/sections/LegalLayout";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Refund Policy",
  description:
    "Lunar Jewellers Refund Policy — how subscription payments and cancellations are handled. Lunar Jewellers does not sell physical products.",
  path: "/refund-policy",
});

const sections = [
  { id: "no-products", title: "1. No Physical Products Sold" },
  { id: "subscriptions", title: "2. Subscription Payments" },
  { id: "cancellations", title: "3. Cancellations" },
  { id: "refund-eligibility", title: "4. Refund Eligibility" },
  { id: "process", title: "5. Refund Process & Timelines" },
  { id: "non-refundable", title: "6. Non-Refundable Circumstances" },
  { id: "contact", title: "7. Contact Us" },
];

export default function RefundPolicyPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Refund Policy"
      lastUpdated="July 15, 2026"
      sections={sections}
    >
      <h2 id="no-products">1. No Physical Products Sold</h2>
      <p>
        Lunar Jewellers is a B2B catalogue and order-request platform. We do
        not sell, ship, or process payment for any physical jewellery
        products through our website or mobile application. All product
        transactions occur directly between the buyer business and the
        supplier business, outside of the Service, and are governed by
        terms agreed between those parties — not by this Refund Policy.
      </p>

      <h2 id="subscriptions">2. Subscription Payments</h2>
      <p>
        Where Lunar Jewellers offers paid subscription plans for access to
        premium platform features (such as expanded catalogue limits,
        advanced dashboard tools, or additional user seats), this Refund
        Policy applies specifically to those subscription payments made
        directly to {siteConfig.legalName}.
      </p>

      <h2 id="cancellations">3. Cancellations</h2>
      <p>
        You may cancel your subscription at any time from your account
        settings or by emailing{" "}
        <a href={`mailto:${siteConfig.email.support}`}>{siteConfig.email.support}</a>.
        Cancellation will stop future billing but will not automatically
        trigger a refund for the current billing cycle; you will continue to
        have access to paid features until the end of the period you have
        already paid for.
      </p>

      <h2 id="refund-eligibility">4. Refund Eligibility</h2>
      <p>You may be eligible for a refund of subscription fees if:</p>
      <ul>
        <li>You were charged in error or charged twice for the same billing period (duplicate billing);</li>
        <li>A technical failure on our end prevented you from accessing paid features for a material part of the billing period;</li>
        <li>You cancel within 7 days of your first subscription purchase and have not made substantial use of premium features.</li>
      </ul>

      <h2 id="process">5. Refund Process &amp; Timelines</h2>
      <p>
        To request a refund, email{" "}
        <a href={`mailto:${siteConfig.email.support}`}>{siteConfig.email.support}</a>{" "}
        with your business account details and the reason for your request.
        We will review eligible requests within 5 business days. Approved
        refunds are processed to the original payment method within 7–10
        business days, though your bank or payment provider may take
        additional time to reflect the credit.
      </p>

      <h2 id="non-refundable">6. Non-Refundable Circumstances</h2>
      <p>Refunds will generally not be issued for:</p>
      <ul>
        <li>Partial billing periods after the 7-day eligibility window has passed;</li>
        <li>Accounts suspended or terminated due to a violation of our Terms &amp; Conditions;</li>
        <li>Dissatisfaction with a transaction between a buyer and supplier business, which falls outside our platform and this policy.</li>
      </ul>

      <h2 id="contact">7. Contact Us</h2>
      <p>
        For any billing or refund questions, contact{" "}
        <a href={`mailto:${siteConfig.email.support}`}>{siteConfig.email.support}</a>{" "}
        or call {siteConfig.phone}.
      </p>
    </LegalLayout>
  );
}
