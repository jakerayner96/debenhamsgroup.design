# Phone number capture

Brief (Dan Gwynne, Slack, 15 Dec 2026): collect phone numbers at order confirmation for logged-in users where we don't currently have their number.

Live: https://jakerayner96.github.io/debenhamsgroup.design/projects/phone-capture/

## What it shows
- Checkout template (`templates/checkout.html`) on the order confirmation step.
- Format: card under Thank You · modal on arrival (bottom sheet on phones, centred from 600px).
- Only a signed-in customer with no number sees it (has a number / guest = the normal page).
- Reason we give: delivery updates (default) · this and future orders.
- Optional SMS offers tick box, never pre-ticked (separate marketing consent).
- States: empty · error (not a UK mobile) · saved.
- Start from checkout: pay to land on the confirmation.

## DS changes
- New drop-in `assets/ds/phone-capture.js` (`DG_phoneCap.card / modal / wire / show / valid`), events `dg:phone-saved {number, offers}` and `dg:phone-dismissed`.
- New component CSS `.phcap-*` in components.css, built from `.fld`, `.chk-row`, `.bd`, `.msg--success`, `.mdl`.
- `templates/checkout.html`: `S.phoneCap` card | modal, `S.customer`, `S.phWhy`, `S.phOffers`.

## Not built yet
App inbox, email, Your Account, or in the checkout delivery step. Same component.
