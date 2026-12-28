import { NextResponse } from "next/server";
import { lookupBatchCode } from "@/lib/traceability";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const batch = searchParams.get("batch") ?? "";

  if (!batch.trim()) {
    return NextResponse.json(
      {
        error: "Please provide a batch query parameter (e.g. ?batch=CEY-2026-001).",
      },
      { status: 400 }
    );
  }

  const result = lookupBatchCode(batch);

  return NextResponse.json(result, {
    status: result.validFormat ? 200 : 400,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
