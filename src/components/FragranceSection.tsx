"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { fragranceNotes, productHighlights } from "@/data/ceylora";
import { assetPath } from "@/lib/assets";

gsap.registerPlugin(ScrollTrigger);

export function FragranceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeView, setActiveView] = useState<"bottle" | "packaging">("bottle");
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".fragrance-showcase-reveal", {
          y: 30,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".fragrance-showcase-trigger",
            start: "top 90%",
            once: true,
          },
        });

        gsap.from(".note-card-item", {
          y: 36,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".notes-grid-trigger",
            start: "top 92%",
            once: true,
          },
        });

        if (typeof document !== "undefined" && document.fonts) {
          document.fonts.ready.then(() => ScrollTrigger.refresh());
        }
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="fragrance"
      ref={sectionRef}
      className="relative bg-espresso text-cream py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      {/* Subtle Ambient Cinnamon & Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-40 left-1/4 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(155,79,46,0.22)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute bottom-10 right-0 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(184,154,98,0.14)_0%,transparent_70%)] blur-3xl" />
        <div className="editorial-grain absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Product Showcase Split */}
        <div className="fragrance-showcase-trigger grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
          {/* Left: Monumental Bottle & Packaging Studio Display */}
          <div className="lg:col-span-6">
            <div className="fragrance-showcase-reveal relative">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-gold/25 bg-espresso-deep shadow-[0_30px_90px_rgba(0,0,0,0.55)]">
                {/* Bottle View */}
                <div
                  className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                    activeView === "bottle"
                      ? "opacity-100 pointer-events-auto"
                      : "opacity-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={assetPath("/images/bottle-studio.webp")}
                    alt="CEYLORA Signature 30ml Eau de Parfum warm amber perfume bottle"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-center"
                  />
                </div>

                {/* Packaging View */}
                <div
                  className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                    activeView === "packaging"
                      ? "opacity-100 pointer-events-auto"
                      : "opacity-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={assetPath("/images/packaging-luxury.webp")}
                    alt="CEYLORA Signature 30ml perfume bottle alongside its warm-cream luxury rigid box and Ceylon cinnamon sticks"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-center"
                  />
                </div>

                {/* Subtle editorial corner accents */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 left-4 h-6 w-6 border-t border-l border-gold/60"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 right-4 h-6 w-6 border-b border-r border-gold/60"
                />

                {/* View label badge */}
                <div className="absolute bottom-5 left-5 bg-espresso-deep/85 backdrop-blur-md border border-gold/25 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.26em] text-sand">
                  {activeView === "bottle"
                    ? "30ml Crystal Flacon"
                    : "Eco-Conscious Presentation Box"}
                </div>
              </div>

              {/* Subtle Gallery Switcher */}
              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveView("bottle")}
                  className={`flex-1 border px-4 py-3 text-[11px] uppercase tracking-[0.22em] transition-all duration-300 cursor-pointer ${
                    activeView === "bottle"
                      ? "border-gold bg-gold/15 text-cream"
                      : "border-gold/20 bg-espresso-soft/40 text-sand/70 hover:border-gold/50 hover:text-cream"
                  }`}
                >
                  01 · The 30ml Flacon
                </button>
                <button
                  type="button"
                  onClick={() => setActiveView("packaging")}
                  className={`flex-1 border px-4 py-3 text-[11px] uppercase tracking-[0.22em] transition-all duration-300 cursor-pointer ${
                    activeView === "packaging"
                      ? "border-gold bg-gold/15 text-cream"
                      : "border-gold/20 bg-espresso-soft/40 text-sand/70 hover:border-gold/50 hover:text-cream"
                  }`}
                >
                  02 · Luxury Packaging
                </button>
              </div>
            </div>
          </div>

          {/* Right: Signature Fragrance Specifications & Highlights */}
          <div className="lg:col-span-6 lg:pl-4">
            <p className="fragrance-showcase-reveal inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.34em] text-gold-light">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              The Signature Fragrance
            </p>

            <h2 className="fragrance-showcase-reveal mt-4 font-display text-3xl sm:text-4xl lg:text-5xl tracking-[0.14em] text-cream leading-tight">
              CEYLORA SIGNATURE
            </h2>

            <p className="fragrance-showcase-reveal mt-2 font-serif italic text-2xl sm:text-3xl text-sand font-light">
              Ceylon Cinnamon Fragrance
            </p>

            <div className="fragrance-showcase-reveal mt-4 inline-flex items-center gap-3 border border-gold/30 bg-gold/10 px-4 py-1.5 text-[11px] uppercase tracking-[0.26em] text-gold-light">
              <span>30ml Premium Edition</span>
              <span className="h-1 w-1 rounded-full bg-gold" />
              <span>Eau de Parfum</span>
            </div>

            <p className="fragrance-showcase-reveal mt-6 text-sm sm:text-base leading-relaxed text-sand/80 font-light">
              An intimate warm-spicy woody composition crafted to linger like
              golden hour across Sri Lanka&apos;s southern spice hills. Opening
              with a bright veil of sunlit citrus, CEYLORA Signature settles
              into an unmistakably refined heart of authentic Ceylon cinnamon,
              wrapped in creamy vanilla and resinous woods.
            </p>

            {/* Four Truthful Product Highlights */}
            <div className="fragrance-showcase-reveal mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-gold/20 pt-8">
              {productHighlights.map((item) => (
                <div
                  key={item.title}
                  className="border border-gold/15 bg-espresso-soft/45 p-4 transition-colors duration-300 hover:border-gold/40"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-gold/45 text-gold-light">
                      <Check className="h-3 w-3" />
                    </span>
                    <h3 className="text-xs uppercase tracking-[0.2em] text-cream font-medium">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-sand/70 font-light">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="fragrance-showcase-reveal mt-9 flex flex-col sm:flex-row gap-4">
              <Link
                href="/traceability"
                className="btn-luxury-primary inline-flex items-center justify-center gap-2 border border-gold bg-gold/15 px-7 py-4 text-xs uppercase tracking-[0.24em] text-cream hover:text-espresso-deep font-medium"
              >
                <span className="inline-flex items-center gap-2">
                  Trace Every Bottle
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center justify-center border border-sand/25 px-7 py-4 text-xs uppercase tracking-[0.24em] text-sand hover:border-gold/70 hover:text-cream transition-colors duration-300"
              >
                Partnership &amp; Retail Enquiries
              </Link>
            </div>
          </div>
        </div>

        {/* Olfactory Architecture — 4 Interactive Fragrance Note Cards */}
        <div className="notes-grid-trigger mt-24 sm:mt-32 border-t border-gold/15 pt-16 sm:pt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.34em] text-gold-light">
                Olfactory Architecture
              </p>
              <h3 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-cream">
                Four Notes in Golden Harmony
              </h3>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-sand/70 font-light">
              Hover or select each botanical portrait to explore the raw natural
              character behind CEYLORA Signature.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {fragranceNotes.map((note, idx) => {
              const isSelected = activeNoteId === note.id;
              return (
                <div
                  key={note.id}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isSelected}
                  onClick={() =>
                    setActiveNoteId((prev) =>
                      prev === note.id ? null : note.id
                    )
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveNoteId((prev) =>
                        prev === note.id ? null : note.id
                      );
                    }
                  }}
                  className={`note-card-item group relative aspect-[3/4] w-full overflow-hidden border transition-all duration-500 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold ${
                    isSelected
                      ? "border-gold shadow-[0_24px_65px_rgba(0,0,0,0.6)]"
                      : "border-gold/20 hover:border-gold/80 shadow-[0_18px_45px_rgba(0,0,0,0.4)]"
                  }`}
                >
                  {/* Macro Ingredient Photography */}
                  <Image
                    src={note.image}
                    alt={note.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className={`object-cover transition-transform duration-700 ease-out ${
                      isSelected ? "scale-110" : "group-hover:scale-110"
                    }`}
                  />

                  {/* Dynamic Espresso-to-Cinnamon Veil */}
                  <div
                    className={`absolute inset-0 transition-all duration-500 ${
                      isSelected
                        ? "bg-gradient-to-t from-espresso-deep/95 via-espresso/75 to-espresso-deep/30"
                        : "bg-gradient-to-t from-espresso-deep/92 via-espresso/45 to-espresso-deep/15 group-hover:from-espresso-deep/95 group-hover:via-espresso/70"
                    }`}
                  />

                  {/* Subtle Gold Corner Accents Appearing on Hover/Select */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-3.5 left-3.5 h-5 w-5 border-t border-l border-gold transition-all duration-500 ${
                      isSelected
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-3.5 right-3.5 h-5 w-5 border-t border-r border-gold transition-all duration-500 ${
                      isSelected
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100"
                    }`}
                  />

                  {/* Top Note Index & Role */}
                  <div className="absolute top-5 inset-x-5 flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-sand/85">
                    <span className="font-serif text-sm text-gold-light">
                      0{idx + 1}
                    </span>
                    <span className="border border-gold/30 bg-espresso-deep/65 backdrop-blur-sm px-2.5 py-1 text-[9px] text-gold-light">
                      {note.role}
                    </span>
                  </div>

                  {/* Bottom Interactive Reveal Content */}
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-gold-light/90">
                      {note.character}
                    </p>
                    <h4 className="mt-1.5 font-display text-lg tracking-[0.16em] text-cream">
                      {note.name}
                    </h4>

                    {/* Gold hairline */}
                    <div
                      className={`mt-3 h-px bg-gold/60 transition-all duration-500 ${
                        isSelected
                          ? "w-16"
                          : "w-8 group-hover:w-16"
                      }`}
                    />

                    {/* Smooth Reveal Details */}
                    <div
                      className={`grid transition-all duration-500 ease-out ${
                        isSelected
                          ? "grid-rows-[1fr] opacity-100 mt-3.5"
                          : "grid-rows-[0fr] opacity-0 mt-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:mt-3.5"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-[11px] uppercase tracking-[0.2em] text-sand/75 mb-1.5">
                          {note.botanical}
                        </p>
                        <p className="text-xs leading-relaxed text-cream/85 font-light">
                          {note.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
