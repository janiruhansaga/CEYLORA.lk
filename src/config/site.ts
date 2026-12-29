export interface SocialLinkConfig {
  id: "instagram" | "facebook" | "tiktok";
  label: string;
  url: string | null;
  envVar: string;
}

const cleanUrl = (value: string | undefined): string | null => {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
};

export const siteConfig = {
  brandName: "CEYLORA",
  mainTagline: "The Soul of Ceylon",
  secondaryTagline: "Fragrance of Sri Lanka",
  philosophy: "Take a little piece of Ceylon with you...",
  quote: "More than a perfume... A piece of Sri Lanka.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://ceylora.lk",
  contact: {
    conciergeEmail:
      process.env.NEXT_PUBLIC_CONTACT_EMAIL || "concierge@ceylora.lk",
    partnershipsEmail:
      process.env.NEXT_PUBLIC_PARTNERSHIPS_EMAIL || "partnerships@ceylora.lk",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "078 335 1453",
    whatsappLocal: "0783351453",
    whatsappDisplay: "078 335 1453",
    whatsappInternational: "94783351453",
    location: process.env.NEXT_PUBLIC_LOCATION || "Colombo, Sri Lanka",
  },
  social: [
    {
      id: "instagram",
      label: "Instagram",
      url: cleanUrl(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM),
      envVar: "NEXT_PUBLIC_SOCIAL_INSTAGRAM",
    },
    {
      id: "facebook",
      label: "Facebook",
      url: cleanUrl(process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK),
      envVar: "NEXT_PUBLIC_SOCIAL_FACEBOOK",
    },
    {
      id: "tiktok",
      label: "TikTok",
      url: cleanUrl(process.env.NEXT_PUBLIC_SOCIAL_TIKTOK),
      envVar: "NEXT_PUBLIC_SOCIAL_TIKTOK",
    },
  ] as SocialLinkConfig[],
  navigation: [
    { label: "Home", href: "/" },
    { label: "Our Story", href: "/story" },
    { label: "The Fragrance", href: "/fragrance" },
    { label: "Store", href: "/store" },
    { label: "Gift Card", href: "/gift-card" },
    { label: "Traceability", href: "/traceability" },
    { label: "Sustainability", href: "/sustainability" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
