# App Menu 2027

Configurator for the new shop menu, in the app and on mobile web. Two levels, five fascias to start (Debenhams, boohoo, boohooMAN, PLT, Karen Millen).
Each brand builds its own menu from a small set of components: drag one in, drag to reorder, click to change its content.

Live: https://jakerayner96.github.io/debenhamsgroup.design/projects/app-menu/

## Brief (Jake, 30 Nov and 8 Dec 2026)
- Benchmarks: ASOS, M&S, John Lewis, Route One, Nike.
- Level 1 is the visual one. Level 2 is cleaner, like M&S (tiles under a carousel, a banner, brands).
- Images come from the CMS: defaults are in, and every picture can be changed in the prototype (pick from the brand's set or upload).
- ASOS-style tiles use a transparent cutout so the subject floats on the tile.
- Skeleton and image-loading states. Flat blocks, no shine. PLT loaders are sand.
- Character spacing is 0 everywhere.

## Views and navigation (8 Dec, later)
- **App / Mobile web** in the top bar. App = the DS app chrome, as the app shows it on a device (9 Dec): level 1 has the Shop tab's search header (search bar, plus the AI button on Debenhams; no logo, inbox or account), level 2 the titled nav bar (back, title in the fascia font), and the glass tab bar with Shop selected. Mobile web = the DS Navigation menu drawer (`.mnav`: logo, currency, 16px close; back row on level 2) over the DS home template, in the Safari frame. The same menu shows in both. Close the drawer to see the page; its burger opens the menu again.
- **App chrome sizes come from the app on a device**, not from the web build: iPhone 17 Pro simulator, iOS 26.2, the App Master Prototype's published update. Session log `.context/45`.
- **Level 1 to level 2:** tapping a category item on level 1 (Tiles, Full width tiles, Full width grid) opens level 2 with that label as the title. Back returns. Level 2 slides in over level 1 (the DS drawer does the same on mobile web). Carousel cards, the banner, brand logos and square tiles do not navigate: they lead out of the menu.
- **Loading state** switch at the top of the left panel, with Skeleton or Images loading once it is on.
- Share URL: `web=1` = mobile web (no flag = app, so earlier links still open as the app). The level and the level 2 title are in `s`.

## Figma
File `4L7TvkBb65PiJqnFiyOtYe` (App Menu 2027). The frames Jake picked on 8 Dec:

| Component here | Figma node | Notes |
|---|---|---|
| Carousel | 43:5400 | title + rail of cards, Portrait 2:3 or Square |
| Tiles | 43:5413, 11:2002, 40:5340, 40:5345 | Compact 72 / Large 120; image Cutout, Fill (129 of 370, flush right) or Circle; optional offer tile |
| Banner | 17:4940 | image + boxed label |
| Brands | 18:6021 | title + View all inside the band, logo grid, grey or white background, 3 / 6 / 9 logos |
| Full width tiles | 10:1579 | image bands, label over a scrim |
| Full width grid | 10:562 | mosaic: threes (one tall + two) alternating sides, then a pair, then one full width; or an even grid. 2 to 12 cells |
| Square tiles | 8:483 | 2-up, square image, label box |

## Files
- `index.html` the review shell (from `~/.claude/skills/review-prototype/shell-template.html`, generated; App / Mobile web and Level 1 / Level 2 replace Desktop / Mobile).
- `page.html` the screen: DS app chrome (`assets/ds/app-chrome.js`: `DG_appTop('search')` on level 1, `DG_appTop('title')` on level 2, `DG_appTabbar`) or the DS menu drawer over `templates/home.html`, + the menu. Both levels are built side by side so they can slide; export renders one level in the page flow.
- `menu.css` the seven components (`.am-*`), DS tokens only. **Local to this project until Jake signs them off, then they move into `assets/ds/components.css` with catalogue entries.**
- `data.js` brand content (labels, images, logos) and the component list with defaults.
- `img/cut/` transparent cutouts (macOS Vision subject lift of DS product shots), `img/km/` Karen Millen nav images with the baked-in links cropped off.

## How the state works
A menu is a list of blocks per level: `{id, t, ...settings that differ from the defaults, o:{index:{l:label, i:image}}}`.
Content defaults come from the brand by position, so the share URL stays short. Uploaded pictures are kept as `pic_<id>` and left out of the URL.
Export gives a zip with a full-page PNG of each level (402 wide), the config and the code.

## Not in yet
- Department tabs (Women / Men) above the menu.
- Dragging to reorder inside the phone itself (reorder in the list, or drop from the list onto the phone).
- The other fascias.
