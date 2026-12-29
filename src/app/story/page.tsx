import type { Metadata } from "next";
import { StorySection } from "@/components/StorySection";
import { CinematicStorySection } from "@/components/CinematicStorySection";

export const metadata: Metadata = {
  title: "Our Story — Born from the Soul of Ceylon",
  description:
    "Discover the heritage of true Sri Lankan Cinnamomum verum, generational cinnamon peelers, and the five-stage artisanal journey behind every CEYLORA flacon.",
};

export default function StoryPage() {
  return (
    <div className="bg-cream pt-24 sm:pt-28">
      <StorySection />
      <CinematicStorySection />
    </div>
  );
}
