"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, QrCode, ShieldCheck } from "lucide-react";
import { assetPath } from "@/lib/assets";

export function TraceabilityBridgeSection() {
  const router = useRouter();
  const [batchCode, setBatchCode] = useState("");

  const handleLookup = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = batchCode.trim();
    if (cleaned) {
      router.push(`/traceability?batch=${encodeURIComponent(cleaned)}`);
    } else {
      router.push("/traceability");
    }
  };

  return (
    <section
      aria-labelledby="traceability-bridge-heading"
      className="relative bg-espresso text-cream py-24 sm:py-28 border-y border-gold/15 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_50%,rgba(184,154,98,0.12)_0%,transparent_60%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="liquid-glass rounded-3xl p-7 sm:p-10 lg:p-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: Narrative & Batch Code Input */}
          <div className="lg:col-span-7">
            <p className="glass-frosted inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-gold-light">
              <QrCode className="h-3.5 w-3.5 text-gold" />
              QR Bottle Traceability
            </p>
            <h2
              id="traceability-bridge-heading"
              className="mt-5 font-serif text-4xl sm:text-5xl font-light text-cream leading-tight"
            >
              Every Bottle Has a Story.
            </h2>
            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-sand/85 font-light">
              Each CEYLORA presentation box is designed with QR traceability so
              you can explore the origin of our Sri Lankan Ceylon cinnamon, our
              five-stage production craft, packaging standards, and batch-level
              records as production lots are registered.
            </p>

            {/* Interactive Batch Lookup Form */}
            <form
              onSubmit={handleLookup}
              className="mt-8 flex flex-col sm:flex-row gap-3 max-w-xl"
            >
              <label htmlFor="home-batch-code" className="sr-only">
                Enter your bottle batch code
              </label>
              <input
                id="home-batch-code"
                type="text"
                value={batchCode}
                onChange={(e) => setBatchCode(e.target.value)}
                placeholder="Enter batch code (optional, e.g. CEY-2026-001)"
                className="flex-1 rounded-full border border-white/20 bg-espresso-deep/70 px-5 py-3.5 text-sm text-cream placeholder:text-sand/45 focus:border-gold focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="btn-luxury-primary rounded-full inline-flex items-center justify-center gap-2 border border-gold bg-gold/20 px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-cream hover:text-espresso-deep font-medium cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  Explore Story
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </form>

            <div className="mt-5 flex items-start gap-2.5 text-xs text-sand/70 max-w-xl">
              <ShieldCheck className="h-4 w-4 text-gold shrink-0 mt-0.5" />
              <span>
                Honest verification: authenticity is confirmed only when an
                official batch record exists in the CEYLORA registry.{" "}
                <Link
                  href="/traceability"
                  className="text-gold-light underline underline-offset-4 hover:text-cream"
                >
                  Open full traceability experience
                </Link>
              </span>
            </div>
          </div>

          {/* Right: Editorial Packaging Visual */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/20 bg-espresso-deep shadow-[0_24px_70px_rgba(0,0,0,0.5)] group">
              <Image
                src={assetPath("/images/packaging-luxury.webp")}
                alt="CEYLORA 30ml Eau de Parfum bottle and cream cotton rigid box prepared for QR traceability"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-deep/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 glass-frosted rounded-full px-4 py-1.5 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-cream">
                <span>Origin &middot; Ceylon Cinnamon</span>
                <span className="text-gold-light">/traceability</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
