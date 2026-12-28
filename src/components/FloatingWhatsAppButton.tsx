"use client";

import { MessageCircle, ShoppingBag } from "lucide-react";
import { buildWhatsAppLink, useStore } from "@/context/StoreContext";
import { siteConfig } from "@/config/site";

export function FloatingWhatsAppButton() {
  const { toastMessage, itemCount, setCartOpen } = useStore();

  const whatsappConciergeHref = buildWhatsAppLink(
    "Hello CEYLORA — The Soul of Ceylon! I would like to enquire about your 30ml Signature fragrance / place a demo order."
  );

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Subtle Liquid Glass Add-to-Bag Toast */}
      {toastMessage && (
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="liquid-glass-pill flex items-center gap-2.5 rounded-2xl px-4 py-2.5 text-xs text-cream animate-fade-in cursor-pointer hover:border-gold/60 transition-colors"
        >
          <ShoppingBag className="h-3.5 w-3.5 text-gold-light shrink-0" />
          <span>{toastMessage}</span>
          <span className="text-[10px] uppercase tracking-[0.18em] text-gold-light underline underline-offset-2">
            View ({itemCount})
          </span>
        </button>
      )}

      {/* Floating Liquid Glass WhatsApp Concierge Pill (High Contrast Over Both Dark & Cream/Cloud Areas) */}
      <a
        href={whatsappConciergeHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat and order on WhatsApp ${siteConfig.contact.whatsappDisplay}`}
        className="liquid-glass-strong group inline-flex items-center gap-3 rounded-full border-gold/40 px-4 py-2.5 text-cream transition-all duration-300 hover:border-gold/80 hover:scale-[1.03]"
      >
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366]/20 border border-[#25D366]/55 text-[#4ADE80] transition-colors group-hover:bg-[#25D366]/30">
          <MessageCircle className="h-4 w-4" />
          <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#25D366] ring-2 ring-espresso-deep" />
        </span>
        <span className="hidden sm:flex flex-col leading-tight pr-1">
          <span className="text-[9px] uppercase tracking-[0.26em] text-gold-light">
            WhatsApp Order
          </span>
          <span className="text-xs font-medium text-cream tracking-wider">
            {siteConfig.contact.whatsappDisplay}
          </span>
        </span>
      </a>
    </div>
  );
}
