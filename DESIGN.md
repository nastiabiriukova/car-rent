---
name: Rental booking widget
description: White-label car-rental booking flow that sits inside a small shop's own website. Coffee Bean ink on White, phone first.
colors:
  ink: "#16020F"
  ink-hover: "#382832"
  text-muted: "#665A62"
  text-placeholder: "#72666D"
  text-disabled: "#A49DA1"
  surface: "#FBFCFB"
  surface-sunken: "#F0F0EF"
  surface-selected: "#E4E3E3"
  border-subtle: "#E9E8E8"
  border-control: "#8F868C"
  border-strong: "#16020F"
  error: "#B42318"
  overlay: "rgba(22, 2, 15, 0.48)"
typography:
  price-display:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 500
    lineHeight: "32px"
    letterSpacing: "-0.02em"
  title:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 500
    lineHeight: "32px"
    letterSpacing: "-0.02em"
  heading:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: "28px"
    letterSpacing: "-0.01em"
  subheading:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: "24px"
  body:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  body-sm:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
  label:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: "20px"
  tag:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: "16px"
rounded:
  inner: "8px"
  control: "12px"
  card: "20px"
  sheet: "28px"
  check: "6px"
  circle: "9999px"
spacing:
  "4": "4px"
  "8": "8px"
  "12": "12px"
  "16": "16px"
  "24": "24px"
  "32": "32px"
  "48": "48px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    typography: "{typography.subheading}"
    rounded: "{rounded.control}"
    padding: "14px 20px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.subheading}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.surface-sunken}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "12px"
    height: "48px"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "8px 14px"
    height: "40px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
  canvas:
    backgroundColor: "{colors.surface-sunken}"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "16px"
  car-tile:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "12px"
  calendar-day-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.circle}"
    size: "40px"
  calendar-range:
    backgroundColor: "{colors.surface-selected}"
    rounded: "{rounded.circle}"
  tag-recommended:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    typography: "{typography.tag}"
    rounded: "{rounded.circle}"
    padding: "4px 10px"
  action-bar:
    backgroundColor: "{colors.surface}"
    padding: "12px 16px"
---

# Design System: Rental booking widget

Status legend: **Decided** = agreed with the designer · **Draft** = proposed in this file, awaiting the designer's OK · **Open** = not decided.
Product truth lives in `PRODUCT.md`. The flow brief (search, then 3 steps, the car sheet, extras) was agreed on 2026-12-08.

## Overview

**Creative North Star: "The rental desk, printed in ink."**

