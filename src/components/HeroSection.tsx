"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";
import { assetPath } from "@/lib/assets";
import { heroSlides } from "@/data/store";

gsap.registerPlugin(ScrollTrigger);

const HERO_MOTES = [
  { left: "14%", top: "74%", size: 3, duration: "13s", delay: "0s" },
  { left: "26%", top: "60%", size: 2, duration: "15s", delay: "2.4s" },
  { left: "44%", top: "76%", size: 3, duration: "11s", delay: "1.2s" },
  { left: "58%", top: "66%", size: 4, duration: "14s", delay: "3.1s" },
  { left: "67%", top: "46%", size: 2, duration: "16s", delay: "0.7s" },
  { left: "78%", top: "70%", size: 3, duration: "12s", delay: "4.2s" },
  { left: "86%", top: "52%", size: 2, duration: "17s", delay: "1.9s" },
  { left: "52%", top: "34%", size: 3, duration: "14.5s", delay: "5s" },
  { left: "34%", top: "38%", size: 2, duration: "16.5s", delay: "2.8s" },
  { left: "73%", top: "26%", size: 3, duration: "13.5s", delay: "3.7s" },
];

const HEADLINE_TEXT = "THE SOUL OF CEYLON";
const SLIDE_INTERVAL_MS = 8000;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLParagraphElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const charsRef = useRef<HTMLSpanElement[]>([]);
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);
  const bottleWrapRef = useRef<HTMLDivElement>(null);
  const cinnamonLeftRef = useRef<HTMLDivElement>(null);
  const cinnamonRightRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  // Rotate curated CEYLORA visuals every 8 seconds
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          delay: 0.1,
        });

        tl.fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.8 }
        )
          .fromTo(
            logoRef.current,
            { opacity: 0, letterSpacing: "0.52em", y: 12 },
            { opacity: 1, letterSpacing: "0.28em", y: 0, duration: 1.15 },
            "-=0.45"
          )
          .fromTo(
            charsRef.current,
            { opacity: 0, yPercent: 110 },
            {
              opacity: 1,
              yPercent: 0,
              duration: 0.9,
              stagger: 0.032,
              ease: "power4.out",
            },
            "-=0.7"
          )
          .fromTo(
            bottleWrapRef.current,
            { opacity: 0, scale: 0.93, y: 26 },
            { opacity: 1, scale: 1, y: 0, duration: 1.35, ease: "power3.out" },
            "-=1.0"
          )
          .fromTo(
            [quoteRef.current, descRef.current],
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.9, stagger: 0.14 },
            "-=0.85"
          )
          .fromTo(
            ctasRef.current,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.85 },
            "-=0.55"
          )
          .fromTo(
            scrollHintRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.8 },
            "-=0.4"
          );

        gsap.to(auraRef.current, {
          scale: 1.09,
          opacity: 0.72,
          duration: 5.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(cinnamonLeftRef.current, {
          yPercent: -16,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });

        gsap.to(cinnamonRightRef.current, {
          yPercent: -24,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 1.4,
          },
        });

        gsap.to(bottleWrapRef.current, {
          yPercent: -7,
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
  const currentSlide = heroSlides[activeSlide];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[104svh] w-full overflow-hidden bg-espresso-deep text-cream flex flex-col justify-between pt-28 pb-36 sm:pb-44 lg:pt-32 lg:pb-48"
    >
      {/* Dynamic Ambient Background Crossfading Every 8 Seconds */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {heroSlides.map((slide, index) => (
          <div
            key={`bg-${slide.id}`}
            className={`absolute inset-0 transition-opacity duration-[1600ms] ease-out ${
              index === activeSlide ? "opacity-[0.22]" : "opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt=""
              fill
              sizes="100vw"
              priority={index === 0}
              className={`object-cover object-center transition-transform duration-[8500ms] ease-out ${
                index === activeSlide ? "scale-105" : "scale-100"
              }`}
            />
          </div>
        ))}

        {/* Deep Espresso & Warm Cinnamon Cinematic Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_40%,rgba(155,79,46,0.34)_0%,rgba(48,25,15,0.68)_42%,rgba(24,15,11,0.94)_80%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso-deep/75 via-espresso-deep/35 to-espresso-deep/90" />

        {/* Warm Golden-Hour Rim Light Behind Vitrine */}
        <div
          ref={auraRef}
          className="absolute right-[8%] top-[14%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(184,154,98,0.3)_0%,rgba(169,78,50,0.16)_42%,transparent_72%)] blur-3xl opacity-55"
        />

        {/* Subtle Cinnamon Botanical Parallax Accents */}
        <div
          ref={cinnamonLeftRef}
          className="hidden md:block absolute -left-24 bottom-20 w-[360px] h-[440px] opacity-[0.22] mix-blend-lighten select-none"
        >
          <Image
            src={assetPath("/images/macro-cinnamon-alt.webp")}
            alt=""
            fill
            sizes="360px"
            className="object-cover rounded-full blur-[1px]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-espresso-deep via-espresso-deep/45 to-espresso-deep" />
        </div>
        <div
          ref={cinnamonRightRef}
          className="hidden lg:block absolute -right-14 bottom-24 w-[320px] h-[400px] opacity-[0.28] mix-blend-lighten select-none"
        >
          <Image
            src={assetPath("/images/macro-cinnamon.webp")}
            alt=""
            fill
            sizes="320px"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,#180F0B_76%)]" />
        </div>

        {/* Fine Editorial Grain */}
        <div className="editorial-grain absolute inset-0" />

        {/* Subtle Drifting Golden Atmospheric Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {HERO_MOTES.map((mote, i) => (
            <span
              key={i}
              className="animate-golden-mote absolute rounded-full bg-gold-light/70 shadow-[0_0_8px_rgba(212,186,135,0.65)]"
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
      </div>

      {/* Main Content Stage */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Left Column: Haute Parfumerie Typography + Liquid Glass Accents */}
        <div className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left order-2 lg:order-1">
          <div
            ref={eyebrowRef}
            className="liquid-glass-pill inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.32em] text-gold-light/95 mb-5"
          >
            <Sparkles className="h-3 w-3 text-gold" />
            <span>Fragrance of Sri Lanka</span>
          </div>

          <p
            ref={logoRef}
            className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] tracking-[0.28em] text-cream font-normal"
          >
            CEYLORA
          </p>

          <h1
            aria-label={HEADLINE_TEXT}
            className="mt-3 font-serif text-4xl sm:text-6xl xl:text-[4.65rem] font-light leading-[1.04] tracking-[0.06em] text-sand"
          >
            {HEADLINE_TEXT.split(" ").map((word, wordIdx) => (
              <span
                key={wordIdx}
                className="inline-block overflow-hidden align-bottom mr-[0.28em] last:mr-0 py-1"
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
            className="mt-6 font-serif italic text-xl sm:text-2xl lg:text-[1.7rem] text-cream/95 font-light leading-relaxed"
          >
            &ldquo;More than a perfume... A piece of Sri Lanka.&rdquo;
          </p>

          <p
            ref={descRef}
            className="mt-4 max-w-xl text-sm sm:text-[15px] leading-relaxed text-sand/80 font-light"
          >
            Crafted around the delicate, golden warmth of authentic Sri Lankan
            Ceylon cinnamon&mdash;layered with velvety vanilla, luminous citrus,
            and resinous woods in a 30ml Eau de Parfum keepsake.
          </p>

          <div
            ref={ctasRef}
            className="mt-9 flex flex-col sm:flex-row flex-wrap items-center gap-3.5 w-full sm:w-auto"
          >
            <Link
              href="#fragrance"
              className="btn-luxury-primary w-full sm:w-auto border border-gold bg-gold/20 px-8 py-4 text-center text-xs uppercase tracking-[0.26em] text-cream hover:text-espresso-deep font-medium backdrop-blur-md"
            >
              <span>Discover the Fragrance</span>
            </Link>
            <Link
              href="#boutique"
              className="liquid-glass w-full sm:w-auto px-7 py-4 text-center text-xs uppercase tracking-[0.24em] text-gold-light transition-all duration-300 hover:border-gold/70 hover:text-cream"
            >
              Demo Boutique
            </Link>
            <Link
              href="#story"
              className="w-full sm:w-auto border border-cream/20 px-7 py-4 text-center text-xs uppercase tracking-[0.24em] text-cream/85 transition-all duration-300 hover:border-gold/60 hover:bg-cream/5 hover:text-gold-light"
            >
              Our Story
            </Link>
          </div>
        </div>

        {/* Right Column: Rotating 8-Second Liquid Glass Arch Vitrine */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center order-1 lg:order-2">
          <div
            ref={bottleWrapRef}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative w-full max-w-[320px] sm:max-w-[390px] lg:max-w-[440px]"
          >
            {/* Outer Architectural Liquid Glass Arch Halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 sm:-inset-4 rounded-t-[210px] border border-gold/25 bg-gradient-to-b from-cream/[0.06] via-transparent to-transparent backdrop-blur-[2px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1.5 rounded-t-[200px] border border-gold/12"
            />

            {/* Floating Arch Stage with 8s Crossfading Brand Visuals */}
            <div className="animate-bottle-float relative aspect-[3/4] w-full overflow-hidden rounded-t-[196px] bg-espresso shadow-[0_32px_90px_rgba(0,0,0,0.68)]">
              {heroSlides.map((slide, index) => {
                const isActive = index === activeSlide;
                return (
                  <div
                    key={slide.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-[1300ms] ease-out ${
                      isActive ? "opacity-100 z-10" : "opacity-0 z-0"
                    }`}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.imageAlt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 640px) 320px, (max-width: 1024px) 390px, 440px"
                      className={`object-cover object-center transition-transform duration-[8000ms] ease-out ${
                        isActive ? "scale-[1.06]" : "scale-100"
                      }`}
                    />
                  </div>
                );
              })}

              {/* Specular Light Sweep Across the Arch */}
              <div
                aria-hidden="true"
                className="animate-bottle-sheen pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 bg-gradient-to-r from-transparent via-cream/22 to-transparent"
              />

              {/* Subtle Vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(circle_at_50%_46%,transparent_46%,rgba(24,15,11,0.58)_100%)]"
              />

              {/* Liquid Glass Floating Chapter Tag inside Arch */}
              <div className="absolute bottom-4 inset-x-4 z-30 liquid-glass rounded-xl px-4 py-3">
                <div className="flex items-center justify-between gap-2 text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-gold-light">
                  <span>
                    {currentSlide.chapter} &middot; {currentSlide.label}
                  </span>
                  <span className="text-sand/75">
                    {paused ? "Paused" : "8s Reel"}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-3 text-[10px] sm:text-[11px] text-cream/90 font-light">
                  <span>{currentSlide.caption}</span>
                  <span className="text-sand/80 text-right">
                    {currentSlide.detail}
                  </span>
                </div>

                {/* 5 Interactive 8-Second Progress Bars */}
                <div
                  role="tablist"
                  aria-label="Hero showcase gallery slides"
                  className="mt-3 grid grid-cols-5 gap-1.5"
                >
                  {heroSlides.map((slide, index) => {
                    const isActive = index === activeSlide;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`View slide ${slide.chapter}: ${slide.label}`}
                        onClick={() => setActiveSlide(index)}
                        className="group relative h-1.5 w-full overflow-hidden rounded-full bg-cream/20 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                      >
                        {isActive && (
                          <span
                            key={`${activeSlide}-${paused}`}
                            className={`absolute inset-0 rounded-full bg-gradient-to-r from-gold via-gold-light to-cream ${
                              paused ? "" : "animate-slide-progress"
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Authentic Ceylon Botanical Footer Line */}
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-gold/20 pt-3 px-1 text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.24em] text-sand/75">
              <span>Eau de Parfum &middot; 30ml</span>
              <span className="text-gold-light text-right">
                Cinnamomum Verum
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Gentle Looping Scroll Indicator (Positioned cleanly above the clouds) */}
      <div
        ref={scrollHintRef}
        className="relative z-20 mt-10 lg:mt-8 flex flex-col items-center gap-2"
      >
        <Link
          href="#story"
          aria-label="Scroll to Our Story"
          className="liquid-glass-pill group inline-flex items-center gap-3 rounded-full px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-sand/85 hover:text-gold-light transition-colors"
        >
          <span>Scroll Through Ceylon Mist</span>
          <span className="relative h-4 w-px bg-gold/30 overflow-hidden">
            <span className="animate-scroll-line absolute inset-0 bg-gradient-to-b from-transparent via-gold-light to-gold" />
          </span>
        </Link>
      </div>

      {/* ============================================================
          CEYLON HIGHLAND CLOUD & MIST TRANSITION SEAM
          Smooth multi-layered editorial clouds separating Hero -> Story
         ============================================================ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 sm:h-52 lg:h-60 overflow-hidden select-none"
      >
        {/* Soft volumetric golden-cream horizon glow */}
        <div className="absolute inset-x-0 bottom-6 h-36 bg-[radial-gradient(ellipse_at_50%_100%,rgba(245,239,229,0.34)_0%,rgba(220,201,174,0.16)_48%,transparent_78%)] blur-2xl" />

        {/* Cloud Layer 1 (Back Warm Sand Highland Mist — Slow Drift) */}
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="animate-cloud-drift absolute bottom-0 left-[-4%] h-full w-[108%] opacity-30"
        >
          <defs>
            <linearGradient id="cloudGradBack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DCC9AE" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#F5EFE5" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <path
            fill="url(#cloudGradBack)"
            d="M0,160 C85,120 155,90 250,115 C325,135 375,70 475,82 C565,92 615,138 710,108 C805,78 865,42 975,78 C1065,108 1125,60 1235,88 C1320,110 1385,130 1440,105 L1440,240 L0,240 Z"
          />
        </svg>

        {/* Cloud Layer 2 (Mid Translucent Silk Cloud Veil — Reverse Drift) */}
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="animate-cloud-drift-reverse absolute bottom-0 left-[-4%] h-[88%] w-[108%] opacity-60"
        >
          <defs>
            <linearGradient id="cloudGradMid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5EFE5" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#F5EFE5" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path
            fill="url(#cloudGradMid)"
            d="M0,175 C95,142 180,105 290,132 C385,155 445,95 560,112 C665,128 730,152 835,116 C925,85 1015,102 1105,134 C1195,165 1290,92 1380,122 C1408,132 1426,142 1440,148 L1440,240 L0,240 Z"
          />
        </svg>

        {/* Cloud Layer 3 (Foreground Solid Warm Cream Cloud Cushion merging into StorySection #F5EFE5) */}
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="absolute bottom-[-1px] inset-x-0 h-[72%] w-full"
        >
          <path
            fill="#F5EFE5"
            d="M0,178 C65,156 125,132 210,148 C275,160 330,118 420,128 C500,138 555,164 645,146 C735,128 790,98 890,124 C975,146 1045,168 1135,138 C1220,110 1305,125 1375,148 C1405,158 1425,162 1440,164 L1440,220 L0,220 Z"
          />
        </svg>
      </div>
    </section>
  );
}
