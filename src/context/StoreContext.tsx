"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { siteConfig } from "@/config/site";
import { formatLkr, type StoreProduct } from "@/data/store";
import { assetPath } from "@/lib/assets";

export interface GiftCardMeta {
  recipientName: string;
  senderName: string;
  occasion: string;
  themeName: string;
  deliveryFormat: "Digital WhatsApp Card" | "Printed Cotton Keepsake";
  message: string;
}

export interface CartItem {
  id: string;
  kind: "product" | "gift-card";
  sku: string;
  name: string;
  subtitle: string;
  unitPriceLkr: number;
  quantity: number;
  image: string;
  giftWrap?: boolean;
  giftCardMeta?: GiftCardMeta;
}

export interface OrderCustomerDetails {
  fullName: string;
  phone: string;
  deliveryMethod: "Islandwide Courier" | "Colombo Same-Day" | "Boutique Pickup";
  address: string;
  note: string;
}

interface StoreContextValue {
  items: CartItem[];
  itemCount: number;
  subtotalLkr: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  startInCheckout: boolean;
  openCheckout: () => void;
  clearCheckoutIntent: () => void;
  toastMessage: string | null;
  addProduct: (
    product: StoreProduct,
    quantity?: number,
    giftWrap?: boolean
  ) => void;
  addGiftCard: (amountLkr: number, meta: GiftCardMeta, cardImage?: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "ceylora_demo_cart_v1";

const StoreContext = createContext<StoreContextValue | null>(null);

export function buildWhatsAppLink(text: string): string {
  return `https://wa.me/${siteConfig.contact.whatsappInternational}?text=${encodeURIComponent(
    text
  )}`;
}

export function buildWhatsAppOrderMessage(
  orderId: string,
  items: CartItem[],
  subtotalLkr: number,
  customer: OrderCustomerDetails,
  issuedDateLabel?: string
): string {
  const dateStr =
    issuedDateLabel ||
    new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());

  const lines: string[] = [
    `✨ *CEYLORA — THE SOUL OF CEYLON* ✨`,
    `🧾 *OFFICIAL BOUTIQUE ORDER INVOICE*`,
    `━━━━━━━━━━━━━━━━━━━━━━`,
    `🔖 *Invoice Ref:* ${orderId}`,
    `📅 *Date:* ${dateStr}`,
    `🏷️ *Status:* Demo Order Confirmed`,
    `━━━━━━━━━━━━━━━━━━━━━━`,
    ``,
    `🛍️ *ORDERED EDITIONS:*`,
  ];

  items.forEach((item, idx) => {
    lines.push(
      `${idx + 1}. *${item.name}*`,
      `   ${item.subtitle} · SKU: ${item.sku}`,
      `   Qty: ×${item.quantity} × ${formatLkr(item.unitPriceLkr)} = *${formatLkr(
        item.unitPriceLkr * item.quantity
      )}*`
    );
    if (item.giftWrap) {
      lines.push(`   ✦ Complimentary Luxury Gift Wrap Included`);
    }
    if (item.kind === "gift-card" && item.giftCardMeta) {
      const m = item.giftCardMeta;
      lines.push(`   ✦ Card Style: ${m.themeName} (${m.deliveryFormat})`);
      lines.push(`   ✦ Occasion: ${m.occasion}`);
      lines.push(`   ✦ To: ${m.recipientName} | From: ${m.senderName}`);
      if (m.message.trim()) {
        lines.push(`   ✦ Note: "${m.message.trim()}"`);
      }
    }
  });

  lines.push(
    ``,
    `━━━━━━━━━━━━━━━━━━━━━━`,
    `Subtotal: ${formatLkr(subtotalLkr)}`,
    `Luxury Gift Presentation: *COMPLIMENTARY*`,
    `💰 *ESTIMATED TOTAL: ${formatLkr(subtotalLkr)}*`,
    `━━━━━━━━━━━━━━━━━━━━━━`,
    ``,
    `👤 *CLIENT & DELIVERY DETAILS:*`,
    `• *Name:* ${customer.fullName.trim()}`,
    `• *WhatsApp / Phone:* ${customer.phone.trim()}`,
    `• *Delivery:* ${customer.deliveryMethod}`
  );

  if (customer.address.trim()) {
    lines.push(`• *Address / City:* ${customer.address.trim()}`);
  } else if (customer.deliveryMethod === "Boutique Pickup") {
    lines.push(`• *Pickup:* CEYLORA Studio · Colombo, Sri Lanka`);
  }
  if (customer.note.trim()) {
    lines.push(`• *Client Note:* "${customer.note.trim()}"`);
  }

  lines.push(
    ``,
    `📎 _CEYLORA Luxury Invoice Card (PNG) attached._`,
    `_“More than a perfume… A piece of Sri Lanka.”_`
  );

  return lines.join("\n");
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [startInCheckout, setStartInCheckout] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const openCheckout = useCallback(() => {
    setStartInCheckout(true);
    setCartOpen(true);
  }, []);

  const clearCheckoutIntent = useCallback(() => {
    setStartInCheckout(false);
  }, []);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items, hydrated]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const addProduct = useCallback(
    (product: StoreProduct, quantity = 1, giftWrap = true) => {
      const itemId = `${product.id}-${giftWrap ? "wrap" : "std"}`;
      setItems((prev) => {
        const existing = prev.find((it) => it.id === itemId);
        if (existing) {
          return prev.map((it) =>
            it.id === itemId ? { ...it, quantity: it.quantity + quantity } : it
          );
        }
        return [
          ...prev,
          {
            id: itemId,
            kind: "product",
            sku: product.sku,
            name: product.name,
            subtitle: product.volume,
            unitPriceLkr: product.priceLkr,
            quantity,
            image: product.image,
            giftWrap,
          },
        ];
      });
      showToast(`Added "${product.name}" to your boutique bag.`);
    },
    [showToast]
  );

  const addGiftCard = useCallback(
    (amountLkr: number, meta: GiftCardMeta, cardImage?: string) => {
      const uniqueId = `gift-card-${Date.now().toString(36)}`;
      setItems((prev) => [
        ...prev,
        {
          id: uniqueId,
          kind: "gift-card",
          sku: "CEY-GIFT-CARD",
          name: "CEYLORA Bespoke Gift Card",
          subtitle: `For ${meta.recipientName || "Someone Special"} · ${meta.themeName}`,
          unitPriceLkr: amountLkr,
          quantity: 1,
          image: cardImage || assetPath("/images/giftcards/card-noir-espresso.webp"),
          giftCardMeta: meta,
        },
      ]);
      showToast(`Custom ${formatLkr(amountLkr)} Gift Card added to bag.`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((it) =>
          it.id === id ? { ...it, quantity: it.quantity + delta } : it
        )
        .filter((it) => it.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotalLkr = useMemo(
    () =>
      items.reduce((sum, item) => sum + item.unitPriceLkr * item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotalLkr,
      cartOpen,
      setCartOpen,
      startInCheckout,
      openCheckout,
      clearCheckoutIntent,
      toastMessage,
      addProduct,
      addGiftCard,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      itemCount,
      subtotalLkr,
      cartOpen,
      startInCheckout,
      openCheckout,
      clearCheckoutIntent,
      toastMessage,
      addProduct,
      addGiftCard,
      updateQuantity,
      removeItem,
      clearCart,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
