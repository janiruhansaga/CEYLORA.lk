import { assetPath } from "@/lib/assets";

export interface StoreProduct {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  edition: string;
  volume: string;
  priceLkr: number;
  tag: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface HeroSlide {
  id: string;
  chapter: string;
  label: string;
  caption: string;
  detail: string;
  image: string;
  imageAlt: string;
}

export type GiftCardThemeId = "espresso-gold" | "ceylon-cream" | "terracotta-silk";

export interface GiftCardTheme {
  id: GiftCardThemeId;
  name: string;
  tagline: string;
  surfaceClass: string;
  textClass: string;
  accentClass: string;
  borderClass: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: "signature-flacon",
    chapter: "01",
    label: "Signature 30ml Flacon",
    caption: "Eau de Parfum · 30ml",
    detail: "Cinnamomum Verum",
    image: assetPath("/images/bottle-studio.webp"),
    imageAlt:
      "CEYLORA Signature 30ml Eau de Parfum warm amber crystal bottle on espresso travertine",
  },
  {
    id: "luxury-presentation",
    chapter: "02",
    label: "Atelier Presentation",
    caption: "Warm Cream Cotton Box",
    detail: "Muted Gold Foil",
    image: assetPath("/images/packaging-luxury.webp"),
    imageAlt:
      "CEYLORA 30ml perfume bottle beside its warm-cream cotton rigid presentation box and Ceylon cinnamon sticks",
  },
  {
    id: "ceylon-cinnamon",
    chapter: "03",
    label: "True Ceylon Cinnamon",
    caption: "Hand-Rolled Quills",
    detail: "Southern Sri Lanka",
    image: assetPath("/images/macro-cinnamon.webp"),
    imageAlt:
      "Macro photography of paper-thin multi-layered authentic Ceylon cinnamon sticks and terracotta cinnamon spice dust",
  },
  {
    id: "misty-plantation",
    chapter: "04",
    label: "Golden Dawn Estates",
    caption: "Cinnamon Highlands",
    detail: "Island Terroir",
    image: assetPath("/images/plantation-heritage.webp"),
    imageAlt:
      "Sunlit Southern Sri Lankan Ceylon cinnamon estate at golden hour sunrise with morning valley mist",
  },
  {
    id: "sacred-groves",
    chapter: "05",
    label: "The Soul of Ceylon",
    caption: "Tropical Spice Groves",
    detail: "Living Heritage",
    image: assetPath("/images/ceylon-landscape-2.webp"),
    imageAlt:
      "Golden morning sunbeams piercing a misty Sri Lankan tropical spice garden overlooking terraced hills",
  },
];

