# CEYLORA — The Soul of Ceylon

Official luxury fragrance web experience for **CEYLORA — The Soul of Ceylon** (*Fragrance of Sri Lanka*).

## Tech Stack
- **Next.js (App Router) + TypeScript**
- **Tailwind CSS v4** with bespoke CEYLORA editorial color tokens
- **GSAP + ScrollTrigger** with `prefers-reduced-motion` support
- **Optimized WebP photography** (`public/images/`) with Next.js Image AVIF/WebP delivery

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Configuration (`.env.local`)

Copy `.env.example` to `.env.local` and configure:
- `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_PARTNERSHIPS_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`
- Official social links: `NEXT_PUBLIC_SOCIAL_INSTAGRAM`, `NEXT_PUBLIC_SOCIAL_FACEBOOK`, `NEXT_PUBLIC_SOCIAL_TIKTOK`
- Optional inquiry relay webhook: `PARTNERSHIP_WEBHOOK_URL` and `PARTNERSHIP_WEBHOOK_SECRET` (validated partnership enquiries are forwarded to this webhook and logged locally to `data/inquiries.ndjson` when writable).

## QR Bottle Traceability (`data/batches.json`)

The `/traceability`, `/traceability?batch=CODE`, and `/traceability/[batchId]` routes query `data/batches.json` via `src/lib/traceability.ts` and `/api/traceability`.

- Unregistered codes are **never** marked as verified.
- To activate live verification for a real production lot, add its record to the `batches` array in `data/batches.json` (or connect your production database in `src/lib/traceability.ts`).
