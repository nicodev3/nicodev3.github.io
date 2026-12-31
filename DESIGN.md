---
name: Nicodev
description: Websites for psychologists in private practice, designed by a psychologist and web developer.
colors:
  action-green: "#1f6f64"
  action-green-strong: "#185a51"
  action-green-deep: "#12332f"
  green-light: "#8fcdbf"
  green-pale: "#cfe8e2"
  green-mist: "#f3f8f6"
  page-white: "#ffffff"
  surface: "#eef3f1"
  surface-strong: "#e4ebe8"
  ink: "#1d2b2a"
  muted: "#465654"
  hairline: "#d5dddb"
  input-edge: "#71857f"
  whatsapp-green: "#087568"
  whatsapp-green-hover: "#065f55"
typography:
  display:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1.35rem + 2.9vw, 3.4375rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  page-title:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 1.4rem + 2.4vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  article-title:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.5rem + 1.8vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 1.35rem + 1.9vw, 2.875rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
  title-small:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.375
  quote:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 1.6vw + 1rem, 2.375rem)"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  page-lead:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.05rem + 0.3vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.55
  lead:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.94rem + 0.3vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  button:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
  small:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  label:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.06em"
rounded:
  sm: "8px"
  md: "14px"
  full: "9999px"
spacing:
  gutter-mobile: "16px"
  gutter-tablet: "24px"
  gutter-desktop: "32px"
  container: "81.5rem"
  section-mobile: "48px"
  section-tablet: "64px"
  section-desktop: "96px"
  section-home: "clamp(4.5rem, 2.75rem + 5.5vw, 8rem)"
  section-head-home: "clamp(2.5rem, 1.75rem + 2.5vw, 4rem)"
  page-hero: "clamp(2.5rem, 1.5rem + 3.5vw, 4.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.action-green}"
    textColor: "{colors.page-white}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.action-green-deep}"
    textColor: "{colors.page-white}"
  button-primary-hero:
    backgroundColor: "{colors.action-green}"
    textColor: "{colors.page-white}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "16px 28px"
  button-header:
    backgroundColor: "{colors.action-green}"
    textColor: "{colors.page-white}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-header-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-header-quiet-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-on-band:
    backgroundColor: "{colors.page-white}"
    textColor: "{colors.action-green-strong}"
    rounded: "{rounded.md}"
    padding: "16px 32px"
  button-on-band-hover:
    backgroundColor: "{colors.surface}"
  filter-pill:
    backgroundColor: "{colors.page-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "8px 14px"
  card:
    backgroundColor: "{colors.page-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "24px"
  offer-card:
    backgroundColor: "{colors.page-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "40px"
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
  capture-marker:
    backgroundColor: "{colors.action-green-strong}"
    textColor: "{colors.page-white}"
    rounded: "{rounded.full}"
    size: "28px"
  testimonials-band:
    backgroundColor: "{colors.action-green-deep}"
    textColor: "{colors.surface}"
  cta-band:
    backgroundColor: "{colors.action-green-strong}"
    textColor: "{colors.page-white}"
  footer:
    backgroundColor: "{colors.surface-strong}"
    textColor: "{colors.muted}"
---

# Design System: Nicodev

## Overview

**Creative North Star: "La version classique" (The Classic Version)**

Nicodev is a conventional professional website, done carefully. White pages, one green for action, one typeface, large left-aligned headlines, and colour screenshots of real client sites. It uses the familiar order of a good Squarespace or Webflow site: promise and button on the left, the work on the right, then examples, checks, reviews, steps, price, questions and a last call to action. Nothing in the layout has to be learned.

The work supplies the colour. Client sites bring terracotta, violet, navy and cream into the page through their captures, so the interface around them stays white, pale green-grey and ink. Photographs keep their natural colours, with no tint. The only text laid over one is the short caption tag on the home showcase, from 640px; on phones that caption sits below.

This is one style for the whole site: home, offer pages, portfolio, case studies, blog, tools, forms and legal pages. It has no theme and no metaphor to maintain. When a new page needs something, the usual web convention in these tokens is the right answer.

