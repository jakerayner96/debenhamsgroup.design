---
name: debenhams-group-deck
description: Use when asked to make, draft, edit, restyle or export a presentation, deck or slides for Debenhams Group or any of its brands (Debenhams, boohoo, boohooMAN, PrettyLittleThing, Karen Millen, Coast, Oasis, Warehouse, Wallis, Burton, Dorothy Perkins, Misspap, Principles, DSGN Studio, Training Dept, Debenhams Outlet, The Brand Room). Covers strategy, board, leadership, town hall, technology and partner updates, turning notes or a document into slides, and requests for a PDF of a deck.
---

# Debenhams Group deck

A Debenhams Group deck is a web page: 1920 x 1080 slides built from 23 fixed layouts, presented in a browser and saved to PDF. The template in this skill folder already holds the look (black slides, Antonio Bold titles, Geologica copy, the group and brand logos). Your job is the story and the words. You never design.

**The one rule: only the template's layouts, only the template's classes.** No new CSS, no `<style>`, no fonts, colours or sizes in `style=""`, no edits to `deck.css`, `deck.js`, `logos.css` or `fonts.css`. If the content does not fit a layout, cut it or split it over two slides.

## Steps

1. **Copy the whole `template/` folder** from this skill to a new working folder named for the deck (for example `group-strategy-2027/`). Work only in that copy.
2. **Plan before you write.** List the slides: one message each, and the layout that carries it (table below). Open on a cover. End on decisions or a close. Over 12 slides, break the deck up with section dividers.
3. **Edit `index.html` only.** It holds 24 example slides: every layout, the cover twice. Keep the sections you need, in your order, delete the rest, and replace every word: the template's titles are layout names and its copy is placeholder. The comment above each section gives its limits (how many items, how many characters). Stay inside them.
4. **Set the frame:** `<title>` (a short name for the deck, 2 to 5 words: it is the browser tab, the all-slides heading and the PDF file name), `<body data-footer="…">` (the footer line, "Confidential" by default), and the date and presenter on the cover. The template names Paul Aspen, Chief Technology Officer: keep that when he presents, change it when someone else does. Always set the date.
5. **Check, build and look:** `python3 build.py <deck folder> --look` (the script is beside this file). It checks the rules, writes one self-contained `<deck folder>.html`, opens it in headless Chrome, lists any slide whose content does not fit (`FIT`), and saves a picture of every slide to `<deck folder>-look/`. Fix every `ERROR` and `FIT`. Clear every `WARN` or be ready to explain it.
6. **Open every slide picture and look at it.** The checks measure overflow. They cannot tell you a slide is thin, lopsided or unclear. If `--look` reports no browser, say so when you hand over and ask the person to open the file with `?audit` on the end of its address.
7. **Hand over** the single `.html` file with the notes under "Handing over".

## Layouts

| Class | Layout | Use it for |
|---|---|---|
| `l-cover` | Cover | The opening slide. Add `<img class="hero">` for the picture version |
| `l-agenda` | Agenda | The parts of the session, 3 to 6 rows. Timings are optional |
| `l-section` | Section divider | Starting a new part. Numbers itself |
| `l-brands` | Every brand on one screen | The group logo and all 17 brand logos |
| `l-statement` | Statement | One sentence the room must remember |
| `l-facts` | Points and facts | A short argument backed by up to 3 figures |
| `l-media` | Copy and a picture | A point that needs a diagram, photo or screenshot |
| `l-points` | Four points | 3 or 4 priorities, principles or pillars |
| `l-two` | Two columns | Before and after, or two options, with one big figure each |
| `l-three` | Three columns | Three themes with a few lines each |
| `l-kpis` | Six numbers | 2 to 8 headline figures |
| `l-chart` | Chart and callout | Up to 8 bars and the one figure they prove |
| `l-stats` | Figures and screens | Up to 5 figures beside two phone screens |
| `l-table` | Table with status | Initiatives, owners, dates, status pills |
| `l-roadmap` | Roadmap | Workstreams across 3 to 6 periods |
| `l-timeline` | Milestones | 3 to 5 dated milestones |
| `l-stack` | Platform layers | An architecture or operating model in layers |
| `l-phones` | Four screens | Four phone screens with captions |
| `l-screens` | One wide picture | A wide diagram, dashboard or design board |
| `l-brand` | One brand | One brand's logo, three figures, a phone |
| `l-quote` | Quote | A customer, colleague or partner in their words |
| `l-asks` | Decisions | 2 or 3 decisions or next steps, with owner and date |
| `l-close` | Close | The last slide |

