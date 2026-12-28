"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { editorialChapters } from "@/data/ceylora";
import { assetPath } from "@/lib/assets";
import { AtmosphericClouds } from "@/components/AtmosphericClouds";

gsap.registerPlugin(ScrollTrigger);

export function CinematicStorySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".cinema-opener-reveal", {
          y: 30,
          opacity: 0,
          duration: 0.95,
          stagger: 0.12,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".cinema-opener-trigger",
            start: "top 90%",
            once: true,
          },
        });

        const chapters = gsap.utils.toArray<HTMLElement>(".cinema-chapter");
        chapters.forEach((chapter) => {
          const bgImg = chapter.querySelector(".cinema-parallax-bg");
          const maskLines = chapter.querySelectorAll(".cinema-text-reveal");

          if (bgImg) {
            gsap.fromTo(
              bgImg,
              { yPercent: -10, scale: 1.12 },
              {
                yPercent: 10,
                scale: 1.03,
                ease: "none",
                scrollTrigger: {
                  trigger: chapter,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              }
            );
          }

          gsap.from(maskLines, {
            y: 32,
            opacity: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            immediateRender: false,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: chapter,
              start: "top 88%",
              once: true,
            },
          });
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Cinematic Ceylon Storytelling"
      className="relative bg-espresso-deep text-cream overflow-hidden"
    >
      {/* Cinnamon Bark Texture Transition Ribbon */}
      <div className="relative h-28 sm:h-36 w-full overflow-hidden border-y border-white/15">
        <Image
          src={assetPath("/images/macro-cinnamon-alt.webp")}
          alt="Cinnamon bark natural texture interlude"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-45 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso-deep via-espresso/55 to-espresso-deep" />
        <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">
          <p className="glass-frosted rounded-full px-6 py-2.5 font-serif italic text-base sm:text-xl text-cream tracking-wide">
            &ldquo;Take a little piece of Ceylon with you...&rdquo;
          </p>
        </div>
      </div>

      {/* Section Master Title */}
      <div className="cinema-opener-trigger mx-auto max-w-5xl px-6 py-20 sm:py-28 text-center">
        <p className="cinema-opener-reveal text-[11px] uppercase tracking-[0.36em] text-gold-light">
          Editorial Campaign &middot; Sri Lanka
        </p>
        <h2 className="cinema-opener-reveal mt-5 font-serif text-4xl sm:text-6xl lg:text-7xl font-light leading-[1.06] text-cream">
          Take a Little Piece of Ceylon With You.
        </h2>
        <div className="cinema-opener-reveal mx-auto mt-8 h-px w-20 bg-gold/60" />
      </div>

      {/* Three Full-Bleed Visual Storytelling Chapters with Frosted Glass Editorial Cards */}
      <div className="space-y-4 sm:space-y-6">
        {editorialChapters.map((chapter) => {
          const alignmentClasses =
            chapter.align === "right"
              ? "lg:ml-auto lg:text-right"
              : chapter.align === "center"
              ? "mx-auto text-center"
              : "lg:mr-auto lg:text-left";

          const gradientDirection =
            chapter.align === "right"
              ? "bg-gradient-to-l from-espresso-deep/85 via-espresso-deep/45 to-espresso-deep/15"
              : chapter.align === "center"
              ? "bg-[radial-gradient(circle_at_center,rgba(22,15,10,0.68)_0%,rgba(22,15,10,0.42)_58%,rgba(22,15,10,0.75)_100%)]"
              : "bg-gradient-to-r from-espresso-deep/85 via-espresso-deep/45 to-espresso-deep/15";

          return (
            <article
              key={chapter.id}
              className="cinema-chapter relative min-h-[78svh] sm:min-h-[86svh] w-full overflow-hidden flex items-center"
            >
              <div className="cinema-parallax-bg absolute inset-0 will-change-transform">
                <Image
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  fill
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>

              <div
                aria-hidden="true"
                className={`absolute inset-0 ${gradientDirection}`}
              />

              {/* Subtle Atmospheric Fog Drift Across Lower Chapter Horizon */}
              <AtmosphericClouds
                variant="section-fog-bottom"
                className="opacity-35"
              />

              {/* Frosted Glass Editorial Panel */}
              <div className="relative z-20 mx-auto w-full max-w-7xl px-6 py-24 lg:px-10">
                <div
                  className={`glass-frosted max-w-2xl rounded-3xl p-7 sm:p-10 ${alignmentClasses}`}
                >
                  <p className="cinema-text-reveal inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-gold-light">
                    <span className="font-serif text-base text-gold">
                      Chapter {chapter.chapter}
                    </span>
                    <span className="h-px w-8 bg-gold/60" />
                    <span>{chapter.eyebrow}</span>
                  </p>

                  <h3 className="cinema-text-reveal mt-4 font-serif text-3xl sm:text-5xl font-light leading-[1.1] text-cream">
                    {chapter.headline}
                  </h3>

                  <p className="cinema-text-reveal mt-5 text-sm sm:text-base leading-relaxed text-cream/90 font-light">
                    {chapter.body}
                  </p>

                  <p className="cinema-text-reveal mt-6 border-t border-white/20 pt-5 font-serif italic text-xl sm:text-2xl text-sand">
                    &ldquo;{chapter.quote}&rdquo;
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
