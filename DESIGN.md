---
name: Veola Concept A "Strand"
description: Light, precise, diagrammatic site for Veola combed compact cotton yarn, an Indorama product.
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
    fontSize: "68px"
    fontWeight: 300
    lineHeight: "72px"
    letterSpacing: "-0.015em"
  display:
    fontFamily: "Noto Sans Display, Noto Sans, Arial, sans-serif"
    fontSize: "56px"
    fontWeight: 300
    lineHeight: "64px"
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Noto Sans Display, Noto Sans, Arial, sans-serif"
    fontSize: "40px"
    fontWeight: 400
    lineHeight: "48px"
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Noto Sans Display, Noto Sans, Arial, sans-serif"
    fontSize: "28px"
    fontWeight: 500
    lineHeight: "36px"
  title-small:
    fontFamily: "Noto Sans Display, Noto Sans, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: "28px"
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
  small:
    fontFamily: "Noto Sans, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "22px"
  label:
    fontFamily: "Noto Sans, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: "20px"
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
  "64": "64px"
  section-mobile: "64px"
  section-desktop: "96px"
  gutter-mobile: "20px"
  gutter-tablet: "32px"
  wrap: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.veola-teal-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "48px"
    typography: "{typography.label}"
  button-primary-hover:
    backgroundColor: "{colors.veola-teal-hover}"
    textColor: "{colors.white}"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.veola-teal-deep}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.veola-teal-tint}"
    textColor: "{colors.veola-teal-hover}"
  button-inverse:
    backgroundColor: "{colors.white}"
    textColor: "{colors.veola-teal-deep}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  chip-filter:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "44px"
  chip-filter-pressed:
    backgroundColor: "{colors.veola-teal-deep}"
    textColor: "{colors.white}"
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
    padding: "11px 14px"
    height: "48px"
  notice:
    backgroundColor: "{colors.veola-cream-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
  enquiry-band:
    backgroundColor: "{colors.veola-teal-deep}"
    textColor: "{colors.white}"
---

# Design System: Veola Concept A "Strand"

## Overview

**Creative North Star: "The Strand Under the Loupe"**

The site behaves like a clean technical sheet that happens to contain one drawing. The difference between Veola and ordinary ring yarn is visible, so the system shows it once, large: a single strand generated in code crosses the full viewport, grey and hairy on the left, clean Veola teal on the right. Everything else is quiet: white ground, Ink type, thin warm-grey rules, teal dot-and-line diagrams, and typographic lists in place of cards and photos.

Density is moderate and editorial. Sections alternate white, Warm Grey 30 and Teal Tint, and each page closes on one Deep Teal enquiry band carrying the white flower symbol and a faint warp/weft pattern. Photography is real mill photography only, held in plain 3:2 or 16:9 frames with no treatment. Missing data is shown honestly as grey bars or "To be confirmed by Indorama" in Slate, never as an invented figure.

Colour, type families, the 2px corner and logo usage are fixed by the client's brand guidelines; this file records how the build applies them.

**Key Characteristics:**
- One bold moment per site (the strand hero); everything else is still and ruled.
- Information is laid out as rules and rows (spec tables, definition rows, yarn rows), not card grids.
- Diagrams are drawn in Veola Teal lines and ringed dots; text never sits in Veola Teal.
- Flat surfaces, no shadows; depth comes from section tone and 1–2px rules.
- Placeholders are designed elements, not gaps.

## Colors

A white, Ink and teal palette with warm neutrals; teal is a graphic colour first and a text colour only in its deep form.

### Primary
- **Veola Teal** (`veola-teal`): the brand's graphic colour. Process lines, ringed dots, the active-nav underbar, the 3px rule over each unit column, the underline colour on yarn-row names, diagram strokes, and the clean half of the strand. Never text, never behind text.
- **Deep Teal** (`veola-teal-deep`): every interactive colour. Primary buttons, links, pressed filter chips, `t-label` sub-headings, the focus ring, and the one Deep Teal enquiry band per page.
- **Deep Teal Hover** (`veola-teal-hover`): hover state for buttons and links only.
- **Teal Tint** (`veola-teal-tint`): alternate light section (the bale-to-cone section), secondary-button hover, menu-item hover, text selection.

### Secondary
- **Veola Violet** (`veola-violet`): accent text at display size only (the "Viola / viola" name definitions on About, 36px and up).
- **Lavender Tint** (`veola-lavender-tint`): background for tags and file-type badges. Lavender (`veola-lavender`) is defined but decorative.