Three classes work across layouts:
- `light` on a slide: a white slide. For dense tables and charts, and for no more than a third of a deck. The template shows it on three slides: keep or drop it slide by slide.
- `hi` on one piece: the one thing to notice. Works on a point, fact, column, figure (`kpi`), card (`ask`), bar, roadmap item or layer. One per slide.
- `<p class="src">Source: …</p>` as the last thing in a slide: a source or caveat line.

## House rules

**Words**
- One message per slide. The title says the point, not the topic: "Checkout is three clicks too long", not "Checkout".
- Titles are one line, 42 characters at most (24 on `l-stats`). Big titles (cover, section, close) are 1 or 2 lines of 14 characters. Type in sentence case: the template sets the capitals.
- Asked for a title that is too long? Put a short form on the cover and the full title on a statement slide, and say you did.
- British English. Plain words. No emoji, no icons, no clip art.
- Never use a middle dot or a bullet character to separate things. Use a comma, a line break or a new element.
- `<b>` is the only emphasis. Never bold a whole paragraph. In a statement write `<b>AI</b>`: in large light type "AI" reads as "Al".
- Speaker notes go in `<aside class="notes">` inside a slide. Use them for the person's own detail that did not fit on the slide. Nothing new.

**Numbers, names and dates**
- Never invent a figure, a date, a name or a quote. Use only what the person gave you or a source they named.
- A figure you do not have: write `£—` or `—%`, add class `tbc` to its `.num` (it shows as an outline), say "To confirm" in its label, and list it when you hand over. In a table or roadmap use the `tbc` pill or item.
- An owner, name or date you do not have: write "To confirm". Never leave the slot empty.
- Chart bars: `--v` is each value as a percentage of the largest value, worked out from the real numbers.

**Brands and logos**
- Logos come only from `<span class="lg" data-logo="KEY">`. Never redraw, recolour, stretch or crop one, and never type a brand's name where its logo belongs. Size a logo with `height` or `width` only.
- The brand wall always shows the group logo and all 17 brands, in the template's order.
- In copy spell brands exactly: boohoo, boohooMAN, PrettyLittleThing, Karen Millen, The Brand Room, Dorothy Perkins, Misspap, DSGN Studio, Training Dept, Debenhams Outlet. In titles and labels the template sets them in capitals, which is fine.

**Look**
- Asked for a look the template does not have (a gradient, a bigger font, a brand colour)? Say no in one line and say what you did instead: its own slide, a statement, or `hi`.
- Grey text is only for `.cap` captions and `.src` lines.
- Pictures go in the deck's `img/` folder as JPEG or PNG, 1920 wide at most. Phone screens are 390-wide screenshots. Replace every example picture a slide uses (`img/cover.jpg`, `img/screens/*`) or remove the slide. Leave `img/phone-chrome.svg` where it is.
- Leave each slide's `data-layout` as the layout's name.

**Confidentiality**
- Treat every deck as confidential. Keep it as a local file. Never publish it to a public link, site, gist or repository, and never paste its content into an outside service.

## Handing over

Give the person:
1. The path to the one `.html` file. It opens in any browser, offline, and can be emailed.
2. How to present: arrow keys or click to move, `G` for all slides, `N` for speaker notes, `F` for full screen.
3. How to make a PDF: Print, Save as PDF, margins None, background graphics on.
4. Where you did not do exactly what they asked, and why.
5. What is still open: every "To confirm", every picture they need to supply, and whether you looked at the slides.

If they ask for PowerPoint or Google Slides, say this template is a browser deck that saves to PDF and ask whether a PDF will do. Do not rebuild it in another tool unless they say yes to losing the template.

## Common mistakes

| Mistake | Do this instead |
|---|---|
| Shrinking text or adding CSS to make content fit | Cut words or split into two slides |
| A layout "almost" fits, so you build a new one | Use the nearest layout and say which layout is missing |
| Filling gaps with plausible figures | Mark them `tbc` and list them |
| Copying only `index.html` | Copy the whole `template/` folder |
| Sending the working folder | Send the one built `.html` file |
| Trusting "0 errors" as "it looks right" | Open every picture in the `-look` folder |
| Four figures forced into six tiles | `data-cols="4"` or `"2"` on the `l-kpis` body, or `l-two` for a before and after |
