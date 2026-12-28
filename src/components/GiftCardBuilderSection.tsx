"use client";

import Link from "next/link";
import { ArrowUpRight, Gift } from "lucide-react";
import { GiftCardStudio } from "@/components/GiftCardStudio";

export function GiftCardBuilderSection() {
  return (
    <section
      id="gift-card"
      className="relative bg-cream text-espresso py-24 sm:py-32 overflow-hidden border-t border-espresso/10"
    >
      {/* Soft Warm Golden Radial Orbs Behind Glass */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-12 right-[10%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(184,154,98,0.24)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute bottom-10 left-[8%] h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(155,79,46,0.15)_0%,transparent_70%)] blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading + Dedicated Page Link */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="liquid-glass-light inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-cinnamon font-medium">
              <Gift className="h-3.5 w-3.5 text-cinnamon" />
              <span>Bespoke Gift Card Atelier</span>
            </div>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-espresso leading-[1.08]">
              Craft a Luxury CEYLORA Gift Card.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-espresso/75 font-light">
              Choose from four photographic collector editions, preview front
              and wax-sealed back live, download a personalized PNG card, or
              order via WhatsApp.
            </p>
          </div>

          <Link
            href="/gift-card"
            className="self-start lg:self-end inline-flex items-center gap-2 rounded-full border border-espresso/25 bg-white/75 px-6 py-3 text-xs uppercase tracking-[0.22em] text-espresso hover:border-cinnamon hover:bg-espresso hover:text-cream transition-all"
          >
            <span>Open Full Gift Card Page</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <GiftCardStudio surface="light" />
      </div>
    </section>
  );
}
