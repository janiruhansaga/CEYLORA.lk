import { assetPath } from "@/lib/assets";

export interface StoreProduct {
  id: string;
  sku: string;
  category: "fragrance" | "gift-set";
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
  isCutout?: boolean;
  auraColor?: string;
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

export type GiftCardThemeId =
  | "noir-espresso"
  | "ceylon-cream"
  | "cinnamon-harvest"
  | "misty-highlands";

export interface GiftCardTheme {
  id: GiftCardThemeId;
  name: string;
  shortLabel: string;
  tagline: string;
  artwork: string;
  isLight: boolean;
  textClass: string;
  accentClass: string;
  mutedClass: string;
  borderClass: string;
  canvasTextColor: string;
  canvasAccentColor: string;
  canvasMutedColor: string;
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
    id: "ceylora-cinnamon-30ml",
    sku: "CEY-CIN-30",
    category: "fragrance",
    name: "CEYLORA Ceylon Cinnamon",
    subtitle: "Signature Warm Amber Eau de Parfum",
    edition: "30ml Signature Edition",
    volume: "30 ml",
    priceLkr: 14500,
    tag: "Flagship",
    description:
      "Our iconic 30ml beveled crystal flacon anchored in authentic Sri Lankan Cinnamomum verum—honeyed spice, golden warmth, and lingering island depth.",
    highlights: [
      "30ml Eau de Parfum",
      "True Ceylon cinnamon heart",
      "QR batch traceability",
    ],
    image: assetPath("/images/bottles/bottle-cinnamon.webp"),
    imageAlt:
      "CEYLORA Ceylon Cinnamon 30ml Eau de Parfum crystal bottle with rolled cinnamon quills",
    isCutout: true,
    auraColor: "rgba(224, 138, 60, 0.36)",
  },
  {
    id: "ceylora-vanilla-30ml",
    sku: "CEY-VAN-30",
    category: "fragrance",
    name: "CEYLORA Golden Vanilla",
    subtitle: "Velvety Orchid & Bean Eau de Parfum",
    edition: "30ml Signature Edition",
    volume: "30 ml",
    priceLkr: 14900,
    tag: "Velvet Sweet",
    description:
      "Silky cured vanilla pods and luminous Ceylon vanilla orchid blended over warm golden amber for an intimate, smooth evening signature.",
    highlights: [
      "30ml Eau de Parfum",
      "Cured vanilla pod & orchid",
      "Warm-cream cotton box",
    ],
    image: assetPath("/images/bottles/bottle-vanilla.webp"),
    imageAlt:
      "CEYLORA Golden Vanilla 30ml Eau de Parfum crystal bottle with dark vanilla pods and orchid",
    isCutout: true,
    auraColor: "rgba(238, 198, 120, 0.36)",
  },
  {
    id: "ceylora-citrus-30ml",
    sku: "CEY-CIT-30",
    category: "fragrance",
    name: "CEYLORA Sunlit Citrus",
    subtitle: "Radiant Tropical Zest Eau de Parfum",
    edition: "30ml Signature Edition",
    volume: "30 ml",
    priceLkr: 14200,
    tag: "Fresh & Vibrant",
    description:
      "Bright morning sunlight over dew-washed Ceylon citrus groves—sparkling golden tangerine zest balanced with soft spiced amber.",
    highlights: [
      "30ml Eau de Parfum",
      "Crisp Ceylon citrus zest",
      "Long-lasting EDP trail",
    ],
    image: assetPath("/images/bottles/bottle-citrus.webp"),
    imageAlt:
      "CEYLORA Sunlit Citrus 30ml Eau de Parfum crystal bottle with fresh orange wedges and leaves",
    isCutout: true,
    auraColor: "rgba(248, 174, 58, 0.4)",
  },
  {
    id: "ceylora-woody-30ml",
    sku: "CEY-WOD-30",
    category: "fragrance",
    name: "CEYLORA Resinous Woody",
    subtitle: "Aged Timber & Amber Eau de Parfum",
    edition: "30ml Reserve Edition",
    volume: "30 ml",
    priceLkr: 15500,
    tag: "Deep & Elegant",
    description:
      "Grounded Sri Lankan sandalwood, warm cedar shavings, and glowing golden amber resin crafted for refined, unforgettable poise.",
    highlights: [
      "30ml Reserve Eau de Parfum",
      "Warm woods & amber resin",
      "QR traceability ready",
    ],
    image: assetPath("/images/bottles/bottle-woody.webp"),
    imageAlt:
      "CEYLORA Resinous Woody 30ml Eau de Parfum crystal bottle with sandalwood curls and amber resin",
    isCutout: true,
    auraColor: "rgba(186, 102, 48, 0.38)",
  },
  {
    id: "ceylora-collectors-box",
    sku: "CEY-GIFT-30",
    category: "gift-set",
    name: "Ceylon Heritage Gift Coffret",
    subtitle: "30ml Flacon + Cinnamon Keepsake",
    edition: "Luxury Gifting Edition",
    volume: "30 ml + Keepsake",
    priceLkr: 18900,
    tag: "Most Gifted",
    description:
      "Presented in our tactile warm-cream rigid coffret with muted gold detailing, accompanied by hand-selected Sri Lankan Ceylon cinnamon quills and a bespoke message card.",
    highlights: [
      "Signature 30ml flacon",
      "Hand-tied Ceylon cinnamon",
      "Complimentary gift wrap",
    ],
    image: assetPath("/images/packaging-luxury.webp"),
    imageAlt:
      "CEYLORA 30ml Eau de Parfum and luxury cream rigid gift box with Ceylon cinnamon quills",
  },
  {
    id: "ceylora-duo-edition",
    sku: "CEY-DUO-60",
    category: "gift-set",
    name: "The Ceylon Travel Duo",
    subtitle: "Two × 30ml Signature Flacons",
    edition: "Home & Voyage Set",
    volume: "2 × 30 ml",
    priceLkr: 26500,
    tag: "Curated Set",
    description:
      "Designed for travelers carrying Sri Lanka across oceans—one 30ml flacon for your dressing table and a second sealed keepsake ready for gifting or flight.",
    highlights: [
      "Two 30ml Eau de Parfum bottles",
      "Double cream presentation boxes",
      "Priority gift ribbon",
    ],
    image: assetPath("/images/macro-cinnamon-alt.webp"),
    imageAlt:
      "Authentic rolled Ceylon cinnamon sticks paired with CEYLORA Duo fragrance inspiration",
  },
  {
    id: "ceylora-private-suite",
    sku: "CEY-SUITE-90",
    category: "gift-set",
    name: "Maison Celebration Trio",
    subtitle: "Three × 30ml Collector's Suite",
    edition: "Wedding & Hospitality Pack",
    volume: "3 × 30 ml",
    priceLkr: 39000,
    tag: "Limited Suite",
    description:
      "An elevated trio curated for weddings, anniversaries, executive appreciation, and boutique hospitality gifting—complete with personalized greeting ribbons.",
    highlights: [
      "Three 30ml Eau de Parfum flacons",
      "Bespoke greeting note",
      "Dedicated WhatsApp concierge",
    ],
    image: assetPath("/images/sustainability-community.webp"),
    imageAlt:
      "Authentic Sri Lankan Ceylon cinnamon bundles celebrating heritage gifting",
  },
];

