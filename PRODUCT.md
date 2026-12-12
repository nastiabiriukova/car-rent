# Product

<!-- impeccable:product-schema 1 -->

Status legend: **Confirmed** = stated by the designer or in the product handoff · **Open** = not decided yet; don't fill it in.
Source of product facts: the Ravix landing-page handoff (`landing-handoff.md`, 2026-11-08) and the designer's answers (2026-12-08).

## Platform

web

## Stack

**Confirmed (designer, 2026-12-08):** this project is a **design prototype for developer handoff**, not production code. Deliverables: an interactive prototype of the renter booking flow, plus this PRODUCT.md and a DESIGN.md that a developer builds from. The developer writes the production widget. The prototype only needs enough code to show the flow, states and behaviour faithfully.

Production embed, from the handoff: a web component with shadow DOM, `<rental-booking client-id="…">`, added to the shop's existing website with one script tag. The prototype should behave like that embed so the design holds up there: it sits inside someone else's page, at whatever width the host column gives it.

## Users

**Customer (who pays):** owners of small, owner-run car rental shops, about 3 to 50 cars. They add the widget to the website they already have, to take direct bookings without paying an aggregator commission. They judge it by whether real bookings arrive and whether it looks at home on their site.

**Primary user of this flow:** the shop's renters, mostly **foreign tourists booking on their phones**, often from abroad before the trip or on arrival. Their job: find a car for their dates, understand the full price, book and pay (or request) in a few minutes, and know exactly what happens at pick-up. Renters never see the Ravix brand: the widget is white-label and appears as the shop's own booking system.

## Product Purpose

A car-rental **booking widget** that turns a small shop's existing website into a direct-booking channel, plus a phone-first admin app for the owner (the admin is out of scope here). Success for this flow: a renter who lands on a shop's site completes a booking, or a booking request, without calling the shop, and the shop gets a booking it doesn't pay commission on.

## Positioning

- **The shop keeps its website and its customer.** It's a paste-in widget, not a marketplace and not a hosted booking page.
- **No commission.** Payments go straight to the shop's own Stripe account through Stripe Connect. Ravix holds no money. v1 is free; the shop pays only Stripe's card fee.
- **Built for owner-run shops**, not chains: the settings match how small shops actually rent (deposits, request-only bookings, fees for after-hours handovers).

## Operating Context

- **First market:** owner-run rental shops in Alicante and Murcia (Costa Blanca, Spain). Pick-ups at airports (Alicante ALC, Murcia RMU), town offices and hotels.
- **Renters:** foreign tourists on phones, reading in their own language and often on slow or roaming connections.
- **Host pages:** each shop's own website, with its own fonts, colours and layout, in a column of unpredictable width (full page, sidebar or narrow mobile).
- **Fallback:** if the API is down, the widget falls back to the shop's phone and WhatsApp.
- **After booking:** the renter gets a confirmation email and a PDF voucher. The owner sees the booking in the admin calendar alongside bookings taken by phone and WhatsApp.

## Capabilities and Constraints

**Confirmed for v1 of the renter flow (designer, 2026-12-08):**
- **All three payment modes**, each chosen by the shop, never by the renter:
  - **Prepay:** the renter pays the full amount online.
  - **Deposit:** the renter pays part online and the rest at pick-up.
  - **Request-only:** no payment online. The shop confirms availability, then follows up.

**Built in the product (handoff, safe to design for):**
- Renter languages: EN, ES, FR, DE, NL, with one-tap translation via DeepL.
- Pricing: seasons, rental length, driver age, one-way and after-hours fees, promo codes.
- Extras with stock tracking.
- Confirmation emails and a PDF voucher.
- Fallback to the shop's phone and WhatsApp when the API is down.
- Visual widget builder: the shop configures the widget. Cookieless funnel stats. Client blacklist.
- Owner admin, out of scope for this flow: drag-and-drop calendar, manual phone and WhatsApp bookings, a Today view, an iCal feed.

**Not built. Never show or claim these:**
- car photo upload (so the design must work when a car has no photo)
- online check-in
- e-signature
- a hosted booking page
- Google reviews in the flow
- Bizum or Redsys

**Open:**
- Which of the built pricing features (seasons, age, one-way, after-hours, promo codes) and extras the v1 prototype must show; the designer hasn't confirmed their scope for this deliverable.
- How many languages the prototype itself demonstrates.
- The paid model (about €29/month vs about €3 per booking) is decided after the first shop has 10 real bookings. It doesn't affect the renter flow.
- Cancellation policy wording and deposit amount: these are per-shop settings; their defaults are undecided.
- **Cover default (designer, 2026-12-08):** the Recommended cover (Full) is pre-selected. This needs legal review against EU and Spanish consumer law on pre-selected paid options before launch.

## Brand Commitments

- **White-label:** renters see the shop, never "Ravix". Ravix is a working name only (one constant in the landing code). Domain and trademark are unchecked.
- **Two colours (designer, 2026-12-08):** the widget's palette is Coffee Bean (#16020F) and White (#FBFCFB), so it sits neutrally on any shop's site. DESIGN.md holds the ramp built from them.
- **Shop colour (designer, 2026-12-08):** a shop may replace Coffee Bean with its own brand colour in the widget builder. It applies to buttons and selection only, and a contrast check comes first (DESIGN.md, Shop theming).

## Evidence on Hand

- `landing-handoff.md` (provided by the designer): product facts, the built and not-built feature lists, and the market.
- An earlier Figma Make prototype of the renter flow ("Interactive Car Rental Booking"), to be improved upon. It is a reference, not an authority.
- **No shop has been interviewed or signed up, and nothing is in production.** Don't invent shops, renter quotes, ratings, review counts, booking volumes or partner logos. A sample shop in the prototype must read clearly as sample data.

## Product Principles

1. **The full price, early and honest.** Renters are tourists comparing against aggregators. Every fee the shop charges is visible as its own line before checkout, never revealed at the end.
2. **It belongs to the shop.** The widget must look at home on any shop's site and never compete with the shop's brand.
3. **Phone first, any column.** Design for a tourist's phone first, and for whatever width the host page gives it, not for the browser window.
4. **The shop sets the rules; the renter just books.** Payment mode, fees and stock come from the shop's settings. The renter never has to pick a payment policy.
5. **Know what happens next.** Every booking ends with what to bring, where to go and how to reach the shop.

## Accessibility & Inclusion

- WCAG 2.2 AA. Renters are a broad public: many read in a second language, and many are on a phone outdoors.
- Never rely on colour alone, which matters doubly in a black-and-white palette: every state needs a word, an icon or a shape.
- Copy must survive translation into five languages: no sentences assembled from fragments, and room for longer German and Dutch labels.
