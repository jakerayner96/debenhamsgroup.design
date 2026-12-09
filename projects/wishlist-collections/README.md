# Wishlist collections (9 Dec 2026)

How collections are introduced when a shopper wishlists from a PLP card or the PDP. Desktop, Mobile and App views in the review shell.

Live: https://jakerayner96.github.io/debenhamsgroup.design/projects/wishlist-collections/

## The flow
1. **First wishlist ever** → Add to Collections with the intro (NEW, Organise your wishlist, the fascia intro image) and + Create New. Figma Best App Ever `2145:124831`.
2. **Wishlisted before, no collections** → the item is added; the DS white toast says **Added**, action **Create a Collection** → Create New Collection → CREATE puts the item in it, toast "Added to <name>". `2546:36232` (built in the white toast style, not the grey bar).
3. **Has a collection** → every heart opens Add to Collections: **My Wishlist** first and ticked, then the collections (most recently added to first), **+ Create New** last, SAVE. Untick My Wishlist + SAVE removes the item from the wishlist and every collection. `2145:120753`.

Wishlist tabs: My Items `2145:139498`, Collections `2145:128837`, view-only / collab shared collections `2473:78437` (not in this round). All brands template `2156:20373`.

## Where it lives
- Web: `assets/ds/wishlist.js` (the DS drop-in every PLP / PDP / Wishlist template uses), so the master has it too.
- App: app-master-prototype `src/context/WishlistContext.tsx` + `src/components/CollectionsSheet.tsx`; `?wl=new|seen|colls` sets the starting state.
- This project: `index.html` (shell, master's + App view), `page.html` (the master page wrapper + a fresh store per state), `proto.js` (reports the live state to the panel).
