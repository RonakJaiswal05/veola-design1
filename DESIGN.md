---
name: Veola Concept A "The stand"
description: Veola's trade-fair stand as a website; white laminate walls, backlit lightboxes of real Indorama mills, and a Deep Teal counter that asks what you are making.
colors:
  veola-teal: "#14a8a6"
  veola-teal-deep: "#0b6e6c"
  veola-teal-hover: "#095a58"
  veola-teal-tint: "#e8f6f6"
  veola-violet: "#7171b2"
  veola-lavender: "#aaaad5"
  veola-lavender-tint: "#e6e6f2"
  veola-cream-tint: "#fff7e8"
  ink: "#1f2a44"
  slate: "#5c6670"
  warm-grey: "#dddad3"
  warm-grey-30: "#f5f4f2"
  white: "#ffffff"
  indorama-blue: "#263a7f"
  error: "#b3261e"
typography:
  hero:
    fontFamily: "Noto Sans Display, Noto Sans, Arial, sans-serif"
    fontSize: "76px"
    fontWeight: 300
    lineHeight: "78px"
    letterSpacing: "-0.025em"
  page-title:
    fontFamily: "Noto Sans Display, Noto Sans, Arial, sans-serif"
    fontSize: "68px"
    fontWeight: 300
    lineHeight: "72px"
    letterSpacing: "-0.02em"
  statement:
    fontFamily: "Noto Sans Display, Noto Sans, Arial, sans-serif"
    fontSize: "48px"
    fontWeight: 300
    lineHeight: "54px"
    letterSpacing: "-0.015em"
  stand:
    fontFamily: "Noto Sans Display, Noto Sans, Arial, sans-serif"
    fontSize: "44px"
    fontWeight: 500
    lineHeight: "50px"
    letterSpacing: "-0.012em"
  counter-question:
    fontFamily: "Noto Sans Display, Noto Sans, Arial, sans-serif"
    fontSize: "32px"
    fontWeight: 500
    lineHeight: "38px"
    letterSpacing: "-0.01em"
  sign:
    fontFamily: "Noto Sans Display, Noto Sans, Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 500
    lineHeight: "30px"
  title:
    fontFamily: "Noto Sans Display, Noto Sans, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: "26px"
  lead:
    fontFamily: "Noto Sans, Arial, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: "30px"
  body:
    fontFamily: "Noto Sans, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: "28px"
  label:
    fontFamily: "Noto Sans, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: "20px"
  small:
    fontFamily: "Noto Sans, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "22px"
rounded:
  sm: "2px"
  dot: "50%"
spacing:
  "8": "8px"
  "16": "16px"
  "24": "24px"
  "32": "32px"
  "40": "40px"
  "48": "48px"
  "56": "56px"
  wall-pad-mobile: "64px"
  wall-pad-desktop: "96px"
  gutter-mobile: "20px"
  gutter-tablet: "32px"
  wrap: "1200px"
components:
  counter:
    backgroundColor: "{colors.veola-teal-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.sm}"
    padding: "36px 40px 40px"
  fabric-chip:
    textColor: "{colors.white}"
    rounded: "{rounded.sm}"
    padding: "8px 14px"
    height: "44px"
    typography: "{typography.label}"
  fabric-chip-checked:
    backgroundColor: "{colors.white}"
    textColor: "{colors.veola-teal-deep}"
  button-primary:
    backgroundColor: "{colors.veola-teal-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.veola-teal-hover}"
    textColor: "{colors.white}"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.veola-teal-deep}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "48px"
  button-inverse:
    backgroundColor: "{colors.white}"
    textColor: "{colors.veola-teal-deep}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "48px"
  button-inverse-hover:
    backgroundColor: "{colors.veola-teal-tint}"
    textColor: "{colors.veola-teal-hover}"
  spec-card:
    backgroundColor: "{colors.veola-teal-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "24px 24px 28px"
  sign-plate:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 18px 14px"
  empty-lightbox:
    backgroundColor: "{colors.veola-teal-tint}"
    textColor: "{colors.ink}"
    padding: "20px"
  enquiry-counter:
    backgroundColor: "{colors.veola-teal-deep}"
    textColor: "{colors.white}"
    padding: "96px 0"
  tag:
    backgroundColor: "{colors.veola-lavender-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "2px 10px"
    height: "28px"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: "48px"
