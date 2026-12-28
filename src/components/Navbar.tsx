"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useStore } from "@/context/StoreContext";

export function Navbar() {
  const pathname = usePathname();
  const { itemCount, setCartOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 44);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const solidHeader = scrolled || !isHome || mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out ${
          solidHeader
            ? "liquid-glass-strong border-x-0 border-t-0 py-3.5"
            : "bg-gradient-to-b from-espresso-deep/80 via-espresso-deep/35 to-transparent py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 lg:px-10">
          {/* Brand Wordmark */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="group shrink-0 flex flex-col items-start focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold/70 rounded-sm"
            aria-label="CEYLORA — The Soul of Ceylon, Home"
          >
            <span className="font-display text-xl sm:text-2xl tracking-[0.26em] text-cream transition-colors duration-300 group-hover:text-gold-light whitespace-nowrap">
              {siteConfig.brandName}
            </span>
            <span className="mt-0.5 text-[9px] tracking-[0.3em] uppercase text-gold/85 hidden sm:block whitespace-nowrap">
              {siteConfig.mainTagline}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {siteConfig.navigation.map((item) => {
              const isActive =
                (item.href === "/traceability" &&
                  pathname.startsWith("/traceability")) ||
                (item.href === "/#home" && pathname === "/");
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`luxury-link whitespace-nowrap text-[11px] uppercase tracking-[0.17em] transition-colors duration-300 ${
                    isActive
                      ? "text-gold-light"
                      : "text-cream/85 hover:text-cream"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Cart Bag & Subtle CTA + Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open Demo Boutique Bag (${itemCount} items)`}
              className="liquid-glass-pill whitespace-nowrap relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-cream hover:border-gold/70 hover:text-gold-light transition-all cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-gold-light" />
              <span className="hidden sm:inline">Bag</span>
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold text-espresso-deep">
                {itemCount}
              </span>
            </button>

            <Link
              href="/traceability"
              className="hidden 2xl:inline-flex whitespace-nowrap items-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-gold-light transition-all duration-300 hover:border-gold hover:bg-gold/10 hover:text-cream"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              QR Story
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex lg:hidden items-center justify-center p-2 text-cream/90 hover:text-gold-light transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Luxury Drawer */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ease-out ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 bg-espresso-deep/98 backdrop-blur-xl"
          onClick={() => setMobileOpen(false)}
        />
        <div className="relative z-10 flex h-full flex-col justify-between px-8 pt-28 pb-10">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-gold/80 mb-6">
              Fragrance of Sri Lanka
            </p>
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
              {siteConfig.navigation.map((item, idx) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    transitionDelay: mobileOpen ? `${idx * 45}ms` : "0ms",
                  }}
                  className={`font-serif text-3xl sm:text-4xl font-light tracking-[0.06em] text-cream/95 hover:text-gold-light transition-all duration-500 ${
                    mobileOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="border-t border-gold/20 pt-6">
            <p className="font-serif italic text-lg text-sand/90">
              &ldquo;{siteConfig.quote}&rdquo;
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-5 text-[11px] uppercase tracking-[0.2em] text-cream/65">
              <span>{siteConfig.contact.location}</span>
              <span className="h-1 w-1 rounded-full bg-gold/60" />
              <a
                href={`mailto:${siteConfig.contact.conciergeEmail}`}
                className="hover:text-gold-light transition-colors"
              >
                {siteConfig.contact.conciergeEmail}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
