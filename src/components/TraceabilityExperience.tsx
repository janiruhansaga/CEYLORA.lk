"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Compass,
  Leaf,
  Loader2,
  Package,
  QrCode,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { BatchLookupResult } from "@/lib/traceability";
import { fragranceNotes, productionStages } from "@/data/ceylora";
import { siteConfig } from "@/config/site";

gsap.registerPlugin(ScrollTrigger);

interface TraceabilityExperienceProps {
  initialBatchCode?: string;
  initialLookup?: BatchLookupResult | null;
}

export function TraceabilityExperience({
  initialBatchCode = "",
  initialLookup = null,
}: TraceabilityExperienceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [batchInput, setBatchInput] = useState(initialBatchCode);
  const [lookup, setLookup] = useState<BatchLookupResult | null>(initialLookup);
  const [loading, setLoading] = useState(false);
  const [requestError, setRequestError] = useState<string | null>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".trace-hero-reveal", {
          y: 28,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
        });

        const blocks = gsap.utils.toArray<HTMLElement>(".trace-scroll-block");
        blocks.forEach((block) => {
          gsap.from(block, {
            y: 30,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            immediateRender: false,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: block,
              start: "top 92%",
              once: true,
            },
          });
        });
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleVerify = async (e: FormEvent) => {
    e.preventDefault();
    setRequestError(null);

    const trimmed = batchInput.trim();
    if (!trimmed) {
      setLookup(null);
      setRequestError("Please enter a batch code from your CEYLORA packaging.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        `/api/traceability?batch=${encodeURIComponent(trimmed)}`,
        { cache: "no-store" }
      );
      const data = (await res.json()) as BatchLookupResult & { error?: string };

      if (!res.ok && !data.normalizedCode) {
        setRequestError(
          data.error || "Unable to verify batch code at this time."
        );
        return;
      }
      setLookup(data);
    } catch {
      setRequestError(
        "A network error interrupted batch verification. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div ref={containerRef} className="bg-espresso-deep text-cream">
      {/* 1. Traceability Hero & Product Identity */}
      <section className="relative pt-32 pb-20 sm:pt-36 sm:pb-24 overflow-hidden border-b border-gold/15">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_25%,rgba(155,79,46,0.28)_0%,rgba(24,15,11,0.96)_68%)]"
        />
        <div className="editorial-grain absolute inset-0" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            href="/"
            className="trace-hero-reveal inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-sand/75 hover:text-gold-light transition-colors mb-8"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to CEYLORA
          </Link>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="trace-hero-reveal inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.34em] text-gold-light">
                <QrCode className="h-4 w-4 text-gold" />
                QR Bottle Traceability
              </p>

              <h1 className="trace-hero-reveal mt-4 font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-light leading-[1.06] text-cream">
                Every Bottle Has a Story.
              </h1>

              <p className="trace-hero-reveal mt-5 max-w-2xl text-base leading-relaxed text-sand/80 font-light">
                You have arrived at the official CEYLORA Traceability Passport.
                Explore the Sri Lankan origin of our authentic Ceylon cinnamon,
                our five-stage craft, our packaging stewardship, and check
                individual production batch records as they are issued.
              </p>

              {/* Product Identity Summary Cards */}
              <div className="trace-hero-reveal mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-gold/20 pt-7">
                <div className="border border-gold/15 bg-espresso/75 p-3.5">
                  <p className="text-[9px] uppercase tracking-[0.24em] text-gold-light">
                    House
                  </p>
                  <p className="mt-1 font-display text-sm tracking-[0.14em] text-cream">
                    CEYLORA
                  </p>
                </div>
                <div className="border border-gold/15 bg-espresso/75 p-3.5">
                  <p className="text-[9px] uppercase tracking-[0.24em] text-gold-light">
                    Edition
                  </p>
                  <p className="mt-1 font-serif text-base text-cream">
                    Signature
                  </p>
                </div>
                <div className="border border-gold/15 bg-espresso/75 p-3.5">
                  <p className="text-[9px] uppercase tracking-[0.24em] text-gold-light">
                    Concentration
                  </p>
                  <p className="mt-1 font-serif text-base text-cream">
                    Eau de Parfum
                  </p>
                </div>
                <div className="border border-gold/15 bg-espresso/75 p-3.5">
                  <p className="text-[9px] uppercase tracking-[0.24em] text-gold-light">
                    Volume
                  </p>
                  <p className="mt-1 font-serif text-base text-cream">30 ml</p>
                </div>
              </div>
            </div>

            {/* Product Photography */}
            <div className="lg:col-span-5">
              <div className="trace-hero-reveal relative aspect-[4/3] w-full overflow-hidden border border-gold/25 bg-espresso shadow-[0_28px_80px_rgba(0,0,0,0.6)]">
                <Image
                  src="/images/packaging-luxury.webp"
                  alt="CEYLORA Signature 30ml Eau de Parfum bottle and warm-cream cotton presentation box"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-deep/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-cream/90">
                  <span>CEYLORA Signature · 30ml</span>
                  <span className="text-gold-light">Sri Lanka</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Honest Batch Authenticity & Registry Verification */}
      <section
        aria-labelledby="batch-verification-heading"
        className="bg-espresso py-16 sm:py-20 border-b border-gold/15"
      >
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="border border-gold/25 bg-espresso-deep/75 p-7 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gold-light">
                  <ShieldCheck className="h-4 w-4 text-gold" />
                  Production Batch Lookup
                </p>
                <h2
                  id="batch-verification-heading"
                  className="mt-2 font-serif text-3xl sm:text-4xl font-light text-cream"
                >
                  Verify a Bottle Batch Record
                </h2>
              </div>
              <span className="text-[10px] uppercase tracking-[0.24em] text-sand/60 border border-gold/20 px-3 py-1.5 self-start">
                QR Ready · /traceability/[batchId]
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-sand/75 font-light">
              Future serialized QR codes on CEYLORA packaging route directly to
              their corresponding production batch record. Enter the batch code
              printed on your box below to query the live CEYLORA registry.
              Verification is only confirmed when an official matching batch
              record exists.
            </p>

            <form
              onSubmit={handleVerify}
              className="mt-6 flex flex-col sm:flex-row gap-3"
            >
              <label htmlFor="trace-batch-input" className="sr-only">
                Batch code
              </label>
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gold/70" />
                <input
                  id="trace-batch-input"
                  type="text"
                  value={batchInput}
                  onChange={(e) => setBatchInput(e.target.value)}
                  placeholder="Enter batch code (e.g. CEY-2026-001)"
                  className="w-full border border-gold/30 bg-espresso/90 pl-11 pr-4 py-3.5 text-sm uppercase tracking-[0.14em] text-cream placeholder:normal-case placeholder:tracking-normal placeholder:text-sand/40 focus:border-gold focus:outline-none transition-colors"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn-luxury-primary inline-flex items-center justify-center gap-2 border border-gold bg-gold/15 px-7 py-3.5 text-xs uppercase tracking-[0.24em] text-cream hover:text-espresso-deep font-medium disabled:opacity-60 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Checking Registry
                    </>
                  ) : (
                    "Check Batch Record"
                  )}
                </span>
              </button>
            </form>

            {requestError && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-3 border border-terracotta/60 bg-terracotta/15 p-4 text-sm text-cream"
              >
                <AlertTriangle className="h-5 w-5 text-terracotta shrink-0 mt-0.5" />
                <p>{requestError}</p>
              </div>
            )}

            {/* Live Lookup Output */}
            {lookup && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-6 border p-6 ${
                  lookup.verified && lookup.record
                    ? "border-gold/60 bg-gold/10"
                    : "border-sand/25 bg-espresso/85"
                }`}
              >
                {lookup.verified && lookup.record ? (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/25 pb-4">
                      <div className="flex items-center gap-2.5 text-gold-light">
                        <CheckCircle2 className="h-5 w-5" />
                        <span className="text-xs uppercase tracking-[0.24em] font-medium">
                          Verified Batch Record Found
                        </span>
                      </div>
                      <span className="font-mono text-xs tracking-[0.16em] text-cream bg-espresso-deep px-3 py-1 border border-gold/30">
                        {lookup.record.batchCode}
                      </span>
                    </div>
                    <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.22em] text-sand/60">
                          Product
                        </dt>
                        <dd className="mt-1 text-cream">
                          {lookup.record.productName} ({lookup.record.volumeMl}ml)
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.22em] text-sand/60">
                          Ceylon Origin
                        </dt>
                        <dd className="mt-1 text-cream">
                          {lookup.record.originRegion}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.22em] text-sand/60">
                          Quality Review
                        </dt>
                        <dd className="mt-1 text-cream">
                          {lookup.record.qualityStatus}
                        </dd>
                      </div>
                      {lookup.record.harvestSeason && (
                        <div>
                          <dt className="text-[10px] uppercase tracking-[0.22em] text-sand/60">
                            Harvest Season
                          </dt>
                          <dd className="mt-1 text-cream">
                            {lookup.record.harvestSeason}
                          </dd>
                        </div>
                      )}
                      {lookup.record.bottlingDate && (
                        <div>
                          <dt className="text-[10px] uppercase tracking-[0.22em] text-sand/60">
                            Bottling Date
                          </dt>
                          <dd className="mt-1 text-cream">
                            {lookup.record.bottlingDate}
                          </dd>
                        </div>
                      )}
                      {lookup.record.packagingSpec && (
                        <div>
                          <dt className="text-[10px] uppercase tracking-[0.22em] text-sand/60">
                            Packaging
                          </dt>
                          <dd className="mt-1 text-cream">
                            {lookup.record.packagingSpec}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>
                ) : (
                  <div className="flex items-start gap-3.5">
                    <ShieldAlert className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-gold-light font-medium">
                        {lookup.validFormat
                          ? `No Verified Record for "${lookup.normalizedCode}"`
                          : "Invalid Batch Code Format"}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-sand/80 font-light">
                        {lookup.message}
                      </p>
                      <p className="mt-3 text-xs text-sand/60">
                        Need assistance verifying a purchase? Email{" "}
                        <a
                          href={`mailto:${siteConfig.contact.conciergeEmail}`}
                          className="text-gold-light underline underline-offset-4 hover:text-cream"
                        >
                          {siteConfig.contact.conciergeEmail}
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Ceylon Cinnamon Origin & Sourcing */}
      <section className="bg-cream text-espresso py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-20 sm:space-y-24">
          {/* Origin Block */}
          <div className="trace-scroll-block grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.3em] text-cinnamon font-medium">
                <Compass className="h-4 w-4" />
                01 · Ceylon Cinnamon Origin
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-light text-espresso leading-tight">
                True Cinnamomum Verum from Sri Lanka
              </h2>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-espresso/80 font-light">
                Native to Sri Lanka, authentic Ceylon cinnamon is treasured
                across fine perfumery for its refined, warm-sweet aromatic
                profile—markedly softer and more layered than common cassia.
                Grown in humid tropical soils nourished by coastal breezes and
                golden equatorial sun, each harvest reflects the microclimate of
                Ceylon.
              </p>
              <div className="mt-6 border-t border-espresso/15 pt-5 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="block uppercase tracking-[0.22em] text-cinnamon">
                    Botanical Species
                  </span>
                  <span className="mt-1 block font-serif text-lg italic text-espresso">
                    Cinnamomum verum
                  </span>
                </div>
                <div>
                  <span className="block uppercase tracking-[0.22em] text-cinnamon">
                    Geographic Heritage
                  </span>
                  <span className="mt-1 block font-serif text-lg text-espresso">
                    Sri Lanka (Ceylon)
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand/40 shadow-[0_20px_50px_rgba(36,23,17,0.12)]">
                <Image
                  src="/images/plantation-heritage.webp"
                  alt="Sri Lankan Ceylon cinnamon plantation bathed in golden morning sunlight"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Ingredient Journey Block */}
          <div className="trace-scroll-block border-t border-espresso/12 pt-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.3em] text-cinnamon font-medium">
                  <Sparkles className="h-4 w-4" />
                  02 · Ingredient Journey
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-light text-espresso">
                  The Botanical Accord Inside Every 30ml Bottle
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {fragranceNotes.map((note) => (
                <div
                  key={note.id}
                  className="border border-espresso/12 bg-cream-deep/45 overflow-hidden"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={note.image}
                      alt={note.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-cinnamon">
                      {note.role} · {note.character}
                    </p>
                    <h3 className="mt-1.5 font-display text-sm tracking-[0.16em] text-espresso">
                      {note.name}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-espresso/75 font-light">
                      {note.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sourcing & Production Journey Timeline */}
          <div className="trace-scroll-block border-t border-espresso/12 pt-16">
            <p className="text-[11px] uppercase tracking-[0.3em] text-cinnamon font-medium">
              03 · Sourcing &amp; Production Journey
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-light text-espresso">
              Five Verified Stages from Harvest to Presentation
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-5">
              {productionStages.map((stage) => (
                <div
                  key={stage.number}
                  className="border border-espresso/12 bg-cream-deep/40 p-5 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-serif text-2xl text-cinnamon">
                      {stage.number}
                    </span>
                    <h3 className="mt-2 font-display text-sm tracking-[0.16em] text-espresso">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-xs font-medium text-espresso/90">
                      {stage.description}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-espresso/70 font-light">
                      {stage.detail}
                    </p>
                  </div>
                  <div className="mt-5 h-px w-8 bg-gold" />
                </div>
              ))}
            </div>
          </div>

          {/* Packaging & Sustainability Cards */}
          <div className="trace-scroll-block border-t border-espresso/12 pt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <article className="border border-espresso/12 bg-cream-deep/50 p-8">
              <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-cinnamon font-medium">
                <Package className="h-4 w-4" />
                04 · Packaging Information
              </p>
              <h3 className="mt-3 font-serif text-3xl font-light text-espresso">
                Eco-Conscious Luxury Vessel
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-espresso/78 font-light">
                CEYLORA Signature is presented in a recyclable heavy crystal
                30ml flacon paired with a textured warm-cream cotton-paper
                presentation box accented in muted gold. Designed to protect the
                fragrance from light while minimizing unnecessary plastic
                components.
              </p>
              <div className="mt-6 relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/bottle-studio.webp"
                  alt="CEYLORA 30ml crystal glass flacon with warm amber Eau de Parfum"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </article>

            <article className="border border-espresso/12 bg-cream-deep/50 p-8">
              <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-cinnamon font-medium">
                <Leaf className="h-4 w-4" />
                05 · Sustainability &amp; Community
              </p>
              <h3 className="mt-3 font-serif text-3xl font-light text-espresso">
                Rooted in Ceylon. Growing Together.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-espresso/78 font-light">
                Our long-term sustainability vision centers on respectful
                collaboration with local Sri Lankan cinnamon farming
                communities, seasonal responsible harvesting, eco-conscious
                packaging choices, and transparent batch documentation as
                CEYLORA grows.
              </p>
              <div className="mt-6 relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/sustainability-community.webp"
                  alt="Hand-tied Ceylon cinnamon bundles drying naturally on woven mats in Sri Lanka"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
