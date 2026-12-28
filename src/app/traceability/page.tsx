import { Suspense } from "react";
import type { Metadata } from "next";
import { TraceabilityExperience } from "@/components/TraceabilityExperience";

export const metadata: Metadata = {
  title: "Every Bottle Has a Story — QR Traceability",
  description:
    "Explore the Sri Lankan origin of CEYLORA Ceylon cinnamon, our ingredient journey, five-stage production craft, eco-conscious packaging, and production batch registry.",
};

export default function TraceabilityPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-espresso-deep pt-36 text-center text-sand/70 text-sm">
          Loading CEYLORA Traceability Passport...
        </div>
      }
    >
      <TraceabilityExperience />
    </Suspense>
  );
}
