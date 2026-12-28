"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sustainabilityPillars } from "@/data/ceylora";
import { assetPath } from "@/lib/assets";

gsap.registerPlugin(ScrollTrigger);

export function SustainabilitySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".sustain-reveal", {
          y: 30,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".sustain-header-trigger",
            start: "top 90%",
            once: true,
          },
        });

        gsap.from(".sustain-pillar-card", {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".sustain-pillars-trigger",
            start: "top 92%",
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
      id="sustainability"
      ref={sectionRef}
      className="relative bg-cream text-espresso py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header & Editorial Split */}
        <div className="sustain-header-trigger grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="sustain-reveal inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-cinnamon font-medium">
              <span className="h-px w-8 bg-cinnamon/70" />
              Sustainability &amp; Social Impact
            </p>
            <h2 className="sustain-reveal mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.08] text-espresso">
              Rooted in Ceylon. Growing Together.
            </h2>
            <p className="sustain-reveal mt-6 text-base leading-relaxed text-espresso/80 font-light">
              True luxury cannot exist apart from the land and people who make
              it possible. Behind every roll of authentic Ceylon cinnamon are
              generations of Sri Lankan farming families whose patience,
              botanical instinct, and manual artistry sustain one of the
              world&apos;s most storied spices.
            </p>
            <p className="sustain-reveal mt-4 text-sm sm:text-[15px] leading-relaxed text-espresso/72 font-light">
              Rather than publishing unverified claims, CEYLORA commits to
              transparent, step-by-step stewardship&mdash;building responsible
              sourcing relationships, thoughtful packaging, and batch-level
              traceability that honor Sri Lanka&apos;s agricultural future.
            </p>

            {/* Editorial Manifesto Box */}
            <div className="sustain-reveal mt-8 border-l-2 border-cinnamon bg-cream-deep/75 px-6 py-5">
              <p className="font-serif italic text-xl text-espresso leading-relaxed">
                &ldquo;Respect for the grower, fidelity to the land, and
                restraint in how we craft every vessel.&rdquo;
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.26em] text-cinnamon">
                CEYLORA Stewardship Principle
              </p>
            </div>
          </div>

          {/* Authentic Agricultural Photography Composition */}
          <div className="lg:col-span-6">
            <div className="sustain-reveal relative">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand/40 shadow-[0_24px_65px_rgba(36,23,17,0.14)] group">
                <Image
                  src={assetPath("/images/sustainability-community.webp")}
                  alt="Bundles of freshly hand-rolled Sri Lankan Ceylon cinnamon quills drying naturally on handwoven reed mats in golden sunlight"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />
              </div>

              {/* Subtle Overlapping Heritage Craft Caption Strip */}
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-espresso/15 pt-4 text-[11px] uppercase tracking-[0.22em] text-espresso/65">
                <span>Sun-Dried Ceylon Cinnamon Bundles</span>
                <span className="text-cinnamon">Traditional Estate Drying</span>
              </div>
            </div>
          </div>
        </div>

        {/* Five Core Commitments Grid */}
        <div className="sustain-pillars-trigger mt-20 sm:mt-24 border-t border-espresso/12 pt-14">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sustainabilityPillars.map((pillar) => (
              <article
                key={pillar.number}
                className="sustain-pillar-card flex flex-col justify-between border border-espresso/12 bg-cream-deep/45 p-7 transition-all duration-400 hover:border-cinnamon/45 hover:bg-cream-deep/80"
              >
                <div>
                  <span className="font-serif text-2xl text-cinnamon">
                    {pillar.number}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-normal text-espresso leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-espresso/75 font-light">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-6 h-px w-10 bg-gold/70" />
              </article>
            ))}

            {/* 6th Balancing Card: Agricultural Craft Close-Up */}
            <div className="sustain-pillar-card relative min-h-[260px] overflow-hidden border border-espresso/12 group">
              <Image
                src={assetPath("/images/harvest-craft-alt.webp")}
                alt="Sri Lankan cinnamon master artisan preparing authentic cinnamon bark in a sunlit rural workshop"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-deep/85 via-espresso-deep/25 to-transparent" />
              <div className="absolute bottom-6 inset-x-6 text-cream">
                <p className="text-[10px] uppercase tracking-[0.28em] text-gold-light">
                  Living Craftsmanship
                </p>
                <p className="mt-1.5 font-serif text-xl font-light leading-snug">
                  Preserving the timeless skill of Sri Lankan cinnamon peelers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
