import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { LegalLayout } from "@/components/sections/LegalLayout";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "Read the Lunar Jewellers Privacy Policy — how we collect, use, store and protect your data, in compliance with GDPR, India's DPDP Act and Google Play requirements.",
  path: "/privacy-policy",
});

const sections = [
  { id: "introduction", title: "1. Introduction" },
  { id: "information-we-collect", title: "2. Information We Collect" },
  { id: "how-we-use", title: "3. How We Use Your Information" },
  { id: "firebase-auth", title: "4. Authentication & Firebase" },
  { id: "catalogue-data", title: "5. Catalogue & Business Data" },
  { id: "notifications", title: "6. Notifications" },
  { id: "analytics", title: "7. Analytics & Cookies" },
  { id: "sharing", title: "8. How We Share Information" },
  { id: "retention", title: "9. Data Retention" },
  { id: "security", title: "10. Data Security" },
  { id: "your-rights", title: "11. Your Rights" },
  { id: "gdpr", title: "12. GDPR (EEA/UK Users)" },
  { id: "dpdp", title: "13. India DPDP Act, 2023" },
  { id: "google-play", title: "14. Google Play Compliance" },
  { id: "children", title: "15. Children's Privacy" },
  { id: "international", title: "16. International Data Transfers" },
  { id: "changes", title: "17. Changes to This Policy" },
  { id: "contact", title: "18. Contact Us" },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Privacy Policy"
      lastUpdated="July 15, 2026"
      sections={sections}
    >
      <h2 id="introduction">1. Introduction</h2>
      <p>
        {siteConfig.legalName} (&quot;Lunar Jewellers&quot;, &quot;we&quot;,
        &quot;us&quot;, or &quot;our&quot;) operates the Lunar Jewellers
        website ({siteConfig.url}) and the Lunar Jewellers mobile application
        (together, the &quot;Service&quot;). This Privacy Policy explains how
        we collect, use, disclose and safeguard your information when you use
        our Service. Lunar Jewellers is a B2B jewellery catalogue and
        order-request platform intended for use by registered jewellery
        businesses, and is not an ecommerce platform for individual
        consumers.
      </p>
      <p>
        By creating an account or otherwise using the Service, you agree to
        the collection and use of information in accordance with this
        policy. If you do not agree with this policy, please do not use the
        Service.
      </p>

      <h2 id="information-we-collect">2. Information We Collect</h2>
      <p>We collect the following categories of information:</p>
      <ul>
        <li>
          <strong>Account &amp; Business Information:</strong> business name,
          owner/contact name, email address, phone number, business address,
          GST/business registration details, and role within your
          organisation.
        </li>
        <li>
          <strong>Authentication Data:</strong> credentials and identifiers
          processed via Firebase Authentication, including hashed passwords
          (never stored by us in plaintext), phone numbers used for OTP
          verification, and authentication tokens.
        </li>
        <li>
          <strong>Catalogue &amp; Order Data:</strong> product listings,
          wishlists, order requests, and related business transaction
          metadata that you or your connected suppliers create within the
          Service.
        </li>
        <li>
          <strong>Device &amp; Usage Data:</strong> IP address, device
          identifiers, operating system, app version, crash logs, and usage
          patterns collected through analytics tools.
        </li>
        <li>
          <strong>Communications:</strong> information you provide when you
          contact support, submit a ticket, or fill out a contact form,
          including any attachments.
        </li>
      </ul>

      <h2 id="how-we-use">3. How We Use Your Information</h2>
      <p>We use the information we collect to:</p>
      <ul>
        <li>Create and manage your business account and verify your identity;</li>
        <li>Provide, operate, and maintain the catalogue and order-request functionality;</li>
        <li>Facilitate communication between your business and connected suppliers, including WhatsApp order handoff;</li>
        <li>Send transactional notifications about orders, account activity and platform updates;</li>
        <li>Monitor and analyse usage to improve performance, security and features;</li>
        <li>Detect, prevent and address fraud, abuse, security incidents and technical issues;</li>
        <li>Comply with legal obligations and enforce our Terms &amp; Conditions.</li>
      </ul>

      <h2 id="firebase-auth">4. Authentication &amp; Firebase</h2>
      <p>
        We use Google Firebase Authentication to manage account creation and
        login. Firebase processes your email address, phone number (for
        OTP-based login), and authentication tokens on our behalf, in
        accordance with{" "}
        <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">
          Google&apos;s Firebase privacy and security practices
        </a>
        . We do not store your raw password on our servers. Session tokens
        issued by Firebase are used solely to authenticate your requests to
        our backend and are stored securely on your device.
      </p>

      <h2 id="catalogue-data">5. Catalogue &amp; Business Data</h2>
      <p>
        Catalogue data (product images, specifications, pricing visibility
        settings) uploaded by supplier accounts is stored on secure cloud
        infrastructure and made visible to connected buyer accounts as
        configured by the supplier. Order requests, wishlists and business
        profile data are stored to enable the core functionality of the
        Service and are retained per Section 9 below.
      </p>

      <h2 id="notifications">6. Notifications</h2>
      <p>
        We use push notification services (including Firebase Cloud
        Messaging) to send you order updates, new arrival alerts, and account
        notices. You can manage or disable notification preferences from
        within the app&apos;s settings or your device&apos;s system settings
        at any time.
      </p>

      <h2 id="analytics">7. Analytics &amp; Cookies</h2>
      <p>
        We use analytics tools (including Firebase Analytics and standard web
        analytics on our website) to understand how the Service is used.
        These tools may collect device identifiers, app interactions, and
        aggregated usage statistics. Our website uses cookies and similar
        technologies as described in our{" "}
        <a href="/cookies-policy">Cookies Policy</a>.
      </p>

      <h2 id="sharing">8. How We Share Information</h2>
      <p>We do not sell your personal information. We may share information with:</p>
      <ul>
        <li>
          <strong>Connected Businesses:</strong> catalogue and order data is
          shared between your business account and the specific suppliers or
          buyers you transact with;
        </li>
        <li>
          <strong>Service Providers:</strong> cloud hosting, authentication
          (Firebase/Google Cloud), analytics, customer support and messaging
          providers who process data on our behalf under contractual
          confidentiality obligations;
        </li>
        <li>
          <strong>Legal Compliance:</strong> where required to comply with
          applicable law, regulation, legal process or governmental request;
        </li>
        <li>
          <strong>Business Transfers:</strong> in connection with a merger,
          acquisition or sale of assets, subject to standard confidentiality
          protections.
        </li>
      </ul>

      <h2 id="retention">9. Data Retention</h2>
      <p>
        We retain your account and business data for as long as your account
        remains active, and for a reasonable period thereafter to comply
        with legal obligations, resolve disputes, and enforce agreements.
        Upon a verified deletion request (see our{" "}
        <a href="/data-deletion">Data Deletion Policy</a>), we will delete or
        anonymise your personal data within the timelines specified there.
      </p>

      <h2 id="security">10. Data Security</h2>
      <p>
        We implement industry-standard technical and organisational measures
        to protect your information, including encryption in transit (TLS),
        encrypted cloud storage, role-based access controls, and regular
        security reviews. No method of transmission or storage is 100%
        secure, and we cannot guarantee absolute security.
      </p>

      <h2 id="your-rights">11. Your Rights</h2>
      <p>
        Depending on your location, you may have the right to access,
        correct, export, restrict, or delete your personal information, and
        to object to or withdraw consent for certain processing. You can
        exercise these rights by emailing{" "}
        <a href={`mailto:${siteConfig.email.privacy}`}>{siteConfig.email.privacy}</a>{" "}
        or through the in-app account settings.
      </p>

      <h2 id="gdpr">12. GDPR (EEA/UK Users)</h2>
      <p>
        If you are located in the European Economic Area or United Kingdom,
        we process your personal data under the following legal bases:
        performance of a contract (providing the Service), legitimate
        interests (improving and securing the Service), consent (for
        optional communications and analytics), and legal obligation. You
        have the right to lodge a complaint with your local data protection
        authority. Our EEA/UK contact for privacy matters is{" "}
        <a href={`mailto:${siteConfig.email.privacy}`}>{siteConfig.email.privacy}</a>.
      </p>

      <h2 id="dpdp">13. India Digital Personal Data Protection Act, 2023</h2>
      <p>
        As a platform operating in India, we process personal data as a Data
        Fiduciary under the Digital Personal Data Protection Act, 2023
        (&quot;DPDP Act&quot;). We collect personal data only for specified,
        lawful purposes disclosed in this policy, obtain consent where
        required, and provide mechanisms for you to access, correct and
        withdraw consent for the processing of your personal data. You may
        exercise your rights under the DPDP Act, including the right to
        grievance redressal, by contacting our Grievance Officer at{" "}
        <a href={`mailto:${siteConfig.email.privacy}`}>{siteConfig.email.privacy}</a>.
        We will respond to verified requests within the timelines prescribed
        under the DPDP Act and its rules.
      </p>

      <h2 id="google-play">14. Google Play Compliance</h2>
      <p>
        Our Android application complies with Google Play&apos;s User Data
        policy and Families policies (where applicable). We only request
        device permissions (such as storage, camera or notifications) that
        are necessary for core app functionality, and we clearly disclose
        the purpose of each permission at the point of request. A summary of
        data collection and sharing practices is also available in our
        Google Play Data Safety section.
      </p>

      <h2 id="children">15. Children&apos;s Privacy</h2>
      <p>
        The Service is intended for use by business owners and employees
        aged 18 and above. We do not knowingly collect personal information
        from individuals under 18. If we become aware that we have collected
        such information, we will take steps to delete it promptly.
      </p>

      <h2 id="international">16. International Data Transfers</h2>
      <p>
        Your information may be stored and processed on servers located
        outside your state, province, or country, including in jurisdictions
        that may have data protection laws different from those in your
        jurisdiction. Where we transfer personal data internationally, we
        rely on appropriate safeguards such as standard contractual clauses
        or equivalent mechanisms.
      </p>

      <h2 id="changes">17. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. We will notify
        you of material changes by posting the updated policy on this page
        with a revised &quot;Last updated&quot; date, and where appropriate,
        via in-app notice or email.
      </p>

      <h2 id="contact">18. Contact Us</h2>
      <p>
        If you have questions about this Privacy Policy or our data
        practices, please contact us at{" "}
        <a href={`mailto:${siteConfig.email.privacy}`}>{siteConfig.email.privacy}</a>{" "}
        or write to us at {siteConfig.address.line1}, {siteConfig.address.line2},{" "}
        {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}, {siteConfig.address.country}.
      </p>
    </LegalLayout>
  );
}
