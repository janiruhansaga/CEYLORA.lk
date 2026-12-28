"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { assetPath } from "@/lib/assets";

gsap.registerPlugin(ScrollTrigger);

const HERO_MOTES = [
  { left: "14%", top: "78%", size: 3, duration: "13s", delay: "0s" },
  { left: "26%", top: "64%", size: 2, duration: "15s", delay: "2.4s" },
  { left: "44%", top: "82%", size: 3, duration: "11s", delay: "1.2s" },
  { left: "58%", top: "70%", size: 4, duration: "14s", delay: "3.1s" },
  { left: "67%", top: "48%", size: 2, duration: "16s", delay: "0.7s" },
  { left: "78%", top: "75%", size: 3, duration: "12s", delay: "4.2s" },
  { left: "86%", top: "55%", size: 2, duration: "17s", delay: "1.9s" },
  { left: "52%", top: "36%", size: 3, duration: "14.5s", delay: "5s" },
  { left: "34%", top: "40%", size: 2, duration: "16.5s", delay: "2.8s" },
  { left: "73%", top: "28%", size: 3, duration: "13.5s", delay: "3.7s" },
];

const HEADLINE_TEXT = "THE SOUL OF CEYLON";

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

        // Subtle ambient aura breathing
        gsap.to(auraRef.current, {
          scale: 1.09,
          opacity: 0.72,
          duration: 5.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Subtle scroll parallax for cinnamon botanical layers & bottle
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

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-espresso-deep text-cream flex flex-col justify-between pt-28 pb-10 lg:pt-32 lg:pb-12"
    >
      {/* Layered Cinematic Warm Espresso & Cinnamon Lighting Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        {/* Base vignette gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_44%,rgba(155,79,46,0.34)_0%,rgba(66,34,20,0.45)_38%,rgba(24,15,11,0.96)_78%)]" />
        {/* Warm golden-hour rim light behind bottle */}
        <div
          ref={auraRef}
          className="absolute right-[8%] top-[16%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(184,154,98,0.28)_0%,rgba(169,78,50,0.16)_42%,transparent_72%)] blur-3xl opacity-55"
        />
        {/* Deep subtle cinnamon spice texture in lower-left parallax corner */}
        <div
          ref={cinnamonLeftRef}
          className="hidden md:block absolute -left-24 -bottom-16 w-[380px] h-[460px] opacity-[0.22] mix-blend-lighten select-none"
        >
          <Image
            src={assetPath("/images/macro-cinnamon-alt.webp")}
            alt=""
            fill
            sizes="380px"
            className="object-cover rounded-full blur-[1px]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-espresso-deep via-espresso-deep/45 to-espresso-deep" />
        </div>
        {/* Cinnamon quill accent behind/below bottle right */}
        <div
          ref={cinnamonRightRef}
          className="hidden lg:block absolute -right-14 bottom-4 w-[320px] h-[420px] opacity-[0.3] mix-blend-lighten select-none"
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

        {/* Fine editorial grain */}
        <div className="editorial-grain absolute inset-0" />

        {/* Subtle drifting golden atmospheric particles */}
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
        {/* Left Column: Haute Parfumerie Editorial Typography */}
        <div className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left order-2 lg:order-1">
          <div
            ref={eyebrowRef}
            className="inline-flex items-center gap-3.5 text-[11px] uppercase tracking-[0.34em] text-gold-light/90 mb-5"
          >
            <span className="h-px w-8 bg-gold/60" />
            <span>Fragrance of Sri Lanka</span>
            <span className="h-px w-8 bg-gold/60 lg:hidden" />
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
            className="mt-4 max-w-xl text-sm sm:text-[15px] leading-relaxed text-sand/75 font-light"
          >
            Crafted around the delicate, golden warmth of authentic Sri Lankan
            Ceylon cinnamon—layered with velvety vanilla, luminous citrus, and
            resinous woods in a 30ml Eau de Parfum keepsake.
          </p>

          <div
            ref={ctasRef}
            className="mt-9 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Link
              href="#fragrance"
              className="btn-luxury-primary w-full sm:w-auto border border-gold bg-gold/15 px-8 py-4 text-center text-xs uppercase tracking-[0.26em] text-cream hover:text-espresso-deep font-medium"
            >
              <span>Discover the Fragrance</span>
            </Link>
            <Link
              href="#story"
              className="w-full sm:w-auto border border-cream/25 px-8 py-4 text-center text-xs uppercase tracking-[0.26em] text-cream/90 transition-all duration-400 hover:border-gold/70 hover:bg-cream/5 hover:text-gold-light"
            >
              Our Story
            </Link>
          </div>
        </div>

        {/* Right Column: Cinematic Perfume Bottle Focal Point */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center order-1 lg:order-2">
          <div
            ref={bottleWrapRef}
            className="relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[430px]"
          >
            {/* Outer architectural gold frame lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 sm:-inset-4 border border-gold/20 rounded-t-[200px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1.5 border border-gold/10 rounded-t-[194px]"
            />

            {/* Bottle Floating Stage */}
            <div className="animate-bottle-float relative aspect-[3/4] w-full overflow-hidden rounded-t-[190px] bg-espresso shadow-[0_32px_90px_rgba(0,0,0,0.68)]">
              <Image
                src={assetPath("/images/bottle-studio.webp")}
                alt="CEYLORA Signature 30ml Eau de Parfum glass bottle filled with warm amber fragrance resting on espresso travertine stone"
                fill
                priority
                sizes="(max-width: 640px) 320px, (max-width: 1024px) 380px, 430px"
                className="object-cover object-center scale-[1.02]"
              />

              {/* Subtle moving specular light sweep across the crystal bottle */}
              <div
                aria-hidden="true"
                className="animate-bottle-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-cream/25 to-transparent"
              />

              {/* Atmospheric edge vignette to fuse bottle seamlessly with espresso backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,transparent_48%,rgba(24,15,11,0.58)_100%)]"
              />
            </div>

            {/* Authentic Ceylon Cinnamon Botanical Overlay Tag */}
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-gold/20 pt-3.5 px-1 text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.26em] text-sand/75">
              <span>Eau de Parfum &middot; 30ml</span>
              <span className="text-gold-light text-right">Cinnamomum Verum</span>
            </div>
          </div>
        </div>
      </div>

      {/* Gentle Looping Scroll Indicator */}
      <div
        ref={scrollHintRef}
        className="relative z-10 mt-10 lg:mt-6 flex flex-col items-center gap-2.5"
      >
        <Link
          href="#story"
          aria-label="Scroll to Our Story"
          className="group flex flex-col items-center gap-2.5 text-[10px] uppercase tracking-[0.34em] text-sand/65 hover:text-gold-light transition-colors"
        >
          <span>Scroll to Explore</span>
          <span className="relative h-10 w-px bg-gold/20 overflow-hidden">
            <span className="animate-scroll-line absolute inset-0 bg-gradient-to-b from-transparent via-gold-light to-gold" />
          </span>
        </Link>
      </div>
    </section>
  );
}
