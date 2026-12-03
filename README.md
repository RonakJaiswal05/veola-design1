# Veola website, Concept A: "The stand"

A design concept for the Veola website (combed compact cotton yarn, an Indorama product), prepared by Zik Digital for review. The site is built like Veola's stand at a yarn trade fair:

- white stand walls with fine panel joints;
- backlit "lightbox" walls of real Indorama photography;
- three hanging signs for the units;
- a Deep Teal counter that asks the first thing a buyer is asked at a stand: "What are you making?". Pick a fabric (single jersey, rib, interlock, poplin, chambray, oxford) and the counter answers with the Veola yarn that fits, its finish and the unit that spins it. A sample request is already filled in.

This is a draft for review. It is not indexed by search engines (`noindex, nofollow`, a disallow-all `robots.txt` and an `X-Robots-Tag` header).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Next.js (App Router) + TypeScript, plain CSS with the Veola colour tokens as CSS variables (`app/globals.css`). Fonts are self-hosted Noto Sans Display and Noto Sans (`@fontsource`).

## Where things live

- `content/data.ts`: every fact, label, figure and photograph on the site, in one typed file. Values still waiting for Indorama are `null` (type `TBC`) and render as neutral "To be confirmed by Indorama" placeholders, so real data drops in here in one place.
- `components/Counter.tsx`: the fabric finder ("What are you making?") on the homepage.
- `components/Stand.tsx`: lightbox photographs, the bale-to-cone stations, the hanging unit signs and the empty lightbox used for units without photography.
- `public/images/stand/`: real Indorama photography from the client SharePoint.
  - Indonesia unit: the "JPEG Edited" set and the 2023 drone set.
  - Uzbekistan unit: stills from the IKT film, with frames chosen to avoid burned-in subtitles and on-screen figures.
  - Turkey: no photography yet. The Turkey unit shows a designed placeholder and never borrows another unit's photos.
- `app/api/enquiry/route.ts`: validates the enquiry form and logs the payload server-side. No email is sent yet (inboxes to be confirmed). `/enquire?yarn=…&type=Sample&fabric=…` pre-fills the form.
- `legacyRedirects` in `content/data.ts` (applied in `next.config.ts`): old veola.co URL redirects, kept but disabled (`LEGACY_REDIRECTS_ENABLED = false`) until the real launch.
