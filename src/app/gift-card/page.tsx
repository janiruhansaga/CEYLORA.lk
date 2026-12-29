import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  Gift,
  Mail,
  Sparkles,
} from "lucide-react";
import { AtmosphericClouds } from "@/components/AtmosphericClouds";
import { GiftCardStudio } from "@/components/GiftCardStudio";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { assetPath } from "@/lib/assets";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Bespoke Luxury Gift Cards",
  description:
    "Create and download a personalized CEYLORA luxury fragrance Gift Card with bespoke Ceylon photography, gold foil borders, and instant WhatsApp delivery.",
};

const GIFT_STEPS = [
  {
    number: "01",
    title: "Select Your Photographic Edition",
    description:
      "Choose from four collector editions—Noir Espresso & Gold, Warm Ceylon Cream, Ceylon Cinnamon Harvest, or Misty Hills of Ceylon.",
  },
  {
    number: "02",
    title: "Personalize & Save Your Card",
    description:
      "Set your LKR value, add recipient and sender names, compose a personal message, flip to inspect the wax-sealed reverse, and download a high-resolution PNG.",
  },
  {
    number: "03",
    title: "Confirm via WhatsApp Concierge",
    description:
      "Add to your Boutique Bag or place your demo gift order directly with our WhatsApp concierge for instant digital gifting or a printed cotton keepsake envelope.",
  },
];

