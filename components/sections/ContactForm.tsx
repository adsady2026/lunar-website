"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    // Honeypot: real users never see or fill this field; bots that
    // auto-fill every input do. Silently drop the submission.
    if (String(data.get("company_website") ?? "")) {
      return;
    }

    const name = String(data.get("name") ?? "");
    const business = String(data.get("business") ?? "");
    const email = String(data.get("email") ?? "");
    const phone = String(data.get("phone") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = `New enquiry from ${business || name}`;
    const body = [
      `Name: ${name}`,
      `Business: ${business}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      "",
      "Message:",
      message,
    ].join("\n");

    window.location.href = `mailto:${siteConfig.email.sales}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-gold/15 bg-white p-12 text-center shadow-glass dark:bg-secondary/60 dark:shadow-glass-dark"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-gold">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="font-display text-xl font-semibold">Almost There</h3>
        <p className="max-w-sm text-sm text-ink/60 dark:text-white/55">
          Your email app should now be open with your message ready, addressed
          to {siteConfig.email.sales}. Just hit send and our team will get
          back to you within one business day.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-gold/15 bg-white p-8 shadow-glass dark:bg-secondary/60 dark:shadow-glass-dark sm:p-10"
    >
      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full Name" name="name" required />
        <Field label="Business Name" name="business" required />
        <Field label="Email Address" name="email" type="email" required />
        <Field label="Phone Number" name="phone" type="tel" required />
      </div>
      <div className="mt-6">
        <label htmlFor="message" className="mb-2 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us about your business and what you're looking for..."
          className="w-full rounded-2xl border border-gold/20 bg-transparent px-4 py-3 text-sm outline-none transition-colors placeholder:text-ink/30 focus:border-gold dark:placeholder:text-white/30"
        />
      </div>
      <Button type="submit" size="lg" className="mt-8 w-full sm:w-auto">
        Send Message
        <Send className="h-4 w-4" aria-hidden="true" />
      </Button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-full border border-gold/20 bg-transparent px-4 py-3 text-sm outline-none transition-colors placeholder:text-ink/30 focus:border-gold dark:placeholder:text-white/30"
      />
    </div>
  );
}
