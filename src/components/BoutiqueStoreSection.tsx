"use client";

import { useState } from "react";
import Image from "next/image";
import {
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
      `*CEYLORA — Demo Boutique Instant Order*`,
      `Product: *${product.name}* (${product.edition})`,
      `SKU: ${product.sku}`,
      `Quantity: ${qty}`,
      `Complimentary Gift Wrap: ${giftWrap ? "Yes" : "No"}`,
      `Estimated Total: *${formatLkr(product.priceLkr * qty)}*`,
      ``,
      `Hello CEYLORA, I would like to place a demo order for the above item.`,
    ].join("\n")
  );

  return (
    <article className="liquid-glass group flex flex-col justify-between overflow-hidden rounded-2xl transition-all duration-500 hover:border-gold/55 hover:-translate-y-1">
      <div>
        {/* Product Photography */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-espresso-deep">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso-deep/80 via-transparent to-espresso-deep/20" />

          {/* Liquid Glass Top Badge */}
          <div className="absolute top-3.5 left-3.5 liquid-glass-pill rounded-full px-3 py-1 text-[9px] uppercase tracking-[0.24em] text-gold-light">
            {product.tag}
          </div>
          <div className="absolute bottom-3.5 right-3.5 liquid-glass-pill rounded-full px-3 py-1 text-[10px] tracking-[0.12em] text-cream font-medium">
            {formatLkr(product.priceLkr)}
          </div>
        </div>

        {/* Product Details */}
        <div className="p-6">
          <p className="text-[10px] uppercase tracking-[0.26em] text-gold-light/90">
            {product.edition} &middot; {product.sku}
          </p>
          <h3 className="mt-2 font-serif text-2xl font-normal text-cream leading-snug">
            {product.name}
          </h3>
          <p className="mt-0.5 text-xs text-sand/75">{product.subtitle}</p>
          <p className="mt-3.5 text-xs leading-relaxed text-sand/80 font-light">
            {product.description}
          </p>

          <ul className="mt-4 space-y-1.5 border-t border-gold/15 pt-4">
            {product.highlights.map((h) => (
              <li
                key={h}
                className="flex items-center gap-2 text-[11px] text-cream/80 font-light"
              >
                <Check className="h-3 w-3 text-gold shrink-0" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Controls & Add to Bag */}
      <div className="px-6 pb-6 pt-1 space-y-3.5">
        <div className="flex items-center justify-between gap-2 rounded-xl border border-gold/15 bg-espresso-deep/55 px-3 py-2">
          <label className="flex items-center gap-2 text-[11px] text-sand/85 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={giftWrap}
              onChange={(e) => setGiftWrap(e.target.checked)}
              className="accent-gold h-3.5 w-3.5 rounded"
            />
            <Gift className="h-3.5 w-3.5 text-gold" />
            <span>Free Gift Wrap</span>
          </label>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label={`Decrease quantity for ${product.name}`}
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="flex h-6 w-6 items-center justify-center rounded-md border border-gold/25 text-sand hover:border-gold hover:text-cream transition-colors cursor-pointer"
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
              className="flex h-6 w-6 items-center justify-center rounded-md border border-gold/25 text-sand hover:border-gold hover:text-cream transition-colors cursor-pointer"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2">
          <button
            type="button"
            onClick={handleAdd}
            className="btn-luxury-primary w-full rounded-xl border border-gold bg-gold/20 py-3 text-[11px] uppercase tracking-[0.22em] text-cream hover:text-espresso-deep font-medium cursor-pointer"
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
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-cream/15 bg-espresso-deep/50 py-2.5 text-[10px] uppercase tracking-[0.18em] text-sand/90 hover:border-gold/60 hover:text-gold-light transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5 text-gold" />
              WhatsApp Buy
            </a>
            <button
              type="button"
              onClick={() => {
                addProduct(product, qty, giftWrap);
                setCartOpen(true);
              }}
              className="inline-flex items-center justify-center rounded-xl border border-cream/15 bg-espresso-deep/50 py-2.5 text-[10px] uppercase tracking-[0.18em] text-sand/90 hover:border-gold/60 hover:text-gold-light transition-colors cursor-pointer"
            >
              Bag &amp; Checkout
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function BoutiqueStoreSection() {
  const { itemCount, subtotalLkr, setCartOpen } = useStore();

  return (
    <section
      id="boutique"
      className="relative bg-espresso-deep text-cream py-24 sm:py-32 overflow-hidden border-t border-gold/15"
    >
      {/* Liquid Ambient Orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-[12%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(155,79,46,0.24)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute bottom-0 right-[8%] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(184,154,98,0.16)_0%,transparent_70%)] blur-3xl" />
        <div className="editorial-grain absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-gold-light">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>Interactive Demo Boutique &middot; WhatsApp Ordering</span>
            </div>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-cream leading-[1.08]">
              The CEYLORA Collection.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-sand/78 font-light">
              Explore our curated demo boutique editions below. Add fragrances
              or bespoke gift cards to your liquid-glass bag and confirm your
              demo order directly via WhatsApp on{" "}
              <a
                href={buildWhatsAppLink("Hello CEYLORA! I would like to enquire about your fragrances.")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-light underline underline-offset-4 hover:text-cream"
              >
                {siteConfig.contact.whatsappDisplay}
              </a>
              .
            </p>
          </div>

          {/* Liquid Glass Live Bag Bar */}
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="liquid-glass-pill group self-start lg:self-end inline-flex items-center gap-4 rounded-2xl px-5 py-3.5 text-left transition-all duration-300 hover:border-gold/60 cursor-pointer"
          >
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-gold/15 text-gold-light">
              <ShoppingBag className="h-4 w-4" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold text-espresso-deep">
                  {itemCount}
                </span>
              )}
            </span>
            <div>
              <span className="block text-[10px] uppercase tracking-[0.24em] text-gold-light">
                Demo Boutique Bag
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

        {/* Four Boutique Product Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {demoStoreProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <p className="mt-8 text-center text-[11px] tracking-[0.14em] text-sand/55">
          Demo Store Notice: Prices shown in LKR are illustrative boutique demo
          figures. Orders are confirmed personally via WhatsApp (
          {siteConfig.contact.whatsappDisplay}) with no online card charge.
        </p>
      </div>
    </section>
  );
}
