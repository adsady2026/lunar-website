"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Paperclip, CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

const categories = [
  "Account & Login",
  "Catalogue & Products",
  "Order Requests",
  "Billing & Subscription",
  "App Bug Report",
  "Feature Request",
  "Other",
];

const priorities = [
  { value: "low", label: "Low", description: "General question, no urgency" },
  { value: "medium", label: "Medium", description: "Affecting my workflow" },
  { value: "high", label: "High", description: "Business impacted, need help soon" },
  { value: "urgent", label: "Urgent", description: "Critical issue, unable to operate" },
];

export function SupportTicketForm() {
  const [submitted, setSubmitted] = useState(false);
  const [priority, setPriority] = useState("medium");
  const [fileName, setFileName] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    // Honeypot: real users never see or fill this field; bots that
    // auto-fill every input do. Silently drop the submission.
    if (String(data.get("company_website") ?? "")) {
      return;
    }

    const name = String(data.get("full-name") ?? "");
    const email = String(data.get("ticket-email") ?? "");
    const category = String(data.get("category") ?? "");
    const message = String(data.get("ticket-message") ?? "");
    const priorityLabel = priorities.find((p) => p.value === priority)?.label ?? priority;

    const subject = `[${priorityLabel} Priority] Support Ticket — ${category || "General"}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Category: ${category}`,
      `Priority: ${priorityLabel}`,
      fileName ? `Attachment: ${fileName} (please attach this file manually before sending)` : null,
      "",
      "Issue:",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${siteConfig.email.support}?subject=${encodeURIComponent(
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
          Your email app should now be open with your ticket details ready,
          addressed to {siteConfig.email.support}
          {fileName ? " — remember to attach your file before sending" : ""}. Just
          hit send and our team will respond based on the priority selected.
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
        <div>
          <label htmlFor="full-name" className="mb-2 block text-sm font-medium">
            Full Name
          </label>
          <input
            id="full-name"
            name="full-name"
            required
            className="w-full rounded-full border border-gold/20 bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-gold"
          />
        </div>
        <div>
          <label htmlFor="ticket-email" className="mb-2 block text-sm font-medium">
            Email Address
          </label>
          <input
            id="ticket-email"
            name="ticket-email"
            type="email"
            required
            className="w-full rounded-full border border-gold/20 bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-gold"
          />
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="category" className="mb-2 block text-sm font-medium">
          Issue Category
        </label>
        <select
          id="category"
          name="category"
          required
          defaultValue=""
          className="w-full rounded-full border border-gold/20 bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-gold"
        >
          <option value="" disabled>
            Select a category
          </option>
          {categories.map((c) => (
            <option key={c} value={c} className="text-ink">
              {c}
            </option>
          ))}
        </select>
      </div>

      <fieldset className="mt-6">
        <legend className="mb-3 block text-sm font-medium">Priority Level</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {priorities.map((p) => (
            <label
              key={p.value}
              className={`cursor-pointer rounded-2xl border p-4 text-center transition-colors ${
                priority === p.value
                  ? "border-gold bg-gold/10"
                  : "border-gold/15 hover:border-gold/30"
              }`}
            >
              <input
                type="radio"
                name="priority"
                value={p.value}
                checked={priority === p.value}
                onChange={() => setPriority(p.value)}
                className="sr-only"
              />
              <span className="block font-display text-sm font-semibold">{p.label}</span>
              <span className="mt-1 block text-[11px] leading-tight text-ink/50 dark:text-white/45">
                {p.description}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6">
        <label htmlFor="ticket-message" className="mb-2 block text-sm font-medium">
          Describe the Issue
        </label>
        <textarea
          id="ticket-message"
          name="ticket-message"
          required
          rows={5}
          placeholder="Please include as much detail as possible..."
          className="w-full rounded-2xl border border-gold/20 bg-transparent px-4 py-3 text-sm outline-none transition-colors placeholder:text-ink/30 focus:border-gold dark:placeholder:text-white/30"
        />
      </div>

      <div className="mt-6">
        <label
          htmlFor="attachment"
          className="flex cursor-pointer items-center gap-3 rounded-2xl border border-dashed border-gold/30 px-5 py-4 text-sm text-ink/60 transition-colors hover:border-gold dark:text-white/55"
        >
          <Paperclip className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
          {fileName ?? "Attach a screenshot or file (optional)"}
        </label>
        <input
          id="attachment"
          name="attachment"
          type="file"
          className="sr-only"
          onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
        />
      </div>

      <Button type="submit" size="lg" className="mt-8 w-full sm:w-auto">
        Submit Ticket
        <Send className="h-4 w-4" aria-hidden="true" />
      </Button>
    </form>
  );
}
