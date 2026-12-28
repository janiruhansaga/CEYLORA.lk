"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { fragranceNotes, productHighlights } from "@/data/ceylora";
import { assetPath } from "@/lib/assets";
import { AtmosphericClouds } from "@/components/AtmosphericClouds";

gsap.registerPlugin(ScrollTrigger);

const NOTE_SENSORY_DETAILS: Record<
  string,
  { pyramid: string; aura: string; pairing: string }
> = {
  cinnamon: {
    pyramid: "Heart Accord",
    aura: "Sweet-spiced warmth with honeyed bark elegance",
    pairing:
      "Anchored in true Sri Lankan Cinnamomum verum—delicate, smooth, and deeply refined.",
  },
  vanilla: {
    pyramid: "Warm Base",
    aura: "Velvety balsamic sweetness with creamy longevity",
    pairing:
      "Cushions the exotic cinnamon heart in a lingering golden-hour embrace.",
  },
  citrus: {
    pyramid: "Luminous Opening",
    aura: "Crisp sunlit tropical brightness with sparkling zest",
    pairing:
      "Awakens the first impression like dawn breaking over dew-washed Ceylon groves.",
  },
  woody: {
    pyramid: "Velvet Dry-Down",
    aura: "Resinous aged timber with grounded modern poise",
    pairing:
      "Leaves an enduring, sophisticated trail long after the opening brightens and warms.",
  },
};