### Neutral
- **Ink** (`ink`): body text, headings, the 2px top rule on range and yarn lists, unit-hero overlay base.
- **Slate** (`slate`): secondary text, captions, breadcrumbs, input borders, placeholder text ("To be confirmed by Indorama").
- **Warm Grey** (`warm-grey`): all 1px rules and borders, dashed certificate and empty-state outlines, the grey placeholder bars.
- **Warm Grey 30** (`warm-grey-30`): alternate sections and the footer.
- **Cream Tint** (`veola-cream-tint`): notices.
- **Indorama Blue** (`indorama-blue`): links that leave for Indorama, nothing else.
- **Error** (`error`): form error borders (2px) and error text.

### Named Rules
**The Teal Never Speaks Rule.** Veola Teal (#14A8A6, 2.9:1 on white) draws lines, dots and the strand; any teal text, button or band uses Deep Teal.

**The One Band Rule.** Each page carries at most one Deep Teal band, and it is the enquiry band at the foot of the content. The white flower symbol and the weave pattern live only there.

## Typography

**Display Font:** Noto Sans Display (Light 300, Regular 400, Medium 500), falling back to Noto Sans, Arial
**Body Font:** Noto Sans (400, 600), falling back to Arial

**Character:** One family in two optical cuts. Display Light at large sizes gives the hero and the fabric lists a thin, drawn quality that matches the strand; Noto Sans at 600 carries labels, buttons and spec values.

### Hierarchy
Sizes step up at 768px and 1200px; frontmatter records the 1200px value.
- **Hero** (300; 40 / 56 / 68px; tracking -0.015em, balanced): the home H1 only.
- **Display** (300; 36 / 48 / 56px): page-level statements and name definitions.
- **Headline** (400; 30 / 36 / 40px): page H1s and section H2s (`t-h1`).
- **Title** (500; 24 → 28px) and **Title small** (500; 18 → 20px): sub-sections, unit names, process stage names.
- **Fabric list** (Display 300; 30 / 36 / 40px, line-height 44–56px): the knitting and weaving fabric names, set as large type instead of cards.
- **Lead** (400; 18 → 19px): intros, max ~62ch.
- **Body** (400; 16 → 17px, line-height 26 → 28px): running text, measure 68ch.
- **Small** (400; 14px): captions, legal, breadcrumbs, placeholders.
- **Label** (600; 14 → 15px, Deep Teal): short sub-headings within side panels and lists ("Knitting", "Spec", "Address"). It is itself the heading, never a tag above another heading.

### Named Rules
**The Sentence Case Rule.** All headings, buttons and labels are sentence case; there is no uppercase or letter-spaced label style in the system.

**The Light at Size Rule.** Weight 300 is Noto Sans Display only, at 20px and above (hero, display, strand labels, fabric names); smaller text uses 400–600.

## Layout

Single-column content in a 1200px wrap with 20px gutters on mobile and 32px from 768px. Spacing follows an 8px scale (8, 16, 24, 32, 40, 48, 64); sections pad 64px on mobile and 96px from 1200px. Header height is 60px, 72px from 1200px, sticky with a 1px Warm Grey bottom rule; desktop nav appears at 1080px.

Recurring grids: two columns at 768px (hero body, range, compare panels), `6fr 3fr 3fr` yarn rows at 900px, three unit columns at 768px, a six-step process row at 1024px (a vertical line with dots below that), and a 240px label column in definition rows. On mobile, button rows stack full width, spec tables collapse to label-over-value, and the strand is cropped to its centre (min height 150px, otherwise 18.06vw).

Units always read west to east: Turkey, Uzbekistan, Indonesia.

## Elevation & Depth

Flat. There are no box-shadows anywhere in the build. Depth is carried by section tone (White, Warm Grey 30, Teal Tint, one Deep Teal band) and by rules: 1px Warm Grey between rows, 2px Ink to open a list, 3px Veola Teal over a unit. The only overlay is the Ink scrim on unit-page photo heroes, there for white-text legibility.

### Named Rules
**The Ruled, Not Raised Rule.** Group content with rules and tone, never with shadows or floating cards.

## Shapes

Square-ish: every box, button, input, chip, tag, notice and menu uses a 2px radius (`rounded.sm`). The only round shapes are the ringed process dots (14px, 3px teal border, 50%) and the rounded ends of the strand core. Placeholders are dashed 1px Warm Grey outlines (certificate slots, empty states) or flat Warm Grey bars 12px tall. Photos are cropped to fixed ratios (3:2, 1:1, 16:9) with no radius or frame.

## Components

### Buttons
Plain, firm, text-only.
- **Shape:** 2px corners, min height 48px (44px for small and header buttons), 1.5px border.
- **Primary:** Deep Teal fill, white Noto Sans 600 16px, padding 12px 24px.
- **Secondary:** white fill, Deep Teal text and border.
- **Inverse:** white fill, Deep Teal text, used only on the Deep Teal band.
- **Hover / Focus:** fills shift to Deep Teal Hover or Teal Tint over 150ms; focus is a 2px Deep Teal outline at 2px offset (white on dark).
- **Disabled:** Warm Grey 30 fill, Slate text.
- No icons or arrows in buttons.

### Links
Underlined Deep Teal text, 1.5px underline at 4px offset, hover to Deep Teal Hover. Standalone "text links" are weight 600 with 10px vertical padding for tap area. Yarn names in lists are Ink with a 2px Veola Teal underline.

### Chips and tags
- **Filter chips:** white, 1px Warm Grey border, 44px tall; hover borders in Deep Teal; pressed (`aria-pressed`) fills Deep Teal with white text.
- **Tags and file-type badges:** Lavender Tint fill, Ink 14px 600, 2px corners, not interactive.

### Inputs / Fields
- **Style:** white, 1px Slate border, 2px corners, 48px tall, 16px text; labels above in 15px 600 Ink; hints in 14px Slate.
- **Hover:** border to Ink. **Focus:** global 2px Deep Teal outline.
- **Error:** 2px Error border, 14px 600 Error message with an inline icon; a bordered summary at the top of the form.
- Selects use a drawn Ink chevron; enquiry type is a segmented radio group.

### Rows and tables
The system's "cards". Spec tables (Slate label, Ink 600 value, 1px rules), definition rows, rule lists, yarn rows and resource rows all open with a rule and separate with 1px Warm Grey lines. Downloads are the one bordered box: 1px Warm Grey, 2px corners, white.

### Navigation
White sticky header, standalone full-colour logo at 120px (140px desktop). Desktop links are Ink 15px, hover Deep Teal; the current page is Deep Teal with a 2px Veola Teal underbar. Dropdowns are flat white panels with a 1px border. Mobile menu is a full-screen white sheet with Display 22px links on 56px rows. Footer is Warm Grey 30 with the endorsed lock-up at 240px and a discreet concept label.

### Process line (dot and line)
A 2px Veola Teal line joining 14px white dots ringed in 3px Veola Teal; stage name in Display 500, description in Slate. Vertical on mobile, a six-column row from 1024px. On Teal Tint sections the dot fill matches the tint.

### Placeholder
"To be confirmed by Indorama" in 14px Slate, or a 12px Warm Grey bar of variable width, or a dashed slot. Used wherever a figure, certificate or contact is missing.

### Enquiry band
Deep Teal section with the weave pattern at 26% opacity, a Display 400 headline (30 / 40 / 44px) in white, an inverse button, and the white flower symbol (72px mobile, 260px desktop).

### Strand (signature)
A deterministic SVG generated in `lib/strand.ts`: a flat rounded core with white twist hairlines and fine hairs rooted at its edge. The hero runs the core from grey through Veola Teal to Deep Teal, with fuzz falling to zero past the midpoint. Hair and core greys (#8A8C8C, #9FA1A1) are drawing values inside the strand only, not palette tokens. On first load three fibre layers settle once (1000–1060ms, staggered up to 140ms, ease-out `cubic-bezier(0.16, 1, 0.3, 1)`), then stay still; no motion under `prefers-reduced-motion`. The same generator draws the magnified ring/compact comparison on Why Veola and the strand coming loose on the 404 page.

## Do's and Don'ts

### Do:
- **Do** use Deep Teal (#0B6E6C) for every link, button and teal text; keep Veola Teal (#14A8A6) for lines, dots and the strand.
- **Do** close each page with the single Deep Teal enquiry band, using the white symbol and the inverse button.
- **Do** lay out lists as ruled rows: a 2px Ink rule to open, 1px Warm Grey rules between.
- **Do** keep every corner at 2px and every surface flat.
- **Do** show missing figures as "To be confirmed by Indorama" or a grey bar.
- **Do** order the three units west to east: Turkey, Uzbekistan, Indonesia.
- **Do** use the standalone logo in the header and the endorsed lock-up in the footer.

### Don't:
- **Don't** put Veola Teal behind or as text, and don't place the full-colour logo on teal.
- **Don't** add box-shadows, gradient blobs or floating card grids.
- **Don't** add uppercase or letter-spaced eyebrow labels above headings.
- **Don't** put arrows or icons in buttons or links.
- **Don't** animate anything beyond the strand's one-time settle; no scroll-triggered fades.
- **Don't** use any font outside Noto Sans Display and Noto Sans.
- **Don't** use Violet for text smaller than 24px.
