# Toast pattern v2

**Brief (Jake, 11 Dec 2026):** feedback is that the white toast with the soft shadow isn't noticeable. Show it on the wishlist and on the shopping agent's toast. Two decisions, made in the prototype first, then finalised in Figma:

1. **Desktop placement:** top centre (where the wishlist toast is now) or bottom right (where the agent's re-open toast is).
2. **Style:** today's white toast or an alternative, per fascia.

Phones keep the bottom (DS rule, 10 Nov). The app keeps its toast 16 above the tab bar.

## Options

| Style | What it is | Class |
|---|---|---|
| Today: white | White, shadow 0 0 20 10% | none |
| Ink | Solid fascia ink (black; PLT oxblood), white type and action, `--shadow-float` | `.toast--ink` |
| Fascia colour | The fascia's brand colour as the fill: Debenhams aqua, boohoo pink, MAN green, PLT cream, KM orange (white type). Warehouse and Brand Room are mono, so light grey with a 1px black rule | `.toast--tone` |
| Outline | White, 1px black rule, `--shadow-float` | `.toast--outline` |
| Colour edge | White, 4px fascia-colour edge on the left, `--shadow-float` | `.toast--accent` |

| Desktop placement | Where |
|---|---|
| Top centre | 400 wide, gap 4 (16px) under the USP banners (today) |
| Bottom right | 400 wide, gap 4 (16px) from the bottom, in line with the page container's right edge. Gap 3 (12px) above the agent re-open toast and back to top |

## Built from the DS
- `assets/ds/components.css`, TOAST v2 block (end of file): `data-toast-style` and `data-toast-place` on `<html>` restyle and place every toast on the page (toast.js, wishlist.js, the product toast, the agent `.ai-dbar`). Per-fascia tokens `--toast-ink-*`, `--toast-tone-*`, `--toast-edge`.
- `assets/ds/toast.js`: `DG_toast({style})`.
- Catalogue: Toast, four style variants.
- Icons stay DS lib files at 1pt. On a dark fill the 12px close and the leading 20px icon only change colour.

## Pages
- **All styles side by side** (`board.html`): every style for the fascia, on white and over product photos. Wishlist, product toast, agent re-open toast.
- **Wishlist on the PLP**: `projects/plp-alignment/plp.html?mode=new`.
- **Wishlist on the PDP**: `templates/pdp.html`.
- **Shopping agent**: `projects/shopping-agent/page.html`, PLP with the chat closed so the re-open toast shows, then a wishlist tap.
- **App**: the same PLP / PDP with the DS app chrome (`app-chrome.js`) and the app toast (`.toast--app.toast--app-glass`).

## Figma
- After sign-off: update the DS Toast (library 5146-559 / 5671:7604) and the Toast (Wishlist) board 13557:10289 in aIHmkCaTy9c5EWOxAGw0So.

## v1 (10 Nov 2026)
One floating white toast for every web confirmation, replacing the full-width black bar. Phones bottom, desktop top centre.
