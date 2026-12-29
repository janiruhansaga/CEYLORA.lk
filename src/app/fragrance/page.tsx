import type { Metadata } from "next";
import { FragranceSection } from "@/components/FragranceSection";

export const metadata: Metadata = {
  title: "The Fragrance — Four Notes in Golden Harmony",
  description:
    "Explore CEYLORA Signature Eau de Parfum and its four Sri Lankan botanical notes: Ceylon Cinnamon, Vanilla, Citrus, and Resinous Woods.",
};

export default function FragrancePage() {
  return (
    <div className="bg-espresso pt-8 sm:pt-12">
      <FragranceSection />
    </div>
  );
}
