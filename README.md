# Veola website, Concept A: "Strand"

A design concept for the Veola website (combed compact cotton yarn, an Indorama product), prepared by Zik Digital for review. Light, precise and diagrammatic: the whole site is built around the difference between conventional ring yarn and Veola compact yarn, drawn as one strand across the homepage.

This is a draft for review. It is not indexed by search engines (`noindex, nofollow`, a disallow-all `robots.txt` and an `X-Robots-Tag` header).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Next.js (App Router) + TypeScript, plain CSS with the Veola colour tokens as CSS variables (`app/globals.css`). Fonts are self-hosted Noto Sans Display and Noto Sans (`@fontsource`).

## Where things live

- `content/data.ts`: every fact, label and figure on the site, in one typed file. Values still waiting for Indorama are `null` (type `TBC`) and render as neutral "To be confirmed by Indorama" placeholders, so real data drops in here in one place.
- `lib/strand.ts`, `components/Strand.tsx`: the generated yarn-strand SVG (homepage hero, comparison panels, 404).
- `app/api/enquiry/route.ts`: validates the enquiry form and logs the payload server-side. No email is sent yet (inboxes to be confirmed).
- `legacyRedirects` in `content/data.ts` (applied in `next.config.ts`): old veola.co URL redirects, kept but disabled (`LEGACY_REDIRECTS_ENABLED = false`) until the real launch.
- `public/images/`: placeholder mill photographs. Replace with full-resolution Indorama photography; each unit can take its own photos in `content/data.ts`.