export default function GiftCardPage() {
  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappInternational}?text=${encodeURIComponent(
    "Hello CEYLORA! I would like to arrange a bespoke CEYLORA Gift Card."
  )}`;

  return (
    <div className="bg-espresso-deep text-cream">
      {/* 1. Cinematic Luxury Gift Card Hero */}
      <section className="relative min-h-[92svh] w-full overflow-hidden flex flex-col justify-center pt-32 pb-52 sm:pb-60 lg:pb-68">
        {/* Atmospheric Golden-Hour Background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src={assetPath("/images/ceylon-landscape-2.webp")}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-[linear-gradient(112deg,rgba(22,15,10,0.92)_0%,rgba(33,23,16,0.74)_52%,rgba(22,15,10,0.88)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(184,154,98,0.24)_0%,transparent_60%)]" />
          <div className="editorial-grain absolute inset-0" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-sand/80 hover:text-gold-light transition-colors mb-8"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to CEYLORA
          </Link>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="glass-frosted inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-gold-light">
                <Gift className="h-3.5 w-3.5 text-gold" />
                <span>The Art of Ceylon Gifting</span>
              </div>

              <h1 className="mt-5 font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-light leading-[1.05] text-cream">
                Give a Little Piece of Ceylon.
              </h1>

              <p className="mt-5 font-serif italic text-xl sm:text-2xl text-sand font-light">
                &ldquo;More than a perfume... A piece of Sri Lanka.&rdquo;
              </p>

              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-cream/80 font-light">
                Design a bespoke CEYLORA Gift Card crafted with authentic Sri
                Lankan fragrance photography, gold-foil borders, and your
                personal note. Preview front and back live, download your card
                as an image, or send your gift order directly on WhatsApp.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
                <a
                  href="#studio"
                  className="btn-luxury-primary rounded-full inline-flex items-center justify-center gap-2 border border-gold bg-gold/25 px-7 py-3.5 text-xs uppercase tracking-[0.24em] text-cream hover:text-espresso-deep font-medium"
                >
                  <span className="inline-flex items-center gap-2">
                    Design Your Gift Card
                    <ArrowDown className="h-3.5 w-3.5" />
                  </span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-frosted rounded-full inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-cream hover:border-gold/75 hover:text-gold-light transition-all"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 text-[#4ADE80]" />
                  WhatsApp Concierge
                </a>
              </div>
            </div>

            {/* Right: Layered Dimensional Collector Gift Card Showcase */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="relative w-full max-w-lg py-6 sm:py-10">
                {/* Back Fanned Card (Warm Ceylon Cream) */}
                <div className="hidden sm:block absolute -top-2 right-0 w-[78%] aspect-[1.6/1] overflow-hidden rounded-2xl border border-cinnamon/30 shadow-[0_24px_60px_rgba(0,0,0,0.5)] rotate-[6deg] opacity-90">
                  <Image
                    src={assetPath("/images/giftcards/card-ceylon-cream.webp")}
                    alt="Warm Ceylon Cream CEYLORA Gift Card edition"
                    fill
                    sizes="400px"
                    className="object-cover"
                  />
                </div>

                {/* Back Left Fanned Card (Cinnamon Harvest) */}
                <div className="hidden sm:block absolute -bottom-2 left-0 w-[74%] aspect-[1.6/1] overflow-hidden rounded-2xl border border-gold/35 shadow-[0_24px_60px_rgba(0,0,0,0.55)] -rotate-[5deg] opacity-85">
                  <Image
                    src={assetPath(
                      "/images/giftcards/card-cinnamon-harvest.webp"
                    )}
                    alt="Ceylon Cinnamon Harvest CEYLORA Gift Card edition"
                    fill
                    sizes="380px"
                    className="object-cover"
                  />
                </div>

                {/* Primary Foreground Floating Card (Noir Espresso & Gold) */}
                <div className="animate-bottle-float relative z-10 mx-auto w-[94%] sm:w-[88%] aspect-[1.6/1] overflow-hidden rounded-2xl border border-gold/55 shadow-[0_34px_85px_rgba(0,0,0,0.72)]">
                  <Image
                    src={assetPath("/images/giftcards/card-noir-espresso.webp")}
                    alt="Noir Espresso & Gold CEYLORA luxury Gift Card featuring the 30ml amber bottle"
                    fill
                    priority
                    sizes="(max-width: 640px) 94vw, 460px"
                    className="object-cover"
                  />
                  <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-7 text-cream">
                    <div>
                      <p className="font-display text-xl sm:text-2xl tracking-[0.26em]">
                        CEYLORA
                      </p>
                      <p className="mt-0.5 text-[8px] sm:text-[9px] uppercase tracking-[0.3em] text-gold-light">
                        The Soul of Ceylon
                      </p>
                    </div>
                    <div className="max-w-[62%]">
                      <p className="text-[9px] uppercase tracking-[0.26em] text-gold-light">
                        Gift Privilege
                      </p>
                      <p className="mt-1 font-serif text-2xl sm:text-3xl font-light">
                        LKR 15,000
                      </p>
                      <p className="mt-1 font-serif italic text-xs sm:text-sm text-sand/90">
                        &ldquo;Take a little piece of Ceylon with you...&rdquo;
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.22em] text-sand/75 border-t border-white/15 pt-2.5 max-w-[64%]">
                      <span>Digital &amp; Printed Keepsake</span>
                      <span className="text-gold-light">Sri Lanka</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seamless 4-Layer Volumetric Cloud Transition into Cream Studio */}
      <AtmosphericClouds variant="hero-transition" />

      {/* 2. Interactive Bespoke Gift Card Studio */}
      <section
        id="studio"
        className="relative bg-cream text-espresso pt-8 pb-24 sm:pt-12 sm:pb-32 overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl mb-12">
            <div className="liquid-glass-light inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-cinnamon font-medium">
              <Sparkles className="h-3.5 w-3.5 text-cinnamon" />
              <span>Interactive Gift Card Atelier</span>
            </div>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-light text-espresso leading-tight">
              Craft &amp; Preview Your Personalized Card.
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-espresso/75 font-light">
              Move your cursor over the card for realistic foil lighting, flip
              to inspect the wax-sealed reverse, save a high-resolution PNG
              copy, or add directly to your Boutique Bag.
            </p>
          </div>

          <GiftCardStudio surface="light" />
        </div>
      </section>

      {/* 3. Two Bespoke Presentation Formats */}
      <section className="relative bg-espresso text-cream py-24 sm:py-28 border-t border-white/12 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[11px] uppercase tracking-[0.34em] text-gold-light">
              Presentation Editions
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-light text-cream">
              Two Ways to Gift CEYLORA
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Digital WhatsApp Edition */}
            <article className="liquid-glass overflow-hidden rounded-3xl">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={assetPath("/images/giftcards/card-noir-espresso.webp")}
                  alt="Instant Digital WhatsApp CEYLORA Gift Card"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 glass-frosted rounded-full px-3.5 py-1 text-[10px] uppercase tracking-[0.24em] text-gold-light">
                  Instant Delivery
                </div>
              </div>
              <div className="p-7 sm:p-8">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-gold-light">
                  <WhatsAppIcon className="h-4 w-4 text-[#4ADE80]" />
                  <span>Digital WhatsApp Card</span>
                </div>
                <h3 className="mt-2.5 font-serif text-3xl font-light text-cream">
                  Effortless Instant Gifting
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-sand/80 font-light">
                  Perfect for last-minute celebrations or loved ones abroad.
                  Download your personalized PNG artwork right from our studio
                  and confirm your gift code directly through our WhatsApp
                  concierge.
                </p>
              </div>
            </article>

            {/* Printed Cotton Keepsake Edition */}
            <article className="liquid-glass overflow-hidden rounded-3xl">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={assetPath("/images/packaging-luxury.webp")}
                  alt="Printed warm-cream cotton CEYLORA keepsake presentation box and Ceylon cinnamon sticks"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 glass-frosted rounded-full px-3.5 py-1 text-[10px] uppercase tracking-[0.24em] text-gold-light">
                  Tactile Keepsake
                </div>
              </div>
              <div className="p-7 sm:p-8">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-gold-light">
                  <Mail className="h-4 w-4" />
                  <span>Printed Cotton Keepsake Envelope</span>
                </div>
                <h3 className="mt-2.5 font-serif text-3xl font-light text-cream">
                  Weighted Paper &amp; Wax Seal
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-sand/80 font-light">
                  Printed on heavy warm-cream cotton stationery with muted gold
                  borders, tucked inside a matching envelope sealed with a gold
                  CEYLORA wax emblem and scented with authentic Sri Lankan
                  Ceylon cinnamon.
                </p>
              </div>
            </article>
          </div>

          {/* 3-Step Process */}
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3 border-t border-white/12 pt-14">
            {GIFT_STEPS.map((step) => (
              <div key={step.number} className="glass-frosted rounded-2xl p-6">
                <span className="font-serif text-3xl text-gold-light">
                  {step.number}
                </span>
                <h3 className="mt-3 font-serif text-2xl text-cream font-light">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-sand/80 font-light">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
