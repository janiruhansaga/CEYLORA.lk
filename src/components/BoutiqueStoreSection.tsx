"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Gift,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { demoStoreProducts, formatLkr, type StoreProduct } from "@/data/store";
import { buildWhatsAppLink, useStore } from "@/context/StoreContext";
import { siteConfig } from "@/config/site";

type StoreFilter = "all" | "fragrance" | "gift-set";

function ProductCard({ product }: { product: StoreProduct }) {
  const { addProduct, setCartOpen } = useStore();
  const [qty, setQty] = useState(1);
  const [giftWrap, setGiftWrap] = useState(true);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addProduct(product, qty, giftWrap);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  const quickWhatsAppUrl = buildWhatsAppLink(
    [
      `*CEYLORA — Boutique Instant Order*`,
      `Product: *${product.name}* (${product.edition})`,
      `SKU: ${product.sku}`,
      `Quantity: ${qty}`,
      `Complimentary Gift Wrap: ${giftWrap ? "Yes" : "No"}`,
      `Estimated Total: *${formatLkr(product.priceLkr * qty)}*`,
      ``,
      `Hello CEYLORA, I would like to place an order for the above item.`,
    ].join("\n")
  );

  return (
    <article className="liquid-glass-surface group flex flex-col justify-between overflow-hidden rounded-3xl transition-all duration-500 hover:border-gold-light/60 hover:-translate-y-1">
      <div>
        {/* Product Photography / Cutout Vitrine */}
        <div
          className={`relative aspect-[4/4] w-full overflow-hidden ${
            product.isCutout
              ? "bg-[radial-gradient(ellipse_at_50%_46%,rgba(54,36,22,0.92)_0%,rgba(22,15,10,0.98)_76%)] p-5"
              : "bg-espresso-deep"
          }`}
        >
          {product.isCutout ? (
            <>
              {/* Dynamic Fragrance Aura Behind Cutout Bottle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-48 w-48 rounded-full blur-3xl transition-transform duration-700 group-hover:scale-110"
                style={{
                  background: `radial-gradient(circle, ${
                    product.auraColor || "rgba(218,164,84,0.38)"
                  } 0%, transparent 72%)`,
                }}
              />
              {/* Grounded Pedestal Shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 h-6 w-[62%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(8,4,2,0.85)_0%,transparent_75%)] blur-[5px]"
              />
              <div className="relative h-full w-full">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-contain object-bottom transition-transform duration-700 ease-out group-hover:scale-105 drop-shadow-[0_14px_24px_rgba(0,0,0,0.55)]"
                />
              </div>
            </>
          ) : (
            <>
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-deep/85 via-transparent to-espresso-deep/20" />
            </>
          )}

          {/* Liquid Glass Top & Price Badges */}
          <div className="absolute top-3.5 left-3.5 z-10 liquid-glass-pill rounded-full px-3 py-1 text-[9px] uppercase tracking-[0.24em] text-gold-light">
            {product.tag}
          </div>
          <div className="absolute bottom-3.5 right-3.5 z-10 liquid-glass-pill rounded-full px-3.5 py-1 text-[11px] tracking-[0.08em] text-cream font-medium">
            {formatLkr(product.priceLkr)}
          </div>
        </div>

        {/* Product Details */}
        <div className="p-6">
          <p className="text-[10px] uppercase tracking-[0.24em] text-gold-light/90">
            {product.edition} &middot; {product.sku}
          </p>
          <h3 className="mt-2 font-serif text-2xl font-normal text-cream leading-snug">
            {product.name}
          </h3>
          <p className="mt-0.5 text-xs text-sand/75">{product.subtitle}</p>
          <p className="mt-3.5 text-xs leading-relaxed text-sand/80 font-light">
            {product.description}
          </p>

          <ul className="mt-4 space-y-1.5 border-t border-white/12 pt-4">
            {product.highlights.map((h) => (
              <li
                key={h}
                className="flex items-center gap-2 text-[11px] text-cream/85 font-light"
              >
                <Check className="h-3 w-3 text-gold-light shrink-0" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Controls & Add to Bag */}
      <div className="px-6 pb-6 pt-1 space-y-3">
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/15 bg-espresso-deep/55 px-3.5 py-2">
          <label className="flex items-center gap-2 text-[11px] text-sand/85 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={giftWrap}
              onChange={(e) => setGiftWrap(e.target.checked)}
              className="accent-gold h-3.5 w-3.5 rounded"
            />
            <Gift className="h-3.5 w-3.5 text-gold-light" />
            <span>Free Gift Wrap</span>
          </label>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label={`Decrease quantity for ${product.name}`}
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="flex h-6 w-6 items-center justify-center rounded-full border border-white/20 text-sand hover:border-gold-light hover:text-cream transition-colors cursor-pointer"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-6 text-center text-xs font-medium text-cream">
              {qty}
            </span>
            <button
              type="button"
              aria-label={`Increase quantity for ${product.name}`}
              onClick={() => setQty((q) => Math.min(10, q + 1))}
              className="flex h-6 w-6 items-center justify-center rounded-full border border-white/20 text-sand hover:border-gold-light hover:text-cream transition-colors cursor-pointer"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2">
          <button
            type="button"
            onClick={handleAdd}
            className="liquid-gold-cta w-full rounded-full py-3 text-[11px] uppercase tracking-[0.18em] text-espresso-deep font-semibold cursor-pointer"
          >
            <span className="inline-flex items-center justify-center gap-2">
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Added to Bag
                </>
              ) : (
                <>
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Add to Bag &middot; {formatLkr(product.priceLkr * qty)}
                </>
              )}
            </span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/18 bg-white/[0.06] py-2.5 text-[10px] uppercase tracking-[0.16em] text-cream/90 hover:border-gold-light/65 hover:text-gold-light transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5 text-gold-light" />
              WhatsApp Buy
            </a>
            <button
              type="button"
              onClick={() => {
                addProduct(product, qty, giftWrap);
                setCartOpen(true);
              }}
              className="inline-flex items-center justify-center rounded-full border border-white/18 bg-white/[0.06] py-2.5 text-[10px] uppercase tracking-[0.16em] text-cream/90 hover:border-gold-light/65 hover:text-gold-light transition-colors cursor-pointer"
            >
              Bag &amp; Checkout
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

interface BoutiqueStoreSectionProps {
  standalone?: boolean;
  previewOnly?: boolean;
}

export function BoutiqueStoreSection({
  standalone = false,
  previewOnly = false,
}: BoutiqueStoreSectionProps) {
  const { itemCount, subtotalLkr, setCartOpen } = useStore();
  const [filter, setFilter] = useState<StoreFilter>("all");

  const products = previewOnly
    ? demoStoreProducts.slice(0, 4)
    : filter === "all"
      ? demoStoreProducts
      : demoStoreProducts.filter((p) => p.category === filter);

  return (
    <section
      id="boutique"
      className={`relative bg-espresso-deep text-cream overflow-hidden ${
        standalone
          ? "pt-32 sm:pt-36 pb-24 sm:pb-32 min-h-screen"
          : "py-24 sm:py-32 border-t border-gold/15"
      }`}
    >
      {/* Liquid Ambient Orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-[10%] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(184,132,62,0.22)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute bottom-0 right-[8%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(155,79,46,0.22)_0%,transparent_70%)] blur-3xl" />
        <div className="editorial-grain absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.28em] text-gold-light">
              <Sparkles className="h-3.5 w-3.5 text-gold-light" />
              <span>
                {standalone
                  ? "CEYLORA Boutique Store · WhatsApp Concierge"
                  : "Signature Boutique · Four Editions"}
              </span>
            </div>

            {standalone ? (
              <h1 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-cream leading-[1.06]">
                The CEYLORA Boutique Store.
              </h1>
            ) : (
              <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-cream leading-[1.06]">
                The CEYLORA Collection.
              </h2>
            )}

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-sand/80 font-light">
              Discover all four signature 30ml Eau de Parfum editions—Ceylon
              Cinnamon, Golden Vanilla, Sunlit Citrus, and Resinous Woody—along
              with luxury gift coffrets. Add items to your Liquid Glass bag or
              confirm instantly via WhatsApp on{" "}
              <a
                href={buildWhatsAppLink(
                  "Hello CEYLORA! I would like to enquire about your fragrances."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-light underline underline-offset-4 hover:text-cream"
              >
                {siteConfig.contact.whatsappDisplay}
              </a>
              .
            </p>
          </div>

          {/* Right Controls: Live Bag Bar + Gift Card Shortcut */}
          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            {standalone && (
              <Link
                href="/gift-card"
                className="liquid-glass-surface inline-flex items-center gap-2.5 rounded-2xl px-5 py-3.5 text-xs uppercase tracking-[0.18em] text-cream hover:border-gold-light/65 hover:text-gold-light transition-all"
              >
                <Gift className="h-4 w-4 text-gold-light" />
                <span>Custom Gift Card</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="liquid-glass-pill group inline-flex items-center gap-4 rounded-2xl px-5 py-3 text-left transition-all duration-300 hover:border-gold-light/70 cursor-pointer"
            >
              <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-gold-light/45 bg-gold/15 text-gold-light">
                <ShoppingBag className="h-4 w-4" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold-light px-1 text-[10px] font-semibold text-espresso-deep">
                    {itemCount}
                  </span>
                )}
              </span>
              <div>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-gold-light">
                  Boutique Bag
                </span>
                <span className="block text-sm text-cream font-light">
                  {itemCount === 0
                    ? "Empty — Select an Edition"
                    : `${itemCount} item${itemCount > 1 ? "s" : ""} · ${formatLkr(
                        subtotalLkr
                      )}`}
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs (Full Store Page) */}
        {!previewOnly && (
          <div className="mt-10 flex flex-wrap items-center gap-2.5">
            {(
              [
                { id: "all", label: `All Editions (${demoStoreProducts.length})` },
                {
                  id: "fragrance",
                  label: "30ml Signature Perfumes (4)",
                },
                {
                  id: "gift-set",
                  label: "Luxury Gift & Travel Sets (3)",
                },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-full px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] transition-all duration-300 cursor-pointer ${
                    active
                      ? "liquid-gold-cta text-espresso-deep font-semibold"
                      : "liquid-glass-surface text-cream/85 hover:border-gold-light/60 hover:text-gold-light"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Product Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Home Preview CTA to Dedicated Store Page */}
        {previewOnly && (
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/store"
              className="liquid-gold-cta inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-xs uppercase tracking-[0.2em] text-espresso-deep font-semibold"
            >
              <span>Visit Full Boutique Store</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/gift-card"
              className="liquid-glass-surface inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-xs uppercase tracking-[0.2em] text-cream hover:border-gold-light/70 hover:text-gold-light transition-all"
            >
              <Gift className="h-4 w-4 text-gold-light" />
              <span>Design a Gift Card</span>
            </Link>
          </div>
        )}

        <p className="mt-10 text-center text-[11px] tracking-[0.14em] text-sand/55">
          Orders are confirmed personally via WhatsApp concierge (
          {siteConfig.contact.whatsappDisplay}) with complimentary luxury gift
          wrapping across Sri Lanka.
        </p>
      </div>
    </section>
  );
}