**Key Characteristics:**
- White page, pale green-grey sections, and two green bands on the home page: reviews and final call to action.
- Figtree for everything, with bold tight headlines (700, -0.025em) over regular text.
- One action green (#1f6f64) for buttons and active states.
- Page and home headlines start at the left edge of the column.
- Captures of client sites as the main imagery, with name, place and year.
- 14px corners on buttons, cards and images; 8px on fields.
- The Ψ sign as the only ornament, above the final call to action.

## Colors

A white ground with neutrals that lean slightly green, and a single green scale that runs from a pale mist to a near-black.

### Primary
- **Action Green** (#1f6f64): fill of primary buttons, border of outline buttons, active navigation, focus rings, the "dev." of the wordmark. White on it reaches 5.97:1.
- **Strong Green** (#185a51): text links in prose, check icons, step numbers, the outlines and markers on annotated captures, and the ground of the final call-to-action band (white on it: 8:1).
- **Deep Green** (#12332f): hover fill of the primary button, link hover, and the ground of the testimonials band.
- **Light Green** (#8fcdbf): review stars on the dark band, the dot in the header signature, timeline dots. Never text on white (1.8:1).
- **Pale Green** (#cfe8e2): text selection, links on the dark testimonials band, the Ψ mark on the green band.
- **Green Mist** (#f3f8f6): ground of the in-article call-to-action panels.

### Neutral
- **Page White** (#ffffff): the default page, cards, fields and FAQ items.
- **Surface** (#eef3f1): alternating sections, quiet panels, the header of an open FAQ item.
- **Strong Surface** (#e4ebe8): the footer, table headers, and hover on Surface.
- **Ink** (#1d2b2a): headings, primary text, and the caption tag on the home showcase.
- **Muted** (#465654): leads, descriptions, captions and metadata. It holds at least 6.3:1 on all three light grounds.
- **Hairline** (#d5dddb): 1px borders of cards, captures, dividers and rows.
- **Input Edge** (#71857f): form field borders, dark enough to find the field (3.9:1 on white).

### Tertiary
- **WhatsApp Green** (#087568, hover #065f55): the floating WhatsApp button only.

### Named Rules

**The One Green Rule.** Everything that acts is green, and only one green family exists. Client captures are the only place other hues appear at size.

**The Client Colours Rule.** Colour variety comes from the work shown. Do not tint, desaturate or overlay a client capture to match the interface.

**The Semantic Exception Rule.** Amber means caution or "moving away" inside the tools, and red (Tailwind red-700) marks form errors. Neither is available as decoration.

### Recorded Exceptions
- `src/pages/outils/film-matrice-act.astro` keeps the film's own night-blue, amber and turquoise palette inside the film frame. The page around it follows this system.
- Ambers in the visibility diagnostic, the legal-notices generator and the ACT matrix (#8a5a2b on #f6ecdf for "s'éloigner") are semantic.
- Third-party marks keep their brand colours: Google logo and stars, the Malt badge, the WhatsApp icon on the contact page.
- The CGV PDF, the logos in `public/brand` and the blog cover images still carry the previous branding. They are not references for new work.

## Typography

**Display Font:** Figtree (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Figtree (same stack)

Figtree is downloaded at build time and served from the site, latin subset, weights 400, 500, 600 and 700 with italics. Only the 700 is preloaded. Hierarchy comes from size and weight, never from a second family.

### Hierarchy
- **Display** (700, fluid 36 to 55px, 1.1, -0.025em): the home headline.
- **Page Title** (700, fluid 34 to 52px, 1.1, max 24ch): the `h1` of inner pages, through `.type-page-title`. Tool pages set their `h1` in a card and use `.type-section-title`.
- **Article Title** (700, fluid 32 to 44px, 1.1): the `h1` of blog articles, aligned on the 60ch reading column.
- **Headline** (700, fluid 30 to 46px, 1.1, balanced): section titles, through `.type-section-title`.
- **Title** (600, 24px, about 1.25): project names, steps, offer name. **Title Small** (600, 20px) serves lists and smaller cards.
- **Quote** (400, fluid 22 to 38px, 1.3): the featured review, max 34ch, or 52ch on the home page.
- **Page Lead** (400, fluid 18 to 20px, 1.55, max 60ch, Muted): the paragraph under a page title.
- **Lead** (400, fluid 16 to 19px, 1.6, max 60ch, Muted): the paragraph under a section title, through `.type-section-lead`.
- **Body** (400, 16px, 1.625, 56 to 68ch): descriptions and answers. Articles read at 18px in a 60ch column.
- **Small** (400, 14px): captions, notes, metadata.
- **Label** (600, 12px, 0.06em, uppercase): footer column headings, table headers, the group name in the mobile menu.
- **Figures** (600, tabular): the monthly price (36px, 44px from 640px) and process step numbers (44, 64, then 72px, line-height 0.9, Strong Green).

### Named Rules

**The One Family Rule.** Figtree sets titles, text, buttons, prices and quotes. A new voice is a change of weight or size.

**The Bold Heading Rule.** Every `h1` and `h2` renders at 700 with -0.025em, set globally in `global.css`; weight utilities on them have no effect. `h3` and below use 600.

**The Balanced Title Rule.** Headings use `text-wrap: balance` and paragraphs `text-wrap: pretty`, so no single word is left alone on a last line.

## Layout

One centred column of 81.5rem (1304px) with side gutters of 16px, 24px from 640px and 32px from 1024px (`.shell-layout`). Header, sections and footer share it. Text is narrowed inside the column with `ch` limits.

Inner page headers use a fluid 40 to 72px of vertical padding and a hairline below. Sections use 48px, 64px from 640px, and 96px from 768px (`.section-y`). The home page alone replaces this with a fluid 72 to 128px between sections and 40 to 64px between a section header and its content (`src/styles/home.css`).

The home hero is two columns from 1024px (1fr / 1.05fr, 64px gap): text, price and button on the left, the client capture and portrait on the right. On phones the order is promise, price, button, capture, portrait. Work is shown as one large lead project (1.6fr / 1fr) followed by a two-column grid; splits elsewhere use 5:7 or 7:5.

Breakpoints are Tailwind's 640, 768 and 1024px. The header follows its own width through container queries: short mobile button from 23em, full label from 28em, desktop navigation from 48em.

### Named Rules

**The Left Edge Rule.** Page titles, home section titles and their leads start at the left edge of the column. The final call to action is centred from 640px and left-aligned on phones.

**The Background Change Rule.** On the home page a change of ground separates sections, without hairlines. Inner pages may add a 1px Hairline between sections.

## Elevation & Depth

Mostly flat: white cards on Surface, 1px hairlines, and two dark bands. Shadows are soft, short and tinted with ink or Deep Green. On the home page, project captures, FAQ items and the offer card sit flat; inner pages give their white cards a faint shadow-sm at rest.

### Shadow Vocabulary
- **shadow-sm** (`0 1px 2px` ink 7%, `0 4px 14px` ink 5%): cards on inner pages, and outline buttons on hover.
- **shadow-md** (`0 4px 8px` ink 8%, `0 14px 32px` ink 9%): the hero showcase and large single captures; article cards on hover.
- **shadow-lg** (`0 10px 26px` ink 11%, `0 26px 52px` ink 10%): dropdown menus, the white button on the green band, project captures on hover.
- **button** (`0 1px 2px` Deep Green 18%, `0 4px 12px` Deep Green 12%; hover `0 2px 4px` 18%, `0 10px 24px` 16%): the primary button.

### Named Rules

**The Quiet Card Rule.** A card at rest carries a hairline and at most shadow-sm. Larger shadows belong to a featured capture, a floating element or a hover state.

## Shapes

Three radii: 8px for fields, small tags and focus outlines; 14px for buttons, cards, captures and panels; full for portraits, filter and topic pills, and numbered markers. Tailwind's `rounded-md` to `rounded-4xl` all resolve to 14px. Borders are 1px Hairline; the outline button uses 2px Action Green.

Captures are cropped from the top (`object-top`) at 16:10. The home showcase keeps 1020:649, and page-header photos use 4:3. Pale images take a 1px inner outline of black at 10% (`.content-image`) so they do not dissolve into the page.

## Components

### Buttons
Solid, familiar and easy to find.
- **Primary** (`.btn-primary-solid`): Action Green, white 16px text at 600, 14px radius. Padding is 12px 24px in pages and 16px 28px to 16px 32px for a main call. Hover: Deep Green, 2px lift, wider shadow. Active: scale 0.96. Focus: 2px Deep Green outline, 3px offset.
- **Outline** (`.btn-outline-accent`): transparent, 2px Action Green border, ink text, same size as the primary next to it. Hover: shadow-sm and a 1px lift. It is the second action in a pair.
- **On the green band:** white fill, Strong Green text, shadow-lg; Surface on hover.
- **Header:** the primary at 8px 16px and at least 44px high. While another project button is on screen it turns into a quiet outline (ink text, inset 1px ring of ink at 28%) and stays usable.

### Text links
Prose links are Strong Green with a thin tinted underline, Deep Green on hover. Standalone links are 600-weight ink or green, underlined at 4px offset in green at 40%, with a 16px Lucide arrow: right to navigate, up-right for a new tab. Standalone links keep a 44px minimum height.

### Pills
Portfolio filters are white pills with a hairline (14px, 500). The selected one takes a 12% green tint and a green border. Topic pills in the blog use the same shape.

### Cards
- **Project, home:** no card container. A bordered 16:10 capture, then name, place and year, description and links directly on Surface.
- **Standard card, inner pages:** white, 14px radius, hairline, shadow-sm, 24px padding, 32px from 640px in the tools.
- **Offer card:** white, hairline, no shadow, 16px padding then 40px from 640px. Name, large price with a small "/mois", then features with Strong Green circle-check icons.

### Inputs
White, 8px radius, 1px Input Edge border, 12px 16px padding, placeholder in Muted at full strength. The 14px medium label sits above. Focus: 2px Action Green ring with 2px offset. Error: red-700 border and a written message below.

### Navigation
A sticky white header at least 80px high with a hairline below. The wordmark "nicodev." is Figtree 700, "nico" in ink and "dev." in Action Green; it unfolds to "nicolas devaux." on hover, on keyboard focus, and once per visit on the home page. A 12px line below reads "Psychologue • Créateur de sites internet". Links are Muted, green on hover; the current page is bold green with a 2px underline. The menu "Offre" opens a white 14px panel with shadow-lg. On phones a full-screen white drawer slides in, with the project button fixed at its bottom.

### Page header
White, left-aligned (the about page adds a round portrait beside the title): breadcrumb (14px, Muted, slash separators), page title, lead, then optional buttons. An optional 4:3 photo sits to the right from 1024px and below the text on smaller screens.

### FAQ accordion
White items with a hairline and 14px radius, 16px apart. The open item has a Surface header and a rotated chevron; answers stay within 68ch. The home and institute pages split it 5:7 from 1024px with a sticky title on the left.

### Footer
Strong Surface ground, hairline above, wordmark and short description on the left, three link columns with uppercase labels, 44px link rows.

### Signature: the annotated capture
A real client page with the proof marked on it: a 2px Strong Green outline (8px radius) around each zone, and a numbered 28px disc repeated in front of the matching item in the list beside it. On phones the page shows enlarged crops of the same zones.

### Signature: the testimonials band
Deep Green, full width. One review set large, signed with name, profession and a link to the reviewer's site, then two shorter reviews in two columns under a translucent hairline.

### Signature: the final call to action
On the home and about pages, a full-width Strong Green band with the Ψ mark (40px, 400, Pale Green), a centred headline, one white button and a short note about the reply. The Ψ is an existing signature, kept on purpose. Other pages close with a Surface band, one primary and one outline button, without the Ψ.

### Motion
Short and functional. Buttons respond in 150ms ease-out. Sections settle from 92% opacity and 8px in 300ms (`cubic-bezier(0.25, 1, 0.5, 1)`), and the home showcase slides 20px into place in 900ms from 1024px. All of it is removed or reduced under `prefers-reduced-motion`.

## Do's and Don'ts

### Do:
- **Do** align header, sections and footer on the 81.5rem `.shell-layout` column.
- **Do** start page titles at the left edge, through `Hero` or `PortfolioHero`.
- **Do** use `.type-section-title` and `.type-section-lead` for new section headers.
- **Do** use `.btn-primary-solid` for the main action and `.btn-outline-accent` with a 2px border for the second.
- **Do** show real client captures in full colour, with name, place and year.
- **Do** keep radii to 8px (fields, small tags), 14px (buttons, cards, images) and full (portraits, pills, markers).
- **Do** take colours from the tokens in `src/styles/global.css`.
- **Do** keep 44px targets for navigation, standalone links and main buttons.

### Don't:
- **Don't** bring back the terracotta interface or Source Serif 4; those belong to the previous style. Terracotta inside a client capture is fine.
- **Don't** add a second typeface or a second accent colour.
- **Don't** put a tinted photo or a gradient behind a page title; page headers use a plain ground, white by default.
- **Don't** set text in Light Green (#8fcdbf) on a light ground.
- **Don't** add new uppercase kickers above headings; keep uppercase labels for the footer, table headers and menu groups.
- **Don't** use the Ψ outside the final call-to-action band.
- **Don't** reuse the colours of the ACT film or the tools' ambers elsewhere in the interface.
- **Don't** take the CGV PDF, `public/brand` logos or old blog covers as a style reference.
