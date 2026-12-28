"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Sparkles } from "lucide-react";
import { assetPath } from "@/lib/assets";
import { fragranceNotes } from "@/data/ceylora";

gsap.registerPlugin(ScrollTrigger);

const HERO_BACKDROPS = [
  {
    id: "plantation",
    label: "Southern Ceylon Cinnamon Estates",
    image: assetPath("/images/plantation-heritage.webp"),
  },
  {
    id: "highlands",
    label: "Misty Sri Lankan Highlands",
    image: assetPath("/images/ceylon-landscape-1.webp"),
  },
  {
    id: "groves",
    label: "Golden Hour Spice Groves",
    image: assetPath("/images/ceylon-landscape-2.webp"),
  },
];

const HERO_MOTES = [
  { left: "12%", top: "68%", size: 3, duration: "13s", delay: "0s" },
  { left: "28%", top: "54%", size: 2, duration: "15s", delay: "2.2s" },
  { left: "48%", top: "70%", size: 3, duration: "11s", delay: "1.1s" },
  { left: "64%", top: "58%", size: 4, duration: "14s", delay: "3.0s" },
  { left: "78%", top: "44%", size: 2, duration: "16s", delay: "0.9s" },
  { left: "86%", top: "64%", size: 3, duration: "12s", delay: "3.8s" },
  { left: "38%", top: "36%", size: 2, duration: "17s", delay: "2.6s" },
  { left: "56%", top: "28%", size: 3, duration: "13.5s", delay: "4.1s" },
];

