"use client";

import { useState, FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { partnershipSegments, partnershipTypes } from "@/data/ceylora";
import { buildWhatsAppLink } from "@/context/StoreContext";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

interface FormState {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  partnershipType: string;
  message: string;
}

interface SubmissionFeedback {
  type: "success" | "error";
  message: string;
  referenceId?: string;
  mailtoHref?: string;
}

const CONTACT_ENDPOINT =
  process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() || "";

const initialFormState: FormState = {
  name: "",
  businessName: "",
  email: "",
  phone: "",
  partnershipType: partnershipTypes[0],
  message: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<SubmissionFeedback | null>(null);

  const validateClient = (data: FormState) => {
    const errors: Partial<Record<keyof FormState, string>> = {};
    if (data.name.trim().length < 2) {
      errors.name = "Please enter your full name.";
    }
    if (data.businessName.trim().length < 2) {
      errors.businessName = "Please enter your business or organization name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (
      data.phone.trim().length > 0 &&
      !/^[+\d\s().-]{7,24}$/.test(data.phone.trim())
    ) {
      errors.phone = "Please enter a valid phone number.";
    }
    if (!data.partnershipType.trim()) {
      errors.partnershipType = "Please select a partnership category.";
    }
    if (data.message.trim().length < 15) {
      errors.message =
        "Please share a few details about your enquiry (at least 15 characters).";
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const errors = validateClient(form);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setSubmitting(true);
    const referenceId = `CEY-${Date.now().toString(36).toUpperCase()}`;

    try {
      if (CONTACT_ENDPOINT) {
        const response = await fetch(CONTACT_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            referenceId,
            ...form,
          }),
        });

        if (!response.ok) {
          setFeedback({
            type: "error",
            message:
              "We could not submit your enquiry right now. Please try again or email our partnerships desk directly.",
          });
          return;
        }

        setFeedback({
          type: "success",
          message:
            "Thank you. Your partnership enquiry has been delivered to the CEYLORA partnerships desk.",
          referenceId,
        });
        setForm(initialFormState);
        setFieldErrors({});
        return;
      }

      const subject = `[CEYLORA Partnership · ${referenceId}] ${form.partnershipType} — ${form.businessName.trim()}`;
      const bodyLines = [
        `Reference: ${referenceId}`,
        `Name: ${form.name.trim()}`,
        `Business: ${form.businessName.trim()}`,
        `Email: ${form.email.trim()}`,
        form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
        `Partnership Type: ${form.partnershipType}`,
        "",
        "Enquiry Details:",
        form.message.trim(),
      ]
        .filter((line): line is string => line !== null)
        .join("\n");

      const mailtoHref = `mailto:${siteConfig.contact.partnershipsEmail}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(bodyLines)}`;

      setFeedback({
        type: "success",
        message:
          "Your partnership enquiry draft is ready. Click below to send it directly to our partnerships desk via your email client.",
        referenceId,
        mailtoHref,
      });
      setForm(initialFormState);
      setFieldErrors({});
    } catch {
      setFeedback({
        type: "error",
        message:
          "A network error interrupted submission. Please try again or email our partnerships desk directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-espresso text-cream py-24 sm:py-32 lg:py-36 overflow-hidden border-t border-gold/15"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgba(155,79,46,0.2)_0%,transparent_55%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Intro */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.34em] text-gold-light">
              <span className="h-px w-8 bg-gold/60" />
              Contact &amp; Partnerships
            </p>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-cream leading-[1.08]">
              Bring the Soul of Ceylon to Your Guests &amp; Boutiques.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base leading-relaxed text-sand/78 font-light">
              CEYLORA partners with luxury hospitality destinations, tourism
              curators, specialty gift boutiques, and discerning fragrance
              stockists in Sri Lanka and worldwide.
            </p>
          </div>
        </div>

        {/* Six Partner Segments Glass Strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {partnershipSegments.map((segment) => (
            <div
              key={segment.title}
              className="liquid-glass rounded-2xl p-5 transition-all duration-300 hover:border-gold/50 hover:-translate-y-0.5"
            >
              <h3 className="font-serif text-xl text-cream font-normal">
                {segment.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-sand/75 font-light">
                {segment.description}
              </p>
            </div>
          ))}
        </div>

        {/* Main Split: Glass Form + Direct Desk & Social */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Partnership Form */}
          <div className="lg:col-span-7 liquid-glass rounded-3xl p-7 sm:p-10">
            <h3 className="font-display text-lg tracking-[0.2em] text-cream uppercase">
              Partnership Enquiry
            </h3>
            <p className="mt-2 text-xs text-sand/70">
              Complete the form below and our partnerships desk will respond
              with catalogue and wholesale specifications.
            </p>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-6 flex items-start gap-3 border p-4 text-sm ${
                  feedback.type === "success"
                    ? "border-gold/50 bg-gold/10 text-cream"
                    : "border-terracotta/70 bg-terracotta/15 text-cream"
                }`}
              >
                {feedback.type === "success" ? (
                  <CheckCircle2 className="h-5 w-5 text-gold-light shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-terracotta shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="leading-relaxed">{feedback.message}</p>
                  {feedback.referenceId && (
                    <p className="mt-1.5 text-xs uppercase tracking-[0.2em] text-gold-light">
                      Reference: {feedback.referenceId}
                    </p>
                  )}
                  {feedback.mailtoHref && (
                    <a
                      href={feedback.mailtoHref}
                      className="mt-3 inline-flex items-center gap-1.5 border border-gold/50 bg-gold/15 px-4 py-2 text-xs uppercase tracking-[0.2em] text-cream hover:bg-gold hover:text-espresso-deep transition-colors"
                    >
                      Send via Email Client
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] uppercase tracking-[0.22em] text-sand/85 mb-2"
                  >
                    Name <span className="text-gold">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    placeholder="Your full name"
                    className="w-full border border-gold/25 bg-espresso/80 px-4 py-3 text-sm text-cream placeholder:text-sand/40 focus:border-gold focus:outline-none transition-colors"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-terracotta">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-business"
                    className="block text-[11px] uppercase tracking-[0.22em] text-sand/85 mb-2"
                  >
                    Business Name <span className="text-gold">*</span>
                  </label>
                  <input
                    id="contact-business"
                    name="businessName"
                    type="text"
                    required
                    autoComplete="organization"
                    value={form.businessName}
                    onChange={(e) =>
                      setForm({ ...form, businessName: e.target.value })
                    }
                    placeholder="Hotel, boutique, or company"
                    className="w-full border border-gold/25 bg-espresso/80 px-4 py-3 text-sm text-cream placeholder:text-sand/40 focus:border-gold focus:outline-none transition-colors"
                  />
                  {fieldErrors.businessName && (
                    <p className="mt-1.5 text-xs text-terracotta">
                      {fieldErrors.businessName}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] uppercase tracking-[0.22em] text-sand/85 mb-2"
                  >
                    Email <span className="text-gold">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="name@company.com"
                    className="w-full border border-gold/25 bg-espresso/80 px-4 py-3 text-sm text-cream placeholder:text-sand/40 focus:border-gold focus:outline-none transition-colors"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-terracotta">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[11px] uppercase tracking-[0.22em] text-sand/85 mb-2"
                  >
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="+94 ... (optional)"
                    className="w-full border border-gold/25 bg-espresso/80 px-4 py-3 text-sm text-cream placeholder:text-sand/40 focus:border-gold focus:outline-none transition-colors"
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1.5 text-xs text-terracotta">
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-type"
                  className="block text-[11px] uppercase tracking-[0.22em] text-sand/85 mb-2"
                >
                  Partnership Type <span className="text-gold">*</span>
                </label>
                <select
                  id="contact-type"
                  name="partnershipType"
                  value={form.partnershipType}
                  onChange={(e) =>
                    setForm({ ...form, partnershipType: e.target.value })
                  }
                  className="w-full border border-gold/25 bg-espresso px-4 py-3 text-sm text-cream focus:border-gold focus:outline-none transition-colors"
                >
                  {partnershipTypes.map((type) => (
                    <option key={type} value={type} className="bg-espresso-deep">
                      {type}
                    </option>
                  ))}
                </select>
                {fieldErrors.partnershipType && (
                  <p className="mt-1.5 text-xs text-terracotta">
                    {fieldErrors.partnershipType}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] uppercase tracking-[0.22em] text-sand/85 mb-2"
                >
                  Message <span className="text-gold">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell us about your property, retail location, expected volumes, or gifting requirements..."
                  className="w-full border border-gold/25 bg-espresso/80 px-4 py-3 text-sm text-cream placeholder:text-sand/40 focus:border-gold focus:outline-none transition-colors resize-y"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-terracotta">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-luxury-primary w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-gold bg-gold/15 px-9 py-4 text-xs uppercase tracking-[0.26em] text-cream hover:text-espresso-deep font-medium disabled:opacity-60 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Enquiry
                    </>
                  ) : (
                    <>
                      Submit Partnership Enquiry
                      <ArrowUpRight className="h-4 w-4" />
                    </>
                  )}
                </span>
              </button>
            </form>
          </div>

          {/* Direct House Contact & Configurable Social Media */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="liquid-glass rounded-3xl p-7 sm:p-9">
              <p className="text-[11px] uppercase tracking-[0.3em] text-gold-light">
                Maison CEYLORA Desk
              </p>
              <h3 className="mt-3 font-serif text-3xl font-light text-cream">
                Direct Enquiries
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-sand/75 font-light">
                For bespoke hospitality collaborations, private gifting, press
                samples, or international distribution, connect with our team in
                Sri Lanka.
              </p>

              <div className="mt-7 space-y-4 border-t border-gold/15 pt-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <Mail className="h-4 w-4 text-gold shrink-0 mt-1" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-sand/60">
                      Partnerships &amp; Trade
                    </p>
                    <a
                      href={`mailto:${siteConfig.contact.partnershipsEmail}`}
                      className="text-cream hover:text-gold-light transition-colors"
                    >
                      {siteConfig.contact.partnershipsEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="h-4 w-4 text-gold shrink-0 mt-1" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-sand/60">
                      Client Concierge
                    </p>
                    <a
                      href={`mailto:${siteConfig.contact.conciergeEmail}`}
                      className="text-cream hover:text-gold-light transition-colors"
                    >
                      {siteConfig.contact.conciergeEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <WhatsAppIcon className="h-4 w-4 text-gold shrink-0 mt-1" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-sand/60">
                      WhatsApp Concierge
                    </p>
                    <a
                      href={buildWhatsAppLink(
                        "Hello CEYLORA! I would like to connect with your concierge desk."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-cream hover:text-gold-light transition-colors"
                    >
                      <span>Chat Directly on WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-gold" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="h-4 w-4 text-gold shrink-0 mt-1" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-sand/60">
                      Origin &amp; Studio
                    </p>
                    <p className="text-cream">{siteConfig.contact.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Configurable Social Media Channels */}
            <div className="liquid-glass rounded-3xl p-7 sm:p-9">
              <p className="text-[11px] uppercase tracking-[0.3em] text-gold-light">
                Follow the Journey
              </p>
              <h3 className="mt-2 font-serif text-2xl font-light text-cream">
                Official Channels
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-sand/70">
                Stay connected for seasonal Ceylon harvest diaries, stockist
                announcements, and new fragrance chapters.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {siteConfig.social.map((item) =>
                  item.url ? (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between border border-gold/30 bg-espresso-deep/60 px-4 py-3 text-xs uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:border-gold hover:text-gold-light"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-gold" />
                    </a>
                  ) : (
                    <div
                      key={item.id}
                      title={`Configure ${item.envVar} in environment settings to link official ${item.label} profile`}
                      className="flex flex-col justify-between border border-gold/15 bg-espresso-deep/40 px-4 py-3"
                    >
                      <span className="text-xs uppercase tracking-[0.2em] text-sand/80">
                        {item.label}
                      </span>
                      <span className="mt-1 text-[10px] text-sand/50">
                        Official link pending
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