export const giftCardThemes: GiftCardTheme[] = [
  {
    id: "noir-espresso",
    name: "Noir Espresso & Gold",
    shortLabel: "30ml Flacon · Gold Foil",
    tagline: "Velvet Deep Espresso featuring the 30ml amber flacon & gold foil border",
    artwork: assetPath("/images/giftcards/card-noir-espresso.webp"),
    isLight: false,
    textClass: "text-cream",
    accentClass: "text-gold-light",
    mutedClass: "text-sand/85",
    borderClass: "border-gold/45",
    canvasTextColor: "#F5EFE5",
    canvasAccentColor: "#D4BA87",
    canvasMutedColor: "#DCC9AE",
  },
  {
    id: "ceylon-cream",
    name: "Warm Ceylon Cream",
    shortLabel: "Cotton Box · Cinnamon Foil",
    tagline: "Sunlit uncoated cotton cream with the luxury CEYLORA presentation box",
    artwork: assetPath("/images/giftcards/card-ceylon-cream.webp"),
    isLight: true,
    textClass: "text-espresso",
    accentClass: "text-cinnamon",
    mutedClass: "text-espresso/75",
    borderClass: "border-cinnamon/35",
    canvasTextColor: "#211710",
    canvasAccentColor: "#9B4F2E",
    canvasMutedColor: "#4A3628",
  },
  {
    id: "cinnamon-harvest",
    name: "Ceylon Cinnamon Harvest",
    shortLabel: "Macro Quills · Terracotta",
    tagline: "Authentic paper-thin Sri Lankan Ceylon cinnamon quills in warm amber veil",
    artwork: assetPath("/images/giftcards/card-cinnamon-harvest.webp"),
    isLight: false,
    textClass: "text-cream",
    accentClass: "text-gold-light",
    mutedClass: "text-sand/90",
    borderClass: "border-gold/50",
    canvasTextColor: "#F5EFE5",
    canvasAccentColor: "#E5CFA0",
    canvasMutedColor: "#EDE3D2",
  },
  {
    id: "misty-highlands",
    name: "Misty Hills of Ceylon",
    shortLabel: "Golden Dawn · Plantation",
    tagline: "Sun-drenched Southern Sri Lankan cinnamon hills at golden sunrise",
    artwork: assetPath("/images/giftcards/card-misty-highlands.webp"),
    isLight: false,
    textClass: "text-cream",
    accentClass: "text-gold-light",
    mutedClass: "text-sand/90",
    borderClass: "border-gold/45",
    canvasTextColor: "#F5EFE5",
    canvasAccentColor: "#E5CFA0",
    canvasMutedColor: "#F0E5D5",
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
