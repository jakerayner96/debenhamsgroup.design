# Sort & Filter

**Opened:** 9 Dec 2026, Jake. **Live:** jakerayner96.github.io/debenhamsgroup.design/projects/sort-filter/
**Figma:** Sort & Filter `s7WDE3BkCxbgqJ4x4hoV80`

Built on the PLP master (`projects/plp-alignment/plp.html`) with the DS drop-in `assets/ds/sort-filter.js`.

## The prototypes

| # | Prototype | URL setting | Figma |
|---|---|---|---|
| 1 | Live, instant tick: split bar Filters / Sort + NDD toggle, drill-in drawer | `sf=live` | 1566:46909 |
| 2A | Separate sort and filter pills: Filter, Sort, NDD, a pill per filter | `sf=pills` | 1713:51429 |
| 2B | Sort and filter combined: NDD + Sort & Filter, Sort is the first row | `sf=combined` | 1783:11572 |
| 2C | Exposed categories: NDD, Sort, every filter as its own pill, Category first | `sf=exposed` | 1783:12974 |

Selected pill: Figma 1783:13005, DS `.sf-pill.is-sel` (brand Neutral fill + action border, every fascia).

## In every prototype

- The checkbox fills and unfills on tap. The (simulated) call goes out at the same moment.
- View products shows the DS spinner until the call returns, and can't be pressed until then.
- Connection: Fast 0.5s, Medium 1s, Slow 3s (`net=`).
- Checkbox setting: Instant (new) or After the call (live today, `tick=wait`) to compare.
- The drawer slides up and stops under the header logo row (56px), scrim over the page, slides down on close.
- Desktop: the dropdown strip with a panel of accordion groups + checkboxes; the grid dims with the spinner while the call runs; applied chips + Clear all under the strip. The designs for 2A, 2B, 2C are mobile only, so desktop is the same strip in all four.

## Defaults I picked (9 Dec)

1. 2A pill order: Filter, Sort, Next Day Delivery, then Size, Colour, Brands, Style, Category, Body Fit, Price.
2. A single-filter drawer (2A, 2C) shows the Women's sizes as one flat list, as the Figma. The drill-in drawers (1, 2B) show Women's / Men's / Kids.
3. When a call returns, the product grid re-orders to show new results.
