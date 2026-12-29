import { assetPath } from "@/lib/assets";

export interface ProductionStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
  image: string;
  imageAlt: string;
}

export interface FragranceNote {
  id: string;
  name: string;
  shortName: string;
  role: "Signature Heart" | "Warm Base" | "Luminous Top" | "Velvet Dry-Down";
  character: string;
  description: string;
  botanical: string;
  image: string;
  imageAlt: string;
  bottleImage: string;
  bottleAlt: string;
  accentColor: string;
  auraColor: string;
}

export interface EditorialChapter {
  id: string;
  chapter: string;
  eyebrow: string;
  headline: string;
  body: string;
  quote: string;
  image: string;
  imageAlt: string;
  align: "left" | "right" | "center";
}

export interface SustainabilityPillar {
  number: string;
  title: string;
  description: string;
}

export const productionStages: ProductionStage[] = [
  {
    number: "01",
    title: "SOURCING",
    subtitle: "Authentic Ceylon Cinnamon",
    description: "Ethically sourced Ceylon cinnamon.",
    detail:
      "Hand-selected true Cinnamomum verum quills harvested by skilled growers in Sri Lanka's historic southern spice estates, honoring generations of botanical stewardship.",
    image: assetPath("/images/plantation-heritage.webp"),
    imageAlt:
      "Sunlit Sri Lankan Ceylon cinnamon plantation terraced across misty emerald hills at golden hour",
  },
  {
    number: "02",
    title: "BLENDING",
    subtitle: "Olfactory Composition",
    description:
      "Carefully combining cinnamon, vanilla, citrus, and woody fragrance notes.",
    detail:
      "True Ceylon cinnamon's delicate sweet-spiced warmth is woven with velvety vanilla, sunlit citrus zest, and resinous woods to create an unmistakable signature accord.",
    image: assetPath("/images/macro-cinnamon-alt.webp"),
    imageAlt:
      "Macro view of multi-layered authentic Ceylon cinnamon quills and warm terracotta spice powder",
  },
  {
    number: "03",
    title: "PRODUCTION",
    subtitle: "Refined Maceration & Craft",
    description:
      "Transforming carefully selected ingredients into a refined fragrance.",
    detail:
      "Small-batch formulation and patient maturation allow each botanical note to harmonize smoothly, yielding luminous depth and enduring warmth on the skin.",
    image: assetPath("/images/harvest-craft.webp"),
    imageAlt:
      "Sri Lankan cinnamon artisan carefully peeling fine inner bark in warm golden morning light",
  },
  {
    number: "04",
    title: "TESTING",
    subtitle: "Verified Quality Standards",
    description:
      "Quality and safety testing according to the brand's verified standards.",
    detail:
      "Every production batch is reviewed for olfactory consistency, stability, and safety documentation before release, maintaining disciplined quality control without compromise.",
    image: assetPath("/images/harvest-craft-alt.webp"),
    imageAlt:
      "Artisanal inspection and preparation of hand-rolled Ceylon cinnamon bundles in a sunlit Sri Lankan workshop",
  },
  {
    number: "05",
    title: "PACKAGING",
    subtitle: "Eco-Conscious Luxury",
    description:
      "Presenting the fragrance in elegant, eco-conscious luxury packaging.",
    detail:
      "Housed in a weighty 30ml crystal glass flacon with a brushed muted-gold cap and textured warm-cream cotton presentation box bearing individual QR traceability.",
    image: assetPath("/images/packaging-luxury.webp"),
    imageAlt:
      "CEYLORA 30ml amber glass perfume bottle alongside its warm-cream cotton rigid box and Ceylon cinnamon sticks",
  },
];

