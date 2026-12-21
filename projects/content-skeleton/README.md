# Content pages: skeleton + slices

Live: https://jakerayner96.github.io/debenhamsgroup.design/projects/content-skeleton/

## Brief (Jake, 21 Dec 2026)
Home pages are Strapi banners stacked down the page, with spacing that differs per site. Build the frame the site lives in (header, master page container, one page-level gap of 0, 4 or 8px used for slice gaps AND card gaps), a component library marked Live or New, and a drag-and-drop panel to build pages. Main 5: Debenhams, Karen Millen, boohoo, boohooMAN, PLT. Amazon-style Debenhams concepts come later.

## Default view = the live home (21 Dec, second pass)
Each fascia opens on its live home page, rebuilt slice by slice on the skeleton from a fresh scrape (`live-pages.js`, generated; images and films in `img/live/<fascia>/`, d = desktop, m = mobile, p = product, v = film). Desktop is the master order; each item carries its mobile art (`o.im`), paired by alt text then by position. Desktop-only slices keep their desktop art on mobile, mobile-only slices are not shown. Live art keeps its baked-in copy, so banners and tiles use the Natural size with text off; hero carousels are Image banner Slides; product rails carry the live products; films play.
Debenhams SEO text: the live links are stripped from the scraped string, so the copy is refilled by hand from the link words.

## Panel
Page card, then Page slices (each with the live slice's label), then Components (one column: wireframe, name, Live / New, note). Drag from the library onto the list (the panel scrolls at its edges) or onto the page, or click to add. Components (top bar, before the fascias) shows every component on one page in the chosen fascia's style; click one in the list to jump to it.

## Skeleton rules (`.sk` in components.css)
- `data-gap` 0 / 4 / 8 sets `--sk-gap`: the gap between slices and between cards inside every grid, rail and tile set.
- `data-edge` bleed (0 side margin, as live) or inset (side margin = gap).
- Text inset `--sk-in` 16 mobile / 40 desktop, whatever the gap.
- Spacer slices are gone: the gap comes from the page.

## Live findings (scrape 21 Dec)
All five sites run one front end. Spacing comes from fixed-height CMS spacer slices, so it drifts. Side margins are 0 everywhere.
- Debenhams: 4px spacers, 0 or 8 in places, tiles 2 to 8 apart. Default 4.
- Karen Millen: 0 between slices, tiles 2, rail cards 8. Default 0.
- boohoo: 0, one 8px spacer. Default 0.
- boohooMAN: 2 to 8 by device. Default 4.
- PLT: 0, with 12 to 28 round the rail and text. Default 0.

## Slices (`assets/ds/slices.js`, `DG_SLICES`)
Live (13): Image banner, Solid banner, 50/50 banner, Countdown banner, Card tiles, Roundels strip, Product carousel, Brand strip, Brand grid, The Debrief, Text block, Video banner, Competition banner.
New (20): Hero with products, Brand takeover, Countdown deals, Editorial with products, Rewards, Creator collection, Shoppable image, Category marquee, Editorial entry, Tool entry, Social looks, Category pills, Before and after, Membership bands, Content hub, Category list, Scratch to reveal, Top rated for you, Ask the assistant, Routines.

## Figma sources
- Homepage 2.0 `Hd0yRD6JgyyyJMWhWzFcNe`, Designs 69:4875, profiles 296:12132, 296:12209, 311:7182, 330:5966, 339:10191, 533:5694.
- DS Content components `aIHmkCaTy9c5EWOxAGw0So` 13561:10293 (Image Banner 11216:10018, Solid 11225:10058, 50/50 11231:10311, Card tile 8475:1807, Roundels 8469:1649 / 8469:2295, Product Carousel 9126:9677, Brand Strip 8551:2525, Brand Grid 8551:16602, Debrief 8556:17457, Competition 9994:13417, Countdown 11201:17358).

## Top bar
Components switch, Today / Skeleton switch (Today = live screenshot), Show skeleton guides, Spacing, Edge, Reset to the live page, component palette (filter All / Live / New, click or drag in), page slice list (drag to reorder, remove, click to edit text, images, uploads). Share URL holds the whole page.

## Files
`page.html` (header + USP + `DG_skHTML` + footer), `data.js` (per-fascia default pages rebuilt from live copy, image pools), `img/live/` (live screenshots), `index.html` (generated shell).
