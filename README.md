# Indian Original Importer — Product Verification

A one-page, responsive product-authentication website built with Next.js App Router, React, TypeScript and plain CSS. The verification flow connects directly to the existing Supabase Edge Function; this project does not create or modify the database, codes, Edge Function, or Resend integration.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

`NEXT_PUBLIC_VERIFY_URL` is optional. If it is not set, the app uses the existing verification endpoint:

`https://cvvvwuxycxeesklhnmxd.supabase.co/functions/v1/verify-product`

The browser sends only the two established actions:

- `check`: `{ "action": "check", "code": "13 digits" }`
- `complete`: `{ "action": "complete", "code": "13 digits", "name": "...", "email": "..." }`

No Supabase keys, service-role keys, or Resend API keys are included. The Edge Function remains responsible for code validation, one-time use, verification completion, and email sending. The UI only displays the success screen when the response status is exactly `verified`. Invalid codes and server/network errors have separate messages.

## Deploy to GitHub and Vercel

1. Extract this ZIP. The project files are directly at the ZIP root; `package.json` is at the top level.
2. Create a new GitHub repository and upload/push all extracted project files to its root.
3. In Vercel, choose **Add New → Project**, import the GitHub repository, and keep the detected Next.js settings.
4. No environment variable is required for the default endpoint. If you want to override it, add `NEXT_PUBLIC_VERIFY_URL` with the Edge Function URL in Vercel Project Settings → Environment Variables.
5. Deploy. Vercel will run `npm install` and `npm run build`.

## Included image assets

All referenced assets are included in `public/`:

- `hero-banner.png` — 1672 × 941 hero artwork with brand mark, athletes and product imagery
- `banner-1.webp`, `banner-2.webp` — promotional banners
- `bg-products.webp` — subtle background texture for the product section
- `product-1.webp` through `product-4.webp` — product-pack photos supplied for the product cards
- `gallery-1.png` through `gallery-4.png` — fitness lifestyle gallery images

To replace an image later, keep the same filename and path. The four product cards intentionally use generic labels (`Product 1`–`Product 4`) rather than inventing product names.

## Project structure

```text
.
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Banners.tsx
│   ├── Footer.tsx
│   ├── Gallery.tsx
│   ├── ProductGrid.tsx
│   └── VerifyCard.tsx
├── public/
│   ├── hero-banner.png
│   ├── banner-1.webp
│   ├── banner-2.webp
│   ├── bg-products.webp
│   ├── product-1.webp ... product-4.webp
│   └── gallery-1.png ... gallery-4.png
├── .env.example
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Notes

- The support phone number and email are clearly marked editable placeholders in `components/Footer.tsx`.
- Footer policy links are placeholders (`#`) as requested.
- No analytics, localStorage, mock verification data, admin dashboard, or extra navigation pages are included.
