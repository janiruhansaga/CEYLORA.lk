"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, Leaf, Sparkles } from "lucide-react";
import { productionStages } from "@/data/ceylora";
import { assetPath } from "@/lib/assets";

gsap.registerPlugin(ScrollTrigger);

const HERITAGE_HIGHLIGHTS = [
  {
    icon: Compass,
    label: "Botanical Provenance",
    title: "True Cinnamomum Verum",
    text: "Native to Sri Lanka—delicately sweet, paper-thin, and infinitely softer than common cassia.",
  },
  {
    icon: Sparkles,
    label: "Artisanal Craft",
    title: "Hand-Peeled Inner Bark",
    text: "Shaped by generations of skilled Sri Lankan peelers using traditional curved brass knives.",
  },
  {
    icon: Leaf,
    label: "Modern Perfumery",
    title: "Small-Batch Harmony",
    text: "Woven with velvety vanilla, sunlit citrus, and resinous woods in 30ml Eau de Parfum.",
  },
];

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".story-intro-reveal", {
          y: 30,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".story-intro-trigger",
            start: "top 90%",
            once: true,
          },
        });

        gsap.from(".story-diptych-frame", {
          clipPath: "inset(10% 0% 10% 0%)",
          opacity: 0,
          duration: 1.05,
          stagger: 0.18,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "clipPath,opacity",
          scrollTrigger: {
            trigger: ".story-diptych-trigger",
            start: "top 90%",
            once: true,
          },
        });

        if (progressLineRef.current) {
          gsap.fromTo(
            progressLineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: ".journey-timeline-wrap",
                start: "top 75%",
                end: "bottom 65%",
                scrub: 0.6,
              },
            }
          );
        }

        const stageEls = gsap.utils.toArray<HTMLElement>(".journey-stage-item");
        stageEls.forEach((stage) => {
          const media = stage.querySelector(".journey-stage-media");
          const copy = stage.querySelectorAll(".journey-stage-copy");

          gsap.from(media, {
            clipPath: "inset(8% 0% 8% 0%)",
            scale: 1.04,
            opacity: 0,
            duration: 1.0,
            ease: "power3.out",
            immediateRender: false,
            clearProps: "clipPath,transform,opacity",
            scrollTrigger: {
              trigger: stage,
              start: "top 90%",
              once: true,
            },
          });

          gsap.from(copy, {
            y: 24,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            immediateRender: false,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: stage,
              start: "top 90%",
              once: true,
            },
          });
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
      id="story"
      ref={sectionRef}
      className="relative bg-cream text-espresso pt-8 pb-24 sm:pt-12 sm:pb-32 lg:pt-14 lg:pb-36 overflow-hidden"
    >
      {/* Subtle Warm Sunbeam Glow Behind Frosted Cream Glass */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-24 right-[8%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(184,154,98,0.18)_0%,transparent_70%)] blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Editorial Heritage Intro */}
        <div className="story-intro-trigger grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="story-intro-reveal inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-cinnamon font-medium">
              <span className="h-px w-8 bg-cinnamon/70" />
              Our Story &middot; Cinnamon Heritage
            </p>
            <h2 className="story-intro-reveal mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.08] tracking-[0.01em] text-espresso">
              Born from the Soul of Ceylon.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="story-intro-reveal text-base sm:text-[17px] leading-relaxed text-espresso/82 font-light">
              For centuries, Sri Lanka&mdash;historically known as Ceylon&mdash;has
              been revered as the true homeland of authentic{" "}
              <em className="font-serif text-lg text-cinnamon">
                Cinnamomum verum
              </em>
              . Unlike harsher varieties found elsewhere, true Ceylon cinnamon
              is paper-thin, delicately sweet, and remarkably complex.
            </p>
            <p className="story-intro-reveal mt-4 text-sm sm:text-[15px] leading-relaxed text-espresso/72 font-light">
              CEYLORA elevates this living botanical heritage into fine modern
              perfumery&mdash;honoring the mist-draped plantations, sunlit
              earth, and generational craftsmanship of Sri Lanka in every drop.
            </p>
          </div>
        </div>

        {/* Frosted Cream Glass Heritage Highlights Row */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {HERITAGE_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="liquid-glass-light rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-cinnamon/35"
              >
                <div className="flex items-center gap-2.5 text-[10px] uppercase tracking-[0.26em] text-cinnamon font-medium">
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </div>
                <h3 className="mt-2.5 font-serif text-2xl text-espresso font-normal">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-espresso/75 font-light">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>

        {/* Heritage Editorial Photography Diptych */}
        <div className="story-diptych-trigger mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8 items-start">
          <figure className="story-diptych-frame lg:col-span-7 group">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-sand/40 shadow-[0_24px_60px_rgba(33,23,16,0.12)]">
              <Image
                src={assetPath("/images/plantation-heritage.webp")}
                alt="Golden-hour sunrise across a lush Southern Sri Lankan Ceylon cinnamon plantation"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute bottom-4 left-4 glass-frosted rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.22em] text-cream">
                Ceylon Cinnamon Estates &middot; Golden Dawn
              </div>
            </div>
          </figure>

          <figure className="story-diptych-frame lg:col-span-5 lg:mt-14 group">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-sand/40 shadow-[0_24px_60px_rgba(33,23,16,0.12)]">
              <Image
                src={assetPath("/images/harvest-craft.webp")}
                alt="Sri Lankan cinnamon peeler delicately hand-stripping the thin inner bark of Ceylon cinnamon"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute bottom-4 left-4 glass-frosted rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.22em] text-cream">
                Artisanal Bark Peeling &middot; Handcrafted
              </div>
            </div>
          </figure>
        </div>

        {/* Five-Stage Production Journey */}
        <div className="mt-24 sm:mt-32 border-t border-espresso/12 pt-16 sm:pt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-cinnamon font-medium">
                From Grove to Flacon
              </p>
              <h3 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-espresso">
                Five Stages of Quiet Craft
              </h3>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-espresso/72">
              Every bottle of CEYLORA follows a disciplined five-stage journey
              uniting Sri Lankan botanical provenance with refined luxury
              perfumery standards.
            </p>
          </div>

          <div className="journey-timeline-wrap relative mt-16 sm:mt-20">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-espresso/12"
            >
              <div
                ref={progressLineRef}
                className="h-full w-full origin-top bg-gradient-to-b from-cinnamon via-gold to-terracotta"
              />
            </div>

            <div className="space-y-16 sm:space-y-24">
              {productionStages.map((stage, index) => {
                const isEven = index % 2 === 1;
                return (
                  <article
                    key={stage.number}
                    className="journey-stage-item relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-center"
                  >
                    <div
                      aria-hidden="true"
                      className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 h-11 w-11 items-center justify-center rounded-full liquid-glass-light text-[11px] font-medium tracking-[0.15em] text-cinnamon"
                    >
                      {stage.number}
                    </div>

                    <div
                      className={`lg:col-span-5 ${
                        isEven ? "lg:order-2 lg:col-start-8" : "lg:order-1"
                      }`}
                    >
                      <div className="journey-stage-media relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-sand/40 shadow-[0_22px_55px_rgba(33,23,16,0.12)] group">
                        <Image
                          src={stage.image}
                          alt={stage.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 ring-1 ring-inset ring-espresso/10 rounded-3xl" />
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-5 ${
                        isEven
                          ? "lg:order-1 lg:col-start-1 lg:text-right"
                          : "lg:order-2 lg:col-start-8 lg:text-left"
                      }`}
                    >
                      <div
                        className={`journey-stage-copy inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-cinnamon font-medium ${
                          isEven ? "lg:flex-row-reverse" : ""
                        }`}
                      >
                        <span className="font-serif text-base text-gold">
                          {stage.number}
                        </span>
                        <span className="h-px w-6 bg-cinnamon/50" />
                        <span>{stage.subtitle}</span>
                      </div>

                      <h4 className="journey-stage-copy mt-3 font-display text-2xl sm:text-3xl tracking-[0.16em] text-espresso">
                        {stage.number} &mdash; {stage.title}
                      </h4>

                      <p className="journey-stage-copy mt-4 font-serif text-xl sm:text-2xl text-cinnamon font-normal leading-snug">
                        {stage.description}
                      </p>

                      <p className="journey-stage-copy mt-3 text-sm sm:text-[15px] leading-relaxed text-espresso/75 font-light">
                        {stage.detail}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
