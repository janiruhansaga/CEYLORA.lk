"use client";

import { useState, FormEvent } from "react";
import {
  Check,
  Gift,
  MessageCircle,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import {
  formatLkr,
  giftCardAmounts,
  giftCardOccasions,
  giftCardThemes,
  type GiftCardThemeId,
} from "@/data/store";
import { buildWhatsAppLink, useStore } from "@/context/StoreContext";

export function GiftCardBuilderSection() {
  const { addGiftCard, setCartOpen } = useStore();

  const [amountLkr, setAmountLkr] = useState<number>(15000);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [themeId, setThemeId] = useState<GiftCardThemeId>("espresso-gold");
  const [occasion, setOccasion] = useState<string>(giftCardOccasions[0]);
  const [recipientName, setRecipientName] = useState<string>("");
  const [senderName, setSenderName] = useState<string>("");
  const [deliveryFormat, setDeliveryFormat] = useState<
    "Digital WhatsApp Card" | "Printed Cotton Keepsake"
  >("Digital WhatsApp Card");
  const [message, setMessage] = useState<string>(
    "Wishing you the golden warmth and timeless grace of Ceylon."
  );
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  const selectedTheme =
    giftCardThemes.find((t) => t.id === themeId) ?? giftCardThemes[0];

  const effectiveAmount =
    customAmount.trim() !== "" ? Number(customAmount) : amountLkr;

  const validateGiftCard = (): boolean => {
    if (!Number.isFinite(effectiveAmount) || effectiveAmount < 5000) {
      setError("Please select or enter a gift card value of at least LKR 5,000.");
      return false;
    }
    if (recipientName.trim().length < 2) {
      setError("Please enter the recipient's name for the gift card.");
      return false;
    }
    if (senderName.trim().length < 2) {
      setError("Please enter your name (From) for the gift card.");
      return false;
    }
    setError(null);
    return true;
  };

  const handleAddToBag = (e: FormEvent) => {
    e.preventDefault();
    if (!validateGiftCard()) return;

    addGiftCard(Math.round(effectiveAmount), {
      recipientName: recipientName.trim(),
      senderName: senderName.trim(),
      occasion,
      themeName: selectedTheme.name,
      deliveryFormat,
      message: message.trim(),
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
    setCartOpen(true);
  };

  const handleDirectWhatsApp = () => {
    if (!validateGiftCard()) return;
    const text = [
      `*CEYLORA — Bespoke Demo Gift Card Order*`,
      `Value: *${formatLkr(Math.round(effectiveAmount))}*`,
      `Design Theme: ${selectedTheme.name}`,
      `Format: ${deliveryFormat}`,
      `Occasion: ${occasion}`,
      `To: *${recipientName.trim()}*`,
      `From: *${senderName.trim()}*`,
      message.trim() ? `Personal Note: "${message.trim()}"` : "",
      ``,
      `Hello CEYLORA, please prepare this custom Gift Card for me.`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="gift-card"
      className="relative bg-cream text-espresso py-24 sm:py-32 overflow-hidden border-t border-espresso/10"
    >
      {/* Soft Warm Golden Radial Orbs Behind Glass */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-12 right-[10%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(184,154,98,0.24)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute bottom-10 left-[8%] h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(155,79,46,0.15)_0%,transparent_70%)] blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <div className="max-w-3xl">
          <div className="liquid-glass-light inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-cinnamon font-medium">
            <Gift className="h-3.5 w-3.5 text-cinnamon" />
            <span>Demo Gift Card Atelier</span>
          </div>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-espresso leading-[1.08]">
            Craft a Bespoke CEYLORA Gift Card.
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-espresso/75 font-light">
            Personalize a digital WhatsApp gift card or tactile cotton-paper
            keepsake card with your chosen finish, value, and handwritten-style
            note&mdash;previewed live before adding to your bag.
          </p>
        </div>

        {/* Split: Live Interactive Luxury Card Preview + Glass Customizer */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Live Luxury Gift Card Preview */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="liquid-glass-light rounded-3xl p-5 sm:p-8">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-cinnamon mb-4">
                <span>Live Card Preview</span>
                <span>{deliveryFormat}</span>
              </div>

              {/* Sculpted Luxury Foil Card */}
              <div
                className={`relative aspect-[1.58/1] w-full overflow-hidden rounded-2xl border p-6 sm:p-8 flex flex-col justify-between shadow-[0_28px_70px_rgba(36,23,17,0.28)] transition-all duration-500 ${selectedTheme.surfaceClass} ${selectedTheme.borderClass} ${selectedTheme.textClass}`}
              >
                {/* Specular Liquid Glass Sheen Across Card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/10 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-xl border border-current opacity-20"
                />

                {/* Top Row: Brand & Value */}
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-xl sm:text-2xl tracking-[0.28em]">
                      CEYLORA
                    </p>
                    <p
                      className={`mt-0.5 text-[9px] uppercase tracking-[0.32em] ${selectedTheme.accentClass}`}
                    >
                      The Soul of Ceylon
                    </p>
                  </div>
                  <div className="text-right">
                    <p
                      className={`text-[9px] uppercase tracking-[0.24em] ${selectedTheme.accentClass}`}
                    >
                      Gift Privilege
                    </p>
                    <p className="mt-0.5 font-serif text-xl sm:text-2xl font-normal">
                      {Number.isFinite(effectiveAmount) && effectiveAmount >= 5000
                        ? formatLkr(Math.round(effectiveAmount))
                        : "LKR —"}
                    </p>
                  </div>
                </div>

                {/* Middle: Occasion & Personal Message */}
                <div className="relative z-10 my-auto py-3">
                  <p
                    className={`text-[10px] uppercase tracking-[0.28em] ${selectedTheme.accentClass}`}
                  >
                    {occasion}
                  </p>
                  <p className="mt-1.5 font-serif italic text-base sm:text-xl leading-snug line-clamp-2 opacity-95">
                    &ldquo;
                    {message.trim() ||
                      "Take a little piece of Ceylon with you..."}
                    &rdquo;
                  </p>
                </div>

                {/* Bottom Row: Recipient & Sender */}
                <div className="relative z-10 flex items-end justify-between gap-4 border-t border-current/15 pt-3 text-xs">
                  <div>
                    <span
                      className={`block text-[9px] uppercase tracking-[0.22em] opacity-75 ${selectedTheme.accentClass}`}
                    >
                      Presented To
                    </span>
                    <span className="font-serif text-base sm:text-lg">
                      {recipientName.trim() || "Your Recipient"}
                    </span>
                  </div>
                  <div className="text-right">
                    <span
                      className={`block text-[9px] uppercase tracking-[0.22em] opacity-75 ${selectedTheme.accentClass}`}
                    >
                      With Warmth From
                    </span>
                    <span className="font-serif text-base sm:text-lg">
                      {senderName.trim() || "Your Name"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Style Summary */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-espresso/70">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-cinnamon" />
                  {selectedTheme.tagline}
                </span>
                <span className="uppercase tracking-[0.2em] text-[10px] text-cinnamon">
                  Redeemable on CEYLORA Demo Boutique
                </span>
              </div>
            </div>
          </div>

          {/* Right: Liquid Glass Customization Form */}
          <form
            onSubmit={handleAddToBag}
            className="lg:col-span-6 liquid-glass-light rounded-3xl p-6 sm:p-9 space-y-6"
          >
            {/* 1. Card Value */}
            <div>
              <label className="block text-[11px] uppercase tracking-[0.24em] text-cinnamon font-medium mb-3">
                01 &middot; Select Gift Value (LKR)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {giftCardAmounts.map((amt) => {
                  const active = customAmount.trim() === "" && amountLkr === amt;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setAmountLkr(amt);
                        setCustomAmount("");
                      }}
                      className={`rounded-xl border py-3 text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? "border-espresso bg-espresso text-cream shadow-md"
                          : "border-espresso/15 bg-cream/70 text-espresso hover:border-cinnamon/60"
                      }`}
                    >
                      {formatLkr(amt)}
                    </button>
                  );
                })}
              </div>
              <div className="mt-3">
                <input
                  type="number"
                  min={5000}
                  step={500}
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  placeholder="Or enter custom LKR amount (min. 5,000)"
                  className="w-full rounded-xl border border-espresso/15 bg-white/70 px-4 py-2.5 text-sm text-espresso placeholder:text-espresso/40 focus:border-cinnamon focus:outline-none"
                />
              </div>
            </div>

            {/* 2. Card Aesthetic Theme */}
            <div>
              <label className="block text-[11px] uppercase tracking-[0.24em] text-cinnamon font-medium mb-3">
                02 &middot; Choose Card Finish
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {giftCardThemes.map((t) => {
                  const active = themeId === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setThemeId(t.id)}
                      className={`rounded-xl border px-3.5 py-3 text-left transition-all cursor-pointer ${
                        active
                          ? "border-espresso bg-espresso text-cream shadow-md"
                          : "border-espresso/15 bg-cream/70 text-espresso hover:border-cinnamon/60"
                      }`}
                    >
                      <span className="block text-xs font-medium">{t.name}</span>
                      <span
                        className={`mt-0.5 block text-[10px] ${
                          active ? "text-sand/85" : "text-espresso/60"
                        }`}
                      >
                        {t.id === "espresso-gold"
                          ? "Gold Foil"
                          : t.id === "ceylon-cream"
                          ? "Cotton Cream"
                          : "Silk Terracotta"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Occasion & Delivery Format */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="gc-occasion"
                  className="block text-[11px] uppercase tracking-[0.24em] text-cinnamon font-medium mb-2"
                >
                  03 &middot; Occasion
                </label>
                <select
                  id="gc-occasion"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full rounded-xl border border-espresso/15 bg-white/75 px-3.5 py-3 text-sm text-espresso focus:border-cinnamon focus:outline-none"
                >
                  {giftCardOccasions.map((occ) => (
                    <option key={occ} value={occ}>
                      {occ}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="gc-format"
                  className="block text-[11px] uppercase tracking-[0.24em] text-cinnamon font-medium mb-2"
                >
                  04 &middot; Delivery Style
                </label>
                <select
                  id="gc-format"
                  value={deliveryFormat}
                  onChange={(e) =>
                    setDeliveryFormat(
                      e.target.value as
                        | "Digital WhatsApp Card"
                        | "Printed Cotton Keepsake"
                    )
                  }
                  className="w-full rounded-xl border border-espresso/15 bg-white/75 px-3.5 py-3 text-sm text-espresso focus:border-cinnamon focus:outline-none"
                >
                  <option value="Digital WhatsApp Card">
                    Digital WhatsApp Card
                  </option>
                  <option value="Printed Cotton Keepsake">
                    Printed Cotton Keepsake
                  </option>
                </select>
              </div>
            </div>

            {/* 4. Recipient & Sender */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="gc-recipient"
                  className="block text-[11px] uppercase tracking-[0.24em] text-cinnamon font-medium mb-2"
                >
                  Recipient Name *
                </label>
                <input
                  id="gc-recipient"
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="e.g. Nethmi Silva"
                  className="w-full rounded-xl border border-espresso/15 bg-white/75 px-4 py-3 text-sm text-espresso placeholder:text-espresso/40 focus:border-cinnamon focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="gc-sender"
                  className="block text-[11px] uppercase tracking-[0.24em] text-cinnamon font-medium mb-2"
                >
                  From (Your Name) *
                </label>
                <input
                  id="gc-sender"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g. Kavindu"
                  className="w-full rounded-xl border border-espresso/15 bg-white/75 px-4 py-3 text-sm text-espresso placeholder:text-espresso/40 focus:border-cinnamon focus:outline-none"
                />
              </div>
            </div>

            {/* 5. Personal Message */}
            <div>
              <label
                htmlFor="gc-message"
                className="block text-[11px] uppercase tracking-[0.24em] text-cinnamon font-medium mb-2"
              >
                Personal Note (Optional)
              </label>
              <textarea
                id="gc-message"
                rows={3}
                maxLength={180}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a warm personal message..."
                className="w-full rounded-xl border border-espresso/15 bg-white/75 px-4 py-3 text-sm text-espresso placeholder:text-espresso/40 focus:border-cinnamon focus:outline-none resize-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-terracotta">
                {error}
              </p>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-espresso px-6 py-4 text-xs uppercase tracking-[0.22em] text-cream hover:bg-cinnamon transition-colors font-medium cursor-pointer"
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4 text-gold-light" />
                    Added to Boutique Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4 text-gold-light" />
                    Add Gift Card to Bag
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDirectWhatsApp}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-espresso/30 bg-white/60 px-6 py-4 text-xs uppercase tracking-[0.2em] text-espresso hover:border-cinnamon hover:text-cinnamon transition-colors font-medium cursor-pointer"
              >
                <MessageCircle className="h-4 w-4 text-cinnamon" />
                Order via WhatsApp
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
