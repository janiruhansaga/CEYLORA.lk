import type { Metadata } from "next";
import { BoutiqueStoreSection } from "@/components/BoutiqueStoreSection";
import { GiftCardBuilderSection } from "@/components/GiftCardBuilderSection";

export const metadata: Metadata = {
  title: "Boutique Store — Shop CEYLORA Perfumes",
  description:
    "Shop all four signature 30ml CEYLORA Eau de Parfum editions—Ceylon Cinnamon, Golden Vanilla, Sunlit Citrus, and Resinous Woody.",
};

export default function StorePage() {
  return (
    <>
      <BoutiqueStoreSection standalone />
      <GiftCardBuilderSection />
    </>
  );
}
