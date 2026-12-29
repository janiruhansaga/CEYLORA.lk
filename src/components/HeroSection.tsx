"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ChevronDown,
  Infinity as InfinityIcon,
  Leaf,
  Play,
  Recycle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { assetPath } from "@/lib/assets";
import { fragranceNotes } from "@/data/ceylora";

gsap.registerPlugin(ScrollTrigger);

const BOTTLE_INTERVAL_MS = 5000;

const HERO_MOTES = [
  { left: "14%", top: "64%", size: 3, duration: "13s", delay: "0s" },
  { left: "34%", top: "48%", size: 2, duration: "15s", delay: "2.1s" },
  { left: "52%", top: "62%", size: 3, duration: "11s", delay: "1.0s" },
  { left: "62%", top: "44%", size: 4, duration: "14s", delay: "2.8s" },
  { left: "74%", top: "38%", size: 2, duration: "16s", delay: "0.7s" },
  { left: "82%", top: "58%", size: 3, duration: "12s", delay: "3.4s" },
  { left: "44%", top: "30%", size: 2, duration: "17s", delay: "2.4s" },
];

const TRUST_PILLARS = [
  {
    icon: Leaf,
    label: "100%\nNatural Ingredients",
  },
  {
    icon: InfinityIcon,
    label: "Long-Lasting\nFragrance",
  },
  {
    icon: ShieldCheck,
    label: "Dermatologically\nSafe",
  },
  {
    icon: Recycle,
    label: "Eco-Friendly\nPackaging",
  },
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const bottleStageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const [selectedNoteIndex, setSelectedNoteIndex] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);

  const selectNote = useCallback((index: number) => {
    setSelectedNoteIndex(index);
    setCycleKey((prev) => prev + 1);
  }, []);

  // Automatically cycle through all 4 fragrance bottles every 5 seconds
  useEffect(() => {
    const timer = window.setInterval(() => {
      setSelectedNoteIndex((prev) => (prev + 1) % fragranceNotes.length);
      setCycleKey((prev) => prev + 1);
    }, BOTTLE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [selectedNoteIndex]);

  // Subtle Luxury Entrance & Parallax Choreography
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          delay: 0.06,
        });

        tl.fromTo(
          bgLayerRef.current,
          { opacity: 0.25, scale: 1.05 },
          { opacity: 1, scale: 1, duration: 1.25, ease: "power2.out" }
        )
          .fromTo(
            leftColRef.current ? Array.from(leftColRef.current.children) : [],
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.09,
              clearProps: "transform,opacity",
            },
            "-=0.9"
          )
          .fromTo(
            bottleStageRef.current,
            { opacity: 0, y: 26, scale: 0.94 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 1.1,
              clearProps: "transform,opacity",
            },
            "-=0.85"
          )
          .fromTo(
            railRef.current,
            { opacity: 0, x: 24 },
            {
              opacity: 1,
              x: 0,
              duration: 0.85,
              clearProps: "transform,opacity",
            },
            "-=0.75"
          );

        gsap.to(bgLayerRef.current, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.9,
          },
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const activeNote = fragranceNotes[selectedNoteIndex];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] lg:min-h-[98svh] w-full overflow-hidden bg-espresso text-cream flex flex-col justify-between pt-24 pb-24 sm:pt-28 sm:pb-28 lg:pt-24 lg:pb-24"
    >
      {/* 1. Full-Bleed Cinematic Sigiriya & Misty Ceylon Sunrise Landscape */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <Image
          src={assetPath("/images/hero-sigiriya-bg.webp")}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[58%_54%] sm:object-[56%_52%]"
        />

        {/* Editorial Readability Scrim on Left Only — keeps Sigiriya, Sun & Rock Radiant */}
        <div className="absolute inset-0 bg-[linear-gradient(98deg,rgba(18,12,7,0.82)_0%,rgba(22,15,9,0.56)_34%,rgba(22,15,9,0.16)_58%,rgba(18,12,7,0.28)_100%)]" />
        {/* Top subtle sky depth for crisp floating Liquid Glass Navbar */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-espresso-deep/65 via-espresso-deep/25 to-transparent" />
        {/* Soft warm mist blend at bottom into rolling AtmosphericClouds */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#F5EFE5] via-[#EFE5D6]/45 to-transparent" />
      </div>

      {/* 2. Subtle Atmospheric Mist & Golden Dust Motes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute inset-x-0 bottom-12 h-44 opacity-40 cloud-breathe"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.75) 45%, black 80%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.75) 45%, black 80%, transparent 100%)",
          }}
        >
          <div
            className="h-full w-[4320px] cloud-track-l4"
            style={{
              backgroundImage: `url("${assetPath("/images/clouds/cloud-layer-4.webp")}")`,
              backgroundRepeat: "repeat-x",
              backgroundPosition: "left bottom",
              backgroundSize: "1440px 100%",
            }}
          />
        </div>

        <div className="editorial-grain absolute inset-0" />

        {HERO_MOTES.map((mote, i) => (
          <span
            key={i}
            className="animate-golden-mote absolute rounded-full bg-gold-light/80 shadow-[0_0_10px_rgba(240,204,132,0.8)]"
            style={
              {
                left: mote.left,
                top: mote.top,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                "--mote-duration": mote.duration,
                "--mote-delay": mote.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* 3. Main 3-Zone Reference Composition */}
      <div className="relative z-20 mx-auto my-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-10 pt-4 lg:pt-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-4">
          {/* LEFT ZONE (5 cols): Brand Typography, CTAs & 4-Column Liquid Glass Trust Strip */}
          <div
            ref={leftColRef}
            className="lg:col-span-5 flex flex-col items-center text-center lg:items-start lg:text-left order-2 lg:order-1"
          >
            {/* Eyebrow with Delicate Gold Hairline */}
            <div className="inline-flex items-center gap-3 text-cream/90">
              <span className="h-px w-8 bg-gradient-to-r from-gold-light/30 to-gold-light" />
              <span className="font-serif italic text-base sm:text-lg tracking-[0.06em] text-cream/95">
                Fragrance of Sri Lanka
              </span>
            </div>

            {/* Monumental Metallic Gold CEYLORA Wordmark */}
            <h1 className="mt-2 font-display text-5xl sm:text-6xl xl:text-[5.25rem] font-normal leading-[0.98] tracking-[0.14em] ceylora-gold-wordmark select-none">
              CEYLORA
            </h1>

            {/* Tracked Ivory Subtitle */}
            <p className="mt-2.5 font-serif text-lg sm:text-xl xl:text-[1.65rem] tracking-[0.26em] uppercase text-cream/95 font-light drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
              THE SOUL OF CEYLON
            </p>

            {/* Editorial Italic Quote */}
            <p className="mt-4 sm:mt-5 font-serif italic text-xl sm:text-2xl xl:text-[1.7rem] text-cream/95 font-light leading-[1.35] drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)]">
              &ldquo;More than a perfume...
              <br />A piece of Sri Lanka.&rdquo;
            </p>

            {/* Primary & Secondary Liquid Glass Pill CTAs */}
            <div className="mt-7 flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto">
              <Link
                href="/fragrance"
                className="liquid-gold-cta w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-espresso-deep"
              >
                <span>Discover the Fragrance</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <Link
                href="/story"
                className="liquid-glass-surface w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-cream hover:border-gold-light/65 hover:bg-white/[0.14] transition-all duration-300"
              >
                <span>Our Story</span>
                <Play className="h-3 w-3 fill-cream text-cream" />
              </Link>
            </div>

            {/* 4-Column Liquid Glass Trust Pillar Strip */}
            <div className="mt-8 w-full max-w-[500px] liquid-glass-surface rounded-2xl px-2 py-3.5 sm:px-3 sm:py-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
                {TRUST_PILLARS.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={idx}
                      className="flex flex-col items-center justify-center gap-1.5 px-2.5 py-2 sm:py-0.5 text-center"
                    >
                      <Icon
                        className="h-4 w-4 text-gold-light/95 shrink-0"
                        strokeWidth={1.6}
                      />
                      <span className="whitespace-pre-line text-[10.5px] leading-[1.3] tracking-[0.02em] text-cream/90 font-light">
                        {pillar.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* CENTER-RIGHT ZONE (4 cols): Background-Removed 4-Bottle Showcase on Rock Pedestal */}
          <div className="lg:col-span-5 flex flex-col items-center justify-end order-1 lg:order-2 lg:pt-8">
            <div
              ref={bottleStageRef}
              className="relative w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[440px] xl:max-w-[485px] aspect-[920/1040] flex items-center justify-center select-none"
            >
              {/* Dynamic Golden Sun-Backlight Aura shifting with active fragrance */}
              <div
                key={`aura-${cycleKey}`}
                aria-hidden="true"
                className="animate-aura-pulse pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 h-[72%] w-[78%] rounded-full blur-3xl transition-colors duration-1000"
                style={{
                  background: `radial-gradient(circle, ${activeNote.auraColor} 0%, rgba(212,186,135,0.18) 45%, transparent 74%)`,
                }}
              />

              {/* Grounded Contact Shadow Anchoring Bottle & Botanicals to the Volcanic Rock */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[6%] left-1/2 -translate-x-1/2 h-10 sm:h-12 w-[78%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(12,7,3,0.78)_0%,rgba(16,9,4,0.45)_48%,transparent_76%)] blur-[7px]"
              />

              {/* Stacked Transparent Cutout Bottles with Silky 5-Second Cross-Transition */}
              <div className="animate-bottle-float relative h-full w-full">
                {fragranceNotes.map((note, idx) => {
                  const isActive = idx === selectedNoteIndex;
                  return (
                    <div
                      key={note.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                        isActive
                          ? "opacity-100 scale-100 translate-y-0 blur-0 z-20"
                          : "opacity-0 scale-[0.94] translate-y-3 blur-[6px] z-10 pointer-events-none"
                      }`}
                    >
                      <Image
                        src={note.bottleImage}
                        alt={note.bottleAlt}
                        fill
                        priority={idx === 0}
                        sizes="(max-width: 640px) 300px, (max-width: 1024px) 380px, 485px"
                        className="object-contain object-bottom drop-shadow-[0_18px_28px_rgba(12,7,3,0.58)]"
                      />
                    </div>
                  );
                })}
              </div>

              {/* Mobile-Only Compact Active Edition Liquid Glass Pill */}
              <div className="lg:hidden absolute -bottom-3 left-1/2 -translate-x-1/2 z-30 liquid-glass-pill rounded-full px-4 py-1.5 flex items-center gap-2 whitespace-nowrap">
                <Sparkles className="h-3 w-3 text-gold-light" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-cream font-medium">
                  {activeNote.shortName}
                </span>
                <span className="text-[10px] text-gold-light/85 font-serif italic">
                  &middot; {activeNote.character}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT ZONE (2 cols): Floating Vertical Liquid Glass Note Selector Rail */}
          <div
            ref={railRef}
            className="lg:col-span-2 flex flex-col items-center lg:items-end order-3"
          >
            <div
              role="tablist"
              aria-label="CEYLORA fragrance editions"
              className="liquid-glass-surface relative rounded-[28px] p-2.5 sm:p-3 lg:px-4 lg:py-5 w-full max-w-md lg:w-[205px]"
            >
              {/* Delicate Vertical Connector Line (Desktop) */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute left-[46px] top-12 bottom-12 w-px bg-gradient-to-b from-gold-light/20 via-gold-light/45 to-gold-light/20"
              />

              <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-2 lg:gap-4">
                {fragranceNotes.map((note, idx) => {
                  const isSelected = idx === selectedNoteIndex;
                  return (
                    <button
                      key={note.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => selectNote(idx)}
                      className={`group relative flex items-center gap-3 rounded-2xl p-1.5 lg:pr-2 text-left transition-all duration-500 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-light ${
                        isSelected
                          ? "bg-white/[0.13] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
                          : "hover:bg-white/[0.07]"
                      }`}
                    >
                      {/* Circular Medallion with 5-Second Radial Golden Progress Ring */}
                      <span className="relative flex h-12 w-12 lg:h-[58px] lg:w-[58px] shrink-0 items-center justify-center">
                        {/* Outer Golden Glow Aura when Selected */}
                        <span
                          aria-hidden="true"
                          className={`absolute inset-0 rounded-full transition-all duration-700 ${
                            isSelected
                              ? "shadow-[0_0_24px_rgba(244,196,108,0.85)] opacity-100 scale-105"
                              : "opacity-0 scale-95"
                          }`}
                        />

                        {/* Animated 5-Second SVG Ring Progress */}
                        {isSelected && (
                          <svg
                            key={`ring-${cycleKey}`}
                            viewBox="0 0 60 60"
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-[2px] h-[calc(100%+4px)] w-[calc(100%+4px)] -rotate-90"
                          >
                            <circle
                              cx="30"
                              cy="30"
                              r="28"
                              fill="none"
                              stroke="rgba(255,244,218,0.22)"
                              strokeWidth="1.5"
                            />
                            <circle
                              cx="30"
                              cy="30"
                              r="28"
                              fill="none"
                              stroke="#F3D692"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              className="animate-ring-progress-5s"
                            />
                          </svg>
                        )}

                        {/* Circular Botanical Image */}
                        <span
                          className={`relative h-10 w-10 lg:h-12 lg:w-12 overflow-hidden rounded-full border transition-all duration-500 ${
                            isSelected
                              ? "border-gold-light/90 scale-100"
                              : "border-white/30 group-hover:border-gold-light/70"
                          }`}
                        >
                          <Image
                            src={note.image}
                            alt={note.shortName}
                            fill
                            sizes="56px"
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </span>
                      </span>

                      {/* Note Label */}
                      <span className="min-w-0">
                        <span
                          className={`block text-[12px] lg:text-[13px] leading-snug tracking-[0.02em] transition-colors duration-300 ${
                            isSelected
                              ? "text-cream font-medium"
                              : "text-cream/80 group-hover:text-cream"
                          }`}
                        >
                          {note.shortName}
                        </span>
                        <span
                          className={`hidden lg:block text-[10px] font-serif italic transition-colors duration-300 ${
                            isSelected
                              ? "text-gold-light"
                              : "text-sand/65 group-hover:text-sand"
                          }`}
                        >
                          {note.character}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Bottom Horizon Bar: Scroll Indicator (Center) & Explore More Liquid Glass Pill (Right) */}
      <div className="relative z-40 mx-auto mt-6 lg:mt-2 flex w-full max-w-[1380px] items-end justify-between px-5 sm:px-8 lg:px-10">
        {/* Left spacer to keep Scroll to Explore centered on desktop */}
        <div className="hidden sm:block w-36" aria-hidden="true" />

        {/* Center: Mouse Scroll Indicator */}
        <button
          type="button"
          onClick={() =>
            document
              .getElementById("story")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="group mx-auto sm:mx-0 flex flex-col items-center gap-1.5 text-cream/90 hover:text-gold-light transition-colors cursor-pointer"
        >
          <span className="flex h-7 w-4.5 items-start justify-center rounded-full border border-cream/70 bg-espresso/25 backdrop-blur-sm p-1">
            <span className="h-1.5 w-1 rounded-full bg-cream animate-bounce" />
          </span>
          <span className="text-[11px] tracking-[0.06em] text-cream/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
            Scroll to explore
          </span>
          <ChevronDown className="h-3.5 w-3.5 text-cream/80 -mt-1 transition-transform duration-300 group-hover:translate-y-0.5" />
        </button>

        {/* Bottom-Right: Liquid Glass Explore More Pill -> Dedicated Store Page */}
        <Link
          href="/store"
          className="hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[11.5px] font-medium tracking-[0.04em] text-espresso bg-cream/75 hover:bg-cream/92 border border-gold/45 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_28px_rgba(33,23,16,0.16)] transition-all duration-300 hover:-translate-y-0.5"
        >
          <Sparkles className="h-3.5 w-3.5 text-cinnamon" />
          <span>Explore Store</span>
          <ArrowRight className="h-3.5 w-3.5 text-cinnamon" />
        </Link>
      </div>
    </section>
  );
}
