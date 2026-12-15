# More from this seller (EMP)

Brief (Dan Gwynne, Slack, 15 Dec 2026): add a link on the PDP for EMP products for "More from this seller". Start with a simple link, then increase prominence if the interact rate is high.

Live: https://jakerayner96.github.io/debenhamsgroup.design/projects/emp-more-from-seller/

## Jake's Figma ideas (15 Dec)
Core PDP 2026 vVJJ1bgaTGCbGd68bsNiVT, PDP 1496:11238: the seller box with "Seller Authenticated by Debenhams" + Learn more (1496:11318) and a centred "More From This Seller" text button under the accordions (1496:11371). Both are now the prototype defaults; the Authenticated sellers explainer copy is a placeholder to confirm.

## What it shows
- PDP template (`templates/pdp.html`) with a marketplace seller (AMASS ECOMMERCE) and a size picked.
- Link placement (panel, combine any): under the product info (default, Figma) · seller line in the delivery box · under the title.
- Seller Authenticated row in the delivery box (default on, Figma).
- Seller line layout: its own line (default) · beside the seller.
- Seller details modal: "Shop all from <seller>" button.
- Seller shop: where the link lands, the PLP template titled with the seller.

## DS changes
- `assets/ds/delivery.js`: marketplace seller line gets the "More from this seller" link (`o.more`, `o.morePos`), seller modal gets "Shop all from" (`o.moreModal`), clicks fire `dg:seller-more {seller, from}`.
- `assets/ds/components.css`: `.dgrid-seller--more`, `.dgrid-seller-t`, `.dgrid-more`, `.pdp-seller`.
- `templates/pdp.html`: `S.seller`, `S.sz`, `S.moreSeller` (grid | title | both | off), `S.morePos`, `S.moreModal`.

## Measuring
`dg:seller-more` → analytics event with `from`. Interact rate = taps ÷ EMP PDP views.


## 15 Dec pm: numbered ideas
Panel = one numbered list of ideas (Jake: easy simple toggle). Opens on mobile 390 Fold unless the link sets a width.

Later 15 Dec: ideas now 1 Figma, 2 delivery box subline (returns style), 3 Sold by + subline under the title, 4 seller modal with a carousel of their products + Shop more, 5 More From This Seller carousel under the Google agent prompts. Beside-the-seller and All-together removed. Create the Look and bundling off in this prototype. Each idea scrolls to its spot. Text link hover = underline goes.
