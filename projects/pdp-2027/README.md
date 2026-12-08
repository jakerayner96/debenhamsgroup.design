# PDP 2027 concepts

First design concepts for the group PDP redesign, built from the stakeholder interview report (13 findings) and the benchmarking FigJam.

- Live: https://jakerayner96.github.io/debenhamsgroup.design/projects/pdp-2027/
- Report: https://jakerayner96.github.io/PDP-Redesign-2027/report/
- Benchmarks (FigJam): ghKg7BeYymOZySxl5P1EdD, section PDP
- Old concept this replaces: Figma A3W48ozKw2E8LCbBKwxxym, node 374:71119 (PDP master concept, Home, responsive)
- Started 2 Dec 2026

## The brief (Jake, 2 Dec)

A full-width image container on the left of the screen with no margins, the info on the right edge, the two moving against each other as the page scrolls (John Lewis style). The same order on desktop and mobile. Real product images and data from the live sites. Different pages for Fashion, Home and Beauty.

## What is in it

| Piece | Where it comes from |
|---|---|
| Header, USP banners, breadcrumb, PDP title, price, colour swatches, size selector, Add to bag, payment buttons, delivery grid, membership box, Deliver+, BNPL, At a Glance, accordion, product carousel, footer | DS components, unchanged |
| `.c27-*` layout and new pieces (full-bleed gallery, info rail, promo slot, fact lines, key facts, option chips, purchase options, slide-out panel, editorial block, services band, routine set, reviews summary) | Local to this project until decided, then they move into the DS |

Page order, the same on desktop and mobile: gallery, decide (title, price, one promo slot, options, add to bag, delivery, returns), product info, Goes well with this, editorial, services, reviews, More like this.

### By product type (Debenhams)

- **Fashion**: imagery first, colour, size, add to bag, shop the look.
- **Home**: size, material, arrival date and returns as four facts above add to bag; room shots full bleed with white bands trimmed; protection plan as an add-on; finance line.
- **Beauty**: shade, Makeup Advisor and Virtual Try On, one-off or Subscribe and Save, the routine as the set, reviews summary.

### Panel options

Gallery on desktop (two-up grid, hero then two-up, single stack, pinned), gallery on mobile (full width, peek), delivery (one line or the DS grid), express payment (one row, stacked, off), services (band, in the rail, Deliver+ at checkout only, off), product info (closed accordions or slide-out panels), editorial block.

## Data

`data.js`: nine products scraped from the live sites on 2 Dec 2026 (each has its `url`). Images in `img/<key>/`, 1400 wide from mediahub. Anything under `concept` is a design assumption, not live data (boohooMAN fit and range chips).

## Findings each piece answers

01 clutter (decide zone first, services in one band), 02 different products (three layouts), 03 bigger imagery (full-bleed gallery), 04 premium (editorial block, hero gallery on Karen Millen), 05 size and fit (range and fit chips), 06 delivery and promotions (one line each, one promo slot, accordions closed), 07 services (band, or checkout only), 08 outfits (Goes well with this), 09 zones by job (Goes well with this, More like this), 11 social proof (reviews summary higher).

## Open

- Pinned gallery crops landscape home shots at full screen height.
- Karen Millen, boohooMAN, boohoo and PLT have no live arrival date in the scrape, so they use the DS one-line delivery row.
- App view not built yet.


## 8 Dec 2026: one container, Option A order

Jake, after desktop screenshots of Passenger, M&S and John Lewis.

- One page container. `page.html` sets `--page-margin` (gap 12, 48px desktop; gap 4, 16px mobile) and `--page-frame` (1440px). The DS header and footer read both, so the logo, the image grid, the info panel, every rail and the footer share the same edges. Wider screens add side space only.
- Image grid on the left inside the margin (gap 1, 4px between images), info panel on the right, gap 12 (48px) between them.
- Breadcrumb option (`bc`): above the gallery (live position, default), in the info panel, hidden. Desktop only, as the DS template.
- Module order under Add to bag = Option A of the PDP layout A/B tests (`ORDER` in page.html). Fashion A won. Home and Beauty A both underperformed, so those two orders are not confirmed; they are used because the shared modules sit in the same positions.
  - Fashion: BNPL, Unlimited, Delivery / Returns, Deliver+, At a Glance, Accordions (all closed), Handpicked, Bundle, Subscribe & Save, Reviews, We Think You'll Like, Sponsored, Recently Viewed.
  - Home: BNPL, Unlimited, Delivery / Returns, Deliver+, Cover Genius, Taskrabbit, At a Glance, Accordions, Bundle, Handpicked, Reviews, We Think You'll Like, Sponsored, Recently Viewed.
  - Beauty: GWP, BNPL, Unlimited, Delivery / Returns, Deliver+, At a Glance, Accordions, Flixmedia, Bundle, Finder, Subscribe & Save, Reviews, We Think You'll Like, Sponsored, Recently Viewed.
- Desktop: every box module (BNPL to Accordions, plus Bundle, Finder, Subscribe & Save) sits in the right panel; rails run full width below. So on desktop Bundle sits above the Handpicked rail in Fashion. Mobile keeps the exact order.
- Recommendations: Handpicked slot = "Goes well with this" (the outfit, the range), Bundle = this product plus what completes it, We Think You'll Like slot = "More like this" (alternatives), then Sponsored, then Recently viewed.
- No DS design yet, placeholders in page.html: Reviews, Gift with purchase, Cover Genius plan, Taskrabbit assembly, Flixmedia brand content, the beauty finder tools.

## 8 Dec 2026: product info as horizontal tabs

Jake, with a Frankie Shop mobile PDP as the reference: an option for the accordions to be big horizontal tabs instead, in the full-width section under the images and the info panel, above the recommendations. Tabbing through the info, not expanding and contracting.

- Panel option Product info: Accordions, closed (default) / Horizontal tabs / Slide-out panels (`info`: `acc`, `tabs`, `panel`).
- Tabs: Description, Details and care (Home: Dimensions and materials, Beauty: How to use and ingredients), Delivery, Returns.
- Built on the DS: Tabs, large (`.tabs--lg`) and Tab panes (`.tab-panes`), both added to the DS for this (changelog 2026.12.08b). Panes share one grid cell, so the section keeps one height.
- Desktop: first full-width section, above Goes well with this. Mobile: same place in the order as the accordions, tabs scroll sideways.

- 8 Dec, later: no divider lines between the full-width sections (tabs, rails, reviews); spacing separates them.
