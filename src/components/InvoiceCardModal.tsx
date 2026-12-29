"use client";

import { useEffect, useState, type MouseEvent } from "react";
import {
  Check,
  Download,
  Loader2,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import {
  renderInvoiceCardToBlob,
  type InvoiceOrderSnapshot,
  type InvoiceThemeId,
} from "@/lib/invoiceCanvas";
import { formatLkr } from "@/data/store";

interface InvoiceCardModalProps {
  order: InvoiceOrderSnapshot | null;
  onClose: () => void;
  onClearAndClose: () => void;
}

export function InvoiceCardModal({
  order,
  onClose,
  onClearAndClose,
}: InvoiceCardModalProps) {
  const [theme, setTheme] = useState<InvoiceThemeId>("noir-gold");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [rendering, setRendering] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  useEffect(() => {
    if (!order) {
      setPreviewUrl(null);
      return;
    }

    let cancelled = false;
    let createdUrl: string | null = null;
    setRendering(true);
    setDownloaded(false);

    renderInvoiceCardToBlob(order, theme)
      .then((blob) => {
        if (!cancelled) {
          createdUrl = URL.createObjectURL(blob);
          setPreviewUrl(createdUrl);
        }
      })
      .catch(() => {
        if (!cancelled) setPreviewUrl(null);
      })
      .finally(() => {
        if (!cancelled) setRendering(false);
      });

    return () => {
      cancelled = true;
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
      }
    };
  }, [order, theme]);

  useEffect(() => {
    if (!order) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [order, onClose]);

  if (!order) return null;

  const handleDownloadPng = async () => {
    let url = previewUrl;
    let tempUrl: string | null = null;
    if (!url) {
      setRendering(true);
      try {
        const blob = await renderInvoiceCardToBlob(order, theme);
        tempUrl = URL.createObjectURL(blob);
        url = tempUrl;
      } finally {
        setRendering(false);
      }
    }
    if (!url) return;

    const link = document.createElement("a");
    const safeRef = order.orderId.replace(/[^a-zA-Z0-9-]+/g, "");
    link.download = `CEYLORA-Invoice-${safeRef}.png`;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (tempUrl) {
      window.setTimeout(() => URL.revokeObjectURL(tempUrl!), 2000);
    }

    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2600);
  };

  const handleCardMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 4.5,
      ry: (px - 0.5) * 5.5,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="CEYLORA Boutique Order Invoice Card"
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      {/* Ambient Dark Glass Scrim */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-espresso-deep/85 backdrop-blur-xl"
      />

      {/* Elevated Liquid Glass Invoice Showcase Modal */}
      <div className="liquid-glass-strong relative z-10 my-auto w-full max-w-4xl rounded-[30px] border border-gold-light/30 p-5 sm:p-8 text-cream shadow-[0_32px_96px_rgba(0,0,0,0.75)]">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-light/35 bg-gold/12 px-3.5 py-1 text-[10px] uppercase tracking-[0.26em] text-gold-light">
              <Sparkles className="h-3 w-3" />
              <span>Demo Order Confirmed · Luxury Invoice Card</span>
            </div>
            <h2 className="mt-2.5 font-serif text-2xl sm:text-3xl font-light text-cream">
              Your CEYLORA Boutique Invoice
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close invoice modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-sand hover:border-gold-light hover:text-cream transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Main 2-Column Content: Left High-Res Invoice Card Preview, Right Actions */}
        <div className="mt-6 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left (7 cols): Interactive High-Resolution PNG Card Preview */}
          <div className="lg:col-span-7 flex flex-col items-center">
            {/* Theme Switcher Pills */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-espresso-deep/75 p-1">
              {(
                [
                  { id: "noir-gold", label: "Noir Espresso & Gold" },
                  { id: "ceylon-ivory", label: "Warm Ceylon Ivory" },
                ] as const
              ).map((opt) => {
                const active = theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTheme(opt.id)}
                    className={`rounded-full px-4 py-1.5 text-[11px] tracking-[0.06em] transition-all duration-300 cursor-pointer ${
                      active
                        ? "liquid-gold-cta text-espresso-deep font-semibold"
                        : "text-sand/80 hover:text-cream"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* 3D Shimmer Card Frame showing Exact Exportable PNG */}
            <div
              onMouseMove={handleCardMove}
              onMouseLeave={resetTilt}
              style={{
                perspective: "1100px",
              }}
              className="w-full max-w-[460px]"
            >
              <div
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transition: "transform 220ms ease-out",
                }}
                className="relative overflow-hidden rounded-[22px] border border-gold-light/35 bg-espresso-deep shadow-[0_28px_72px_rgba(0,0,0,0.68)]"
              >
                {rendering || !previewUrl ? (
                  <div className="flex aspect-[1240/1520] w-full flex-col items-center justify-center gap-3 text-sand/75">
                    <Loader2 className="h-7 w-7 animate-spin text-gold-light" />
                    <span className="text-xs uppercase tracking-[0.22em]">
                      Crafting Gold-Foil Invoice Card...
                    </span>
                  </div>
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={previewUrl}
                    alt={`CEYLORA Boutique Order Invoice ${order.orderId}`}
                    className="block w-full h-auto select-none"
                  />
                )}

                {/* Dynamic Specular Foil Sheen Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 236, 186, 0.16) 0%, transparent 55%)`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Right (5 cols): Summary & Download / WhatsApp Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div className="liquid-glass-surface rounded-2xl p-5 space-y-3.5">
              <div className="flex items-center justify-between border-b border-white/12 pb-3">
                <span className="text-[10px] uppercase tracking-[0.24em] text-gold-light">
                  Order Reference
                </span>
                <span className="font-mono text-sm text-cream tracking-[0.08em]">
                  {order.orderId}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-sand/85">
                <span>Client</span>
                <span className="text-cream font-medium">
                  {order.customer.fullName}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-sand/85">
                <span>Items</span>
                <span className="text-cream">
                  {order.items.reduce((s, it) => s + it.quantity, 0)} item(s)
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-sand/85">
                <span>Delivery</span>
                <span className="text-cream">
                  {order.customer.deliveryMethod}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-white/12 pt-3">
                <span className="text-[11px] uppercase tracking-[0.2em] text-gold-light">
                  Estimated Total
                </span>
                <span className="font-serif text-2xl text-gold-light">
                  {formatLkr(order.subtotalLkr)}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {/* Primary CTA: Download High-Res PNG Invoice Card */}
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={rendering}
                className="liquid-gold-cta w-full rounded-full py-3.5 px-5 text-[11px] uppercase tracking-[0.16em] text-espresso-deep font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer disabled:opacity-60"
              >
                {downloaded ? (
                  <>
                    <Check className="h-4 w-4 shrink-0" />
                    <span>Invoice PNG Downloaded!</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 shrink-0" />
                    <span>Download Invoice (PNG)</span>
                  </>
                )}
              </button>

              {/* Secondary CTA: Send Order via WhatsApp */}
              <a
                href={order.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-surface w-full rounded-full py-3.5 px-5 text-[11px] uppercase tracking-[0.16em] text-cream hover:border-gold-light/70 hover:text-gold-light inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-gold-light" />
                <span>Send via WhatsApp</span>
              </a>

              <p className="text-[11px] leading-relaxed text-sand/70 text-center px-2">
                Save your luxury PNG invoice card and share it directly in your
                WhatsApp chat with our Colombo concierge.
              </p>

              <button
                type="button"
                onClick={onClearAndClose}
                className="w-full pt-2 text-center text-[11px] uppercase tracking-[0.22em] text-sand/65 hover:text-gold-light transition-colors cursor-pointer"
              >
                Clear Bag &amp; Continue Browsing
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