export const demoStoreProducts: StoreProduct[] = [
  {
    id: "ceylora-signature-30ml",
    sku: "CEY-EDP-30",
    name: "CEYLORA Signature",
    subtitle: "Ceylon Cinnamon Eau de Parfum",
    edition: "30ml Premium Edition",
    volume: "30 ml",
    priceLkr: 14500,
    tag: "Flagship",
    description:
      "Our iconic 30ml beveled crystal flacon filled with luminous amber Eau de Parfum—warm Ceylon cinnamon, creamy vanilla, bright citrus, and smooth woods.",
    highlights: ["30ml Eau de Parfum", "Warm-cream cotton box", "QR traceability ready"],
    image: assetPath("/images/bottle-studio.webp"),
    imageAlt: "CEYLORA Signature 30ml Eau de Parfum crystal bottle",
  },
  {
    id: "ceylora-collectors-box",
    sku: "CEY-GIFT-30",
    name: "Ceylon Heritage Gift Coffret",
    subtitle: "30ml Flacon + Cinnamon Keepsake",
    edition: "Luxury Gifting Edition",
    volume: "30 ml + Keepsake",
    priceLkr: 18900,
    tag: "Most Gifted",
    description:
      "Presented in our tactile warm-cream rigid coffret with muted gold detailing, accompanied by hand-selected Sri Lankan Ceylon cinnamon quills and a bespoke message card.",
    highlights: ["Signature 30ml flacon", "Hand-tied Ceylon cinnamon", "Complimentary gift wrap"],
    image: assetPath("/images/packaging-luxury.webp"),
    imageAlt: "CEYLORA 30ml Eau de Parfum and luxury cream rigid gift box with Ceylon cinnamon quills",
  },
  {
    id: "ceylora-duo-edition",
    sku: "CEY-DUO-60",
    name: "The Ceylon Travel Duo",
    subtitle: "Two × 30ml Signature Flacons",
    edition: "Home & Voyage Set",
    volume: "2 × 30 ml",
    priceLkr: 26500,
    tag: "Curated Set",
    description:
      "Designed for travelers carrying Sri Lanka across oceans—one 30ml flacon for your dressing table and a second sealed keepsake ready for gifting or flight.",
    highlights: ["Two 30ml Eau de Parfum bottles", "Double cream presentation boxes", "Priority gift ribbon"],
    image: assetPath("/images/macro-cinnamon-alt.webp"),
    imageAlt: "Authentic rolled Ceylon cinnamon sticks paired with CEYLORA Duo fragrance inspiration",
  },
  {
    id: "ceylora-private-suite",
    sku: "CEY-SUITE-90",
    name: "Maison Celebration Trio",
    subtitle: "Three × 30ml Collector's Suite",
    edition: "Wedding & Hospitality Pack",
    volume: "3 × 30 ml",
    priceLkr: 39000,
    tag: "Limited Suite",
    description:
      "An elevated trio curated for weddings, anniversaries, executive appreciation, and boutique hospitality gifting—complete with personalized greeting ribbons.",
    highlights: ["Three 30ml Eau de Parfum flacons", "Bespoke greeting note", "Dedicated WhatsApp concierge"],
    image: assetPath("/images/sustainability-community.webp"),
    imageAlt: "Authentic Sri Lankan Ceylon cinnamon bundles celebrating heritage gifting",
  },
];

export const giftCardThemes: GiftCardTheme[] = [
  {
    id: "espresso-gold",
    name: "Espresso & Gold",
    tagline: "Deep Ceylon Espresso with Muted Gold Foil",
    surfaceClass:
      "bg-[linear-gradient(135deg,rgba(36,23,17,0.94)_0%,rgba(58,34,23,0.88)_52%,rgba(24,15,11,0.96)_100%)]",
    textClass: "text-cream",
    accentClass: "text-gold-light",
    borderClass: "border-gold/45",
  },
  {
    id: "ceylon-cream",
    name: "Warm Ceylon Cream",
    tagline: "Uncoated Cotton Cream with Cinnamon Serif",
    surfaceClass:
      "bg-[linear-gradient(135deg,rgba(245,239,229,0.96)_0%,rgba(235,222,202,0.94)_55%,rgba(220,201,174,0.94)_100%)]",
    textClass: "text-espresso",
    accentClass: "text-cinnamon",
    borderClass: "border-cinnamon/35",
  },
  {
    id: "terracotta-silk",
    name: "Cinnamon Terracotta",
    tagline: "Burnt Terracotta Silk with Antique Gold",
    surfaceClass:
      "bg-[linear-gradient(135deg,rgba(155,79,46,0.94)_0%,rgba(169,78,50,0.88)_48%,rgba(52,27,18,0.96)_100%)]",
    textClass: "text-cream",
    accentClass: "text-sand",
    borderClass: "border-sand/45",
  },
];

export const giftCardAmounts = [10000, 15000, 25000, 50000] as const;

export const giftCardOccasions = [
  "A Piece of Ceylon",
  "Birthday Celebration",
  "Anniversary",
  "Wedding Gift",
  "Thank You",
  "Corporate Prestige",
] as const;

export function formatLkr(amount: number): string {
  return `LKR ${amount.toLocaleString("en-US")}`;
}
