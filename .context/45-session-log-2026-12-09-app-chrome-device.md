# Session log, 9 Dec 2026: app chrome re-measured on a device, close X rule

Project: App Menu 2027 (`projects/app-menu/`). DS changelog 2026.12.09k.

## What Jake said
1. "x in the mobile web menu is too big, you need to bank in your memory or the design system when this is too big as it keeps going too big. In live it's too big in lots of scenarios but designs need to be correct."
2. "the app UI you have is not accurate, the account and mailbox icons are too big, check the app prototype and make sure that these headers and tab bars in the web previews are accurate and look the same as the app on a device."

## Close X rule (banked)
- A close is the DS close: **16px**, `icons/lib/icons-close-16.svg` at its native size (as `.modal-x`). 12px (`icons-close-12.svg`) inside small pieces: toast, tooltip, chip, social proof.
- **Never `icons-close.svg` at 24px.** Its cross runs edge to edge of the 24 frame (1 to 23), so at 24px it is far bigger than any icon beside it. That file is only for places that draw it small as a background (12px).
- The live sites are too big in places. Designs are not copied from them.
- The tap area grows with `::after` (44px), the glyph never does.
- Fixed today: Navigation menu drawer `.mnav-x` (nav.js, was 24) and Search bar `.sb-x` (templates/search.html, was 24). Sort & filter was fixed the same day in changelog 09e.
- Still not a lib icon (not touched, not asked): `.h2-sheet-x` in home2.js is a font glyph in a 36 circle; `.auth-x` is two CSS lines.

## App chrome: measured from the app on a device
Source of truth = the App Master Prototype running on a device. The numbers the DS had came from the app's **web pill** (11 Nov), which is not what iOS draws: iOS uses the system tab bar.

How it was measured (repeat this, never guess):
- iPhone 17 Pro simulator (402 x 874 pt, iOS 26.2), Expo Go, the app's published EAS update opened with `xcrun simctl openurl`. The link takes `&brand=<slug>` and a path: `/--/` home, `/--/shop` the Shop tab, `/--/shop/<section>` level 2, `&tabs=discover|five`.
- `xcrun simctl io <device> screenshot` gives a 3x PNG. Glyph boxes and edges were read from the pixels (bounding boxes of dark blobs, colour runs along a line), then divided by 3.
- The web preview was captured with Playwright at 402 x 874, deviceScaleFactor 3, and measured the same way. Both sets now agree to about half a point.
- Nothing was erased or reinstalled on the simulator. The Discover setting was switched on for one capture and put back.

### Tab bar (all five fascias)
| | Device | DS before |
|---|---|---|
| Capsule | 62 high, 21 from each side, 21 off the bottom | 60, 16, 12 |
| Slots | five equal, 68.8 wide on 402 (8 side padding) | 66 wide, squeezed to 51 by the DS Tabs `.tabs` rule |
| Selected | darker pill, black 7.5%, 76.8 x 51 | white 85% pill, 66 x 46 |
| Icons | 26pt (the 28 grid set at 26); glyphs 16 to 19 | 28px |
| Labels | none, PLT included (`<TabLabel hidden>`) | PLT had 10/14 labels |
| PLT Discover | filled play square, 23.5 | outlined |
| Shadow | soft and wide, about 0 10 40 black 9% | 0 4 16 black 8% |

### Home header
| | Device | DS before |
|---|---|---|
| Inbox | envelope 20 x 14.67 | 28px icon (about 26 wide) |
| Account | 21.33 x 21 (group), 18.67 x 19 (PLT glyph) | 28px icon |
| Badge | 17 circle at 25, 7 from the button corner | 26, 8 (the rim was not counted) |
| Search capsule | no shadow, interior 253 on a white page | 0 8 18 black 14% drop |
| Search glyph | 14.33, Grey 4 #767676 | 15, black |
| Round buttons | puck shadow: iOS opacity .12, radius 6, y 1 = CSS 0 1 12 | 0 8 18 drop |
| AI glyph | 18 x 18 | same |

### Shop tab header (new `DG_appTop('search')`)
Status 62, then the search row straight under it (y 62 to 110): the capsule (gap 13 after the glyph, camera 19.33 wide = the lib icon at 20) and the AI circle only when the Shopping Agent is on (Debenhams). No logo row, no inbox, no account. 8 below. The App Menu prototype's level 1 now uses this: it is what the Shop tab shows on a device.

### Titled nav bar (level 2)
Status 62, 8, a 44 row (y 70 to 114), 16 below (page starts at 130). Back circle 44 at x 16, chevron 9.67 x 17 (PLT 7.33 x 13). Title centred, the fascia font, 16px, the strong weight (app `fonts.medium`), not SF 17.

### Status row
Time ink centred on x 74.2, y 32.67. Dynamic Island 125.33 x 36.67 at y 14. Battery body 341.33 to 362.33.

## Not changed, on purpose
- **Logo.** The DS draws each mark in the 128 x 26 box Jake set today (Debenhams 128 wide). The app draws Debenhams 122, boohoo 123, MAN 125, KM 118 because its SVG exports carry padding in the viewBox; PLT is 113 x 26 in the app and 106 x 24 in the DS (the DS file has padding). Another session owns the logo rule today, so this is reported to Jake, not changed.
- **Icon stroke.** The app draws nav and tab glyphs at 1.15 to 1.6pt; DS lib icons stay 1px (Jake's standing rule).
- **NEW badge on PLT Discover.** It is the Discover coachmark state, not chrome.
- **Share / filter in the nav (24px).** Not measured on a device today.
- **KM title weight.** App Jost Medium, DS strong tier is SemiBold (two-tier type rule).

## Figma, still to do
The library components carry the old sizes: App / Tab Bar 14317:5293, App / Home Header 14317:4912, App / Nav Bar 14316:4898, App / Status Bar 14315:4649, and the Navigation menu close. Board "App chrome, iOS & Android" 14315:4600.

## Files
`assets/ds/components.css`, `assets/ds/app-chrome.js`, `assets/ds/nav.js`, `assets/ds/catalogue.js`, `assets/ds/changelog.js`, `assets/ds/icons/app/plt-tab-discover-fill.svg`, `templates/search.html`, `projects/app-menu/page.html`, `projects/app-menu/README.md`.
