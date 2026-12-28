import { HeroSection } from "@/components/HeroSection";
import { StorySection } from "@/components/StorySection";
import { FragranceSection } from "@/components/FragranceSection";
import { BoutiqueStoreSection } from "@/components/BoutiqueStoreSection";
import { GiftCardBuilderSection } from "@/components/GiftCardBuilderSection";
import { CinematicStorySection } from "@/components/CinematicStorySection";
import { TraceabilityBridgeSection } from "@/components/TraceabilityBridgeSection";
import { SustainabilitySection } from "@/components/SustainabilitySection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StorySection />
      <FragranceSection />
      <BoutiqueStoreSection />
      <GiftCardBuilderSection />
      <CinematicStorySection />
      <TraceabilityBridgeSection />
      <SustainabilitySection />
      <ContactSection />
    </>
  );
}
