import type { Metadata } from "next";
import { lookupBatchCode } from "@/lib/traceability";
import { TraceabilityExperience } from "@/components/TraceabilityExperience";

interface BatchPageProps {
  params: Promise<{ batchId: string }>;
}

export async function generateMetadata({
  params,
}: BatchPageProps): Promise<Metadata> {
  const { batchId } = await params;
  const decoded = decodeURIComponent(batchId);
  return {
    title: `Batch ${decoded} — QR Traceability`,
    description: `Traceability passport and batch record lookup for CEYLORA code ${decoded}.`,
  };
}

export default async function TraceabilityBatchPage({
  params,
}: BatchPageProps) {
  const { batchId } = await params;
  const decoded = decodeURIComponent(batchId);
  const initialLookup = lookupBatchCode(decoded);

  return (
    <TraceabilityExperience
      initialBatchCode={decoded}
      initialLookup={initialLookup}
    />
  );
}