export function FragranceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const infoPanelRef = useRef<HTMLDivElement>(null);
  const [activeView, setActiveView] = useState<"bottle" | "packaging">("bottle");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const selectedNote = fragranceNotes[selectedIndex];
  const sensory =
    NOTE_SENSORY_DETAILS[selectedNote.id] ?? NOTE_SENSORY_DETAILS.cinnamon;

  // Smooth GSAP micro-transition whenever the user selects a new glass fragrance selector
  useEffect(() => {
    if (!infoPanelRef.current) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".note-panel-animate",
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }, infoPanelRef);

    return () => ctx.revert();
  }, [selectedIndex]);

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

        gsap.from(".interactive-atelier-reveal", {
          y: 34,
          opacity: 0,
          duration: 0.95,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".interactive-atelier-trigger",
            start: "top 90%",
            once: true,
          },
        });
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
      {/* Ambient Cinnamon & Gold Atelier Lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-36 left-1/4 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(155,79,46,0.24)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute bottom-20 right-0 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(184,154,98,0.16)_0%,transparent_70%)] blur-3xl" />
        <div className="editorial-grain absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* PART 1: Monumental Signature Fragrance Showcase */}
        <div className="fragrance-showcase-trigger grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
          {/* Left: Bottle & Packaging Frosted Glass Display */}
          <div className="lg:col-span-6">
            <div className="fragrance-showcase-reveal relative">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/18 bg-espresso-deep shadow-[0_32px_90px_rgba(0,0,0,0.58)]">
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

                <div className="absolute bottom-5 left-5 glass-frosted rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.24em] text-cream">
                  {activeView === "bottle"
                    ? "30ml Crystal Flacon"
                    : "Eco-Conscious Presentation Box"}
                </div>
              </div>

              {/* Frosted Glass View Switcher */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setActiveView("bottle")}
                  className={`rounded-2xl px-4 py-3 text-[11px] uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer ${
                    activeView === "bottle"
                      ? "glass-frosted border-gold/75 text-cream"
                      : "liquid-glass text-sand/75 hover:border-white/30 hover:text-cream"
                  }`}
                >
                  01 &middot; The 30ml Flacon
                </button>
                <button
                  type="button"
                  onClick={() => setActiveView("packaging")}
                  className={`rounded-2xl px-4 py-3 text-[11px] uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer ${
                    activeView === "packaging"
                      ? "glass-frosted border-gold/75 text-cream"
                      : "liquid-glass text-sand/75 hover:border-white/30 hover:text-cream"
                  }`}
                >
                  02 &middot; Luxury Packaging
                </button>
              </div>
            </div>
          </div>

          {/* Right: Signature Edition Details & Glass Highlight Cards */}
          <div className="lg:col-span-6 lg:pl-4">
            <div className="fragrance-showcase-reveal glass-frosted inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-gold-light">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>The Signature Fragrance</span>
            </div>

            <h2 className="fragrance-showcase-reveal mt-5 font-display text-3xl sm:text-4xl lg:text-5xl tracking-[0.14em] text-cream leading-tight">
              CEYLORA SIGNATURE
            </h2>

            <p className="fragrance-showcase-reveal mt-2 font-serif italic text-2xl sm:text-3xl text-sand font-light">
              Ceylon Cinnamon Fragrance
            </p>

            <div className="fragrance-showcase-reveal mt-4 inline-flex items-center gap-3 rounded-full border border-gold/35 bg-gold/12 px-4 py-1.5 text-[11px] uppercase tracking-[0.24em] text-gold-light">
              <span>30ml Premium Edition</span>
              <span className="h-1 w-1 rounded-full bg-gold" />
              <span>Eau de Parfum</span>
            </div>

            <p className="fragrance-showcase-reveal mt-6 text-sm sm:text-base leading-relaxed text-sand/85 font-light">
              An intimate warm-spicy woody composition crafted to linger like
              golden hour across Sri Lanka&apos;s southern spice hills. Opening
              with a bright veil of sunlit citrus, CEYLORA Signature settles
              into an unmistakably refined heart of authentic Ceylon cinnamon,
              wrapped in creamy vanilla and resinous woods.
            </p>

            {/* Truthful Glass Highlight Cards */}
            <div className="fragrance-showcase-reveal mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {productHighlights.map((item) => (
                <div
                  key={item.title}
                  className="liquid-glass rounded-2xl p-4 transition-all duration-300 hover:border-gold/50"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-gold/50 bg-gold/10 text-gold-light">
                      <Check className="h-3 w-3" />
                    </span>
                    <h3 className="text-[11px] uppercase tracking-[0.18em] text-cream font-medium">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-sand/75 font-light">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="fragrance-showcase-reveal mt-8 flex flex-col sm:flex-row gap-3.5">
              <Link
                href="#boutique"
                className="btn-luxury-primary rounded-full inline-flex items-center justify-center gap-2 border border-gold bg-gold/20 px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-cream hover:text-espresso-deep font-medium"
              >
                <span className="inline-flex items-center gap-2">
                  Explore Demo Boutique
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
              <Link
                href="/traceability"
                className="glass-frosted rounded-full inline-flex items-center justify-center px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-cream hover:border-gold/70 hover:text-gold-light transition-all"
              >
                Trace Every Bottle
              </Link>
            </div>
          </div>
        </div>

        {/* PART 2: Interactive Floating Glass Fragrance Experience */}
        <div className="interactive-atelier-trigger mt-24 sm:mt-32 border-t border-white/12 pt-16 sm:pt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.34em] text-gold-light">
                Interactive Olfactory Atelier
              </p>
              <h3 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-cream">
                Four Notes in Golden Harmony
              </h3>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-sand/75 font-light">
              Select a floating glass medallion below to explore the macro
              botanical photography and sensory role of each signature note.
            </p>
          </div>

          {/* Interactive 4 Floating Glass Selectors Row */}
          <div
            role="tablist"
            aria-label="Interactive fragrance note selectors"
            className="interactive-atelier-reveal grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-8"
          >
            {fragranceNotes.map((note, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={note.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIndex(idx)}
                  className={`group flex items-center gap-3.5 rounded-2xl p-3.5 text-left transition-all duration-400 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold ${
                    isSelected
                      ? "glass-frosted border-gold/80 bg-white/20 shadow-[0_18px_45px_rgba(0,0,0,0.45)] scale-[1.01]"
                      : "liquid-glass border-white/12 hover:border-white/30"
                  }`}
                >
                  <span
                    className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-full border transition-all duration-400 ${
                      isSelected
                        ? "border-gold-light ring-2 ring-gold/40"
                        : "border-white/25 group-hover:border-gold/60"
                    }`}
                  >
                    <Image
                      src={note.image}
                      alt={note.name}
                      fill
                      sizes="48px"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[9px] uppercase tracking-[0.22em] text-gold-light">
                      0{idx + 1} &middot; {note.role}
                    </span>
                    <span className="mt-0.5 block truncate font-display text-xs tracking-[0.14em] text-cream">
                      {note.name}
                    </span>
                    <span className="block truncate font-serif italic text-xs text-sand/85">
                      {note.character}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dynamic Macro Photography Stage + Animated Glass Info Panel */}
          <div className="interactive-atelier-reveal relative overflow-hidden rounded-3xl border border-white/18 bg-espresso-deep shadow-[0_32px_90px_rgba(0,0,0,0.6)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left: Crossfading High-Resolution Macro Ingredient Stage */}
              <div className="relative lg:col-span-7 min-h-[340px] sm:min-h-[440px] lg:min-h-[500px] overflow-hidden">
                {fragranceNotes.map((note, idx) => {
                  const isActive = idx === selectedIndex;
                  return (
                    <div
                      key={`stage-${note.id}`}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-all duration-700 ease-out ${
                        isActive
                          ? "opacity-100 scale-100 z-10"
                          : "opacity-0 scale-105 z-0 pointer-events-none"
                      }`}
                    >
                      <Image
                        src={note.image}
                        alt={note.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover object-center"
                      />
                    </div>
                  );
                })}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-espresso-deep/80 via-transparent to-espresso-deep/20 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-espresso-deep/90"
                />

                {/* Floating Glass Botanical Label on Photo */}
                <div className="absolute bottom-5 left-5 z-30 glass-frosted rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.24em] text-cream">
                  {selectedNote.botanical}
                </div>
              </div>

              {/* Right: Animated Frosted Glass Olfactory Profile Panel */}
              <div
                ref={infoPanelRef}
                className="lg:col-span-5 flex flex-col justify-between p-7 sm:p-10 bg-gradient-to-br from-espresso/95 to-espresso-deep/95"
              >
                <div>
                  <div className="note-panel-animate inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1 text-[10px] uppercase tracking-[0.26em] text-gold-light">
                    <span>0{selectedIndex + 1} / 04</span>
                    <span className="h-1 w-1 rounded-full bg-gold" />
                    <span>{sensory.pyramid}</span>
                  </div>

                  <h4 className="note-panel-animate mt-5 font-display text-2xl sm:text-3xl tracking-[0.16em] text-cream">
                    {selectedNote.name}
                  </h4>

                  <p className="note-panel-animate mt-1.5 font-serif italic text-xl sm:text-2xl text-sand">
                    {selectedNote.character}
                  </p>

                  <p className="note-panel-animate mt-5 text-sm sm:text-[15px] leading-relaxed text-cream/85 font-light">
                    {selectedNote.description}
                  </p>

                  <div className="note-panel-animate mt-6 space-y-3 border-t border-white/12 pt-6">
                    <div className="glass-frosted rounded-2xl p-4">
                      <p className="text-[9px] uppercase tracking-[0.24em] text-gold-light">
                        Sensory Impression
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-cream/90 font-light">
                        {sensory.aura}
                      </p>
                    </div>
                    <div className="liquid-glass rounded-2xl p-4">
                      <p className="text-[9px] uppercase tracking-[0.24em] text-gold-light">
                        Role in CEYLORA 30ml
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-sand/85 font-light">
                        {sensory.pairing}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quick Note Navigation Dots */}
                <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5 text-[10px] uppercase tracking-[0.24em] text-sand/70">
                  <span>{selectedNote.role}</span>
                  <div className="flex items-center gap-2">
                    {fragranceNotes.map((n, i) => (
                      <button
                        key={`dot-${n.id}`}
                        type="button"
                        aria-label={`Select ${n.name}`}
                        onClick={() => setSelectedIndex(i)}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          i === selectedIndex
                            ? "w-7 bg-gold-light"
                            : "w-2 bg-white/25 hover:bg-white/50"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Mist Accent at Bottom Edge */}
      <AtmosphericClouds variant="section-fog-bottom" className="opacity-35" />
    </section>
  );
}