export const fragranceNotes: FragranceNote[] = [
  {
    id: "cinnamon",
    name: "CEYLON CINNAMON",
    shortName: "Ceylon Cinnamon",
    role: "Signature Heart",
    character: "Warm & Exotic",
    botanical: "Cinnamomum verum · Sri Lanka",
    description:
      "Delicate, honeyed, and softly spiced—distinctly refined compared to sharper cassia. The radiant soul of the composition.",
    image: assetPath("/images/macro-cinnamon.webp"),
    imageAlt:
      "Macro photography of authentic paper-thin rolled Ceylon cinnamon quills and fine cinnamon powder",
    bottleImage: assetPath("/images/bottles/bottle-cinnamon.webp"),
    bottleAlt:
      "CEYLORA 30ml Ceylon Cinnamon amber perfume bottle surrounded by hand-rolled cinnamon quills and tropical blossom",
    accentColor: "#9B4F2E",
    auraColor: "rgba(224, 138, 60, 0.44)",
  },
  {
    id: "vanilla",
    name: "VANILLA",
    shortName: "Vanilla",
    role: "Warm Base",
    character: "Sweet & Smooth",
    botanical: "Cured Vanilla Pod & Orchid",
    description:
      "Silky, balsamic sweetness that wraps the spicy cinnamon heart in a lingering, golden-hour embrace.",
    image: assetPath("/images/macro-vanilla.webp"),
    imageAlt:
      "Close-up luxury photography of dark cured vanilla bean pods split open beside a warm-cream vanilla orchid",
    bottleImage: assetPath("/images/bottles/bottle-vanilla.webp"),
    bottleAlt:
      "CEYLORA 30ml Vanilla golden honey perfume bottle surrounded by dark cured vanilla pods and creamy vanilla orchid",
    accentColor: "#DCC9AE",
    auraColor: "rgba(238, 198, 120, 0.44)",
  },
  {
    id: "citrus",
    name: "CITRUS",
    shortName: "Citrus",
    role: "Luminous Top",
    character: "Fresh & Vibrant",
    botanical: "Sunlit Tropical Zest",
    description:
      "A bright, sparkling opening reminiscent of morning sunlight breaking over Ceylon's dew-washed botanical groves.",
    image: assetPath("/images/macro-citrus.webp"),
    imageAlt:
      "Moody macro photography of glistening golden citrus slices against dark espresso slate",
    bottleImage: assetPath("/images/bottles/bottle-citrus.webp"),
    bottleAlt:
      "CEYLORA 30ml Citrus sunlit citrine perfume bottle surrounded by fresh Ceylon orange wedges and citrus leaves",
    accentColor: "#B89A62",
    auraColor: "rgba(248, 174, 58, 0.48)",
  },
  {
    id: "woody",
    name: "WOODY",
    shortName: "Woody",
    role: "Velvet Dry-Down",
    character: "Deep & Elegant",
    botanical: "Warm Woods & Amber Resin",
    description:
      "Grounded, resinous timber notes that lend structure, poise, and quiet sophistication long after the first impression.",
    image: assetPath("/images/macro-woody.webp"),
    imageAlt:
      "Macro photography of aged warm cedarwood shavings and glistening golden amber resin droplets on volcanic stone",
    bottleImage: assetPath("/images/bottles/bottle-woody.webp"),
    bottleAlt:
      "CEYLORA 30ml Woody smoked mahogany perfume bottle surrounded by sculpted sandalwood curls and golden amber resin",
    accentColor: "#A94E32",
    auraColor: "rgba(186, 102, 48, 0.44)",
  },
];

export const productHighlights = [
  {
    title: "Natural Ingredients",
    detail:
      "Inspired by and anchored in authentic Sri Lankan Ceylon cinnamon paired with refined botanical accords.",
  },
  {
    title: "Long-Lasting Fragrance",
    detail:
      "Formulated as a concentrated Eau de Parfum designed to unfold gracefully from sunlit citrus opening to warm woody dry-down.",
  },
  {
    title: "Dermatologically Tested",
    detail:
      "Dermatologically tested/safe, subject to verified product documentation and batch release review.",
  },
  {
    title: "Eco-Conscious Packaging",
    detail:
      "Thoughtfully crafted heavy glass flacon and tactile cream paperboard box designed to endure as a keepsake.",
  },
] as const;

