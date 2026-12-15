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


## 15 Dec pm: Jake's Figma ideas
Figma: Order Confirmation Rokt Content Spots `9r0Kz3va76UVCqXvwnqBxz`, node 21269:3890 (current field 21270:4259, new field 21270:5023, saved 21270:4638).
- New default idea: "Complete your profile" card inside the Thank You block, above Continue shopping (`why:'profile'`), field label inside (`field:'float'`) or above (`field:'above'`), Save details full width.
- Saved: tick + "Your profile has been updated", centred, the card goes.
- Panel is now one list of ideas plus a Show it saved switch (Jake: "an easy simple toggle through the ideas").


## 15 Dec pm: numbered ideas
Panel = one numbered list of ideas (Jake: easy simple toggle). Opens on mobile 390 Fold unless the link sets a width.