---

# Design System: Veola Concept A "The stand"

## Overview

**Creative North Star: "The Stand"**

Technical yarn buyers meet suppliers at a trade-fair stand: a white wall, a backlit photograph of the mill, cones on a shelf, unit signs hanging overhead, and someone at the counter asking what you are making. The site is built as that stand. Pages are white laminate walls standing on a Warm Grey 30 floor; real Indorama photography hangs in square-cornered lightboxes with a white mat; the only Deep Teal surfaces are counters, the places where a visitor talks to Veola. The home page opens on the counter question, answered with the yarn that fits.

The stand has exactly four depths: floor (Warm Grey 30), wall (White), lightbox (photography) and counter (Deep Teal). Everything else is lettering, lines and labels on those depths: hanging sign plates on 1px Ink wires, Teal Tint spec cards hung from 1px Ink leader lines, a single unbroken Veola Teal line through the six bale-to-cone stations. Each wall carries one subject and leaves the rest empty. Missing data stays honest: "To be confirmed by Indorama" in Slate, a grey bar, or, where a unit has no photography, a designed empty lightbox.

Colour, type families, the 2px corner and logo usage are fixed by the client's brand guidelines; this file records how the stand applies them. It replaces the earlier "Strand" world entirely.

**Key Characteristics:**
- Four depths only: floor, wall, lightbox, counter. Nothing else gets its own surface.
- Walls align to one panel module: 1 column on phones, 2 from 600px, 4 from 900px.
- Photography is always real Indorama photography in a lightbox frame; no photo floats unframed.
- Deep Teal surfaces are counters: the fabric finder and the enquiry counter at the foot of each page.
- One authored motion: the counter's answer prints like a label on each pick. Nothing animates on scroll.

## Colors

A white stand on a warm grey floor, Ink lettering, and teal that is a graphic colour in its bright form and a voice only in its deep form.

### Primary
- **Veola Teal** (`veola-teal`): the 4px fascia edge on top of the header, the unbroken bale-to-cone line and its 14px station dots, the active-nav underbar, the top rule of the Veola side of a comparison. Lines and edges only; never text, never behind text.
- **Deep Teal** (`veola-teal-deep`): the counter surface (fabric finder, enquiry counter), primary buttons, every link, station numbers, the focus ring, caret and form accent colour.
- **Deep Teal Hover** (`veola-teal-hover`): hover for primary buttons and links.
- **Teal Tint** (`veola-teal-tint`): spec cards (the shelf labels and the unit fact card), the designed empty lightbox, menu hover, text selection on white.

### Secondary
- **Veola Violet** (`veola-violet`): display-size accent text only (24px and up).
- **Lavender Tint** (`veola-lavender-tint`): tags and file-type badges. Lavender itself is decorative.

### Neutral
- **Ink** (`ink`): lettering and body text; the 1px hanging wires, sign-plate borders and leader lines; the 2px rail the unit signs hang from; the 2px rule that opens a list; the dark ground behind a lightbox image while it loads.
- **Slate** (`slate`): secondary text, photo plates, breadcrumbs, placeholders.
- **Warm Grey** (`warm-grey`): 1px panel joints, row rules, the 1px outer edge of every lightbox mat, placeholder bars.
- **Warm Grey 30** (`warm-grey-30`): the floor, behind alternate walls and under the footer.
- **White** (`white`): the walls, the lightbox mat, sign plates, and all type on a counter.
- **Cream Tint** (`veola-cream-tint`): notices. **Indorama Blue** (`indorama-blue`): links that leave for Indorama only. **Error** (`error`): form errors.