export const editorialChapters: EditorialChapter[] = [
  {
    id: "chapter-highlands",
    chapter: "I",
    eyebrow: "THE ISLAND OF SPICE",
    headline: "Where Golden Sunlight Meets Mist-Draped Hills",
    body: "Across the verdant slopes of Sri Lanka, monsoon rain and equatorial sun nurture a botanical treasure known to ancient mariners as true cinnamon—sweeter, softer, and infinitely more nuanced than any other spice on earth.",
    quote: "Born in the warm earth and emerald hills of Ceylon.",
    image: assetPath("/images/ceylon-landscape-1.webp"),
    imageAlt:
      "Sweeping golden-hour view across Sri Lanka's emerald highlands and mist-kissed mountain ridges",
    align: "left",
  },
  {
    id: "chapter-groves",
    chapter: "II",
    eyebrow: "THE SACRED GROVES",
    headline: "Harvested by Hand, Guided by Living Heritage",
    body: "In quiet shaded courtyards, artisans still peel each paper-thin layer of inner bark by hand—preserving centuries-old Sri Lankan craftsmanship that turns raw nature into quiet poetry.",
    quote: "Every quill carries the memory of human hands and golden dawn.",
    image: assetPath("/images/ceylon-landscape-2.webp"),
    imageAlt:
      "Golden sunbeams piercing a misty palm-lined Sri Lankan tropical spice garden overlooking terraced hills",
    align: "right",
  },
  {
    id: "chapter-keepsake",
    chapter: "III",
    eyebrow: "THE KEEPSAKE",
    headline: "Take a Little Piece of Ceylon With You",
    body: "Whether discovered on a coastal retreat in Galle, gifted across oceans, or worn as your daily signature, CEYLORA distills the warmth, hospitality, and timeless grace of Sri Lanka into 30ml of liquid amber.",
    quote: "More than a perfume... A piece of Sri Lanka.",
    image: assetPath("/images/packaging-luxury.webp"),
    imageAlt:
      "CEYLORA 30ml amber bottle and warm-cream textured presentation box illuminated by warm architectural sunlight",
    align: "center",
  },
];

export const sustainabilityPillars: SustainabilityPillar[] = [
  {
    number: "01",
    title: "Support for Local Farming Communities",
    description:
      "Working in respectful partnership with Sri Lankan cinnamon growers and traditional peelers so the craft and livelihoods behind authentic Ceylon cinnamon remain valued and resilient.",
  },
  {
    number: "02",
    title: "Responsible Sourcing",
    description:
      "Prioritizing genuine Sri Lankan Cinnamomum verum sourced with transparency, honoring seasonal harvesting cycles that protect the health of the soil and cinnamon estates.",
  },
  {
    number: "03",
    title: "Eco-Conscious Packaging",
    description:
      "Choosing tactile recyclable glass flacons and refined uncoated paperboard boxes over excess plastics—uniting modern luxury presentation with mindful material restraint.",
  },
  {
    number: "04",
    title: "Respect for Sri Lankan Heritage",
    description:
      "Celebrating Sri Lanka's authentic botanical identity on the world stage without caricature—telling the story of Ceylon with dignity, accuracy, and pride.",
  },
  {
    number: "05",
    title: "Long-Term Sustainability Vision",
    description:
      "Building batch-level QR traceability and transparent sourcing records so every future edition deepens accountability from plantation harvest to finished bottle.",
  },
];

export const partnershipSegments = [
  {
    title: "Hotels & Resorts",
    description:
      "Boutique hospitality suites, welcome gifting, curated spa boutiques, and signature destination retail.",
  },
  {
    title: "Tourism Businesses",
    description:
      "Curated Sri Lankan luxury keepsakes for discerning international travelers and private travel concierges.",
  },
  {
    title: "Gift Shops",
    description:
      "Design-led concept stores, airport duty-free showcases, and heritage lifestyle emporiums.",
  },
  {
    title: "Local Retailers",
    description:
      "Select perfumeries, department stores, and luxury boutiques across Colombo, Galle, Kandy, and beyond.",
  },
  {
    title: "International Stockists",
    description:
      "Niche fragrance boutiques and specialty lifestyle retailers introducing Sri Lankan haute parfumerie globally.",
  },
  {
    title: "Distribution Partners",
    description:
      "Regional luxury fragrance distributors committed to elevating authentic heritage brands.",
  },
] as const;

export const partnershipTypes = [
  "Hotels & Resorts",
  "Tourism Business",
  "Gift Shop / Concept Store",
  "Local Retailer",
  "International Stockist",
  "Distribution Partner",
  "Private / Press Enquiry",
] as const;
