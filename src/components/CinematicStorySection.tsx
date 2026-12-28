"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { editorialChapters } from "@/data/ceylora";
import { assetPath } from "@/lib/assets";

gsap.registerPlugin(ScrollTrigger);

export function CinematicStorySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // Opening banner reveal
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

        // Parallax backgrounds & masked text per chapter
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
      <div className="relative h-28 sm:h-36 w-full overflow-hidden border-y border-gold/20">
        <Image
          src={assetPath("/images/macro-cinnamon-alt.webp")}
          alt="Cinnamon bark natural texture interlude"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-45 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso-deep via-espresso/55 to-espresso-deep" />
        <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">
          <p className="font-serif italic text-lg sm:text-2xl text-sand/95 tracking-wide">
            &ldquo;Take a little piece of Ceylon with you...&rdquo;
          </p>
        </div>
      </div>

      {/* Section Master Title */}
      <div className="cinema-opener-trigger mx-auto max-w-5xl px-6 py-20 sm:py-28 text-center">
        <p className="cinema-opener-reveal text-[11px] uppercase tracking-[0.36em] text-gold-light">
          Editorial Campaign · Sri Lanka
        </p>
        <h2 className="cinema-opener-reveal mt-5 font-serif text-4xl sm:text-6xl lg:text-7xl font-light leading-[1.06] text-cream">
          Take a Little Piece of Ceylon With You.
        </h2>
        <div className="cinema-opener-reveal mx-auto mt-8 h-px w-20 bg-gold/60" />
      </div>

      {/* Three Full-Bleed Visual Storytelling Chapters */}
      <div className="space-y-4 sm:space-y-6">
        {editorialChapters.map((chapter) => {
          const alignmentClasses =
            chapter.align === "right"
              ? "lg:ml-auto lg:text-right lg:items-end"
              : chapter.align === "center"
              ? "mx-auto text-center items-center"
              : "lg:mr-auto lg:text-left lg:items-start";

          const gradientDirection =
            chapter.align === "right"
              ? "bg-gradient-to-l from-espresso-deep/90 via-espresso-deep/55 to-espresso-deep/20"
              : chapter.align === "center"
              ? "bg-[radial-gradient(circle_at_center,rgba(24,15,11,0.78)_0%,rgba(24,15,11,0.52)_58%,rgba(24,15,11,0.82)_100%)]"
              : "bg-gradient-to-r from-espresso-deep/90 via-espresso-deep/55 to-espresso-deep/20";

          return (
            <article
              key={chapter.id}
              className="cinema-chapter relative min-h-[78svh] sm:min-h-[86svh] w-full overflow-hidden flex items-center"
            >
              {/* Parallax Full-Bleed Landscape Photography */}
              <div className="cinema-parallax-bg absolute inset-0 will-change-transform">
                <Image
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  fill
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Atmospheric Cinema Scrim */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 ${gradientDirection}`}
              />

              {/* Subtle Top & Bottom Cinematic Frame Lines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-espresso-deep/70 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-espresso-deep/70 to-transparent"
              />

              {/* Editorial Overlay Copy */}
              <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 lg:px-10">
                <div
                  className={`flex max-w-2xl flex-col ${alignmentClasses}`}
                >
                  <p className="cinema-text-reveal inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.34em] text-gold-light">
                    <span className="font-serif text-base text-gold">
                      Chapter {chapter.chapter}
                    </span>
                    <span className="h-px w-8 bg-gold/60" />
                    <span>{chapter.eyebrow}</span>
                  </p>

                  <h3 className="cinema-text-reveal mt-5 font-serif text-3xl sm:text-5xl lg:text-[3.5rem] font-light leading-[1.1] text-cream">
                    {chapter.headline}
                  </h3>

                  <p className="cinema-text-reveal mt-6 text-sm sm:text-base leading-relaxed text-cream/85 font-light max-w-xl">
                    {chapter.body}
                  </p>

                  <p className="cinema-text-reveal mt-7 border-t border-gold/30 pt-5 font-serif italic text-xl sm:text-2xl text-sand">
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
