# More from this seller (EMP)

Brief (Dan Gwynne, Slack, 15 Dec 2026): add a link on the PDP for EMP products for "More from this seller". Start with a simple link, then increase prominence if the interact rate is high.

Live: https://jakerayner96.github.io/debenhamsgroup.design/projects/emp-more-from-seller/

## What it shows
- PDP template (`templates/pdp.html`) with a marketplace seller (AMASS ECOMMERCE) and a size picked.
- Link placement (panel): seller line in the delivery box (default) · under the title · both · off.
- Seller line layout: its own line (default) · beside the seller.
- Seller details modal: "Shop all from <seller>" button.
- Seller shop: where the link lands, the PLP template titled with the seller.

## DS changes
- `assets/ds/delivery.js`: marketplace seller line gets the "More from this seller" link (`o.more`, `o.morePos`), seller modal gets "Shop all from" (`o.moreModal`), clicks fire `dg:seller-more {seller, from}`.
- `assets/ds/components.css`: `.dgrid-seller--more`, `.dgrid-seller-t`, `.dgrid-more`, `.pdp-seller`.
- `templates/pdp.html`: `S.seller`, `S.sz`, `S.moreSeller` (grid | title | both | off), `S.morePos`, `S.moreModal`.

## Measuring
`dg:seller-more` → analytics event with `from`. Interact rate = taps ÷ EMP PDP views.
