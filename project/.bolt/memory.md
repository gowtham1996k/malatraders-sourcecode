# Project memory

## Product intent & audience

- Malatraders: textile knitting machinery manufacturer/dealer (B2B)
- Sells circular knitting machines and related equipment (9 products scraped from legacy site)
- Audience: textile manufacturers, knit fabric producers, fabric mills
- Has export markets (global presence)

## Brand personality & voice

- Industrial B2B manufacturing; professional, technical, trustworthy
- Emphasis on engineering quality and craftsmanship (cast-iron frames, CNC-ground cams, oil-soaked gears)

## Visual design & UX direction

- Vite + React + Tailwind CSS + Lucide React icons; `@/` path alias for imports
- ProductModal component shows technical spec tables + "Available Variants" chips
- Page sections: hero, products, testimonials, global presence, contact
- Testimonials placed between Global Presence and Contact
- Production-quality, non-cookie-cutter aesthetic expected

## Decisions, constraints & rationale

- Legacy site content scraped and saved to `legacy-site-content.md` as reference source
- Real technical specs folded into product modals: model, cylinder diameter, gauge, feeder count, supported raw materials
- Variant chips added: terry/loop-pile, three-thread fleece, striper, interlock, transfer rib, etc.
- Product descriptions rewritten from legacy feature lists (three-position knit/tuck/miss needle selection, USB pattern loading)
- 5 verified customer testimonials added (e.g., Mani of JKR Fabric, Uthaya Kumar of SSR Knit)
- Contact corrected from legacy: hours Mon–Sat 9am–8pm, PIN code 641604, two phone numbers
- Do not install extra UI/icon packages beyond what template provides

## Open questions & assumptions

- Legacy About page has photo captions naming individuals ("Ramraj Cotton — Managing Director", a SIMMA Association president, "Mohan Raj — Ganani Knits") — excluded as unverified; needs owner confirmation before adding
- Assuming scraped legacy specs are current; may need owner to verify/update model numbers and specifications