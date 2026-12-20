"use client";

import { useState, FormEvent } from "react";
import { AlertCircle, CheckCircle2, Mail, MessageSquare, Send } from "lucide-react";
import { COMPANY } from "@/data/company";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import { APPLICATIONS } from "@/data/applications";
import { PRODUCTS } from "@/data/products";

interface EnquiryFormProps {
  defaultProduct?: string;
  defaultFormType?: "Powder" | "Beads" | "Both" | "";
  defaultTopic?: string;
  defaultIndustry?: string;
  compact?: boolean;
  tone?: "light" | "dark";
}

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  industry: string;
  productInterest: string;
  requiredForm: "Powder" | "Beads" | "Both" | "";
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

export function EnquiryForm({
  defaultProduct = "",
  defaultFormType = "",
  defaultTopic = "",
  defaultIndustry = "",
  compact = false,
  tone = "light",
}: EnquiryFormProps) {
  const initialMessage =
    defaultTopic === "grade-data-sheet"
      ? "Please share the grade data sheet, available test parameters, and sample process details."
      : defaultTopic === "technical-data"
        ? "We would like to request technical information for Recovered Carbon Black evaluation."
        : "";

  const [form, setForm] = useState<FormState>({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    industry: defaultIndustry,
    productInterest: defaultProduct,
    requiredForm: defaultFormType,
    message: initialMessage,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const isDark = tone === "dark";

  const validate = (): FormErrors => {
    const next: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!form.companyName.trim() || form.companyName.trim().length < 2) {
      next.companyName = "Please enter your company or organization name.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!form.email.trim()) {
      next.email = "Please enter your business email address.";
    } else if (!emailPattern.test(form.email.trim())) {
      next.email = "Please enter a valid email address (e.g. name@company.com).";
    }

    const digitsOnly = form.phone.replace(/[^\d]/g, "");
    if (!form.phone.trim()) {
      next.phone = "Please enter a contact phone or WhatsApp number.";
    } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      next.phone = "Please enter a valid phone number (7 to 15 digits).";
    }

    if (!form.industry) {
      next.industry = "Please select your industry sector.";
    }
    if (!form.productInterest) {
      next.productInterest = "Please select a product grade of interest.";
    }
    if (!form.requiredForm) {
      next.requiredForm = "Please specify required form (Powder, Beads, or Both).";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message =
        "Please include brief enquiry details (at least 10 characters).";
    }

    return next;
  };

  const buildSummaryMessage = () => {
    return [
      "Hello Shri Shyam Corporation (SS Carbon),",
      "",
      "New B2B Enquiry Details:",
      `Name: ${form.fullName.trim()}`,
      `Company: ${form.companyName.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Industry: ${form.industry}`,
      `Product Interest: ${form.productInterest}`,
      `Required Form: ${form.requiredForm}`,
      `Message: ${form.message.trim()}`,
    ].join("\n");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const updateField = <K extends keyof FormState>(
    field: K,
    value: FormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitted) setSubmitted(false);
  };

  const labelClass = cn(
    "block text-xs font-semibold uppercase tracking-[0.1em] mb-2",
    isDark ? "text-[#D4D8D9]" : "text-[#252A2D]"
  );

  const inputClass = (hasError?: string) =>
    cn(
      "w-full rounded-lg border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#4B9CCB]",
      isDark
        ? "bg-[#101316] border-white/15 text-white placeholder:text-[#646B6E]"
        : "bg-white border-[#DCDCD6] text-[#101316] placeholder:text-[#A3A9AA]",
      hasError && "border-red-500 focus:ring-red-500"
    );

  if (submitted) {
    const summaryMessage = buildSummaryMessage();
    const emailSubject = encodeURIComponent(
      `SS Carbon Enquiry — ${form.productInterest || "Recovered Carbon Black"}`
    );
    const emailBody = encodeURIComponent(summaryMessage);
    return (
      <div
        className={cn(
          "rounded-xl border p-6 sm:p-8 space-y-5",
          isDark
            ? "bg-[#171A1C] border-[#76A987]/40 text-white"
            : "bg-white border-[#76A987]/50 text-[#101316]"
        )}
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="h-6 w-6 text-[#76A987] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display text-xl font-bold">
              Enquiry Prepared for Shri Shyam Corporation
            </h3>
            <p
              className={cn(
                "mt-2 text-sm leading-relaxed",
                isDark ? "text-[#C7CCCD]" : "text-[#4E5457]"
              )}
            >
              Your enquiry details have been validated and formatted. Send your
              enquiry directly via WhatsApp, email{" "}
              <a
                href={`mailto:${COMPANY.contact.email}?subject=${emailSubject}&body=${emailBody}`}
                className="font-semibold underline underline-offset-2"
              >
                {COMPANY.contact.email}
              </a>
              , or call{" "}
              <a
                href={COMPANY.contact.phones[0].href}
                className="font-semibold underline underline-offset-2"
              >
                {COMPANY.contact.phones[0].display}
              </a>{" "}
              /{" "}
              <a
                href={COMPANY.contact.phones[1].href}
                className="font-semibold underline underline-offset-2"
              >
                {COMPANY.contact.phones[1].display}
              </a>
              .
            </p>
          </div>
        </div>

        <div
          className={cn(
            "rounded-lg border p-4 text-xs font-mono whitespace-pre-wrap leading-relaxed",
            isDark
              ? "bg-[#101316] border-white/10 text-[#D4D8D9]"
              : "bg-[#F5F5F1] border-[#DCDCD6] text-[#252A2D]"
          )}
        >
          {summaryMessage}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          {COMPANY.contact.phones.map((phone) => (
            <a
              key={phone.whatsappNumber}
              href={buildWhatsAppUrl(summaryMessage, phone.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#76A987] text-[#101316] px-5 h-11 text-sm font-semibold hover:bg-[#5f9672] transition-colors"
            >
              <MessageSquare className="h-4 w-4 shrink-0" />
              WhatsApp: {phone.display}
            </a>
          ))}
          <a
            href={`mailto:${COMPANY.contact.email}?subject=${emailSubject}&body=${emailBody}`}
            className={cn(
              "inline-flex items-center justify-center gap-2 rounded-full border px-5 h-11 text-sm font-semibold transition-colors",
              isDark
                ? "border-white/25 text-white hover:bg-white/10"
                : "border-[#101316]/25 text-[#101316] hover:bg-[#101316]/5"
            )}
          >
            <Mail className="h-4 w-4 shrink-0" />
            Send via Email
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className={cn(
              "inline-flex items-center justify-center rounded-full border px-5 h-11 text-xs font-semibold transition-colors cursor-pointer",
              isDark
                ? "border-white/25 text-white hover:bg-white/10"
                : "border-[#101316]/25 text-[#101316] hover:bg-[#101316]/5"
            )}
          >
            Edit Enquiry Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div
        className={cn(
          "grid grid-cols-1 gap-5",
          !compact && "sm:grid-cols-2"
        )}
      >
        <div>
          <label htmlFor="fullName" className={labelClass}>
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            placeholder="e.g. Rajesh Sharma"
            className={inputClass(errors.fullName)}
            aria-invalid={Boolean(errors.fullName)}
          />
          {errors.fullName && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="companyName" className={labelClass}>
            Company Name *
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            value={form.companyName}
            onChange={(e) => updateField("companyName", e.target.value)}
            placeholder="Your manufacturing or trading company"
            className={inputClass(errors.companyName)}
            aria-invalid={Boolean(errors.companyName)}
          />
          {errors.companyName && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.companyName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Business Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="name@company.com"
            className={inputClass(errors.email)}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className={inputClass(errors.phone)}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="industry" className={labelClass}>
            Industry *
          </label>
          <select
            id="industry"
            name="industry"
            value={form.industry}
            onChange={(e) => updateField("industry", e.target.value)}
            className={inputClass(errors.industry)}
            aria-invalid={Boolean(errors.industry)}
          >
            <option value="">Select target industry</option>
            {APPLICATIONS.map((app) => (
              <option key={app.slug} value={app.name}>
                {app.name}
              </option>
            ))}
            <option value="Distribution / Bulk Supply">
              Distribution / Bulk Supply
            </option>
            <option value="Other Industrial Application">
              Other Industrial Application
            </option>
          </select>
          {errors.industry && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.industry}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="productInterest" className={labelClass}>
            Product Interest *
          </label>
          <select
            id="productInterest"
            name="productInterest"
            value={form.productInterest}
            onChange={(e) => updateField("productInterest", e.target.value)}
            className={inputClass(errors.productInterest)}
            aria-invalid={Boolean(errors.productInterest)}
          >
            <option value="">Select SS Carbon grade</option>
            {PRODUCTS.map((p) => (
              <option key={p.slug} value={p.name}>
                {p.name}
              </option>
            ))}
            <option value="General rCB Grade Discussion">
              General rCB Grade Discussion
            </option>
          </select>
          {errors.productInterest && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.productInterest}
            </p>
          )}
        </div>
      </div>

      {/* Required Form */}
      <div>
        <span className={labelClass}>Required Form *</span>
        <div className="grid grid-cols-3 gap-3">
          {(["Powder", "Beads", "Both"] as const).map((option) => {
            const active = form.requiredForm === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => updateField("requiredForm", option)}
                className={cn(
                  "h-11 rounded-lg border text-sm font-medium transition-colors cursor-pointer",
                  active
                    ? "bg-[#101316] text-white border-[#101316]"
                    : isDark
                      ? "bg-[#101316] text-[#C7CCCD] border-white/15 hover:border-white/40"
                      : "bg-white text-[#252A2D] border-[#DCDCD6] hover:border-[#101316]/50"
                )}
              >
                {option}
              </button>
            );
          })}
        </div>
        {errors.requiredForm && (
          <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            {errors.requiredForm}
          </p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className={labelClass}>
          Message &amp; Technical Requirements *
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={(e) => updateField("message", e.target.value)}
          placeholder="Share estimated requirement, preferred grade or form, sample trial needs, or technical questions..."
          className={inputClass(errors.message)}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && (
          <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            {errors.message}
          </p>
        )}
      </div>

      {/* Submit & WhatsApp */}
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          className={cn(
            "inline-flex items-center justify-center gap-2 rounded-full px-7 h-12 text-sm font-semibold transition-colors cursor-pointer",
            isDark
              ? "bg-white text-[#101316] hover:bg-[#ECECE7]"
              : "bg-[#101316] text-white hover:bg-[#252A2D]"
          )}
        >
          <Send className="h-4 w-4" />
          Prepare Enquiry &amp; Review
        </button>

        {COMPANY.contact.phones.map((phone) => (
          <a
            key={phone.whatsappNumber}
            href={buildWhatsAppUrl(
              form.fullName || form.companyName || form.productInterest
                ? buildSummaryMessage()
                : COMPANY.contact.defaultWhatsAppMessage,
              phone.whatsappNumber
            )}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex items-center justify-center gap-2 rounded-full border px-5 h-12 text-sm font-semibold transition-colors",
              isDark
                ? "border-[#76A987]/60 text-[#76A987] hover:bg-[#76A987] hover:text-[#101316]"
                : "border-[#4E7D5E] text-[#4E7D5E] hover:bg-[#4E7D5E] hover:text-white"
            )}
          >
            <MessageSquare className="h-4 w-4 shrink-0" />
            WhatsApp: {phone.display}
          </a>
        ))}
      </div>

      <p
        className={cn(
          "text-xs leading-relaxed",
          isDark ? "text-[#A3A9AA]" : "text-[#646B6E]"
        )}
      >
        Direct WhatsApp handoff to Shri Shyam Corporation (+91 9829011870 / +91
        96490 76667) or email{" "}
        <a
          href={COMPANY.contact.emailHref}
          className="underline underline-offset-2 font-medium"
        >
          {COMPANY.contact.email}
        </a>
        .
      </p>
    </form>
  );
}
