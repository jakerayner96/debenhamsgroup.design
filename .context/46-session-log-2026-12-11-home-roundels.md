# Session log, 11 Dec 2026: Home roundels

Jake: padding values around the roundels at the top of the home page; a web prototype on desktop, mobile and app; a Figma page from the DS components with roundel size, side margins, gap, space above and below for every platform.

- Live app measured from Jake's screenshot (iPhone 17 Pro, 3x): roundels 114, 1 apart, 0 margin, 9 under the title, 4 above the hero.
- Spec = DS Home roundel row `.cat-row--home`: 104 everywhere; mobile web + app 16 margin, 8 gap, 16 above, 24 below; desktop 52 margin (--page-margin), 16 gap, 24 above, 40 below, centred when all fit.
- DS added: `.cat-row--home`, Spec redlines `.spec-rl`, `.roundel i>img`; `--roundel-size` / `--roundel-size-d` tokens. Changelog 2026.12.11a.
- Prototype `projects/home-roundels/` (App at 402, Spec / Live today, redlines measured from the page, 4px steppers).
- Figma: Ay8pKsrIAz6BkwQrALY2De (new file, Debenhams Group team). The library's own `Roundels Strip / Mobile` (8469:2295) and `/ Desktop` (8469:1649) still carry the old values (16 padding / 4 gap; 24 / 16, 125 roundels); update them once Jake signs the spec off.
