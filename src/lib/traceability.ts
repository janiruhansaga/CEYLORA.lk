import fs from "fs";
import path from "path";

export interface BatchRecord {
  batchCode: string;
  productName: string;
  edition: string;
  volumeMl: number;
  originRegion: string;
  harvestSeason?: string;
  bottlingDate?: string;
  packagingSpec?: string;
  qualityStatus: string;
  notes?: string;
}

export interface BatchRegistryFile {
  schemaVersion: string;
  notes?: string;
  batches: BatchRecord[];
}

export interface BatchLookupResult {
  queriedCode: string;
  normalizedCode: string;
  validFormat: boolean;
  found: boolean;
  verified: boolean;
  record: BatchRecord | null;
  message: string;
}

const BATCH_CODE_REGEX = /^[A-Z0-9][A-Z0-9-]{2,31}$/;

export function normalizeBatchCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, "-");
}

export function isValidBatchCodeFormat(code: string): boolean {
  return BATCH_CODE_REGEX.test(code);
}

export function readBatchRegistry(): BatchRecord[] {
  try {
    const filePath = path.join(process.cwd(), "data", "batches.json");
    if (!fs.existsSync(filePath)) return [];
    const content = fs.readFileSync(filePath, "utf-8");
    const parsed = JSON.parse(content) as BatchRegistryFile;
    return Array.isArray(parsed.batches) ? parsed.batches : [];
  } catch {
    return [];
  }
}

export function lookupBatchCode(rawCode: string): BatchLookupResult {
  const normalizedCode = normalizeBatchCode(rawCode);

  if (!normalizedCode || !isValidBatchCodeFormat(normalizedCode)) {
    return {
      queriedCode: rawCode,
      normalizedCode,
      validFormat: false,
      found: false,
      verified: false,
      record: null,
      message:
        "Please enter a valid batch code (3–32 letters, numbers, or hyphens, such as CEY-2026-001).",
    };
  }

  const registry = readBatchRegistry();
  const match =
    registry.find(
      (entry) => normalizeBatchCode(entry.batchCode) === normalizedCode
    ) ?? null;

  if (!match) {
    return {
      queriedCode: rawCode,
      normalizedCode,
      validFormat: true,
      found: false,
      verified: false,
      record: null,
      message:
        "No verified production batch record currently matches this code in the CEYLORA registry. CEYLORA never confirms authenticity unless an official batch record is present. Please double-check the code on your box or contact our concierge with your purchase details.",
    };
  }

  return {
    queriedCode: rawCode,
    normalizedCode,
    validFormat: true,
    found: true,
    verified: true,
    record: match,
    message: "Verified production batch record located in the CEYLORA registry.",
  };
}
