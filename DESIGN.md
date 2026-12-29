---
name: Nicodev
description: Websites for psychologists in private practice, designed by a psychologist and web developer.
colors:
  terre-cuite: "#94442e"
  terre-cuite-deep: "#79301b"
  terre-cuite-ink: "#3b0900"
  terre-cuite-fill: "#b35c44"
  terre-cuite-soft: "#c46a52"
  terre-cuite-blush: "#ffdbd1"
  terre-cuite-mist: "#fff8f6"
  page-white: "#ffffff"
  plaster: "#f4f4f2"
  plaster-deep: "#eaeae7"
  ink: "#1f1b18"
  taupe: "#5b534d"
  hairline: "#d9d7d3"
  input-edge: "#9b8078"
  whatsapp-green: "#087568"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "clamp(2.25rem, 1.45rem + 2.6vw, 3.625rem)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.028em"
  headline:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "clamp(1.875rem, 1.35rem + 1.9vw, 2.875rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  quote:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "clamp(1.375rem, 1.6vw + 1rem, 2.375rem)"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "clamp(1rem, 0.94rem + 0.3vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.06em"
rounded:
  sm: "8px"
  md: "14px"
  full: "9999px"
spacing:
  gutter-mobile: "16px"
  gutter-tablet: "24px"
  gutter-desktop: "32px"
  container: "75rem"
  section-mobile: "48px"
  section-tablet: "64px"
  section-desktop: "96px"
  section-home: "clamp(4.5rem, 2.75rem + 5.5vw, 8rem)"
  section-head-home: "clamp(2.5rem, 1.75rem + 2.5vw, 4rem)"
components:
  button-primary:
    backgroundColor: "{colors.terre-cuite-fill}"
    textColor: "{colors.page-white}"
    rounded: "{rounded.md}"
    padding: "16px 32px"
  button-primary-hover:
    backgroundColor: "{colors.terre-cuite-ink}"
    textColor: "{colors.page-white}"
  button-header:
    backgroundColor: "{colors.terre-cuite-fill}"
    textColor: "{colors.page-white}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-header-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "16px 32px"
  button-on-band:
    backgroundColor: "{colors.page-white}"
    textColor: "{colors.terre-cuite-deep}"
    rounded: "{rounded.md}"
    padding: "16px 32px"
  card:
    backgroundColor: "{colors.page-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "24px"
  input:
    backgroundColor: "{colors.page-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
  faq-item:
    backgroundColor: "{colors.page-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "24px"
  cta-band:
    backgroundColor: "{colors.terre-cuite-deep}"
    textColor: "{colors.page-white}"
---

# Design System: Nicodev

## Overview

**Creative North Star: "La lettre de confrère" (The Colleague's Letter)**

Nicodev reads like a letter from one practitioner to another: written in a steady hand, on plain good paper, signed by someone who knows the job from the inside. The serif headings carry the voice of that letter, measured, a little literary, never loud. The body text stays in the reader's own system font, so the page feels close and unadorned, the way a colleague writes without a letterhead to impress.

Everything a psychologist might check is in plain view: the title, the RPPS number, the price, the fact that they validate every text. Design never dresses those facts up. Warmth comes from material, not from decoration: white pages, a near-neutral plaster, a deep brown ink, and one earthy terracotta used with restraint. Sections are separated by a change of background rather than by rules or boxes, so the page reads as one continuous letter with clear paragraphs.

The system rejects the marketing-agency register (gradients, hype badges, countdowns, stock smiles), the wellness-coach register (pastel softness, "bienveillance" filler, decorative leaves as a stand-in for substance) and the generic SaaS template (identical icon-card grids, eyebrow labels, metric heroes).

**Key Characteristics:**
- Serif headings (Source Serif 4) over a system sans body: a written voice on a familiar surface.
- One terracotta accent family on white, plaster and deep ink; color marks action and identity, never decoration.
- Depth through alternating backgrounds, not through shadows.
- One content column (75rem) shared by the header, every section and the footer.
- Real artefacts as proof: screenshots of client sites, the actual diagnostic form, verbatim Google reviews.
- The Ψ sign as the only ornament, used once: large on the final call-to-action band. Never as a bullet or a prefix next to the word it already means.

## Colors

A low-key palette: white page and near-neutral plaster surfaces, a warm near-black ink, and a single terracotta family that carries every action and every brand mark.

### Primary
- **Terre cuite d'atelier** (#94442e): the brand terracotta. The "dev." of the wordmark, underline tints, check icons in feature lists, focus rings and the base of the accent family.
- **Terre cuite profonde** (#79301b): terracotta for text. Links, process step numbers, icon strokes, and the background of the final call-to-action band.
- **Terre cuite encre** (#3b0900): the pressed and hover state of the primary button, link hover, and selection text.
- **Terre cuite de remplissage** (#b35c44): the fill of primary buttons only; white text sits on it.
- **Terre cuite douce** (#c46a52): terracotta on dark backgrounds: the Google review stars on the ink testimonials band.
- **Rose de terre cuite** (#ffdbd1): text selection background, and small links on the dark testimonials band where it holds AA contrast.
- **Brume de terre cuite** (#fff8f6): the lightest tint, reserved for faint highlights.

### Neutral
- **Page blanche** (#ffffff): the default page background and the surface of cards, inputs and FAQ items.
- **Plâtre** (#f4f4f2): alternating section background (portfolio, checks, offers) and quiet panels.
- **Plâtre profond** (#eaeae7): the footer and hover fill of outline buttons.
- **Encre** (#1f1b18): all primary text, and the background of the testimonials band.
- **Taupe** (#5b534d): secondary text, leads, captions, metadata.
- **Filet gris** (#d9d7d3): hairlines, card and accordion borders, list dividers. A barely warm gray, never pink.
- **Bord de champ** (#9b8078): form input borders, darker than hairlines so fields stay findable.

### Tertiary
- **Vert WhatsApp** (#087568): the floating WhatsApp button only.

### Named Rules

**The One Clay Rule.** Terracotta is the only hue that acts. If an element is clickable and primary, it is terracotta; if it is not, it is ink, taupe or plaster. No second accent color enters the page (the WhatsApp green is a third-party signal, not a brand color).

**The Fill Is Not the Ink Rule.** Button fills use Terre cuite de remplissage (#b35c44); terracotta text uses Terre cuite profonde (#79301b). Never set small terracotta text in the fill color: it fails contrast on white.

## Typography

**Display Font:** Source Serif 4 (with Georgia, serif), self-hosted at build time in weights 400, 600 and 700, normal and italic.
**Body Font:** the system sans stack (ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif); no font file in the critical path.

The serif is the letter's handwriting: headings, prices, quotes, the audience line of each offer (in italic). The system sans is the reading surface: everything the visitor scans or reads at length.

### Hierarchy
- **Display** (600, fluid 36 to 58px, line-height 1.06, tracking -0.028em, max 22ch): the home hero title only.
- **Headline** (600, fluid 30 to 46px, line-height 1.1, tracking -0.02em, balanced): section titles (`.type-section-title`).
- **Title** (600, 20 to 24px, line-height 1.25): card names, offer names, process steps, FAQ-adjacent subheads.
- **Quote** (400, fluid 22 to 38px, line-height 1.3, max 34ch): the featured testimonial.
- **Lead** (400, fluid 16 to 19px, line-height 1.6, max 60ch, taupe): the paragraph under a section title (`.type-section-lead`).
- **Body** (400, 16px, line-height 1.625, 60 to 68ch): running text, card descriptions, FAQ answers.
- **Label** (600, 12px, tracking 0.06 to 0.08em, uppercase): footer column headings and small metadata only (`.type-label-mono`, `.type-eyebrow`); never above a heading.
- **Numerals** (serif 600, lining tabular figures, terracotta or ink): the display figures that sit outside the text scale on purpose. Process step numbers (44px, 64px from 768px, 72px from 1024px, line-height 0.9, Terre cuite profonde), the case-study metric on work cards (30px, ink), the Ψ mark on the call-to-action band (40px) and the numbered markers of an annotated capture (15px in a 28px Terre cuite d'atelier disc, white). They count or mark; they never carry a sentence.

### Named Rules

**The Numeral Exception.** The fixed display sizes above are the only type outside the fluid scale; a new figure joins this list or uses a scale step.

**The Two Voices Rule.** Serif speaks (titles, quotes, prices), sans informs (body, labels, controls). A button, a form label or a caption is never set in the serif.

**The Balanced Title Rule.** Every heading uses `text-wrap: balance`, every paragraph `text-wrap: pretty`; a single word alone on the last line of a title is a defect.

## Layout

One centered column of 75rem (1200px) with side gutters of 16px, 24px from 640px and 32px from 1024px (`.shell-layout`). The header, every section and the footer align on that same column; text measures are constrained inside it (60ch for leads, 64ch for prose, 60ch for articles), never by narrowing the column itself.

Spacing follows Tailwind's 4px base. Sections across the site use 48px, 64px from 640px and 96px from 768px of vertical padding (`.section-y`). The home page overrides this with a fluid rhythm (`src/styles/home.css`, loaded only there): 72px to 128px between sections, and 40px to 64px between a section header and its content. Tight intervals (4 to 16px) group a title with its lead, a name with its metadata; generous ones separate sections.

Breakpoints are Tailwind's defaults (640, 768, 1024, 1280px). The header switches with a container query on its own width (mobile CTA from 23em, desktop navigation from 48em, header CTA from 64em). Two-column splits use asymmetric ratios (5:7 or 7:5) rather than halves; the portfolio becomes a scroll-snap carousel below 1024px.

### Named Rules

**The Background Change Rule.** On the home page, a change of background separates sections; no hairline is drawn between sections. Consecutive sections alternate between page white, plaster, ink and terracotta.

**The One Column Rule.** If a section's right edge does not line up with the header's CTA, it is misaligned.

## Elevation & Depth

The system is flat. Depth comes from tonal layering: white cards on plaster, a dark ink band for testimonials, a terracotta band for the final call to action. Shadows are short, warm (tinted with ink or terracotta, never neutral gray) and mostly appear in response to interaction.

### Shadow Vocabulary
- **shadow-sm** (`0 1px 2px ink 7%, 0 4px 14px ink 5%`): quiet lift for small floating elements and outline buttons on hover.
- **shadow-md** (`0 4px 8px ink 8%, 0 14px 32px ink 9%`): the hero showcase screenshot at rest.
- **shadow-lg** (`0 10px 26px ink 11%, 0 26px 52px ink 10%`): dropdown panels and hovered showcase.
- **work-card ring** (`0 0 0 1px ink 8%, 0 1px 2px ink 5%`, hover `0 0 0 1px ink 10%, 0 12px 32px ink 9%`): portfolio cards on the home page.
- **primary button** (home: `0 1px 2px terre-cuite-ink 18%, 0 4px 12px terre-cuite-ink 12%`, hover `0 2px 4px … 18%, 0 10px 24px … 16%`).

### Named Rules

**The Earned Shadow Rule.** A shadow at rest is only for something that floats over content (dropdown, showcase screenshot, sticky drawer). Cards and panels lying on a surface are separated by tone and a hairline; their shadow appears on hover.

## Shapes

Three radii, no more: 8px for controls (inputs, focus rings, small chips), 14px for every surface (cards, buttons, panels, FAQ items, images), and full rounding for avatars, badges and carousel dots. 12px and 16px are deliberately absent. Borders are 1px hairlines in Filet gris; the portrait in the hero is a circle with a 4px white rim. Photographs and illustrations keep the 14px radius and an inner 1px outline (`.content-image`) so pale screenshots don't bleed into white.

## Components

### Buttons
Firm, warm and singular: one terracotta button per view states the next step.
- **Primary** (`.btn-primary-solid`): Terre cuite de remplissage fill, white 600-weight text, 14px radius, 16px 32px padding (8px 16px in the header). Hover: fill turns Terre cuite encre and lifts 2px; active: scale 0.96; focus: 2px outline in Terre cuite encre, offset 3px.
- **Header CTA, quiet state:** when another diagnostic button is on screen, the header button stays in place but becomes an outline (transparent fill, ink text, inset 1px ring at ink 28%); hover fills with plaster and rings in Terre cuite profonde.
- **Outline** (`.btn-outline-terracotta`): transparent fill, 1px Filet gris border, ink text; hover fills Plâtre profond with shadow-sm.
- **On band:** white fill and Terre cuite profonde text, used only on the terracotta call-to-action band.

### Text links
Links carry the action as often as buttons do: ink or Terre cuite profonde text, underline at 4px offset tinted terracotta at 40%, solid on hover. Directional links end with a Lucide arrow (→ to navigate, ↗ for a new tab, ↓ for an in-page anchor). Every link and control keeps a 44px minimum hit area.

### Cards
- **Work card** (home portfolio): white, 14px radius, ring shadow, screenshot on top (16:10, object-top) over a plaster well, then name (Title), place and year in taupe, description, and links. An optional metric (serif numeral, tabular figures) sits above a hairline.
- **Offer card:** white, 14px radius, Filet gris border, 40px padding from 640px; name, serif price with a sans "/mois", an italic serif audience line, then a list with circle-check icons in Terre cuite profonde.

### Inputs
White fields, 8px radius, 1px Bord de champ border, 12px 16px padding, taupe placeholder at full strength (70% falls short of 4.5:1). Focus: border vanishes behind a 2px terracotta ring with 2px offset. Labels sit above in 14px sans, medium weight.

### Navigation
A sticky 80px header on page white with a bottom hairline that gains a faint shadow once scrolled. Text wordmark "nicodev." (Source Serif 600, "nico" in ink, "dev." in Terre cuite d'atelier; the same component closes the footer) that unfolds into "nicolas devaux." on hover, keyboard focus and once per visit on the home page, animated with transform and opacity only. Below it, a plain-text signature: Psychologue • Créateur de sites internet ("Sites internet" below 640px), with no icons. Dropdown panels are white, 14px radius, shadow-lg. On mobile a full-screen white drawer slides in from the right, with the diagnostic button pinned at its bottom.

### FAQ accordion
White items with a 14px radius and hairline border; the open item's summary takes a 4% ink tint and its chevron turns 180°. On the home page it splits into two columns from 1024px: the title (and the link to all questions) sticky on the left, questions on the right.

### Signature: the call-to-action band
A full-bleed Terre cuite profonde band closing the home page: the Ψ mark in Rose de terre cuite, a centered headline, the lead in white, one white button and a short note on format and delay.

### Signature: the annotated capture
A real client page, cropped to the area that proves the point, with the proof circled: a 2px Terre cuite d'atelier outline (4px radius) around each zone and a numbered disc on its corner, repeated in front of the matching item of the list beside it. Used for "Ce que je vérifie" instead of an illustration; the alt text says what the page shows.

### Signature: the testimonials letter
On the ink band, one featured review set as a large serif quote (max 34ch), signed with name, profession and a link to the reviewer's own site; two supporting reviews follow in sans, under a translucent hairline.

## Do's and Don'ts

### Do:
- **Do** align every section on the 75rem `.shell-layout` column and constrain text with `max-width` in ch.
- **Do** separate home sections by alternating page white (#ffffff), plaster (#f4f4f2), ink (#1f1b18) and terracotta (#79301b) backgrounds.
- **Do** use `.type-section-title` and `.type-section-lead` for every section header on the home page.
- **Do** set button fills in #b35c44 and terracotta text in #79301b.
- **Do** keep radii to 8px (controls), 14px (surfaces) and full (avatars, badges).
- **Do** show real artefacts (client sites, the diagnostic form, verbatim reviews) as proof, with dates and sources.
- **Do** keep one primary terracotta button per screen; secondary actions are underlined text links.

### Don't:
- **Don't** put an eyebrow or kicker label above a heading; put metadata after the name, in taupe sentence case.
- **Don't** draw hairlines between sections that already change background.
- **Don't** bring back cream, beige or pink-tinted surfaces and hairlines: with the serif and the terracotta, they read as the generic AI-generated look.
- **Don't** introduce a second accent color, gradients, or gradient text.
- **Don't** give cards or panels a shadow at rest; reserve shadows for floating elements and hover.
- **Don't** set buttons, labels or form text in the serif.
- **Don't** use 12px or 16px radii next to the 14px surface radius.
- **Don't** use icon-heading-text card grids, hero metrics or wellness imagery (leaves, pebbles, pastel gradients) as page structure.
