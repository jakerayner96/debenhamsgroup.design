# Debenhams Group deck template

**Live:** jakerayner96.github.io/debenhamsgroup.design/projects/group-deck/ (24 slides, one of every layout). `#n` opens slide n, **G** shows every layout, `?audit` lists any slide that does not fit.
**Brief (Jake, 9 Dec 2026):** presentation templates for the CTO's strategy presentation to the whole group. Content not known yet, so this is the template and the skill, ready for when it is. The Debenhams look of the AI Generated Badge deck, the range of components of the Brand Room deck, titles in Antonio Bold as the creative team use it, and every brand's logo on one screen.
**Skill:** `SKILL.md` in this folder is the Claude skill `debenhams-group-deck`. This project folder is its source.

## What is in the folder
| | |
|---|---|
| `template/index.html` | The deck: one `<section>` per slide, one of every layout, with its limits in the comment above it |
| `template/deck.css` | The look of every layout. Decks never add to it |
| `template/deck.js` | The engine: scaling, keys, footer line, page numbers, reveals, all-slides view, notes, audit |
| `template/logos.css` | Generated. The group logo and the 17 brand logos as masks, so they take the slide colour |
| `template/fonts.css`, `fonts/` | Antonio Bold and Geologica, embedded, so a deck works offline |
| `template/img/` | Example pictures: cover photo, four phone screens captured from the DS page templates, the phone frame |
| `build.py` | Checks a deck against the house rules, then packs it into one self-contained `.html` |
| `SKILL.md` | The skill: steps, the 24 layouts, the house rules, how to hand over |
| `tools/gen-logos.mjs` | Regenerates `logos.css` from `assets/brands/`. Run it after any logo change in the DS |
| `tools/package.py` | Zips the skill (`SKILL.md` + `build.py` + `template/`) and, with `--install`, copies it to `~/.claude/skills/` |
| `index.html` | Redirect to `template/` |

## The look
- **Stage:** 1920 x 1080, scaled whole to the window, as both earlier decks. Outer margin gap 24 (96px). Content area x 96 to 1824, y 304 to 968.
- **Type:** Antonio Bold, caps, for every title (96) and big title (200) and every figure. Geologica Light for copy, SemiBold for emphasis. No other weights (the two-tier rule, 30 Nov).
- **Colour:** black slide `#050505`, white text, the soft glow and ghost page number of the AI badge deck. No grid lines, on black or white (Jake, 9 Dec: too distracting). `light` gives a white slide for dense tables and charts. One accent: Debenhams aqua `#7BE7D8` on black, teal `#00787D` on white, for the one thing to notice on a slide (no rule under the title). Grey is only the footer line and `.cap` captions.
- **Cover and close:** the DS File cover look (glow from the top, group logo, Antonio 200 title, the subheading under it in small capitals, Geologica Light 20, no chip: the same style as the line above every slide title), rebuilt inside the deck so the file stays portable. Line height opened from .86 to .96 because deck titles run to two lines.
- **Lists** (agenda, figures, table, roadmap): dividers sit between rows only, none above the first row or below the last. Bullets are small squares, not dashes.
- **Footer line:** group logo, the footer text (`<body data-footer>`), section, page number. Added by the engine.
- **Three classes work across layouts:** `hi` (the one thing to notice: an accent bar on a point, fact, column, figure or card, an accent fill on a bar, roadmap item or layer), `tbc` (not confirmed yet: an outlined figure, pill or item, never grey), and `<p class="src">` (a source line under the content).
- **Reduced motion:** every piece sits in its final state and nothing moves.
- **No middle dots** anywhere. `build.py` fails a deck that has one.

## Layouts (24)
Cover, Cover with a picture, Agenda, Section divider, Every brand on one screen, Statement, Points and facts, Copy and a picture, Four points, Two columns, Three columns, Six numbers, Chart and callout, Figures and screens, Table with status, Roadmap, Milestones, Platform layers, Four screens, One wide picture, One brand, Quote, Decisions, Close.

## Every brand on one screen
`l-brands`: the group logo (white cell) and the 17 brands in the DS site's order: Debenhams, boohoo, boohooMAN, PrettyLittleThing, Karen Millen, Warehouse, The Brand Room, Debenhams Outlet, Wallis, Burton, Principles, Coast, Oasis, Dorothy Perkins, Misspap, DSGN Studio, Training Dept.
Logos are sized by area, not by height: each is `sqrt(width / height)` x a constant wide, so a long wordmark and a stacked mark carry the same weight. Seven have a small optical nudge (`--k` in `tools/gen-logos.mjs`). The same logos run as a strip along the bottom of the Close slide.

## Icons
The only icons are in the presenter bar, outside the slides: `icons-grid`, `icons-left`, `icons-right` from `assets/ds/icons/lib/`, inlined as they are, 24 x 24, 1px non-scaling stroke, stroke colour switched from black to the button colour. Slides have no icons.

## Making a deck
1. Copy `template/` to a new folder and edit its `index.html`.
2. `python3 projects/group-deck/build.py <folder> --look` checks it against the house rules, writes `<folder>.html`, opens that in headless Chrome, lists any slide whose content does not fit, and saves a picture of every slide to `<folder>-look/`. Without `--look` it checks and builds only.
3. Open that file. Arrow keys or click to move, **G** all slides, **N** notes, **F** full screen. Print, Save as PDF, margins None, background graphics on, gives one slide per page.

Decks with real strategy content are confidential. This repo is public: keep them out of it.

## Giving the skill to someone
`python3 projects/group-deck/tools/package.py ~/Downloads` writes `debenhams-group-deck-skill.zip`.
- Claude (claude.ai or the desktop app): Settings, Capabilities, Skills, upload the zip.
- Claude Code: unzip into `~/.claude/skills/`.

## Checked
- Every slide rendered at 1920 x 1080 and looked at (Playwright). The engine's audit reports no slide over its content area.
- The packed single file opens from `file://` with both fonts, every logo and every picture.
- Print to PDF gives 24 pages, with reveals and chart bars in their final state.
- `build.py` and the audit both tested against a deliberately broken deck (long title, middle dot, unknown layout, own colours, unknown logo, missing picture, overflowing list, cut-off roadmap item).
- The skill tested once with a fresh Claude agent given only the skill folder and a CTO's rough notes (9 Dec): it built a 10 slide deck with no errors and no fit issues, used only template layouts, turned down a purple gradient and a bigger font, did not invent the two missing figures, and replaced middle dots with four points. Its feedback drove the item-count checks, the placeholder check against the template's own wording, `--look`, `hi` on more pieces, 2 and 4 across on Six numbers, and the `.src` line.

## Not done
- Not in Figma. Nothing was added to the Figma library or to Figma Slides.
- Not a DS component: the layouts live in this project, as the Brand Room and personas decks do. No change to `assets/ds/`.
- The cover photo is the AI badge deck's. The four phone screens are DS prototype pages, not live sites. Both are examples to replace.
