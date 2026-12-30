import { assetPath } from "@/lib/assets";

export interface StoreProduct {
  id: string;
  sku: string;
  category: "cinnamon" | "vanilla" | "citrus" | "woody";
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
      "CEYLORA 30ml perfume bottle beside its warm-cream cotton rigid presentation box",
  },
  {
    id: "ceylon-cinnamon",
    chapter: "03",
    label: "True Ceylon Cinnamon",
    caption: "Botanical Heritage",
    detail: "Southern Sri Lanka",
    image: assetPath("/images/macro-cinnamon.webp"),
    imageAlt:
      "Macro photography of authentic Sri Lankan Ceylon cinnamon fragrance inspiration",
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
    category: "cinnamon",
    name: "CEYLORA Ceylon Cinnamon",
    subtitle: "Signature Warm Amber Eau de Parfum",
    edition: "30ml Signature Perfume",
    volume: "30 ml",
    priceLkr: 14500,
    tag: "Flagship",
    description:
      "Our iconic 30ml beveled crystal perfume anchored in authentic Sri Lankan Ceylon cinnamon essence—honeyed spice, golden warmth, and lingering depth.",
    highlights: [
      "30ml Eau de Parfum",
      "Warm spiced amber accord",
      "QR batch traceability",
    ],
    image: assetPath("/images/bottles/bottle-cinnamon.webp"),
    imageAlt: "CEYLORA Ceylon Cinnamon 30ml Eau de Parfum crystal bottle",
    isCutout: true,
    auraColor: "rgba(224, 138, 60, 0.36)",
  },
  {
    id: "ceylora-vanilla-30ml",
    sku: "CEY-VAN-30",
    category: "vanilla",
    name: "CEYLORA Golden Vanilla",
    subtitle: "Velvety Orchid & Bean Eau de Parfum",
    edition: "30ml Signature Perfume",
    volume: "30 ml",
    priceLkr: 14900,
    tag: "Velvet Sweet",
    description:
      "Silky vanilla bean and luminous Ceylon vanilla orchid blended over warm golden amber for an intimate, smooth evening signature perfume.",
    highlights: [
      "30ml Eau de Parfum",
      "Smooth sweet vanilla accord",
      "Warm-cream cotton box",
    ],
    image: assetPath("/images/bottles/bottle-vanilla.webp"),
    imageAlt: "CEYLORA Golden Vanilla 30ml Eau de Parfum crystal bottle",
    isCutout: true,
    auraColor: "rgba(238, 198, 120, 0.36)",
  },
  {
    id: "ceylora-citrus-30ml",
    sku: "CEY-CIT-30",
    category: "citrus",
    name: "CEYLORA Sunlit Citrus",
    subtitle: "Radiant Tropical Zest Eau de Parfum",
    edition: "30ml Signature Perfume",
    volume: "30 ml",
    priceLkr: 14200,
    tag: "Fresh & Vibrant",
    description:
      "Bright morning sunlight over dew-washed Ceylon groves—sparkling golden citrus zest balanced with soft spiced amber in a crisp Eau de Parfum.",
    highlights: [
      "30ml Eau de Parfum",
      "Crisp sunlit citrus accord",
      "Long-lasting EDP trail",
    ],
    image: assetPath("/images/bottles/bottle-citrus.webp"),
    imageAlt: "CEYLORA Sunlit Citrus 30ml Eau de Parfum crystal bottle",
    isCutout: true,
    auraColor: "rgba(248, 174, 58, 0.4)",
  },
  {
    id: "ceylora-woody-30ml",
    sku: "CEY-WOD-30",
    category: "woody",
    name: "CEYLORA Resinous Woody",
    subtitle: "Aged Timber & Amber Eau de Parfum",
    edition: "30ml Reserve Perfume",
    volume: "30 ml",
    priceLkr: 15500,
    tag: "Deep & Elegant",
    description:
      "Grounded Sri Lankan sandalwood, warm cedar notes, and glowing golden amber resin crafted into a refined, unforgettable reserve perfume.",
    highlights: [
      "30ml Reserve Eau de Parfum",
      "Warm woods & amber resin",
      "QR traceability ready",
    ],
    image: assetPath("/images/bottles/bottle-woody.webp"),
    imageAlt: "CEYLORA Resinous Woody 30ml Eau de Parfum crystal bottle",
    isCutout: true,
    auraColor: "rgba(186, 102, 48, 0.38)",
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
