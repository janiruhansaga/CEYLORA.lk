"use client";

import { useState, FormEvent, type MouseEvent } from "react";
import Image from "next/image";
import {
  Check,
  Download,
  Gift,
  MessageCircle,
  RotateCw,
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
import { siteConfig } from "@/config/site";

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 3);
}

export function GiftCardStudio({
  surface = "light",
}: {
  surface?: "light" | "dark";
}) {
  const { addGiftCard, setCartOpen } = useStore();

  const [amountLkr, setAmountLkr] = useState<number>(15000);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [themeId, setThemeId] = useState<GiftCardThemeId>("noir-espresso");
  const [occasion, setOccasion] = useState<string>(giftCardOccasions[0]);
  const [recipientName, setRecipientName] = useState<string>("");
  const [senderName, setSenderName] = useState<string>("");
  const [deliveryFormat, setDeliveryFormat] = useState<
    "Digital WhatsApp Card" | "Printed Cotton Keepsake"
  >("Digital WhatsApp Card");
  const [message, setMessage] = useState<string>(
    "Wishing you the golden warmth and timeless grace of Ceylon."
  );
  const [cardSide, setCardSide] = useState<"front" | "back">("front");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const selectedTheme =
    giftCardThemes.find((t) => t.id === themeId) ?? giftCardThemes[0];

  const effectiveAmount =
    customAmount.trim() !== "" ? Number(customAmount) : amountLkr;
  const formattedValue =
    Number.isFinite(effectiveAmount) && effectiveAmount >= 5000
      ? formatLkr(Math.round(effectiveAmount))
      : "LKR 15,000";

  const previewSerial = `CEY-GC-${selectedTheme.id
    .slice(0, 3)
    .toUpperCase()}-${String(
    Math.max(5000, Number.isFinite(effectiveAmount) ? Math.round(effectiveAmount) : 15000)
  ).slice(0, 3)}`;

  const handleCardMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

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

    addGiftCard(
      Math.round(effectiveAmount),
      {
        recipientName: recipientName.trim(),
        senderName: senderName.trim(),
        occasion,
        themeName: selectedTheme.name,
        deliveryFormat,
        message: message.trim(),
      },
      selectedTheme.artwork
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
    setCartOpen(true);
  };

  const handleDirectWhatsApp = () => {
    if (!validateGiftCard()) return;
    const text = [
      `*CEYLORA — Bespoke Luxury Gift Card Order*`,
      `Edition: *${selectedTheme.name}*`,
      `Value: *${formatLkr(Math.round(effectiveAmount))}*`,
      `Delivery Format: ${deliveryFormat}`,
      `Occasion: ${occasion}`,
      `Presented To: *${recipientName.trim()}*`,
      `With Warmth From: *${senderName.trim()}*`,
      message.trim() ? `Personal Message: "${message.trim()}"` : "",
      `Preview Ref: ${previewSerial}`,
      ``,
      `Hello CEYLORA, I would like to order this personalized Gift Card.`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppLink(text), "_blank", "noopener,noreferrer");
  };

  const handleDownloadPng = async () => {
    setDownloading(true);
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1600;
      canvas.height = 1000;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const bgImg = new window.Image();
      bgImg.crossOrigin = "anonymous";
      await new Promise<void>((resolve, reject) => {
        bgImg.onload = () => resolve();
        bgImg.onerror = () => reject(new Error("Image load failed"));
        bgImg.src = selectedTheme.artwork;
      });

      ctx.drawImage(bgImg, 0, 0, 1600, 1000);

      // Typography overlay on the clean left 58% of the 1600x1000 card
      const leftX = 104;
      ctx.textBaseline = "top";

      // Brand Wordmark
      ctx.fillStyle = selectedTheme.canvasTextColor;
      ctx.font = '500 54px Georgia, "Times New Roman", serif';
      ctx.fillText("C E Y L O R A", leftX, 96);

      ctx.fillStyle = selectedTheme.canvasAccentColor;
      ctx.font = '500 18px "Segoe UI", sans-serif';
      ctx.fillText("T H E   S O U L   O F   C E Y L O N", leftX, 166);

      // Value Pill
      ctx.fillStyle = selectedTheme.canvasAccentColor;
      ctx.font = '600 17px "Segoe UI", sans-serif';
      ctx.fillText("GIFT PRIVILEGE", leftX, 245);

      ctx.fillStyle = selectedTheme.canvasTextColor;
      ctx.font = '400 58px Georgia, "Times New Roman", serif';
      ctx.fillText(formattedValue, leftX, 276);

      // Occasion & Message
      ctx.fillStyle = selectedTheme.canvasAccentColor;
      ctx.font = '600 18px "Segoe UI", sans-serif';
      ctx.fillText(occasion.toUpperCase(), leftX, 412);

      ctx.fillStyle = selectedTheme.canvasTextColor;
      ctx.font = 'italic 36px Georgia, "Times New Roman", serif';
      const noteText = `"${
        message.trim() || "Take a little piece of Ceylon with you..."
      }"`;
      const lines = wrapCanvasText(ctx, noteText, 760);
      lines.forEach((line, i) => {
        ctx.fillText(line, leftX, 456 + i * 48);
      });

      // Hairline Divider
      ctx.strokeStyle = selectedTheme.canvasAccentColor;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(leftX, 710);
      ctx.lineTo(820, 710);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Presented To & From
      ctx.fillStyle = selectedTheme.canvasAccentColor;
      ctx.font = '600 16px "Segoe UI", sans-serif';
      ctx.fillText("PRESENTED TO", leftX, 742);
      ctx.fillText("WITH WARMTH FROM", leftX + 380, 742);

      ctx.fillStyle = selectedTheme.canvasTextColor;
      ctx.font = '400 34px Georgia, "Times New Roman", serif';
      ctx.fillText(recipientName.trim() || "Someone Special", leftX, 774);
      ctx.fillText(senderName.trim() || "CEYLORA Guest", leftX + 380, 774);

      // Serial footer
      ctx.fillStyle = selectedTheme.canvasMutedColor;
      ctx.font = '500 15px "Segoe UI", sans-serif';
      ctx.fillText(
        `${deliveryFormat.toUpperCase()}  ·  REF ${previewSerial}  ·  WHATSAPP ${siteConfig.contact.whatsappDisplay}`,
        leftX,
        878
      );

      const url = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      const safeName = (recipientName.trim() || "Ceylon")
        .replace(/[^a-zA-Z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      link.download = `CEYLORA-Gift-Card-${safeName || "Ceylon"}.png`;
      link.href = url;
      link.click();
    } catch {
      setError("Could not export preview image. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  const isDarkSurface = surface === "dark";
  const panelClass = isDarkSurface ? "liquid-glass" : "liquid-glass-light";
  const labelClass = isDarkSurface ? "text-gold-light" : "text-cinnamon";
  const inputClass = isDarkSurface
    ? "border-white/18 bg-espresso-deep/75 text-cream placeholder:text-sand/40 focus:border-gold"
    : "border-espresso/15 bg-white/80 text-espresso placeholder:text-espresso/40 focus:border-cinnamon";

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
      {/* LEFT (6 cols): Interactive 3D Photographic Luxury Gift Card Preview */}
      <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-5">
        <div className={`${panelClass} rounded-3xl p-5 sm:p-7`}>
          {/* Preview Header Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span
              className={`text-[10px] uppercase tracking-[0.26em] font-medium ${labelClass}`}
            >
              Live Luxury Card Preview &middot;{" "}
              {cardSide === "front" ? "Front" : "Reverse"}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setCardSide((s) => (s === "front" ? "back" : "front"))
                }
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                  isDarkSurface
                    ? "border-white/20 bg-white/10 text-cream hover:border-gold"
                    : "border-espresso/15 bg-white/75 text-espresso hover:border-cinnamon"
                }`}
              >
                <RotateCw className="h-3 w-3" />
                Flip Card
              </button>
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={downloading}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.18em] transition-colors cursor-pointer disabled:opacity-60 ${
                  isDarkSurface
                    ? "border-gold/50 bg-gold/15 text-gold-light hover:bg-gold hover:text-espresso-deep"
                    : "border-cinnamon/40 bg-cinnamon/10 text-cinnamon hover:bg-espresso hover:text-cream"
                }`}
              >
                <Download className="h-3 w-3" />
                {downloading ? "Saving..." : "Save PNG"}
              </button>
            </div>
          </div>

          {/* 3D Tilt Luxury Photographic Card Stage */}
          <div
            onMouseMove={handleCardMove}
            onMouseLeave={resetTilt}
            style={{
              perspective: "1200px",
            }}
            className="w-full"
          >
            <div
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: "transform 180ms ease-out",
              }}
              className={`relative min-h-[240px] sm:min-h-0 sm:aspect-[1.6/1] w-full overflow-hidden rounded-2xl border shadow-[0_32px_75px_rgba(22,15,10,0.38)] ${selectedTheme.borderClass} ${selectedTheme.textClass}`}
            >
              {/* Photographic Edition Artwork Background */}
              <Image
                src={selectedTheme.artwork}
                alt={`${selectedTheme.name} CEYLORA luxury gift card artwork`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={`object-cover object-center transition-all duration-500 ${
                  cardSide === "back" ? "scale-105 blur-[2px] brightness-75" : ""
                }`}
              />

              {/* Subtle Interactive Foil Specular Highlight Following Pointer */}
              <div
                aria-hidden="true"
                style={{
                  background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,250,238,0.22) 0%, transparent 55%)`,
                }}
                className="pointer-events-none absolute inset-0 z-10"
              />

              {/* FRONT SIDE OF GIFT CARD */}
              {cardSide === "front" ? (
                <div className="relative z-20 flex h-full min-h-[240px] sm:min-h-0 flex-col justify-between p-4 sm:p-8">
                  {/* Top Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display text-base sm:text-2xl tracking-[0.24em] drop-shadow-sm">
                        CEYLORA
                      </p>
                      <p
                        className={`mt-0.5 text-[7px] sm:text-[9px] uppercase tracking-[0.26em] ${selectedTheme.accentClass}`}
                      >
                        The Soul of Ceylon
                      </p>
                    </div>
                    <div
                      className={`shrink-0 rounded-full px-2.5 sm:px-3 py-0.5 sm:py-1 backdrop-blur-md border ${
                        selectedTheme.isLight
                          ? "bg-cream/80 border-cinnamon/25 text-espresso"
                          : "bg-espresso-deep/65 border-gold/40 text-cream"
                      }`}
                    >
                      <span className="font-serif text-xs sm:text-lg font-medium">
                        {formattedValue}
                      </span>
                    </div>
                  </div>

                  {/* Center Personalized Copy (Framed cleanly in left 64% so right bottle artwork shines!) */}
                  <div className="my-auto max-w-[65%] py-2">
                    <p
                      className={`text-[8px] sm:text-[10px] uppercase tracking-[0.22em] font-medium ${selectedTheme.accentClass}`}
                    >
                      {occasion}
                    </p>
                    <p className="mt-1 font-serif italic text-xs sm:text-lg md:text-xl leading-snug line-clamp-2 sm:line-clamp-3">
                      &ldquo;
                      {message.trim() ||
                        "Take a little piece of Ceylon with you..."}
                      &rdquo;
                    </p>
                  </div>

                  {/* Bottom Recipient / Sender Footer */}
                  <div className="max-w-[68%] flex items-end justify-between gap-3 border-t border-current/20 pt-2">
                    <div className="min-w-0">
                      <span
                        className={`block whitespace-nowrap text-[7px] sm:text-[8px] uppercase tracking-[0.18em] ${selectedTheme.accentClass}`}
                      >
                        Presented To
                      </span>
                      <span className="block truncate font-serif text-xs sm:text-base">
                        {recipientName.trim() || "Your Recipient"}
                      </span>
                    </div>
                    <div className="min-w-0 text-right">
                      <span
                        className={`block whitespace-nowrap text-[7px] sm:text-[8px] uppercase tracking-[0.18em] ${selectedTheme.accentClass}`}
                      >
                        From
                      </span>
                      <span className="block truncate font-serif text-xs sm:text-base">
                        {senderName.trim() || "Your Name"}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                /* REVERSE SIDE OF GIFT CARD (Wax Seal, Serial & Redemption Info) */
                <div
                  className={`relative z-20 flex h-full flex-col items-center justify-between p-6 sm:p-8 text-center ${
                    selectedTheme.isLight
                      ? "bg-cream/85 text-espresso"
                      : "bg-espresso-deep/82 text-cream"
                  }`}
                >
                  <p
                    className={`text-[9px] uppercase tracking-[0.32em] ${selectedTheme.accentClass}`}
                  >
                    CEYLORA Boutique Gift Certificate
                  </p>

                  {/* Gold Wax Seal Emblem */}
                  <div className="flex flex-col items-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-gradient-to-br from-gold-light via-gold to-[#8C6F3D] text-espresso-deep shadow-[0_8px_24px_rgba(0,0,0,0.4)]">
                      <span className="font-display text-2xl font-semibold">
                        C
                      </span>
                    </div>
                    <p className="mt-3 font-serif italic text-base sm:text-lg max-w-sm">
                      &ldquo;More than a perfume... A piece of Sri Lanka.&rdquo;
                    </p>
                    <p
                      className={`mt-2 font-mono text-[11px] tracking-[0.2em] ${selectedTheme.accentClass}`}
                    >
                      REF: {previewSerial} &middot; {formattedValue}
                    </p>
                  </div>

                  <p className={`text-[10px] tracking-[0.16em] ${selectedTheme.mutedClass}`}>
                    Redeemable on CEYLORA Signature Editions &middot; Concierge
                    WhatsApp: {siteConfig.contact.whatsappDisplay}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Photographic Artwork Edition Thumbnail Strip */}
          <div className="mt-5">
            <p
              className={`text-[10px] uppercase tracking-[0.24em] mb-2.5 ${labelClass}`}
            >
              Choose Photographic Edition
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {giftCardThemes.map((t) => {
                const active = t.id === themeId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setThemeId(t.id);
                      setCardSide("front");
                    }}
                    className={`group overflow-hidden rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? "border-gold ring-2 ring-gold/45 scale-[1.02]"
                        : isDarkSurface
                        ? "border-white/15 hover:border-white/40"
                        : "border-espresso/15 hover:border-cinnamon/50"
                    }`}
                  >
                    <div className="relative aspect-[1.6/1] w-full overflow-hidden">
                      <Image
                        src={t.artwork}
                        alt={t.name}
                        fill
                        sizes="180px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div
                      className={`px-2 py-1.5 ${
                        isDarkSurface
                          ? "bg-espresso-deep/85 text-cream"
                          : "bg-white/85 text-espresso"
                      }`}
                    >
                      <span className="block truncate text-[10px] font-medium">
                        {t.name}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3.5 text-xs ${
              isDarkSurface
                ? "border-white/12 text-sand/75"
                : "border-espresso/10 text-espresso/70"
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className={`h-3.5 w-3.5 ${labelClass}`} />
              {selectedTheme.tagline}
            </span>
          </div>
        </div>
      </div>

      {/* RIGHT (6 cols): Frosted Glass Personalization Form */}
      <form
        onSubmit={handleAddToBag}
        className={`lg:col-span-6 ${panelClass} rounded-3xl p-6 sm:p-9 space-y-6`}
      >
        {/* 01. Value */}
        <div>
          <label
            className={`block text-[11px] uppercase tracking-[0.24em] font-medium mb-3 ${labelClass}`}
          >
            01 &middot; Select Gift Privilege Value (LKR)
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
                      ? isDarkSurface
                        ? "border-gold bg-gold text-espresso-deep shadow-md"
                        : "border-espresso bg-espresso text-cream shadow-md"
                      : isDarkSurface
                      ? "border-white/15 bg-espresso-deep/65 text-cream hover:border-gold/60"
                      : "border-espresso/15 bg-cream/75 text-espresso hover:border-cinnamon/60"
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
              placeholder="Or enter custom LKR value (min. 5,000)"
              className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none ${inputClass}`}
            />
          </div>
        </div>

        {/* 02. Occasion & Delivery Format */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="gc-occasion"
              className={`block text-[11px] uppercase tracking-[0.24em] font-medium mb-2 ${labelClass}`}
            >
              02 &middot; Occasion
            </label>
            <select
              id="gc-occasion"
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className={`w-full rounded-xl border px-3.5 py-3 text-sm focus:outline-none ${inputClass}`}
            >
              {giftCardOccasions.map((occ) => (
                <option
                  key={occ}
                  value={occ}
                  className={isDarkSurface ? "bg-espresso-deep text-cream" : ""}
                >
                  {occ}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="gc-format"
              className={`block text-[11px] uppercase tracking-[0.24em] font-medium mb-2 ${labelClass}`}
            >
              03 &middot; Presentation Format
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
              className={`w-full rounded-xl border px-3.5 py-3 text-sm focus:outline-none ${inputClass}`}
            >
              <option
                value="Digital WhatsApp Card"
                className={isDarkSurface ? "bg-espresso-deep text-cream" : ""}
              >
                Digital WhatsApp Card (Instant)
              </option>
              <option
                value="Printed Cotton Keepsake"
                className={isDarkSurface ? "bg-espresso-deep text-cream" : ""}
              >
                Printed Cotton Keepsake Envelope
              </option>
            </select>
          </div>
        </div>

        {/* 03. Recipient & Sender */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="gc-recipient"
              className={`block text-[11px] uppercase tracking-[0.24em] font-medium mb-2 ${labelClass}`}
            >
              Recipient Name *
            </label>
            <input
              id="gc-recipient"
              type="text"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="e.g. Nethmi Silva"
              className={`w-full rounded-xl border px-4 py-3 text-sm focus:outline-none ${inputClass}`}
            />
          </div>

          <div>
            <label
              htmlFor="gc-sender"
              className={`block text-[11px] uppercase tracking-[0.24em] font-medium mb-2 ${labelClass}`}
            >
              From (Your Name) *
            </label>
            <input
              id="gc-sender"
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="e.g. Kavindu"
              className={`w-full rounded-xl border px-4 py-3 text-sm focus:outline-none ${inputClass}`}
            />
          </div>
        </div>

        {/* 04. Personal Note */}
        <div>
          <label
            htmlFor="gc-message"
            className={`block text-[11px] uppercase tracking-[0.24em] font-medium mb-2 ${labelClass}`}
          >
            Personal Message (Printed on Card)
          </label>
          <textarea
            id="gc-message"
            rows={3}
            maxLength={160}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a warm personal note..."
            className={`w-full rounded-xl border px-4 py-3 text-sm focus:outline-none resize-none ${inputClass}`}
          />
          <p
            className={`mt-1 text-right text-[10px] ${
              isDarkSurface ? "text-sand/55" : "text-espresso/50"
            }`}
          >
            {message.length}/160 characters
          </p>
        </div>

        {error && (
          <p role="alert" className="text-xs font-medium text-terracotta">
            {error}
          </p>
        )}

        {/* Primary & Secondary Actions */}
        <div className="space-y-3 pt-1">
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-xs uppercase tracking-[0.22em] font-medium transition-all cursor-pointer ${
                isDarkSurface
                  ? "btn-luxury-primary border border-gold bg-gold/20 text-cream hover:text-espresso-deep"
                  : "bg-espresso text-cream hover:bg-cinnamon"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                {added ? (
                  <>
                    <Check className="h-4 w-4 text-gold-light" />
                    Added to Boutique Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4 text-gold-light" />
                    Add Gift Card &middot; {formattedValue}
                  </>
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={handleDirectWhatsApp}
              className={`inline-flex items-center justify-center gap-2 rounded-full border px-6 py-4 text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer ${
                isDarkSurface
                  ? "glass-frosted text-cream hover:border-gold hover:text-gold-light"
                  : "border-espresso/30 bg-white/70 text-espresso hover:border-cinnamon hover:text-cinnamon"
              }`}
            >
              <MessageCircle className="h-4 w-4 text-gold" />
              WhatsApp Order
            </button>
          </div>

          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={downloading}
            className={`w-full inline-flex items-center justify-center gap-2 rounded-full border py-3 text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer disabled:opacity-60 ${
              isDarkSurface
                ? "border-white/15 bg-espresso-deep/50 text-sand/85 hover:border-gold/60 hover:text-cream"
                : "border-espresso/15 bg-cream/60 text-espresso/80 hover:border-cinnamon hover:text-cinnamon"
            }`}
          >
            <Download className="h-3.5 w-3.5" />
            {downloading
              ? "Rendering High-Res Gift Card PNG..."
              : "Download Personalized Gift Card Image (PNG)"}
          </button>
        </div>

        <div
          className={`flex items-center gap-2 text-[11px] ${
            isDarkSurface ? "text-sand/65" : "text-espresso/65"
          }`}
        >
          <Gift className={`h-3.5 w-3.5 shrink-0 ${labelClass}`} />
          <span>
            Orders are confirmed via WhatsApp ({siteConfig.contact.whatsappDisplay}
            ) with complimentary wax-sealed presentation for printed cards.
          </span>
        </div>
      </form>
    </div>
  );
}
