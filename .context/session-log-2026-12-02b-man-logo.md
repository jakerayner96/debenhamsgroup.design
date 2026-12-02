# Session log, 2 Dec 2026 (b): boohooMAN logo update

Jake supplied four MAN logos (~/Downloads/man logos svg). Only the core slanted "man" is live for now; the other three are banked for the menu work.

## Code
- `assets/brands/boohooman.svg` = the slanted man (was the BOOHOOMAN wordmark, in git history). `boohooman-white.svg` added.
- Banked: `boohooman-essentials`, `boohooman-goingout`, `boohooman-split` (+ `-white`). "Split" is my name for the cut capitals (Vector-1.svg); it is still the live apple-touch icon.
- No CSS change: header.js, footer.js, app-chrome.js and the Brand Centre all read `assets/brands/<slug>.svg`. Rendered sizes: header 106 x 20.4 mobile, 141 x 27.1 desktop, footer 109 x 21, app 104 x 20.
- App icon `assets/brands/app-icons/boohooman.png` regenerated (white on black, logo 74% wide).
- index.html: `LOGO_VARS` per fascia renders an "Other logos" block on the brand page.

## Live site check (boohooman.com, mobile; desktop returned 403 to the headless browser)
Still the old wordmark: header logo (mediahub dbz_prod_boohoomens-logo-blk-tsp, 106 wide), footer logo (same asset, 144 wide), app banner icon (dbz_prod_BHM_fav_icon_2026), favicon .ico + 96 png, apple-touch icon (split MAN), og:image. Deliver+ and Premier lockups carry no MAN wordmark, so no change there.

## Figma
- DS library aIHmkCaTy9c5EWOxAGw0So: Logos set 6850:15530 gained Brand=MAN 14632:1291 / 14632:1294, MAN Split 14632:1310 / 14632:1326, MAN Essentials 14633:1295 / 14633:1302, MAN Going Out 14633:1308 / 14633:1314. Header mobile BOOHOOMAN 12521:128798 swapped; new Header Device=Desktop, Brand=BOOHOOMAN 14633:14481. Old Brand=BOOHOOMAN kept (Packaging page uses it 32 times). Needs a publish.
- Designs: MAN Logo Update 2026, v5MLBgDBCqsf1tkOasAJKv. Sections Components 2:2469, Mobile 2:2472, Desktop 2:2950, App 2:3433. Built from published library instances; the logo slots use local stand-ins (Logo / MAN / Slot / *) because a nested instance cannot be resized and the new variants are not published yet. After the publish: swap the slots to the library Brand=MAN and the desktop header to the BOOHOOMAN variant.

## Open
- Figma footer Device=Desktop has a pasted Debenhams logo frame (640:2293), not a Logos instance.
- Not done: favicons, og image, emails, app splash.

## Later the same day: one logo component (Jake: "should just be one logo component in the design system, used in all these screens")
- Old Logos Brand=BOOHOOMAN (black 9891:2810, white 9891:21220) removed; the 32 Packaging instances were re-pointed to Brand=MAN first.
- A nested instance cannot be resized, so each host component got its own MAN variant holding the one logo at the right size: Checkout Header 14635:4630 / 14635:4642, Footer 14635:6053 / 14635:6266, App / Home Header 14635:5696 / 14635:5725 (existing variants renamed with Brand=Debenhams / Fascia=Group).
- Designs file: Jake deleted the local slot stand-ins; the local logo components section is removed too. The screens must be rebuilt from the MAN variants once the library is published (unpublished components cannot be imported).
