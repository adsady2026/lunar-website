import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { LegalLayout } from "@/components/sections/LegalLayout";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Shipping Policy",
  description:
    "Lunar Jewellers Shipping Policy — clarifying that Lunar Jewellers does not ship physical products and how shipping is handled between businesses.",
  path: "/shipping-policy",
});

const sections = [
  { id: "no-shipping", title: "1. Lunar Jewellers Does Not Ship Products" },
  { id: "role-of-platform", title: "2. Our Role in the Order Process" },
  { id: "supplier-responsibility", title: "3. Supplier Shipping Responsibility" },
  { id: "tracking", title: "4. Order Status & Tracking" },
  { id: "disputes", title: "5. Shipping Disputes" },
  { id: "contact", title: "6. Contact Us" },
];

export default function ShippingPolicyPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Shipping Policy"
      lastUpdated="July 15, 2026"
      sections={sections}
    >
      <h2 id="no-shipping">1. Lunar Jewellers Does Not Ship Products</h2>
      <p>
        Lunar Jewellers is a digital catalogue and order-request platform.
        We do not manufacture, warehouse, package or ship any physical
        jewellery products. This Shipping Policy exists to clarify how
        physical fulfilment works in relation to the Service.
      </p>

      <h2 id="role-of-platform">2. Our Role in the Order Process</h2>
      <p>
        When a buyer business submits an order request through Lunar
        Jewellers, our platform facilitates the communication of that
        request to the relevant supplier business — including, where
        enabled, forwarding a structured order summary via WhatsApp. Once an
        order request is confirmed between the two businesses, all
        subsequent fulfilment, packaging, shipping, courier selection,
        insurance and delivery arrangements are handled entirely outside of
        the Service by the supplier business.
      </p>

      <h2 id="supplier-responsibility">3. Supplier Shipping Responsibility</h2>
      <p>
        Supplier businesses using Lunar Jewellers are solely responsible for
        determining their own shipping methods, carriers, costs, delivery
        timelines, and insurance arrangements for confirmed orders. Buyers
        should confirm shipping terms directly with their supplier before
        finalising an order.
      </p>

      <h2 id="tracking">4. Order Status &amp; Tracking</h2>
      <p>
        The Service allows suppliers to update the status of an order
        request (for example, Pending, Confirmed, Processing, Dispatched) to
        keep buyers informed. This status reflects information provided by
        the supplier and is not independently verified or tracked by Lunar
        Jewellers.
      </p>

      <h2 id="disputes">5. Shipping Disputes</h2>
      <p>
        Because Lunar Jewellers is not a party to the underlying sale, we
        are not able to mediate disputes related to delayed, damaged, or
        lost shipments. Such disputes should be resolved directly between
        the buyer and supplier businesses. If you believe a business is
        misusing the platform in connection with a shipping dispute, you may
        report it to{" "}
        <a href={`mailto:${siteConfig.email.support}`}>{siteConfig.email.support}</a>.
      </p>

      <h2 id="contact">6. Contact Us</h2>
      <p>
        Questions about this policy can be directed to{" "}
        <a href={`mailto:${siteConfig.email.support}`}>{siteConfig.email.support}</a>.
      </p>
    </LegalLayout>
  );
}
