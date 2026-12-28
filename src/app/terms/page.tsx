import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "CEYLORA website terms of use, intellectual property, and traceability guidelines.",
};

export default function TermsPage() {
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
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-xs uppercase tracking-[0.2em] text-espresso/55">
          Last updated: 2026
        </p>

        <div className="mt-10 space-y-8 border-t border-espresso/15 pt-8 text-sm sm:text-base leading-relaxed text-espresso/80 font-light">
          <div>
            <h2 className="font-serif text-2xl text-espresso font-normal">
              1. Brand &amp; Intellectual Property
            </h2>
            <p className="mt-2.5">
              All brand marks, visual assets, photography, typography, copy, and
              design elements displayed on this website belong to{" "}
              {siteConfig.brandName} or are used under authorized license. They
              may not be reproduced or redistributed for commercial use without
              prior written permission.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-espresso font-normal">
              2. Product &amp; Traceability Information
            </h2>
            <p className="mt-2.5">
              Product descriptions, fragrance notes, and heritage stories are
              provided for informational purposes. Individual bottle
              authenticity verification via <code>/traceability</code> applies
              exclusively to production batch codes formally recorded in the
              official CEYLORA registry.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-espresso font-normal">
              3. Partnership Enquiries
            </h2>
            <p className="mt-2.5">
              Submitting a partnership enquiry through this website initiates a
              business discussion and does not constitute a binding supply or
              distribution agreement until executed in writing. For questions,
              contact{" "}
              <a
                href={`mailto:${siteConfig.contact.partnershipsEmail}`}
                className="text-cinnamon underline underline-offset-4"
              >
                {siteConfig.contact.partnershipsEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
