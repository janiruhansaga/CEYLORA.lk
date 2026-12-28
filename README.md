# CEYLORA — The Soul of Ceylon

Official luxury fragrance web experience for **CEYLORA — The Soul of Ceylon** (*Fragrance of Sri Lanka*).

## Live Hosting (GitHub Pages)

This repository includes an automated GitHub Actions deployment workflow (`.github/workflows/deploy.yml`) that builds the Next.js static export (`out/`) and publishes it directly to GitHub Pages.

To enable it once in GitHub:
1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Push to `main` (or trigger **Deploy CEYLORA to GitHub Pages** manually in the **Actions** tab).

> If you later connect a custom domain (`ceylora.lk`), change `NEXT_PUBLIC_BASE_PATH` in `.github/workflows/deploy.yml` to `""`.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Configuration (`.env.local` / GitHub Repository Variables)

Copy `.env.example` to `.env.local` (or set matching GitHub Actions **Repository Variables**):
- `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_PARTNERSHIPS_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`
- Official social links: `NEXT_PUBLIC_SOCIAL_INSTAGRAM`, `NEXT_PUBLIC_SOCIAL_FACEBOOK`, `NEXT_PUBLIC_SOCIAL_TIKTOK`
- Optional form submission endpoint: `NEXT_PUBLIC_CONTACT_ENDPOINT` (e.g. Formspree or custom webhook; if unset, the form generates a pre-filled partnership email draft directly to `partnerships@ceylora.lk`).

## QR Bottle Traceability (`data/batches.json`)

The `/traceability` and `/traceability?batch=CODE` routes query `data/batches.json` via `src/lib/traceability.ts`.

- Unregistered codes are **never** marked as verified.
- To activate live verification for a real production lot, add its record to the `batches` array in `data/batches.json` and push to `main`.
