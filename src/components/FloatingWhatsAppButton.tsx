"use client";

import { ShoppingBag } from "lucide-react";
import { buildWhatsAppLink, useStore } from "@/context/StoreContext";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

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

      {/* Floating Liquid Glass WhatsApp Concierge Pill (Authentic Logo, No Visible Number) */}
      <a
        href={whatsappConciergeHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat and order on WhatsApp"
        className="liquid-glass-strong group inline-flex items-center gap-3 rounded-full border-gold-light/35 p-2 sm:pl-2 sm:pr-5 text-cream transition-all duration-300 hover:border-[#25D366]/70 hover:scale-[1.03] shadow-[0_14px_38px_rgba(0,0,0,0.48)]"
      >
        <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#2EE070] to-[#1DA851] text-white shadow-[0_4px_16px_rgba(37,211,102,0.45)] transition-transform duration-300 group-hover:scale-105">
          <WhatsAppIcon className="h-5 w-5" />
          <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#4ADE80] ring-2 ring-espresso-deep" />
        </span>
        <span className="hidden sm:flex flex-col leading-tight">
          <span className="text-[9px] uppercase tracking-[0.24em] text-gold-light">
            WhatsApp
          </span>
          <span className="text-xs font-medium text-cream tracking-[0.04em]">
            Order Concierge
          </span>
        </span>
      </a>
    </div>
  );
}
