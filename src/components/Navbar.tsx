"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Handshake, Menu, ShoppingBag, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useStore } from "@/context/StoreContext";

const PRIMARY_NAV = [
  { label: "Home", href: "/#home" },
  { label: "Our Story", href: "/#story" },
  { label: "The Fragrance", href: "/#fragrance" },
  { label: "Traceability", href: "/traceability" },
  { label: "Sustainability", href: "/#sustainability" },
  { label: "Contact", href: "/#contact" },
] as const;

function CeyloraLotusIcon({ className = "h-5 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M24 3C21.6 8.2 21.2 14.5 24 21.5C26.8 14.5 26.4 8.2 24 3Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 21.5C18.5 17.8 15.2 12.6 15.6 7.5C19.6 9.8 22.3 14.6 24 21.5Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 21.5C29.5 17.8 32.8 12.6 32.4 7.5C28.4 9.8 25.7 14.6 24 21.5Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23.5 21.5C15.5 21 9.5 17.8 6.5 13.5C11.8 13.6 17.6 16.4 23.5 21.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.5 21.5C32.5 21 38.5 17.8 41.5 13.5C36.2 13.6 30.4 16.4 24.5 21.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 24.5C16.5 23.2 20.5 22.8 24 22.8C27.5 22.8 31.5 23.2 36 24.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FacebookIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21v-7.6h2.55l.38-2.96H13.5V8.55c0-.86.24-1.44 1.47-1.44h1.57V4.46c-.27-.04-1.2-.12-2.29-.12-2.27 0-3.82 1.38-3.82 3.92v2.18H7.86v2.96h2.57V21h3.07Z" />
    </svg>
  );
}

function InstagramIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.9 6.6c1 .8 2.2 1.3 3.6 1.4v3c-1.4-.1-2.7-.5-3.8-1.3v5.4c0 3.2-2.6 5.8-5.9 5.8A5.8 5.8 0 0 1 5 15.1a5.8 5.8 0 0 1 6.7-5.7v3.1a2.75 2.75 0 0 0-3.7 2.6 2.78 2.78 0 0 0 2.8 2.8c1.6 0 2.8-1.2 2.8-2.9V3.2h3.1c.1 1.3.7 2.5 1.7 3.4Z" />
    </svg>
  );
}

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

  const getSocialHref = (id: "facebook" | "instagram" | "tiktok") => {
    const found = siteConfig.social.find((s) => s.id === id);
    return found?.url || "/#contact";
  };

  return (
    <>
      {/* Floating Detached Liquid Glass Pill Navigation Bar */}
      <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto flex max-w-[1380px] items-center justify-between gap-4 rounded-full px-5 sm:px-7 transition-all duration-500 ease-out ${
            solidHeader
              ? "glass-nav-scrolled py-2.5"
              : "glass-nav-floating py-2.5 sm:py-3"
          }`}
        >
          {/* Left: Lotus Crown Emblem + Gold CEYLORA Wordmark */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="group shrink-0 flex flex-col items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold/70 rounded-sm"
            aria-label="CEYLORA — The Soul of Ceylon, Home"
          >
            <CeyloraLotusIcon className="h-4 w-7 text-gold-light transition-transform duration-300 group-hover:scale-105" />
            <span className="font-display text-sm sm:text-base tracking-[0.26em] text-gold-light transition-colors duration-300 group-hover:text-cream whitespace-nowrap leading-none mt-0.5">
              {siteConfig.brandName}
            </span>
          </Link>

          {/* Center: Single-Line Navigation Links matching Reference UI */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-2 xl:gap-5"
          >
            {PRIMARY_NAV.map((item) => {
              const isActive =
                (item.href === "/traceability" &&
                  pathname.startsWith("/traceability")) ||
                (item.href === "/#home" && pathname === "/");
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12px] tracking-[0.04em] transition-all duration-300 ${
                    isActive
                      ? "bg-white/[0.14] border border-gold-light/35 text-cream font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] inline-flex items-center gap-1.5"
                      : "text-cream/85 hover:text-gold-light hover:bg-white/[0.06]"
                  }`}
                >
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-gold-light shadow-[0_0_8px_rgba(240,204,132,0.85)]" />
                  )}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Social Icons + Bag + Liquid Glass Partner With Us Pill */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {/* Subtle Social Icons (Desktop) */}
            <div className="hidden xl:flex items-center gap-1.5 mr-1">
              {(
                [
                  { id: "facebook", label: "Facebook", Icon: FacebookIcon },
                  { id: "instagram", label: "Instagram", Icon: InstagramIcon },
                  { id: "tiktok", label: "TikTok", Icon: TikTokIcon },
                ] as const
              ).map(({ id, label, Icon }) => {
                const href = getSocialHref(id);
                const isExternal = href.startsWith("http");
                return (
                  <Link
                    key={id}
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={`CEYLORA on ${label}`}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-cream/80 hover:text-gold-light hover:bg-white/10 transition-all"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </Link>
                );
              })}
            </div>

            {/* Compact Liquid Glass Bag Button */}
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open Boutique Bag (${itemCount} items)`}
              className="relative flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.09] px-3 text-cream hover:border-gold-light/55 hover:text-gold-light transition-all cursor-pointer backdrop-blur-md"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-gold-light" />
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-light px-1 text-[10px] font-semibold text-espresso-deep">
                {itemCount}
              </span>
            </button>

            {/* Partner With Us Liquid Glass Pill CTA */}
            <Link
              href="/#contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-gold-light/40 bg-white/[0.08] px-4 py-2 text-[12px] tracking-[0.04em] text-cream hover:border-gold-light/80 hover:bg-gold/20 hover:text-cream transition-all duration-300 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] whitespace-nowrap"
            >
              <Handshake className="h-3.5 w-3.5 text-gold-light" />
              <span>Partner With Us</span>
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex lg:hidden items-center justify-center rounded-full border border-white/20 bg-white/10 p-2 text-cream hover:text-gold-light transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Liquid Glass Drawer */}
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
          className="absolute inset-0 bg-espresso-deep/92 backdrop-blur-2xl"
          onClick={() => setMobileOpen(false)}
        />
        <div className="relative z-10 flex h-full flex-col justify-between px-8 pt-28 pb-10 overflow-y-auto">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-gold-light/85 mb-6">
              Fragrance of Sri Lanka
            </p>
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-3.5">
              {siteConfig.navigation.map((item, idx) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    transitionDelay: mobileOpen ? `${idx * 40}ms` : "0ms",
                  }}
                  className={`font-serif text-3xl sm:text-4xl font-light tracking-[0.05em] text-cream/95 hover:text-gold-light transition-all duration-500 ${
                    mobileOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#sustainability"
                onClick={() => setMobileOpen(false)}
                className={`font-serif text-3xl sm:text-4xl font-light tracking-[0.05em] text-cream/95 hover:text-gold-light transition-all duration-500 ${
                  mobileOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                }`}
              >
                Sustainability
              </Link>
            </nav>
          </div>

          <div className="liquid-glass-surface rounded-2xl p-5 mt-8">
            <p className="font-serif italic text-lg text-cream">
              &ldquo;{siteConfig.quote}&rdquo;
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.18em] text-sand/85">
              <span>{siteConfig.contact.location}</span>
              <span className="h-1 w-1 rounded-full bg-gold" />
              <span>WhatsApp: {siteConfig.contact.whatsappDisplay}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
