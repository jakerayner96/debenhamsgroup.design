# Home roundels

Brief (Jake, 11 Dec 2026): the padding values around the roundels at the top of the home page. A web prototype covering desktop, mobile and app, and a Figma page from the DS components that sets the roundel size, the left and right margins, the gap between and the space above and below, for every platform.

Live: https://jakerayner96.github.io/debenhamsgroup.design/projects/home-roundels/

## Figma
Home Roundels Spec: https://www.figma.com/design/Ay8pKsrIAz6BkwQrALY2De (page 0:1). Sections: App 402 (3:1696), App live today (3:1858), Mobile web 390 (3:1979), Desktop 1440 (3:2114). Built from DS library instances (Roundel Geologica On Image, App / Home Header, App / Tab Bar, Header, USP BANNER), paddings bound to the Core gap variables; local component Spec redline / Tag (3:1694).

## Live today (measured)
- **App** (Debenhams, iPhone 17 Pro 402pt, Jake's screenshot at 3x): roundels 114, 1 apart, 0 side margin, 9 under the title, 4 above the hero. They touch each other and the screen edge.
- **Mobile web** (live home capture, projects/usp-banner/home.js): 4 tiles at 27.18% of the screen (106 at 390), 7 apart, no margin.
- **Desktop** (same capture): 11 tiles at 8.68% (125 at 1440), 6 apart, no margin.

## The spec (DS Home roundel row, `.cat-row--home`)
| | App | Mobile web | Desktop (1024+) |
|---|---|---|---|
| Roundel | 104 | 104 | 104 |
| Side margin | gap 4 (16px) | gap 4 (16px) | --page-margin, gap 13 (52px), the header's |
| Gap between | gap 2 (8px) | gap 2 (8px) | gap 4 (16px) |
| Space above | gap 4 (16px) | gap 4 (16px) | gap 6 (24px) |
| Space below | gap 6 (24px) | gap 6 (24px) | gap 10 (40px) |

- Mobile and app scroll from the left margin, the 4th roundel cut (iceberg).
- Desktop centres the row when every roundel fits (11 x 104 + 10 x 16 = 1304 in 1440) and scrolls from the 52 margin when not.
- The row owns the space below it: the next module's own top margin goes.

## DS changes (changelog 2026.12.11a)
- Added: Home roundel row `.cat-row--home` (+ `--rr-*` overrides), Spec redlines `.spec-rl`, `.roundel i>img`.
- Changed: roundel size is a token, `--roundel-size` (90) / `--roundel-size-d` (173), same defaults.

## Prototype
- `index.html` review shell (fascia chips, Desktop / Mobile / App at 402, Export zip: mobile 390, app 402, desktop 1440).
- Panel: Spec / Live today, redlines on/off, values measured from the page, per-platform steppers (4px), the spec table.
- `page.html` = the DS Home template (templates/home.html) with its roundel module swapped for the DS row; fascias with no live roundels get the row at the top from their PLP pictures.
- PLT roundels draw square: the DS PLT rule sets `--radius-pill` to 0.