### Named Rules
**The Counter Rule.** A Deep Teal surface means "talk to Veola": the fabric finder and the enquiry counter. Deep Teal also fills primary buttons and colours links, but it is never a decorative section band.

**The Teal Never Speaks Rule.** Veola Teal (2.9:1 on white) draws edges, lines and dots; any teal text or fill a visitor reads from uses Deep Teal.

## Typography

**Display Font:** Noto Sans Display (Light 300, Medium 500), falling back to Noto Sans, Arial
**Body Font:** Noto Sans (400, 600), falling back to Arial

**Character:** Display Light is the voice of statements (the claim, page titles, the yarn the counter answers with, the fabric lists on the shelf); Display Medium is stand lettering, the cut-vinyl headings on a wall, the counter question and the unit signs. Noto Sans carries everything a buyer reads closely.

### Hierarchy
Sizes step up at 768px and 1200px; the frontmatter records the 1200px value.
- **Hero** (Light 300; 44 / 64 / 76px, tracking -0.025em, balanced): the home claim only.
- **Page title** (Light 300; 38 / 56 / 68px, -0.02em): the H1 of every inner page's head wall.
- **Statement** (Light 300; 36 → 48px on the shelf, 34 → 48px on the enquiry counter, 30 → 38px for the counter's yarn answer): large set lists and answers.
- **Stand lettering** (Medium 500; 28 / 36 / 44px, -0.012em): section headings on walls.
- **Counter question** (Medium 500; 26 → 32px): "What are you making?".
- **Sign** (Medium 500; 24px): unit country on a hanging sign; the city sits under it in 15px Slate.
- **Title** (Medium 500; 18–22px): station names, panel headings, spec-card titles.
- **Lead** (400; 18 → 19px, max 58–62ch), **Body** (400; 16 → 17px, line-height 26 → 28px, measure 68ch), **Small** (400; 14px).
- **Label** (600; 14 → 15px): fabric chips, buttons, footer column heads, fact labels. A label is itself the heading or control, never a tag above another heading.

### Named Rules
**The Two Cuts Rule.** Light for what Veola states, Medium for what the stand is lettered with. Weight 300 is Display only, at 20px and above.

**The Sentence Case Rule.** All headings, buttons, chips and labels are sentence case; there is no uppercase or letter-spaced label style.

## Layout

Content sits in a 1200px wrap with 20px gutters on phones and 32px from 768px, on an 8px scale. Walls pad 64px top and bottom, 96px from 1200px. The fascia header is 60px (72px from 1200px) plus its 4px teal edge, sticky.

**The panel module.** Every wall aligns to one module: 1 panel on phones, 2 from 600px, 4 from 900px. Copy and lightbox split 2 + 2 (the hero, split walls, the certificate wall); a heading row runs lettering across 3 panels with its plain link in the 4th; a unit page puts the sign and fact card in panel 1 and the lightbox across 2–4. Panel joints are 1px Warm Grey lines set 12px out in the gutter so they never touch text, and an inner joint appears only where two panels meet (the hero copy and its lightbox).

The home hero lightbox bleeds to the right viewport edge from 900px; the counter spans the full wrap and lifts over the lightbox foot (-24px phones, -56px from 900px). The six stations run in one row from 900px and as a vertical line on phones. Unit signs sit three across from 900px, always west to east: Turkey, Uzbekistan, Indonesia. On phones button rows go full width and the counter's primary action fills its width under 560px.

### Named Rules
**The One Subject Rule.** Each wall carries one subject and no panel carries more than two short blocks of copy; the rest of the wall stays empty on purpose.

## Elevation & Depth

No floating surfaces and no drop shadows. Depth is the stand's four planes: floor, wall, lightbox, counter. The one depth device is the lightbox frame, drawn with box-shadow rings because a mat must not change layout: a 6px White mat and a 1px Warm Grey outer edge (`0 0 0 6px #fff, 0 0 0 7px #dddad3`), plus an inner backlight (`inset 0 0 0 1px rgb(255 255 255 / .22), inset 0 0 48px rgb(255 255 255 / .06)`). Small station photographs take a 1px Warm Grey hairline only. The counter overlaps the hero lightbox by negative margin, not by shadow.

### Named Rules
**The Four Depths Rule.** Floor, wall, lightbox, counter. A new element joins one of those planes or is a line on it; it never gets a fifth surface.

## Shapes

Every box, button, chip, card, plate, input and counter has a 2px corner (`rounded.sm`). Lightboxes are square-cornered. The only round shapes are the 14px station dots (white, 2px Veola Teal ring) and the 9px leader-line terminals (white, 1px Ink ring). Lines are the second shape language: 1px Ink wires and leaders, 1px Warm Grey joints and row rules, 2px Ink rails that open a list or hang the signs, 2px Veola Teal for the process line. Photographs crop to fixed ratios: 4:3 (hero on phones, signs, shelf on phones), 21:9 (shelf), 21:8 (wide lightbox under a page head), 3:2, 16:9 (unit), 4:5 and 1:1 (stations).

## Components

### Counter (signature)
Where the visitor talks to Veola. Deep Teal, 2px corners, white type, padding 28/20/32px on phones and 36/40/40px from 900px. Left: the question in Display Medium, a hint at 86% white, and a radio group of six fabrics in two labelled groups ("Knitting, waxed" / "Weaving, unwaxed"). Right, divided by a 1px line at 35% white: the matching yarn in Display Light, its one-line description, where it is spun, and "Request a sample" (inverse button, linking to a pre-filled enquiry) beside a plain white "See the yarn" link. On each pick the answer prints once: a 320ms top-down clip-path wipe with a 6px drop, `cubic-bezier(0.16, 1, 0.3, 1)`; instant under reduced motion.

### Fabric chips
44px tall, 1px border at 55% white, 600 15px white, 2px corners. Hover lifts to a white border and 8% white fill; checked is solid White with Deep Teal text; focus is a 2px white outline at 2px offset.

### Lightbox
Real Indorama photography, `object-fit: cover`, square corners, White mat and Warm Grey edge, Ink ground while loading. A plate under it (14px Slate) names what and where: "Cones at the Indonesia unit, Purwakarta".

### Empty lightbox
For a unit with no photography yet (currently Turkey): a Teal Tint panel with the warp/weft pattern tile at 48px and a 1px Warm Grey border, carrying a small white note, "Photography of the Turkey unit to be supplied by Indorama". It takes the same ratio as the lightbox it stands in for.

### Spec card
A Teal Tint label, 2px corners, 24px padding. On the home shelf each card hangs from a 1px Ink leader line, 142px tall, ending in a 9px ringed terminal inside the photograph; on phones only the first card keeps its leader. On unit pages the fact card uses the same tint with ruled facts (14px 600 Slate label, Ink value, 1px Warm Grey rule).

### Hanging sign
A white plate with a 1px Ink border and 2px corners, hung by two 32px Ink wires from a 2px Ink rail; country in Display Medium 24px, city in 15px Slate; the unit's lightbox below it and a plain "Visit the … unit" link.

### Stations (bale to cone)
Six stations on one 2px Veola Teal line that never wraps: horizontal from 900px with dots on the line, vertical on phones with 104px square photos beside the text. Each station has a real photograph, a Deep Teal two-digit number, a Display Medium name and one sentence.

### Buttons and links
- **Primary:** Deep Teal fill, white 600 16px, 12px 24px, 48px tall (44px small and in the header); hover Deep Teal Hover.
- **Secondary:** White with a 1.5px Deep Teal border. **Inverse:** White with Deep Teal text, on counters only; hover Teal Tint.
- **Links:** Deep Teal, underlined 1.5px at 4px offset; standalone links are 600 with a 44px tap area. On a counter links are white, hover Teal Tint.
- Focus is a 2px Deep Teal outline at 2px offset everywhere, white on Deep Teal.

### Enquiry counter
The foot of every page: a full-width Deep Teal counter, 64px (96px from 1200px) padding, a Display Light statement ("Send us your fabric spec. We'll tell you which Veola fits."), an inverse button, and the white Veola symbol at 160px (260px from 900px).

### Navigation
The fascia: a white sticky header with a 4px Veola Teal top edge, a 1px Warm Grey bottom rule, the standalone full-colour logo at 120px (140px from 1200px) and a small primary "Enquire" button. Desktop links (from 1080px) are 15px Ink, hover Deep Teal; the current page is Deep Teal with a 2px Veola Teal underbar. Mobile is a full-screen white sheet with Display 22px links on 56px rows. The footer sits on the floor with the endorsed lock-up at 240px and a discreet concept label.

### Inputs, tags, notices, placeholders
Inputs are white, 1px Slate border, 2px corners, 48px tall, 16px text. Tags are Lavender Tint, Ink 14px 600. Notices are Cream Tint with a 1px Warm Grey border. Placeholders are "To be confirmed by Indorama" in 14px Slate or a 12px Warm Grey bar.

### Lightbox photography (provenance)
Only real Indorama photography from the client's SharePoint, served from `public/images/stand/`:
- **Indonesia** (PT Indo-Rama Synthetics, Purwakarta): the "JPEG Edited" set (spindles, ring frames, carding, combing, drawframes, sliver, winding, cones, quality laboratory, head office, gate) and the 2023 drone set (aerial plant and site sign).
- **Uzbekistan** (Indorama Kokand Textile): stills from the IKT film (cotton field, cotton modules, blowroom, ring hall, plant aerial, entrance), framed to avoid burned-in subtitles and on-screen figures.
- **Turkey** (Indorama İplik, Çorlu): none supplied; it shows the designed empty lightbox.

The earlier certificate-wall photograph was removed on purpose: its legible certificate names are not confirmed facts. The certificate wall now shows the quality laboratory beside a list of placeholders.

## Do's and Don'ts

### Do:
- **Do** keep to the four depths: Warm Grey 30 floor, White wall, framed lightbox, Deep Teal counter.
- **Do** align every wall to the panel module (1 / 2 / 4) and show a panel joint only where two panels meet.
- **Do** frame every photograph as a lightbox (6px White mat, 1px Warm Grey edge, square corners) with a Slate plate naming what and where.
- **Do** show a unit with no photography as the designed empty lightbox, never a substitute photo from another unit.
- **Do** hang labels from 1px Ink lines: spec cards on leader lines, unit signs on two wires from a 2px Ink rail.
- **Do** keep the six stations on one unbroken Veola Teal line.
- **Do** order the units west to east: Turkey, Uzbekistan, Indonesia.
- **Do** use the standalone logo on the white fascia and the endorsed lock-up in the footer; white logo and symbol only on Deep Teal.
- **Do** show missing figures as "To be confirmed by Indorama" or a grey bar.

### Don't:
- **Don't** use Deep Teal as a decorative band or section background; a Deep Teal surface is a counter.
- **Don't** put Veola Teal behind or as text, and don't place the full-colour logo on teal.
- **Don't** add drop shadows, floating cards, gradients or a fifth surface colour.
- **Don't** use stock, AI-generated or posed photography, or a photograph whose visible text states an unconfirmed fact.
- **Don't** animate anything except the counter's label print; nothing moves on scroll.
- **Don't** add uppercase or letter-spaced eyebrow labels, or arrows and icons in buttons and links.
- **Don't** use any font outside Noto Sans Display and Noto Sans, or Display Light below 20px.
