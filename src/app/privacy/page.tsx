import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "CEYLORA privacy policy governing website enquiries and QR traceability interactions.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-cream text-espresso pt-32 pb-24 min-h-screen">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-cinnamon hover:text-espresso transition-colors mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Return to CEYLORA
        </Link>

        <p className="text-[11px] uppercase tracking-[0.3em] text-cinnamon">
          Legal · CEYLORA
        </p>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-light text-espresso">
          Privacy Policy
        </h1>
        <p className="mt-3 text-xs uppercase tracking-[0.2em] text-espresso/55">
          Last updated: 2026
        </p>

        <div className="mt-10 space-y-8 border-t border-espresso/15 pt-8 text-sm sm:text-base leading-relaxed text-espresso/80 font-light">
          <div>
            <h2 className="font-serif text-2xl text-espresso font-normal">
              1. Information We Collect
            </h2>
            <p className="mt-2.5">
              When you submit a partnership or contact enquiry on{" "}
              {siteConfig.brandName}, we collect only the details you
              voluntarily provide: your name, business name, email address,
              optional phone number, partnership category, and message. When you
              check a batch code on our QR traceability page, we process the
              code solely to query the production batch registry.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-espresso font-normal">
              2. How We Use Your Information
            </h2>
            <p className="mt-2.5">
              Enquiry details are used solely to respond to hospitality,
              retail, distribution, press, or client concierge requests. We do
              not sell, rent, or trade your personal information to third
              parties.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-espresso font-normal">
              3. Data Retention &amp; Requests
            </h2>
            <p className="mt-2.5">
              We retain business enquiry records only for as long as needed to
              correspond regarding your request or comply with applicable legal
              obligations. You may request access to, correction of, or deletion
              of your contact details at any time by emailing{" "}
              <a
                href={`mailto:${siteConfig.contact.conciergeEmail}`}
                className="text-cinnamon underline underline-offset-4"
              >
                {siteConfig.contact.conciergeEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
