import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Cinzel, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { assetPath } from "@/lib/assets";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StoreProvider } from "@/context/StoreContext";
import { CartDrawer } from "@/components/CartDrawer";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cinzel",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "CEYLORA — The Soul of Ceylon | Luxury Fragrance of Sri Lanka",
    template: "%s | CEYLORA — The Soul of Ceylon",
  },
  description:
    "CEYLORA is a luxury Sri Lankan fragrance house anchored in authentic Ceylon cinnamon, warm vanilla, luminous citrus, and resinous woods. More than a perfume... A piece of Sri Lanka.",
  keywords: [
    "CEYLORA",
    "The Soul of Ceylon",
    "Ceylon cinnamon perfume",
    "Sri Lankan luxury fragrance",
    "Eau de Parfum Sri Lanka",
    "Cinnamomum verum fragrance",
    "luxury perfume Sri Lanka",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "CEYLORA — The Soul of Ceylon",
    title: "CEYLORA — The Soul of Ceylon | Fragrance of Sri Lanka",
    description:
      "More than a perfume... A piece of Sri Lanka. Discover CEYLORA Signature 30ml Eau de Parfum crafted around authentic Ceylon cinnamon.",
    images: [
      {
        url: assetPath("/images/packaging-luxury.webp"),
        width: 1152,
        height: 864,
        alt: "CEYLORA Signature 30ml Eau de Parfum and warm-cream luxury presentation box",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CEYLORA — The Soul of Ceylon",
    description:
      "More than a perfume... A piece of Sri Lanka. Luxury fragrance inspired by authentic Ceylon cinnamon.",
    images: [assetPath("/images/packaging-luxury.webp")],
  },
};

export const viewport: Viewport = {
  themeColor: "#241711",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${cinzel.variable} ${jakarta.variable}`}
    >
      <body className="bg-espresso text-cream font-sans antialiased selection:bg-gold/30 selection:text-cream">
        <StoreProvider>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <CartDrawer />
          <FloatingWhatsAppButton />
        </StoreProvider>
      </body>
    </html>
  );
}