The widget borrows the clarity of a well-run rental counter: a printed price list, a clear contract, nothing hidden. It lives inside someone else's website, so it carries no accent colour. It's **Coffee Bean** ink (#16020F, a near-black with a plum undertone) on **White** paper (#FBFCFB), and **the only real colour on screen will be the car photos** once shops can upload them. Until then every car is a drawing in the same two inks. That makes the product the hero and lets the widget sit politely on any shop's site. Density is relaxed for phones: big type, generous tap areas, one decision per view.

Foundations come from the designer's earlier system (the 4px grid, no shadows, contrast rules). The **surfaces, radii and type** follow the designer's mobile reference (2026-12-08): a soft grey canvas with White cards on it, generous 20px card corners, round date selections, a full-width dark booking button under the total, and a friendly geometric sans. Design rules come from Ordinary Interfaces (rule ids in brackets) and Impeccable's craft floor.

**Key Characteristics:**
- Two colours: Coffee Bean and White, with greys mixed from the two. Red appears solely for errors, always with an icon and words (**Decided**, palette given by the designer on 2026-12-08).
- Phone first: 16px body and inputs, a 52px full-width primary button, and a sticky action bar with the total on every step.
- Soft and rounded: a Sunken canvas with White cards (20px), 12px controls, and circles for anything picked (dates, the back button).
- Cars are drawn side views today: one drawing per body shape (city, hatchback, SUV, people carrier), in the same 2:1 frame a photo will later fill.
- Every fee is a visible line. The price never surprises.
- The layout responds to the widget's own width, never the browser's.

## Colors

Two brand colours from the designer (**Decided**, 2026-12-08), one neutral ramp mixed from them, and one semantic colour (error red). Every grey is a straight mix of Coffee Bean into White (the percentage of ink is given in brackets), so the whole ramp keeps the same warm plum undertone [ramp-structure, ramp-construction]. All pairs are measured on White and on Sunken [wcag-contrast].

### Primary
- **Coffee Bean** (#16020F): text, primary buttons, selected states, focus rings, the "Recommended" tag. 19.5:1 on White.
- **Coffee Bean hover** (#382832, 85%): hover and pressed fill of primary buttons. White text on it is 13.5:1.

### Neutral
- **White** (#FBFCFB): the widget canvas, cards, sheets, the action bar, and text on Coffee Bean.
- **Muted text** (#665A62, 65%): secondary lines (specs, hints, "or similar", per-day prices under totals). 6.4:1 on White, 5.8:1 on Sunken.
- **Placeholder** (#72666D, 60%): input placeholders only. 5.3:1 on White, 4.8:1 on Sunken [Impeccable: placeholders ≥ 4.5:1].
- **Disabled text** (#A49DA1, 38%): disabled controls and past calendar days. WCAG exempts disabled controls.
- **Sunken** (#F0F0EF, 5%): the photo frame behind cars, row hover, the selected cover option, the "What's included" block.
- **Selected fill** (#E4E3E3, 10%): the date range between pick-up and return in the calendar.
- **Subtle border** (#E9E8E8, 8%): decorative separators and card outlines. Findable, not visible [border-discipline].
- **Control border** (#8F868C, 47%): inputs, selects, checkboxes and steppers, the edges a renter must find. 3.4:1 on White, 3.1:1 on Sunken [wcag-contrast, 3:1 for components].
- **Strong border** (#16020F): the selected car tile, the selected cover, and the Recommended cover's 2px outline.
- **Overlay** (Coffee Bean at 48%): the backdrop behind the car sheet and the price-details panel.

### Semantic
- **Error** (#B42318): error text, the icon, and the invalid input's border. 6.4:1 on White, 5.8:1 on Sunken. Always paired with `AlertCircle` and a sentence saying how to fix it [red-green-color-blindness, error-copy].

### Named Rules
**The Ink-Only Rule.** No accent colour: Coffee Bean, White and the greys between them. Hierarchy comes from weight, size, ink versus muted, and space. If a screen doesn't work in greyscale, colour wasn't going to save it [greyscale].
**The One Fill Rule.** Exactly one ink-filled action per view: the step's primary button, or the chosen car's button [fill-one-action]. Selected chips are the one sanctioned exception, because they're state, not actions.
**The Photo Is the Colour Rule.** When photos arrive, they keep their real colour. Never desaturate them, tint them, or put text over them. Never use stock photos of a different model: a wrong car is worse than a drawing.

## Typography

**Font:** **DM Sans** (**Decided**, designer, 2026-12-08), variable, self-hosted from `@fontsource-variable/dm-sans` (Latin about 37 KB, plus Latin Extended for FR, DE and NL accents), with `system-ui, sans-serif` as the fallback. One family for everything, as product UI should be. In code it's registered under the private name **"RB DM Sans"**, so a shop page that loads its own DM Sans (another weight or version) can't change the widget's type.
**Numerals:** `font-variant-numeric: tabular-nums` on every price, date, time, count and booking reference [tabular-numerals].

**Character:** a low-contrast geometric sans with round bowls and open apertures. It's friendly like the reference and stays clear at 14–16px on a phone outdoors. Check its tabular figures (`tnum`) on prices before handoff; where they're missing, right-align the amounts so columns still line up.

### Hierarchy
Mobile-first, a fixed px scale (no fluid type), at 1.2–1.25 steps.
- **Title** (500, 24/32, −0.02em): step titles ("Choose your car") and the car name in the sheet.
- **Price display** (500, 24/32, −0.02em, tabular): the total in the action bar and the sheet footer.
- **Heading** (500, 20/28, −0.01em): section heads inside a step ("Cover", "Extras", "Main driver") and the per-day price on a car tile.
- **Subheading** (500, 16/24): car names on tiles, option titles, extra names, button labels.
- **Body** (400, 16/24): default text, input values, cover descriptions. Max 65ch [line-length].
- **Body small** (400, 14/20): specs, hints, totals under per-day prices, summary lines. **The floor for any sentence.**
- **Label** (500, 14/20): field labels, chips, the step labels in the progress bar.
- **Tag** (500, 12/16): "Recommended", "2 left". Short single-word tags only; never sentences.

### Named Rules
**The 16px Floor Rule.** Inputs and body text are 16px on every width, so iOS never zooms on focus [ios-input-zoom], and tourists read comfortably outdoors. Nothing a renter must read goes below 14px.
**The Two Weights Rule.** Only Regular (400) and Medium (500); **no SemiBold or Bold** (**Decided**, designer, 2026-12-08). Titles and prices rank through size (20–24px), Coffee Bean versus muted, and space, never weight alone [hierarchy-channels].
**The Whole Sentence Rule.** Copy is written as whole sentences per language, never assembled from fragments, and laid out with room for +35% German and Dutch growth [no-string-concatenation, translation-growth].

## Layout

- **Container-driven.** The widget root is an inline-size container; every breakpoint is a container query, because the host column decides the width, not the device [content-breakpoints]. Widths below are the widget's own:
  - **< 480px** (phone): one column. Car tiles one per row. The sheet is full height. Fields stacked.
  - **≥ 480px:** two-column field pairs (first and last name; date and time).
  - **≥ 720px:** car tiles two per row. The sheet becomes a centred panel (max 640px wide, at most 90% of the viewport tall).
- **Edge inset:** 16px under 720px, 24px from 720px. Backgrounds and photo frames bleed; text and controls stay inset [content-bleeds-controls-float].
- **Rhythm:** 4px grid. 4–8 inside components, 12–16 between related items, 24 between groups, 32–48 between sections. Container padding is at least 1.5× the gap between its children [padding-gap-ratio].
- **Surfaces:** the widget's canvas is **Sunken** (#F0F0EF). Each group of content sits on a **White card** (20px radius, 16px padding, 12px between cards), like the reference: the trip settings, the calendar, each car tile, the cover options, the driver form. Grouping comes from these background shapes, not from lines [group-with-space].
- **Structure of every step:**
  1. A top row: a 44px circular back button (1px subtle border, White) and the step title centred, as in the reference. It's hidden on the first view.
  2. The collapsed search bar.
  3. The progress (① Car · ② Extras · ③ Details & payment).
  4. The content.
  5. The **sticky action bar** at the bottom of the viewport, with the safe-area inset.
- **The search** isn't a numbered step. After searching it collapses into a 56px bar: "Alicante Airport · Tue 9 – Sat 13 Dec", plus "Change".

## Elevation & Depth

**No shadows anywhere** (**Decided**, from the designer's foundations). Depth comes from **tonal layering** (White cards on the Sunken canvas, as in the reference), borders and the overlay:
- The sticky action bar separates from content with a 1px subtle border on top.
- The car sheet and price-details panel sit on the 48% ink overlay. The sheet itself is flat White with a 28px top radius.
- Selection reads through a strong 2px ink outline plus a sunken fill, never through lift.

### Named Rules
**The Flat Paper Rule.** White cards lie flat on a Sunken table. If something needs to come forward, it gets the overlay, not a shadow.

## Shapes

- **Radius tiers** (from the designer's reference, 2026-12-08):
  - inner 8px: elements nested inside a card, such as the photo frame inside a car tile and the month header inside the calendar card
  - controls 12px: buttons, inputs, selects, chips, steppers, cover options
  - cards 20px: White content cards and car tiles
  - sheets 28px: the top corners of the car sheet and the price-details sheet; all four corners on the wide centred panel
  - circles: picked dates, the back button, radio dots, progress numbers, toggle switches, and small tags ("Recommended", "2 left")

  One radius per tier [corner-radius-tone]. Nested corners follow inner = outer − padding [concentric-radius]: a 20px card with 12px padding holds 8px inner elements.
- **Buttons are rounded rectangles, not pills** (12px). Pills are kept for small tags and switches only.
- **The car drawing** is the default image, because shops can't upload photos yet. It's a side view, front facing right, picked by the car's `shape` (`city`, `hatch`, `suv`, `mpv`): a White body with a 2.5px Coffee Bean outline, windows in Selected grey, Coffee Bean wheels with White hubs, and a 2px subtle ground line. It sits in the same 2:1 Sunken frame a photo will use, at 84% of the frame width, so the grid never changes when photos arrive. The drawing stays Coffee Bean even when a shop swaps the ink colour. **Photo spec for later:** a side view cut out on a transparent background, at least 1200px wide.

## Components

### Buttons
- **Shape:** 12px radius. The action bar's primary button is **full width and 52px tall** on phones, as in the reference; other buttons are 48px, or 44px from 720px wide [touch-target].
- **Primary:** an ink fill with white 16px Medium text. Verb-first labels: "Show cars", "Choose this car", "Continue to details", "Pay €58", "Send booking request" [verb-first-buttons].
- **Secondary:** white, with a 1px control border and ink text.
- **Text link:** ink, **underlined** (1px, 3px offset). Underlining is the only way to tell a link from text when there's no colour [link-design]. This departs from the earlier system's "never underline" rule on purpose.
- **States:**
  - hover: an ink-hover fill, or a sunken fill for secondary
  - pressed: scale 0.98 for 100ms
  - focus: a 2px ink outline with a 2px offset
  - disabled: sunken fill with disabled text
  - loading: the label is replaced by "Processing…" and a 16px spinner, at the same width

  Hover is gated to real pointers [hover-gating]. Buttons stay enabled until submitted; validation explains what's missing [error-announcement].

### Chips (car filters)
- **Style:** 40px tall, 12px radius, White with a 1px subtle border, Label type.
- **States:** selected is an ink fill with white text (`aria-pressed`). The row scrolls sideways on phones without a visible scrollbar, and the last chip peeks out to show there's more [progressive-disclosure-cue].

### Car tile (signature list item)
- **Anatomy:**
  1. The image frame (2:1, Sunken, the car contained and centred, 8px inner radius, 12px tile padding).
  2. The name in Subheading, with "or similar" in Body small muted.
  3. Specs on one line in Body small muted, with 16px icons: seats · bags · gearbox.
  4. The per-day price in Heading, tabular, with the total under it in Body small muted.
- **The whole tile is one button** that opens the car sheet; there's no separate small button.
- **Low stock:** a "2 left" tag (white with a 1px ink border) on the photo's top-left. It never covers the car.
- **Sold out:** stays in the list, at the end. The photo goes to 40% opacity, the price is replaced by "Booked for these dates" in muted text, and the tile isn't interactive. The words carry the state, not the fading.
- **States:**
  - hover: border goes to control grey
  - focus: the ink ring
  - the car chosen earlier: a 2px ink outline plus a "Selected" tag

### Car sheet (signature component)
The moment that sells the car. It's a native `<dialog>` opened with `showModal()`, so it escapes the host page's stacking and traps focus for free [native-elements-first, focus-trap].
- **Phone:** a full-height sheet sliding up from the bottom (28px top radius, 44px circular close button top right, Esc and the back gesture close it). From 720px wide it's a centred panel.
- **Content, top to bottom:**
  1. A full-bleed image (2:1, Sunken; the drawing at up to 420px wide).
  2. The name in Title with "or similar".
  3. A 2×2 spec grid with icons: seats, bags, gearbox, A/C.
  4. A **What's included** block on sunken, with check icons: mileage, fuel policy, free cancellation window, pick-up point.
  5. **Cover**, as two stacked option cards.
  6. A sticky footer with the live total (Price display) and **"Choose this car"**.
- **Cover options:** radio cards with a 12px radius and a 16px padding, inside the sheet. Each shows:
  - the title in Subheading
  - the excess line in Body ("Excess €0" / "Excess €1,000, held on your card")
  - the price on the right ("Included" / "+€14/day")
- **Recommended:** **Full cover** carries a solid ink "Recommended" tag on its top edge (12px from the left, overlapping the border), a **2px ink outline at all times**, and the reason under its title: "No excess, no card hold" (**Decided**).
- **Pre-selected: the Recommended cover (Full)** (**Decided**, designer, 2026-12-08). The sheet opens with Full cover chosen and its price already in the footer total, so the first price a renter sees is the real one. Basic stays one tap away, and switching updates the total at once.
  - **Legal risk, to check before launch:** the EU Consumer Rights Directive (Art. 22), implemented in Spain's consumer law (art. 60 bis TRLGDCU), says a consumer must expressly agree to any extra payment. If a default has to be rejected to avoid paying, the renter can claim that money back. Paid cover may count as such an extra. This needs the shop's or Ravix's legal review. The safer fallback is to pre-select Basic and keep Full as the Recommended card.
- **Selected option:** a sunken fill, a filled radio, and a 2px ink outline. The selected Recommended card keeps its tag.

### Inputs / Fields
- **Style:**
  - 48px tall, White, a 1px control border, 12px radius, 16px text. The border stays even on the Sunken canvas: White on Sunken alone is 1.1:1, below the 3:1 a field edge needs [wcag-contrast]
  - the label sits above in Label type
  - a hint below in Body small muted
  - "(optional)" in muted text after the label; optional fields are rare
- **Focus:** a 2px ink border (no layout shift: the 1px border plus a 1px inset outline).
- **Error:** an error-red border, `aria-invalid`, and an error line under the field: `AlertCircle` 16px plus one sentence saying how to fix it, replacing the hint [error-copy]. Errors appear after the first submit, then update live.
- **Selects:** the native `<select>` with a custom chevron, because the platform picker is best on phones.
- **Dates:** a field button that opens a range calendar inline, in its own White card, as in the reference. The month and year sit in an 8px-radius Sunken bar with ‹ › buttons; weekdays are Label muted; days are 40px circles (44px hit area). **Pick-up and return days are Coffee Bean circles with White numbers**, and the days between sit on a **Selected-fill band with round ends** joining the two circles. Today has a 1px ink ring; past days are Disabled. Arrow keys follow the APG date-grid pattern [keyboard-patterns].
- **Checkbox and radio:** a 20px box (24px hit area minimum, 44px row), with a control border and an ink fill when checked.
- **Switch:** for on/off trip settings such as "Return to a different location", as in the reference's "Book with driver": a 44×24 pill, Control-border track when off, Coffee Bean when on, with the label describing the on state [toggle-labels]. It's a native checkbox with `role="switch"`.

### Stepper (extras)
`−  n  +`: two 40px outlined icon buttons around a tabular count, each with an accessible name ("Add baby seat"). Once the limit is reached, + is disabled and "Up to 2" shows under it. Booked-out extras show "Booked for these dates" instead of the stepper.

### Navigation (progress and action bar)
- **Progress:** three 24px numbered circles with Label text under each.
  - current: an ink fill
  - done: an ink fill with a check, tappable to go back
  - upcoming: a control-grey outline

  A 1px line joins the circles. All three labels stay visible on a 320px widget.
- **Action bar:**
  - sticky to the viewport bottom, White, with a 1px subtle top border and 12/16px padding plus the safe-area inset
  - on phones, two rows as in the reference: **Total** (Body muted) on the left and the amount (Price display) on the right, with "Price details" under the total; then the **full-width 52px primary button**. Back lives in the top row, not here
  - "Price details" (an underlined link) opens the full breakdown in a **bottom sheet** at every width (**Decided**, designer, 2026-12-08)
  - from 720px it's one row: **Total** and "Price details" stacked on the left, the amount beside them, and the primary button (at least 240px) on the right
  - there is no side summary column: the widget usually sits in a shop's main column, and one pattern at every width is simpler to build and test

### Price breakdown
A definition list: one row per charge (car × days, cover, each extra with its cap applied, one-way fee, after-hours fee, young driver fee, promo), amounts right-aligned in tabular numerals, then a rule, then the **Total**. In deposit mode, "Pay now" and "Pay at pick-up" follow. Extras show their caps inline: "€11.80/day · max €95 per rental".

## Do's and Don'ts

### Do:
- **Do** keep every primary control at least 48px tall on phones and every tap target at least 44×44 [touch-target].
- **Do** show every fee as its own line before checkout, and the total in the action bar from the moment a car is chosen.
- **Do** keep transitions short and state-bound:
  - the sheet enters in 240ms on `cubic-bezier(0.23, 1, 0.32, 1)` and exits in 180ms
  - steps cross-fade in 160ms
  - presses scale to 0.98

  Under `prefers-reduced-motion`, the sheet fades instead of sliding [reduced-motion, enter-exit-asymmetry].
- **Do** theme the browser surfaces: Coffee Bean text selection on Selected fill, an ink caret, ink focus rings, tabular numerals.
- **Do** give every state words: sold out, low stock, selected, error, processing, request sent.
- **Do** load the font from the document (`@font-face` doesn't work inside shadow DOM), under a private family name so it never clashes with the host page's fonts.

### Don't:
- **Don't** add an accent colour, gradients, or greys from outside the ramp (no pure #000, no cool or neutral greys). Coffee Bean, White, the mixed greys and car photos only (**Decided**).
- **Don't** use shadows or glass/blur (**Decided**, no shadows).
- **Don't** put eyebrow labels ("Step 1 of 3") above titles. The progress bar already says it (Impeccable craft floor).
- **Don't** pre-select extras. The only pre-selected paid option is the Recommended cover (see Car sheet, legal note).
- **Don't** fade sold-out content as the only signal, or let colour alone carry any state.
- **Don't** show unbuilt features (car photo upload, online check-in, e-signature, Google reviews, Bizum or Redsys) or invented reviews and ratings (PRODUCT.md).
- **Don't** use pills for buttons, or text under 14px for anything a renter must read.

## Shop theming

**Decided (designer, 2026-12-08): a shop may swap Coffee Bean for its own brand colour** in the widget builder, set as a single value (`--rb-ink` on the widget).
- **The brand colour replaces ink only in the fill roles:** primary buttons, selected chips, selected tiles and covers, picked dates, the progress, focus rings, and the "Recommended" tag. Body text, muted text and the grey ramp stay Coffee Bean–based, so reading contrast never depends on the shop's choice.
- **Hover** is the brand colour mixed 15% towards White.
- **Contrast gate:** the builder accepts a colour only if White text on it measures at least 4.5:1 and the colour itself measures at least 3:1 against White (as a focus ring and outline). Otherwise it offers the nearest passing shade with the same hue (Ordinary Interfaces `contrast.py --fix`).
- **Error red never changes**, and a brand colour too close to it (within about 15° of hue, as with a red shop) is refused [one-color-one-meaning].
