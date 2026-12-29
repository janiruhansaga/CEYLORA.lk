"use client";

import { useEffect, useState, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  FileText,
  Gift,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import {
  buildWhatsAppLink,
  buildWhatsAppOrderMessage,
  useStore,
  type OrderCustomerDetails,
} from "@/context/StoreContext";
import { formatLkr } from "@/data/store";
import { siteConfig } from "@/config/site";
import { InvoiceCardModal } from "@/components/InvoiceCardModal";
import {
  formatInvoiceDate,
  type InvoiceOrderSnapshot,
} from "@/lib/invoiceCanvas";

const initialCustomer: OrderCustomerDetails = {
  fullName: "",
  phone: "",
  deliveryMethod: "Islandwide Courier",
  address: "",
  note: "",
};

export function CartDrawer() {
  const {
    items,
    itemCount,
    subtotalLkr,
    cartOpen,
    setCartOpen,
    startInCheckout,
    clearCheckoutIntent,
    updateQuantity,
    removeItem,
    clearCart,
  } = useStore();

  const [step, setStep] = useState<"bag" | "checkout" | "confirmed">("bag");
  const [customer, setCustomer] =
    useState<OrderCustomerDetails>(initialCustomer);
  const [formError, setFormError] = useState<string | null>(null);
  const [invoiceOrder, setInvoiceOrder] = useState<InvoiceOrderSnapshot | null>(
    null
  );
  const [invoiceModalOpen, setInvoiceModalOpen] = useState(false);

  useEffect(() => {
    if (cartOpen && startInCheckout && items.length > 0) {
      setStep("checkout");
      clearCheckoutIntent();
    }
  }, [cartOpen, startInCheckout, items.length, clearCheckoutIntent]);

  useEffect(() => {
    if (!cartOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !invoiceModalOpen) setCartOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [cartOpen, invoiceModalOpen, setCartOpen]);

  useEffect(() => {
    if (!cartOpen && !invoiceModalOpen && step === "confirmed") {
      setStep("bag");
    }
  }, [cartOpen, invoiceModalOpen, step]);

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    if (customer.fullName.trim().length < 2) {
      setFormError("Please enter your full name.");
      return;
    }
    if (!/^[+\d\s().-]{8,20}$/.test(customer.phone.trim())) {
      setFormError("Please enter a valid contact / WhatsApp phone number.");
      return;
    }
    if (
      customer.deliveryMethod !== "Boutique Pickup" &&
      customer.address.trim().length < 5
    ) {
      setFormError("Please enter your delivery city or street address.");
      return;
    }

    setFormError(null);
    const issuedAtIso = new Date().toISOString();
    const orderId = `CEY-ORD-${Date.now().toString(36).toUpperCase()}`;
    const messageText = buildWhatsAppOrderMessage(
      orderId,
      items,
      subtotalLkr,
      customer,
      formatInvoiceDate(issuedAtIso)
    );
    const whatsappUrl = buildWhatsAppLink(messageText);

    const snapshot: InvoiceOrderSnapshot = {
      orderId,
      issuedAtIso,
      items: items.map((it) => ({ ...it })),
      subtotalLkr,
      customer: { ...customer },
      whatsappUrl,
      whatsappMessage: messageText,
    };

    setInvoiceOrder(snapshot);
    setStep("confirmed");
    setInvoiceModalOpen(true);
  };

  const handleClearAndDone = () => {
    clearCart();
    setCustomer(initialCustomer);
    setInvoiceOrder(null);
    setInvoiceModalOpen(false);
    setStep("bag");
    setCartOpen(false);
  };

  return (
    <>
    <div
      aria-hidden={!cartOpen}
      className={`fixed inset-0 z-50 transition-all duration-400 ${
        cartOpen
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
    >
      {/* Frosted Scrim Backdrop */}
      <div
        onClick={() => setCartOpen(false)}
        className="absolute inset-0 bg-espresso-deep/75 backdrop-blur-md"
      />

      {/* Slide-Over Liquid Glass Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="CEYLORA Demo Boutique Bag & WhatsApp Order"
        className={`liquid-glass-strong absolute top-0 right-0 h-full w-full max-w-md flex flex-col text-cream transition-transform duration-500 ease-out ${
          cartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gold/20 px-6 py-5">
          <div className="flex items-center gap-3">
            {step === "checkout" && (
              <button
                type="button"
                onClick={() => setStep("bag")}
                aria-label="Back to bag"
                className="p-1 text-sand/80 hover:text-gold-light transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold-light">
                {step === "bag"
                  ? "Demo Boutique Bag"
                  : step === "checkout"
                  ? "WhatsApp Order Details"
                  : "Order Ready on WhatsApp"}
              </p>
              <h2 className="font-serif text-2xl font-light text-cream">
                {step === "bag"
                  ? `Your Selection (${itemCount})`
                  : step === "checkout"
                  ? "Complete Your Order"
                  : "Thank You"}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close boutique bag"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/25 text-sand/85 hover:border-gold hover:text-cream transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === "bag" && (
            <>
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-14">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold-light">
                    <ShoppingBag className="h-7 w-7" />
                  </span>
                  <p className="mt-5 font-serif text-2xl text-cream font-light">
                    Your Boutique Bag is Empty
                  </p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-sand/70">
                    Add a CEYLORA 30ml fragrance edition or craft a bespoke gift
                    card to place a demo WhatsApp order.
                  </p>
                  <div className="mt-7 flex flex-col gap-2.5 w-full max-w-xs">
                    <Link
                      href="/store"
                      onClick={() => setCartOpen(false)}
                      className="btn-luxury-primary rounded-xl border border-gold bg-gold/15 py-3 text-xs uppercase tracking-[0.22em] text-cream hover:text-espresso-deep"
                    >
                      <span>Explore Demo Boutique</span>
                    </Link>
                    <Link
                      href="/gift-card"
                      onClick={() => setCartOpen(false)}
                      className="rounded-xl border border-gold/25 py-3 text-xs uppercase tracking-[0.22em] text-sand hover:border-gold hover:text-cream transition-colors"
                    >
                      Craft a Gift Card
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="liquid-glass rounded-2xl p-4 flex gap-3.5"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-gold/20 bg-espresso-deep">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className={
                            item.image.includes("/bottles/")
                              ? "object-contain p-1"
                              : "object-cover"
                          }
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif text-lg text-cream leading-tight truncate">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="text-sand/50 hover:text-terracotta transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="text-[11px] text-sand/70 truncate">
                          {item.subtitle}
                        </p>

                        {item.giftWrap && (
                          <p className="mt-1 inline-flex items-center gap-1 text-[10px] text-gold-light">
                            <Gift className="h-3 w-3" />
                            Complimentary Gift Wrap
                          </p>
                        )}

                        {item.kind === "gift-card" && item.giftCardMeta && (
                          <div className="mt-1.5 rounded-lg border border-gold/15 bg-espresso-deep/60 p-2 text-[10px] text-sand/80 space-y-0.5">
                            <p>
                              <span className="text-gold-light">To:</span>{" "}
                              {item.giftCardMeta.recipientName} &middot;{" "}
                              <span className="text-gold-light">From:</span>{" "}
                              {item.giftCardMeta.senderName}
                            </p>
                            <p>
                              {item.giftCardMeta.occasion} &middot;{" "}
                              {item.giftCardMeta.deliveryFormat}
                            </p>
                          </div>
                        )}

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              aria-label="Decrease item quantity"
                              onClick={() => updateQuantity(item.id, -1)}
                              className="flex h-6 w-6 items-center justify-center rounded-md border border-gold/25 text-sand hover:border-gold hover:text-cream cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-6 text-center text-xs text-cream">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase item quantity"
                              onClick={() => updateQuantity(item.id, 1)}
                              className="flex h-6 w-6 items-center justify-center rounded-md border border-gold/25 text-sand hover:border-gold hover:text-cream cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-xs font-medium text-gold-light">
                            {formatLkr(item.unitPriceLkr * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {step === "checkout" && (
            <form
              id="whatsapp-checkout-form"
              onSubmit={handlePlaceOrder}
              className="space-y-4"
            >
              <div className="rounded-2xl border border-gold/20 bg-espresso-deep/65 p-4 text-xs text-sand/80">
                <p className="text-[10px] uppercase tracking-[0.22em] text-gold-light mb-1">
                  WhatsApp Concierge Checkout
                </p>
                <p className="leading-relaxed">
                  Submitting sends your formatted demo order directly to CEYLORA
                  WhatsApp (<strong>{siteConfig.contact.whatsappDisplay}</strong>
                  ). No online payment is collected on this demo.
                </p>
              </div>

              <div>
                <label
                  htmlFor="ord-name"
                  className="block text-[10px] uppercase tracking-[0.22em] text-sand/80 mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="ord-name"
                  type="text"
                  required
                  value={customer.fullName}
                  onChange={(e) =>
                    setCustomer({ ...customer, fullName: e.target.value })
                  }
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-gold/25 bg-espresso-deep/80 px-3.5 py-2.5 text-sm text-cream placeholder:text-sand/40 focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="ord-phone"
                  className="block text-[10px] uppercase tracking-[0.22em] text-sand/80 mb-1.5"
                >
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="ord-phone"
                  type="tel"
                  required
                  value={customer.phone}
                  onChange={(e) =>
                    setCustomer({ ...customer, phone: e.target.value })
                  }
                  placeholder="e.g. 077 123 4567"
                  className="w-full rounded-xl border border-gold/25 bg-espresso-deep/80 px-3.5 py-2.5 text-sm text-cream placeholder:text-sand/40 focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="ord-delivery"
                  className="block text-[10px] uppercase tracking-[0.22em] text-sand/80 mb-1.5"
                >
                  Delivery Preference
                </label>
                <select
                  id="ord-delivery"
                  value={customer.deliveryMethod}
                  onChange={(e) =>
                    setCustomer({
                      ...customer,
                      deliveryMethod: e.target
                        .value as OrderCustomerDetails["deliveryMethod"],
                    })
                  }
                  className="w-full rounded-xl border border-gold/25 bg-espresso-deep px-3.5 py-2.5 text-sm text-cream focus:border-gold focus:outline-none"
                >
                  <option value="Islandwide Courier">Islandwide Courier</option>
                  <option value="Colombo Same-Day">Colombo Same-Day</option>
                  <option value="Boutique Pickup">Boutique Pickup</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="ord-address"
                  className="block text-[10px] uppercase tracking-[0.22em] text-sand/80 mb-1.5"
                >
                  Delivery City / Address{" "}
                  {customer.deliveryMethod === "Boutique Pickup"
                    ? "(Optional)"
                    : "*"}
                </label>
                <textarea
                  id="ord-address"
                  rows={2}
                  value={customer.address}
                  onChange={(e) =>
                    setCustomer({ ...customer, address: e.target.value })
                  }
                  placeholder="House / Street / City"
                  className="w-full rounded-xl border border-gold/25 bg-espresso-deep/80 px-3.5 py-2.5 text-sm text-cream placeholder:text-sand/40 focus:border-gold focus:outline-none resize-none"
                />
              </div>

              <div>
                <label
                  htmlFor="ord-note"
                  className="block text-[10px] uppercase tracking-[0.22em] text-sand/80 mb-1.5"
                >
                  Order Note (Optional)
                </label>
                <input
                  id="ord-note"
                  type="text"
                  value={customer.note}
                  onChange={(e) =>
                    setCustomer({ ...customer, note: e.target.value })
                  }
                  placeholder="Preferred delivery time or gift ribbon request"
                  className="w-full rounded-xl border border-gold/25 bg-espresso-deep/80 px-3.5 py-2.5 text-sm text-cream placeholder:text-sand/40 focus:border-gold focus:outline-none"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs text-terracotta">
                  {formError}
                </p>
              )}
            </form>
          )}

          {step === "confirmed" && invoiceOrder && (
            <div className="flex flex-col items-center text-center py-8 space-y-5">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold-light/55 bg-gold/15 text-gold-light shadow-[0_0_32px_rgba(226,184,102,0.28)]">
                <CheckCircle2 className="h-8 w-8" />
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-gold-light">
                  Demo Order Confirmed
                </p>
                <p className="mt-1 font-mono text-lg tracking-[0.14em] text-cream">
                  {invoiceOrder.orderId}
                </p>
                <p className="mt-2 text-xs text-sand/80 max-w-xs mx-auto leading-relaxed">
                  Your luxury CEYLORA invoice card (
                  <strong>{formatLkr(invoiceOrder.subtotalLkr)}</strong>) is
                  ready to download as a PNG and share on WhatsApp (
                  <strong>{siteConfig.contact.whatsappDisplay}</strong>).
                </p>
              </div>

              <button
                type="button"
                onClick={() => setInvoiceModalOpen(true)}
                className="liquid-gold-cta w-full rounded-full py-3.5 px-5 text-xs uppercase tracking-[0.2em] text-espresso-deep font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>View &amp; Download Invoice (PNG)</span>
              </button>

              <a
                href={invoiceOrder.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-surface w-full rounded-full py-3.5 px-5 text-xs uppercase tracking-[0.2em] text-cream hover:border-gold-light/70 hover:text-gold-light font-medium inline-flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle className="h-4 w-4 text-gold-light" />
                <span>Open Order in WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleClearAndDone}
                className="text-xs uppercase tracking-[0.2em] text-sand/65 hover:text-gold-light transition-colors cursor-pointer"
              >
                Clear Bag &amp; Continue Browsing
              </button>
            </div>
          )}
        </div>

        {/* Footer Totals & Action */}
        {items.length > 0 && step !== "confirmed" && (
          <div className="border-t border-gold/20 bg-espresso-deep/85 px-6 py-5 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-sand/75 uppercase tracking-[0.18em] text-xs">
                Estimated Subtotal
              </span>
              <span className="font-serif text-2xl text-gold-light">
                {formatLkr(subtotalLkr)}
              </span>
            </div>

            {step === "bag" ? (
              <button
                type="button"
                onClick={() => setStep("checkout")}
                className="liquid-gold-cta w-full rounded-full py-3.5 px-5 text-xs uppercase tracking-[0.2em] text-espresso-deep font-semibold cursor-pointer"
              >
                <span className="inline-flex items-center justify-center gap-2">
                  <FileText className="h-4 w-4" />
                  Checkout &amp; Generate Invoice
                </span>
              </button>
            ) : (
              <button
                type="submit"
                form="whatsapp-checkout-form"
                className="liquid-gold-cta w-full rounded-full py-3.5 px-5 text-xs uppercase tracking-[0.18em] text-espresso-deep font-semibold cursor-pointer"
              >
                <span className="inline-flex items-center justify-center gap-2">
                  <Download className="h-4 w-4" />
                  Place Demo Order &amp; Get Invoice Card
                </span>
              </button>
            )}
          </div>
        )}
      </aside>
    </div>

    {/* Luxury Card-Style Invoice Preview & PNG Downloader Modal */}
    <InvoiceCardModal
      order={invoiceModalOpen ? invoiceOrder : null}
      onClose={() => setInvoiceModalOpen(false)}
      onClearAndClose={handleClearAndDone}
    />
    </>
  );
}
