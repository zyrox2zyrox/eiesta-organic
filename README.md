# Eiesta Organic — website rebuild

A fresh Next.js 14 + TypeScript website for Eiesta Organic, designed for Vercel.

## Run locally

1. Install Node.js 18.17 or newer.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Visit http://localhost:3000.

## Deploy to Vercel

1. Create a GitHub account (if you do not already have one).
2. Create a new GitHub repository and upload the contents of this folder.
3. Sign in at https://vercel.com/ with GitHub.
4. Choose **Add New → Project**, import the repository and keep the detected Next.js settings.
5. Click **Deploy**. Vercel will provide a temporary `*.vercel.app` address.

No environment variables are required for this first version.

## Important before going live

- Product names, pack sizes and LKR prices are transcribed from the public Eiesta website as observed on 19 Dec 2026. Confirm all prices and descriptions before accepting orders.
- Product and editorial photographs currently use illustrative Unsplash image URLs. Replace these with Eiesta's own product and farm photographs before production launch.
- The WhatsApp number is set to +94 70 636 3303.
- The community invite currently uses a generic WhatsApp group URL. Replace it with the real invite link.
- Fresh Harvest and Earth & Craft are enquiry-led collections because the live site does not list individual products for them.
- The enquiry form opens a pre-filled WhatsApp message; it does not store customer data.

## Project structure

- `app/page.tsx` — full home page, product catalogue, filters, product detail modal and WhatsApp enquiry form.
- `app/globals.css` — responsive visual design.
- `app/layout.tsx` — metadata and root layout.


## Brand identity
The supplied official Elesto — Trusted Farmers’ Network logo is included at `public/elesto-trusted-farmers-network.png` and used in the site header and footer. The original artwork is retained; white canvas pixels are transparent for clean placement on the site backgrounds.
