# Session log 15 Dec 2026: EMP More from this seller + Phone capture

Brief: Dan Gwynne (Slack, 15 Dec): 1) a "More from this seller" link on the PDP for EMP products (start with a simple link, more prominence if the interact rate is high); 2) collect phone numbers at order confirmation for logged-in users we don't have a number for.

## Prototypes
- projects/emp-more-from-seller: PDP template with seller AMASS ECOMMERCE, size picked. Panel: placement (delivery box seller line default, under the title, both, off), seller line layout (own line default, beside), modal Shop all button, size picked, seller name. Link → seller shop (PLP template, cat=none, titled with the seller, Back to product).
- projects/phone-capture: checkout template, order confirmation step. Panel: card vs modal, customer (nonum / hasnum / guest), reason, SMS offers tick box, state (empty / error / saved), start from checkout.

## DS changes
- delivery.js + components.css: More from this seller on marketplace seller lines, Shop all from in the seller modal, dg:seller-more event.
- NEW phone-capture.js + .phcap-* CSS + catalogue entry Phone capture.
- templates/pdp.html: S.seller, S.sz, S.moreSeller, S.morePos, S.moreModal.
- templates/checkout.html: S.phoneCap, S.customer, S.phWhy, S.phOffers; middle dots on the confirmation replaced with commas.

## Decisions / defaults
- Seller line link on its own line under the seller name (beside wrapped awkwardly at 390).
- Phone capture: delivery updates as the reason; SMS marketing is a separate, never pre-ticked opt-in.

## Verified
Playwright 390 + 1440, no page errors, site catalogue renders, Export zips contain both PNGs + config.json.