const HEADLINE_TEXT = "THE SOUL OF CEYLON";
const BACKDROP_INTERVAL_MS = 8000;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const mistLayerRef = useRef<HTMLDivElement>(null);
  const bottleRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLParagraphElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const charsRef = useRef<HTMLSpanElement[]>([]);
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);
  const selectorsRef = useRef<HTMLDivElement>(null);

  const [backdropIndex, setBackdropIndex] = useState(0);
  const [selectedNoteIndex, setSelectedNoteIndex] = useState(0);

  // Rotate sweeping Sri Lankan landscape backdrop every 8 seconds
  useEffect(() => {
    const timer = window.setInterval(() => {
      setBackdropIndex((prev) => (prev + 1) % HERO_BACKDROPS.length);
    }, BACKDROP_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  // Choreographed 8-Step Cinematic Entrance Sequence
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          delay: 0.08,
        });

        // 1. Background fades in
        tl.fromTo(
          bgLayerRef.current,
          { opacity: 0.2, scale: 1.06 },
          { opacity: 1, scale: 1, duration: 1.35, ease: "power2.out" }
        )
          // 2. Atmospheric mist begins revealing
          .fromTo(
            mistLayerRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 1.1 },
            "-=0.95"
          )
          // 3. Perfume bottle reveals with cinematic scale animation
          .fromTo(
            bottleRef.current,
            { opacity: 0, scale: 0.88, y: 28 },
            { opacity: 1, scale: 1, y: 0, duration: 1.25, ease: "power3.out" },
            "-=0.85"
          )
          // 4. Brand name appears with letter-spacing animation
          .fromTo(
            [eyebrowRef.current, brandRef.current],
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
            "-=0.9"
          )
          .fromTo(
            brandRef.current,
            { letterSpacing: "0.52em" },
            { letterSpacing: "0.28em", duration: 1.05 },
            "<"
          )
          // 5. Headline reveals through masked character transition
          .fromTo(
            charsRef.current,
            { opacity: 0, yPercent: 112 },
            {
              opacity: 1,
              yPercent: 0,
              duration: 0.85,
              stagger: 0.026,
              ease: "power4.out",
            },
            "-=0.7"
          )
          // 6. Supporting text fades upward
          .fromTo(
            [quoteRef.current, descRef.current],
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.85, stagger: 0.12 },
            "-=0.55"
          )
          // 7. CTA buttons appear staggered
          .fromTo(
            ctasRef.current ? Array.from(ctasRef.current.children) : [],
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.75, stagger: 0.12 },
            "-=0.5"
          )
          // 8. Circular fragrance ingredient selectors reveal on the right
          .fromTo(
            selectorsRef.current
              ? Array.from(selectorsRef.current.children)
              : [],
            { opacity: 0, x: 24, scale: 0.9 },
            {
              opacity: 1,
              x: 0,
              scale: 1,
              duration: 0.75,
              stagger: 0.1,
              clearProps: "transform,opacity",
            },
            "-=0.65"
          );

        // Subtle scroll parallax: hero recedes smoothly behind rolling clouds
        gsap.to(bgLayerRef.current, {
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.9,
          },
        });

        gsap.to(bottleRef.current, {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  charsRef.current = [];
  const activeNote = fragranceNotes[selectedNoteIndex];
  const activeBackdrop = HERO_BACKDROPS[backdropIndex];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[112svh] w-full overflow-hidden bg-espresso text-cream flex flex-col justify-center pt-28 pb-56 sm:pb-64 lg:pt-32 lg:pb-72"
    >
      {/* 1. Full-Screen Cinematic Sri Lankan Cinnamon Plantation & Mountain Environment */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        {HERO_BACKDROPS.map((item, idx) => {
          const isActive = idx === backdropIndex;
          return (
            <div
              key={item.id}
              className={`absolute inset-0 transition-opacity duration-[1800ms] ease-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={item.image}
                alt=""
                fill
                priority={idx === 0}
                sizes="100vw"
                className={`object-cover object-center transition-transform duration-[8500ms] ease-out ${
                  isActive ? "scale-[1.06]" : "scale-100"
                }`}
              />
            </div>
          );
        })}

        {/* Cinematic Golden-Hour Espresso Atmospheric Grading */}
        <div className="absolute inset-0 bg-[linear-gradient(108deg,rgba(22,15,10,0.86)_0%,rgba(33,23,16,0.58)_46%,rgba(22,15,10,0.68)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_40%,rgba(184,154,98,0.22)_0%,rgba(155,79,46,0.16)_36%,transparent_72%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso-deep/65 via-transparent to-espresso-deep/65" />
      </div>

      {/* 2. Drifting Mid-Hero Atmospheric Mist & Subtle Golden Particles */}
      <div
        ref={mistLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Subtle rolling atmospheric mist band drifting seamlessly behind bottle */}
        <div
          className="absolute inset-x-0 bottom-36 h-60 opacity-45 cloud-breathe"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.75) 40%, black 75%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.75) 40%, black 75%, transparent 100%)",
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

        {/* Fine Editorial Grain */}
        <div className="editorial-grain absolute inset-0" />

        {/* Subtle Drifting Sunlit Motes */}
        {HERO_MOTES.map((mote, i) => (
          <span
            key={i}
            className="animate-golden-mote absolute rounded-full bg-gold-light/75 shadow-[0_0_8px_rgba(212,186,135,0.7)]"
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

      {/* Main 3-Part Hero Composition */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* LEFT (5 cols): Luxury Brand Typography & CTAs */}
          <div className="lg:col-span-5 flex flex-col items-center text-center lg:items-start lg:text-left order-2 lg:order-1">
            <div
              ref={eyebrowRef}
              className="glass-frosted inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-gold-light mb-5"
            >
              <Sparkles className="h-3 w-3 text-gold" />
              <span>{activeBackdrop.label}</span>
            </div>

            <p
              ref={brandRef}
              className="font-display text-3xl sm:text-4xl tracking-[0.28em] text-cream font-normal"
            >
              CEYLORA
            </p>

            <h1
              aria-label={HEADLINE_TEXT}
              className="mt-3 font-serif text-4xl sm:text-5xl xl:text-[4.1rem] font-light leading-[1.04] tracking-[0.05em] text-cream drop-shadow-[0_4px_24px_rgba(10,5,2,0.5)]"
            >
              {HEADLINE_TEXT.split(" ").map((word, wordIdx) => (
                <span
                  key={wordIdx}
                  className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 py-1"
                >
                  {word.split("").map((char, charIdx) => (
                    <span
                      key={`${wordIdx}-${charIdx}`}
                      aria-hidden="true"
                      ref={(el) => {
                        if (el) charsRef.current.push(el);
                      }}
                      className="inline-block will-change-transform"
                    >
                      {char}
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            <p
              ref={quoteRef}
              className="mt-5 font-serif italic text-xl sm:text-2xl text-sand font-light leading-relaxed"
            >
              &ldquo;More than a perfume... A piece of Sri Lanka.&rdquo;
            </p>

            <p
              ref={descRef}
              className="mt-3.5 max-w-md text-sm leading-relaxed text-cream/80 font-light"
            >
              Warm amber Eau de Parfum born from authentic Sri Lankan Ceylon
              cinnamon, velvety vanilla, luminous citrus, and resinous woods.
            </p>

            <div
              ref={ctasRef}
              className="mt-8 flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto"
            >
              <Link
                href="#fragrance"
                className="btn-luxury-primary w-full sm:w-auto rounded-full border border-gold bg-gold/25 px-7 py-3.5 text-center text-[11px] uppercase tracking-[0.24em] text-cream hover:text-espresso-deep font-medium backdrop-blur-md"
              >
                <span>Discover the Fragrance</span>
              </Link>
              <Link
                href="#story"
                className="glass-frosted w-full sm:w-auto rounded-full px-7 py-3.5 text-center text-[11px] uppercase tracking-[0.24em] text-cream hover:border-gold/70 hover:text-gold-light transition-all"
              >
                Explore Our Story
              </Link>
            </div>

            {/* Subtle Landscape 8s Reel Dots */}
            <div className="mt-7 flex items-center gap-2">
              {HERO_BACKDROPS.map((bg, i) => (
                <button
                  key={bg.id}
                  type="button"
                  aria-label={`View ${bg.label}`}
                  onClick={() => setBackdropIndex(i)}
                  className="relative h-1.5 w-10 overflow-hidden rounded-full bg-white/20 cursor-pointer"
                >
                  {i === backdropIndex && (
                    <span
                      key={backdropIndex}
                      className="animate-slide-progress absolute inset-0 rounded-full bg-gold-light"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* CENTER (4 cols): Foreground CEYLORA 30ml Bottle Showcase */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center order-1 lg:order-2">
            <div
              ref={bottleRef}
              className="relative w-full max-w-[290px] sm:max-w-[340px] lg:max-w-[360px]"
            >
              {/* Frosted Glass Architectural Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-t-[190px] rounded-b-3xl border border-white/20 bg-white/[0.06] backdrop-blur-[4px] shadow-[0_30px_90px_rgba(0,0,0,0.5)]"
              />

              {/* Subtle Cinnamon Bark Accent Behind Lower Pedestal */}
              <div
                aria-hidden="true"
                className="hidden sm:block pointer-events-none absolute -left-10 -bottom-6 h-32 w-32 overflow-hidden rounded-full border border-white/20 opacity-85 shadow-2xl"
              >
                <Image
                  src={assetPath("/images/macro-cinnamon.webp")}
                  alt=""
                  fill
                  sizes="128px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-espresso-deep/25" />
              </div>

              {/* Floating Bottle Vitrine */}
              <div className="animate-bottle-float relative aspect-[3/4] w-full overflow-hidden rounded-t-[180px] rounded-b-2xl bg-espresso shadow-[0_32px_85px_rgba(0,0,0,0.62)]">
                <Image
                  src={assetPath("/images/bottle-studio.webp")}
                  alt="CEYLORA Signature 30ml Eau de Parfum warm amber crystal bottle"
                  fill
                  priority
                  sizes="(max-width: 640px) 290px, (max-width: 1024px) 340px, 360px"
                  className="object-cover object-center scale-[1.02]"
                />
                {/* Moving Specular Light Sweep */}
                <div
                  aria-hidden="true"
                  className="animate-bottle-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,transparent_48%,rgba(22,15,10,0.48)_100%)]"
                />
              </div>

              {/* Frosted Glass Live Active Note Caption Pill */}
              <div className="relative z-10 -mt-7 mx-3 glass-frosted rounded-2xl px-4 py-3 text-left">
                <div className="flex items-center justify-between gap-2 text-[9px] uppercase tracking-[0.22em] text-gold-light">
                  <span>{activeNote.role}</span>
                  <span>30ml Eau de Parfum</span>
                </div>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <p className="font-display text-xs tracking-[0.16em] text-cream">
                    {activeNote.name}
                  </p>
                  <span className="font-serif italic text-xs text-sand">
                    {activeNote.character}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT (3 cols): Four Circular Frosted-Glass Fragrance Ingredient Selectors */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-end order-3">
            <p className="hidden lg:block text-[10px] uppercase tracking-[0.3em] text-gold-light/90 mb-4 pr-1">
              Signature Notes
            </p>

            <div
              ref={selectorsRef}
              role="tablist"
              aria-label="Hero fragrance ingredient selectors"
              className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-3 w-full max-w-md lg:max-w-[235px]"
            >
              {fragranceNotes.map((note, idx) => {
                const isSelected = idx === selectedNoteIndex;
                return (
                  <button
                    key={note.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedNoteIndex(idx)}
                    className={`group flex items-center gap-3 rounded-full p-2 pr-4 text-left transition-all duration-400 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold ${
                      isSelected
                        ? "glass-frosted border-gold/80 bg-white/20 scale-[1.03]"
                        : "liquid-glass border-white/15 hover:border-white/35 hover:bg-white/12"
                    }`}
                  >
                    {/* Circular Macro Ingredient Medallion */}
                    <span
                      className={`relative h-11 w-11 shrink-0 overflow-hidden rounded-full border transition-all duration-400 ${
                        isSelected
                          ? "border-gold-light ring-2 ring-gold/40"
                          : "border-white/30 group-hover:border-gold/70"
                      }`}
                    >
                      <Image
                        src={note.image}
                        alt={note.name}
                        fill
                        sizes="44px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </span>

                    <span className="min-w-0">
                      <span className="block truncate text-[10px] font-medium uppercase tracking-[0.16em] text-cream">
                        {note.name === "CEYLON CINNAMON"
                          ? "Cinnamon"
                          : note.name}
                      </span>
                      <span className="block truncate font-serif italic text-xs text-sand/90">
                        {note.character}
                      </span>
                    </span>
                  </button>
                );
              })}

              {/* Quick Link to Full Interactive Olfactory Studio */}
              <Link
                href="#fragrance"
                className="hidden lg:inline-flex items-center justify-end gap-1.5 pt-2 pr-2 text-[10px] uppercase tracking-[0.24em] text-sand/85 hover:text-gold-light transition-colors"
              >
                <span>Explore Full Accord</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
