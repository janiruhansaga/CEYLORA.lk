import type { Metadata } from "next";
import { SustainabilitySection } from "@/components/SustainabilitySection";
import { TraceabilityBridgeSection } from "@/components/TraceabilityBridgeSection";

export const metadata: Metadata = {
  title: "Sustainability — Rooted in Ceylon",
  description:
    "Learn how CEYLORA partners with Sri Lankan cinnamon growers, champions responsible botanical sourcing, and crafts eco-conscious packaging with batch traceability.",
};

export default function SustainabilityPage() {
  return (
    <div className="bg-cream pt-8 sm:pt-12">
      <SustainabilitySection />
      <TraceabilityBridgeSection />
    </div>
  );
}
