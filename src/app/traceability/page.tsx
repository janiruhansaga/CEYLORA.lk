import type { Metadata } from "next";
import { lookupBatchCode } from "@/lib/traceability";
import { TraceabilityExperience } from "@/components/TraceabilityExperience";

export const metadata: Metadata = {
  title: "Every Bottle Has a Story — QR Traceability",
  description:
    "Explore the Sri Lankan origin of CEYLORA Ceylon cinnamon, our ingredient journey, five-stage production craft, eco-conscious packaging, and production batch registry.",
};

interface TraceabilityPageProps {
  searchParams: Promise<{ batch?: string }>;
}

export default async function TraceabilityPage({
  searchParams,
}: TraceabilityPageProps) {
  const params = await searchParams;
  const initialBatch = params.batch?.trim() ?? "";
  const initialLookup = initialBatch ? lookupBatchCode(initialBatch) : null;

  return (
    <TraceabilityExperience
      initialBatchCode={initialBatch}
      initialLookup={initialLookup}
    />
  );
}
