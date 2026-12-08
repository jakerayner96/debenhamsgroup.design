# Session log, 8 Dec 2026: App Menu 2027 configurator

Jake asked for a prototype of the new app shop menu where each component sits in the left panel and can be dragged into the menu, reordered and edited, kept simple. Then a Figma file of the components to include.

## Built
`projects/app-menu/` (live at jakerayner96.github.io/debenhamsgroup.design/projects/app-menu/):
- `index.html`: review shell, generated from the skill template. App only: Level 1 / Level 2 in the top bar instead of Desktop / Mobile, widths 390 / 402 / 440, Fold = the phone. Left panel: Components (drag or click to add), the level's menu as a list (drag to reorder, click to open its settings), Loading (Loaded / Images loading / Skeleton).
- `page.html`: DS app chrome (Home Header on level 1, titled nav bar on level 2, glass tab bar on Shop) + the menu. Clicking a component in the phone selects it; Back on level 2 returns to level 1.
- `menu.css`: seven components as `.am-*` on DS tokens. Local until Jake signs them off, then they go into `assets/ds/components.css` + catalogue + changelog.
- `data.js`: content per fascia and the component defaults.

## Components (Jake's eight links became seven)
Carousel, Tiles (covers his "tiles" and "image tiles": Compact / Large, image Cutout / Fill / Circle, optional offer tile), Banner, Brands, Full width tiles, Full width grid (2 to 12 cells, mosaic or even), Square tiles. Figma node ids are in the project README.

## Rules applied
- Character spacing 0 everywhere (`.am, .am *{letter-spacing:0}`; checked in the browser: every computed value is normal).
- Loaders are flat, no shine; PLT loaders are sand (`--am-skel` #EFE8D6 on PLT, Grey 2 elsewhere; on-page blocks Grey 1).
- Icons: only `assets/ds/icons/lib/icons-right.svg` (View all), 16px, non-scaling 1px stroke. The rest is inside the DS app chrome.
- Images are background images so html2canvas exports crops correctly.

## State and sharing
Blocks keep only what differs from the defaults and content comes from the brand by position, so `?s=` stays short (a full edit was 650 characters). Uploaded pictures are `pic_<id>` in the settings, scaled down, left out of the URL, and sent to the page by message, never in the frame URL.

## Checked (Playwright, 1440 x 900)
Drag from the list into the menu list and onto the phone, reorder, edit a label, change style and count, pick an image, share URL in a fresh context, loading states on PLT, export zip (level 1 + level 2 PNGs, config, code). No console errors, no failed requests.

## Open
- Department tabs, in-phone reordering, the other fascias.
- Bank the components into the DS once Jake decides.

## Later the same day: navigation, mobile web, loading switch
Jake: add the navigation between level 1 and level 2, include mobile web, and put a switch at the top of the left panel for the loading state.
- `page.html` now builds both levels side by side and refreshes only their content, so level 2 slides in (app: `.am-pane`; web: the DS `.mnav-pane` transition). Category items on level 1 carry `data-go` and post `{amNav:{level:2,title}}`; Back posts `{amNav:{level:1}}`. The shell keeps level and title in `S.cfg`, so the URL follows.
- Mobile web = the DS Navigation menu drawer chrome (`.mnav`, `.mnav-hd`, `.mnav-back`) with the new menu inside, over `templates/home.html` in an inner frame. The home page's burger is caught on the inner window in the capture phase (DS nav.js listens on the document in capture and would open the old drawer as well).
- Shell: `#devs` App / Mobile web (`S.app`, `web=1` in the URL, app when absent), Safari frame in web Fold, domains filled, loading switch in the panel header with `LOADK` remembering Skeleton or Images loading. Dropping on the phone reads the active level's pane only.
- Checked with Playwright: tap through and Back in both views, close and reopen the drawer from the burger, loading switch, drop on the phone in web, share link (web), an old link opens as the app, export zip in web. No console errors.
