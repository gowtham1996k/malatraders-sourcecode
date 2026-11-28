# Mala Traders — Premium Industrial Website

A modern, enterprise-grade B2B website for **Mala Traders**, a textile machinery
import & export company based in Tiruppur, Tamil Nadu, India (est. 2012).

## Features

- Sticky navigation with scroll-spy section highlighting and a mobile menu
- Full-screen hero with animated knitting-loop backdrop
- Company highlights strip, About section with custom facility illustration
- Machinery catalogue with category filtering, product detail modals and
  per-product enquiry modals (backed by a Supabase `enquiries` table)
- Global Presence section with an animated hub-and-spoke network map
- Contact section with click-to-call, click-to-email, Google Maps embed,
  WhatsApp enquiry integration and a full business enquiry form
- Back-to-top button, scroll-triggered reveal animations, reduced-motion support
- SEO metadata, Open Graph tags, JSON-LD organization structured data, custom favicon
- All product visuals are original SVG illustrations — no external image
  dependencies, so nothing can break

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Lucide React icons
- Supabase (enquiry form storage)

## Getting Started

```bash
npm install
npm run dev
```

The site runs locally at the address shown in your terminal (normally
`http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── App.tsx                      # Page assembly
├── index.css                    # Theme tokens, buttons, animations
├── data/
│   ├── products.ts              # Centralized product catalogue (edit here)
│   └── geo.ts                   # International market list
├── lib/
│   ├── site.ts                  # Company info, nav links, WhatsApp helpers
│   └── supabase.ts              # Supabase client
├── hooks/
│   └── useReveal.ts             # Scroll-triggered reveal animation hook
└── components/
    ├── Navbar.tsx
    ├── Hero.tsx
    ├── Highlights.tsx
    ├── About.tsx
    ├── ProductCatalogue.tsx
    ├── ProductCard.tsx
    ├── ProductModal.tsx         # Product detail + enquiry modal
    ├── WhyChooseUs.tsx
    ├── GlobalPresence.tsx
    ├── Contact.tsx
    ├── Footer.tsx
    ├── BackToTop.tsx
    └── MachineArt.tsx           # SVG machine illustration system
```

## Updating Products

Open `src/data/products.ts` and edit the `PRODUCTS` array. Each product has a
name, category, summary, longer description and an illustration style. Categories
are listed in `CATEGORIES` and feed the filter bar automatically.

## Enquiries

Enquiries submitted through the contact form and product modals are stored in a
Supabase table (with row-level security — the public can only insert, never read).
Connection details are read from environment variables (`VITE_SUPABASE_URL`,
`VITE_SUPABASE_ANON_KEY`).


## Recent visual and catalogue updates

- Added the Mala Traders logo extracted from the customer-provided `LOGOS.pdf` at `public/assets/brand/mala-traders-logo.png`.
- The Morton Rib Circular Knitting Machine photograph is included locally in `public/assets/machines/rib-circular-knitting-machine-real.webp` and a transparent cutout for the hero. Reference: https://www.mortonknitmachine.com/rib-circular-knitting-machine-product/
- Product cards now use the machine photographs bundled in `public/assets/machines/`.
- Fixed category filtering: filtered cards no longer depend on the one-time scroll reveal observer, which previously left newly rendered cards at `opacity: 0`. The product grid remounts on category changes and displays a live count.
- Added responsive card entrance transitions and textile/fabric photography in selected section backgrounds.

Run locally:
```bash
npm install
npm run dev
```

Build for hosting:
```bash
npm run build
```
The production site is generated in `dist/`.

Image rights: the Morton image and other supplier/product photographs are for demo/reference only. Confirm publication rights with the respective owners and replace remote stock/fabric photos with client-owned or licensed assets before production.


## Validation note

The category filter logic has been corrected so dynamically rendered product cards do not depend on the initial IntersectionObserver reveal pass. The Double Jersey category contains two products in the supplied catalogue, and All Products restores the full catalogue.

The source was reviewed after editing. A fresh production build could not be run in this environment because npm registry access was unavailable and the dependency installation timed out. On your laptop, run `npm install`, `npm run build`, and `npm run dev` to validate with the installed dependencies.

## Environment variables

Copy `.env.example` to `.env` and fill in your Supabase project URL and public anon key. Do not put a Supabase service-role key in a Vite `VITE_` variable.


## Supabase setup (for enquiry form submissions)

The site can now render without Supabase credentials. To enable enquiry form
submissions, copy `.env.example` to `.env` in the project root and set:

- `VITE_SUPABASE_URL` to your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` to your Supabase anon/public key

Then restart the Vite development server. Do not use a Supabase service-role key
in browser code. The `enquiries` table must exist and allow the intended insert
operation through your Supabase policies.


## Hero and navigation polish
The hero no longer uses the placeholder jersey stock image with visible watermark/text. It uses a clean textile-inspired gradient and the supplied machine cutout. The navigation now uses tighter spacing and keeps the desktop links on one line at common laptop/desktop widths.
