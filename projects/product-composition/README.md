# Product composition (FR)

Brief (Charlotte Atkinson, Slack, 30 Dec 2026): a way to see the product composition details from the PDP. In FR a file goes to site weekly with the product composition (the AGEC product sheet: environmental qualities of the product and its packaging) for every product. ASOS FR: a link in the Product Details accordion opens a drawer.

Jake (30 Dec): not a new accordion. A link inside Product Details & Care, in our style, that opens the DS modal, the same pattern as the seller modal (tap a seller name).

Live: https://jakerayner96.github.io/debenhamsgroup.design/projects/product-composition/

## What it shows
- PDP template (`templates/pdp.html`) with `S.comp`: Product Details & Care opens with the fabric, care and the link "Show more information about the product and packaging".
- The link opens the DS modal, title About This Product. Two options (Jake 30 Dec):
  1. Pop-up, as the seller info: desktop `.mdl--sm` (512, centred), mobile `.mdl--alert` (centred, 16 margins). Default.
  2. Slide out: desktop `.mdl--side` (480, from the right, as ASOS FR), mobile the DS slide up (`.mdl--up`).
- Sheet: Composition, the product's qualities (recycled material, plastic microfibres, traceability: weaving, dyeing and printing, making), the packaging's (recycled material, disposal), last updated.
- Copy in English or French (the FR wording follows the AGEC labels).

## DS changes
- New `assets/ds/composition.js` (DG_composition: link, sheet, modal, open, mount). Fires `dg:comp-open`.
- `assets/ds/components.css`: `.comp*` (Product composition), `.mdl-layer--side`.
- `templates/pdp.html`: `S.comp`, `S.compLang`, `S.compStyle`, `S.compShow`, `S.compOpen`, `S.compData`.

## Data
`S.compData` = one row of the weekly file: `{fabric:{en,fr}, recycled, micro, weave, dye, make, packRecycled, updated}` (countries as ISO codes). The sample row is a placeholder until we see the real file.
