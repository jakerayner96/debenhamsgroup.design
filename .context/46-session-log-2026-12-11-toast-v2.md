# Session log, 11 Dec 2026: Toast pattern v2

Jake: the white toast with the soft shadow isn't noticeable. Prototype placement (desktop top centre vs bottom right) and per-fascia style options before Figma.

- DS components.css, TOAST v2 block (end of file, in review): `data-toast-style` = ink | tone | outline | accent and `data-toast-place="br"` on `<html>`; classes `.toast--ink/--tone/--outline/--accent`; per-fascia tokens `--toast-ink-*`, `--toast-tone-*`, `--toast-edge`.
- toast.js: `DG_toast({style})`.
- Catalogue Toast: four style variants. Changelog 2026.12.11a.
- projects/toast-pattern v2: board.html (all styles side by side), PLP / PDP / shopping agent pages, App view (app-chrome.js + `.toast--app-glass`), export = mobile 390 + app 390 + desktop 1440.
- Verified with Playwright: board for 4 fascias, PLP top + br, agent br (toast rides 12 above the re-open toast), mobile boohoo tone, app PLT ink, shared URL restore, Export zip.
- Open: Jake picks placement + style, then Figma (DS Toast 5146-559, Toast (Wishlist) board 13557:10289). Bank the chosen one as the default and delete the losers from TOAST v2.
