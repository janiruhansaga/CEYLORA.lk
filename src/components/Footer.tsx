import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-espresso-deep text-cream border-t border-gold/20">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block">
              <span className="font-display text-2xl sm:text-3xl tracking-[0.3em] text-cream">
                {siteConfig.brandName}
              </span>
            </Link>
            <p className="mt-1.5 text-[10px] uppercase tracking-[0.36em] text-gold-light">
              {siteConfig.mainTagline} &middot; {siteConfig.secondaryTagline}
            </p>
            <p className="mt-6 font-serif italic text-2xl text-sand/95 font-light max-w-md leading-relaxed">
              &ldquo;{siteConfig.quote}&rdquo;
            </p>
            <p className="mt-4 text-xs leading-relaxed text-sand/60 max-w-sm">
              {siteConfig.philosophy} Luxury perfumery inspired by authentic
              Sri Lankan Ceylon cinnamon and living island heritage.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] uppercase tracking-[0.3em] text-gold-light">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {siteConfig.navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="luxury-link text-sm text-sand/80 hover:text-cream transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Partnerships */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.3em] text-gold-light">
              Contact &amp; Partnerships
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-sand/80">
              <li>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-sand/50">
                  Concierge
                </span>
                <a
                  href={`mailto:${siteConfig.contact.conciergeEmail}`}
                  className="hover:text-gold-light transition-colors"
                >
                  {siteConfig.contact.conciergeEmail}
                </a>
              </li>
              <li>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-sand/50">
                  Partnerships
                </span>
                <a
                  href={`mailto:${siteConfig.contact.partnershipsEmail}`}
                  className="hover:text-gold-light transition-colors"
                >
                  {siteConfig.contact.partnershipsEmail}
                </a>
              </li>
              <li>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-sand/50">
                  Origin
                </span>
                <span>{siteConfig.contact.location}</span>
              </li>
            </ul>
            <Link
              href="/#contact"
              className="mt-5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-gold-light hover:text-cream transition-colors"
            >
              Partnership Enquiries
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Social & Legal */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] uppercase tracking-[0.3em] text-gold-light">
              Social
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {siteConfig.social.map((item) => (
                <li key={item.id}>
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sand/80 hover:text-gold-light transition-colors"
                    >
                      {item.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="text-sand/55">
                      {item.label}{" "}
                      <span className="text-[10px] text-sand/40">
                        (Soon)
                      </span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-gold/15 pt-8 sm:flex-row sm:items-center sm:justify-between text-xs text-sand/55">
          <p>
            &copy; {year} {siteConfig.brandName}. All rights reserved. Crafted
            in honour of Sri Lanka.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/gift-card"
              className="hover:text-gold-light transition-colors"
            >
              Gift Cards
            </Link>
            <Link
              href="/privacy"
              className="hover:text-gold-light transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-gold-light transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/traceability"
              className="hover:text-gold-light transition-colors"
            >
              QR Traceability
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
