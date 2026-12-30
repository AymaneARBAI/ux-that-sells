# Visual emphasis

## VIS-01 — One accent color, one job
**When:** Any screen with an intended action.
**Problem:** With color on links, icons, charts and badges, nothing stands out and the eye wanders.
**Do:**
- Keep the brand accent identical everywhere (site, packaging, emails, app) and over years, so it becomes recognizable on its own.
- Reserve the accent for the action you want pressed; make the rest neutral.
- One filled primary per view; secondary actions are outlined or plain.
- Split the surface roughly 60% neutral background, 30% secondary (cards, panels), 10% accent; a third color at equal weight is what makes a palette look cheap.
- Tint the neutrals slightly toward the brand hue instead of using cold grays.
- Use semantic colors (error, success) only for their meaning, with text or an icon.
**Avoid:** Accent as decoration; two filled buttons side by side; brand color on every heading.
**Build:** Separate tokens: `--accent-action`, `--text`, `--muted`, `--danger`. Check contrast (4.5:1 text, 3:1 controls).
**Check:** Blur the screen: do you see three calm zones and one spot of accent, on the right action?
**Evidence:** practice

## VIS-02 — Three numbers beat a wall of them
**When:** Annual reviews, results, about pages, dashboards' first view, pitch pages.
**Problem:** A dozen figures at once are skipped, and none is remembered.
**Do:**
- Choose one headline number and reveal it alone; then at most two more.
- Give each a plain label in human terms ("customers who stayed").
- End with a short recap and one message.
- On a dashboard: one primary metric large, the others small and plain; every figure names its period and shows its trend (a sparkline) rather than a bare "+12.5%".
**Avoid:** Unsourced or rounded-up figures; charts for decoration; count-up animations that delay reading; the generic dashboard look: gradients, a pastel icon tile per card, identical cards of equal weight, a shadow on everything, placeholder greetings.
**Build:** The real value in the HTML; count-up under about 1 s with `font-variant-numeric: tabular-nums`; reduced motion shows it directly. Details go behind a link.
**Check:** One minute later, can someone quote a number and what it meant?
**Evidence:** practice

## VIS-03 — Make joined shapes share their curve
**When:** Tabs attached to a panel, nested cards, notches, connected menus.
**Problem:** A tab with ordinary corners looks stuck on rather than part of the surface.
**Do:**
- Round the outer top corners and add an inverted curve at the foot, where tab meets panel.
- Nested radii: inner = outer - padding.
- Give all connected corners one shared radius token, and animate them together.
**Avoid:** Mixed radii on one object; a 1 px seam between tab and panel.
**Build:** Foot curves with pseudo-elements and `radial-gradient(circle at 0 0, transparent var(--r), var(--panel) 0)`, or an SVG path; `corner-shape` where supported.
**Check:** Zoom to 400%: is the outline one continuous line at every state?
**Evidence:** practice

## VIS-04 — In dark mode, closer means lighter
**When:** Dark themes with cards, menus and sheets.
**Problem:** A shadow can hardly darken an almost black surface, so layers merge.
**Do:**
- Step surfaces up in lightness: page, card, sheet.
- Dim what is behind the front layer.
- Add a faint border where two surfaces still merge.
**Avoid:** Inverting the light theme, light text on glaring white blocks, neon glow as depth, many almost identical grays.
**Build:** Surface tokens by elevation, `color-scheme: dark`; check 4.5:1 text on every surface, not just the page; respect increased contrast.
**Check:** Squint at a screen with a menu open: can you name the front layer?
**Evidence:** practice

## VIS-05 — Separate with space before lines
**When:** Dashboards, lists, account and detail pages.
**Problem:** A frame inside a card inside a gray page adds edges without adding meaning.
**Do:**
- Remove one separator at a time; keep it only if grouping becomes unclear.
- Use distance first, then a line between rows, then a surface for the one main block.
- Align rows on a shared text edge.
- Do not repeat a cue that is already visible.
**Avoid:** Nested boxes, a border and a shadow on the same card, removing focus rings or field outlines, space so large that groups break.
**Build:** Spacing scale with in-group clearly smaller than between-group; semantic headings and lists keep structure without visible rules.
**Check:** Count the edges on the screen: can each be justified in five words?
**Evidence:** practice

## VIS-06 — Give changing digits one width
**When:** Totals, timers, counters, tables, live prices.
**Problem:** In many fonts digits have different widths, so a changing number shakes and columns miss each other.
**Do:**
- Use tabular figures where numbers change or stack.
- Right-align amounts with the same number of decimals.
- Reserve room for the longest value.
**Avoid:** Monospaced text for whole paragraphs, centered amounts in columns, animating every update.
**Build:** `font-variant-numeric: tabular-nums`; check the font supports it; announce a settled total, not each tick.
**Check:** Count from 108 to 111: does anything beside the digits move?
**Evidence:** practice

## VIS-07 — A shadow is a height, not a decoration
**When:** Cards, menus, floating buttons, dialogs.
**Problem:** Darkening every shadow looks dirty, and a glow under a button lying on the page says nothing.
**Do:**
- Flat on the page or inside a card: no shadow.
- Floating over content: lower and softer as it rises, not darker.
- Combine a tight contact shadow with a wide soft one, tinted to the background.
- Define two or three levels and reuse them.
**Avoid:** Pure black shadows, colored glow on every button, one shadow for all heights, depth as the only separation.
**Build:** Elevation tokens with two layers each; a transparent border for forced-colors mode; animate opacity of a pseudo-element, not blur. Dark themes: VIS-04.
**Check:** Order the elements by height from the shadows alone: does it match how they behave?
**Evidence:** practice

## VIS-08 — Group first, then use three text sizes
**When:** Product information, order cards, summaries.
**Problem:** Packed lines in five sizes give no starting point.
**Do:**
- Put each label closer to its value than to its neighbor.
- Leave clearly more space between groups.
- Limit the block to three sizes: main fact, information, detail.
- Cut words before shrinking text.
**Avoid:** Pale gray for useful facts, many weights as decoration, centering long text, small targets.
**Build:** Spacing tokens (for instance 4-8 inside, 24-32 between); body text near 16-17 px; contrast of at least 4.5:1; primary target of 44 px.
**Check:** Cover all but the block for two seconds: what was read first, and was it the right thing?
**Evidence:** standard · contrast threshold from WCAG 1.4.3; the rest is practice.

## VIS-09 — Bars compare, lines follow time
**When:** Dashboards, reports, store statistics.
**Problem:** A line between unrelated categories draws a trend that does not exist.
**Do:**
- Separate things or few totals: bars from zero, sorted by value when order is free.
- Many moments in order: a line, with gaps shown as gaps.
- Write the takeaway and units next to the chart.
**Avoid:** Truncated bars, smoothing that invents peaks, red for a normal difference, pie slices of similar size.
**Build:** Accessible table or text summary, direct labels, patterns or labels besides color, keyboard access to points. Colors for gain and loss vary by market: make them a locale setting and add a sign or arrow.
**Check:** Show it to someone for five seconds: do they state a trend or a comparison, and is that the true one?
**Evidence:** practice

## VIS-10 — Let words grow without breaking the layout
**When:** Buttons, menus, cards and lists in several languages or text sizes.
**Problem:** A row tuned to short words cuts them in another language, and two truncated buttons look alike.
**Do:**
- Let buttons wrap or stack when the text does not fit.
- Let names take two lines instead of truncating the part that differs.
- Test the longest language, large text and a narrow screen together.
**Avoid:** Fixed heights on text, ellipsis on actions, text in images, shrinking the font to fit.
**Build:** Flex wrap or a container query, `min-height` rather than `height`, logical properties, `lang` and `dir`, pseudo-localization in tests.
**Check:** Double every label and set text to 200%: is each action still fully readable?
**Evidence:** standard · WCAG 1.4.4 (resize text) and 1.4.12 (text spacing); W3C also documents [text expansion in translation](https://www.w3.org/International/articles/article-text-size).

## VIS-11 — Make the photo serve the words
**When:** Heroes, banners, cards with text over images.
**Problem:** White text on a bright or busy area disappears, and the next photo will be worse.
**Do:**
- Darken or calm only the area under the text with a soft gradient.
- Use a heavier, larger title before adding more overlay.
- Place text on a quiet zone, with a focal point set per image.
- When no crop works, put the text outside the photo.
**Avoid:** Relying on one good photo, text baked into images, a thin font with a heavy shadow, a full black layer that kills the picture.
**Build:** Gradient scrim behind live text, `object-position`, a solid fallback color, contrast measured at the brightest pixel under the text, both mobile and desktop crops.
**Check:** Swap in the brightest photo you have: is every word still at 4.5:1 (3:1 for large text)?
**Evidence:** standard · WCAG 1.4.3 contrast.

## VIS-12 — Ease into corners where the browser allows it
**When:** Large cards, buttons, app icons and device frames with a generous radius.
**Problem:** A circular corner switches abruptly from no curvature to full curvature, which can look mechanical at large sizes.
**Do:**
- Set an ordinary radius first, then add a continuous curve as an enhancement.
- Compare both at real size; the shape often needs a larger radius to feel equal.
- Apply one corner style across the interface (VIS-03).
**Avoid:** Masks that cut off shadows or focus rings, scripts that redraw shapes on resize just for this, spending time here before contrast and spacing are right.
**Build:** `border-radius: 26px; corner-shape: squircle;` — engines without support ignore the second line. Adjust the radius inside `@supports (corner-shape: squircle)`. Check outline, shadow and clipped children.
**Check:** Disable the property: is the layout identical and still finished?
**Evidence:** practice · [corner-shape values on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/corner-shape-value); support is still limited, so verify it before relying on it. Curves in general: people prefer curved objects to sharp-angled ones, and sharp angles raise amygdala activity ([Bar & Neta, 2006](https://pubmed.ncbi.nlm.nih.gov/16913943/); [Bar & Neta, 2007, *Neuropsychologia*](https://www.nmr.mgh.harvard.edu/node/882)). These studies used objects and patterns, not interface controls; treat them as a hint, not proof that rounder buttons sell more.

## VIS-13 — Give the main product room
**When:** Product heroes, premium or considered purchases, landing pages built around one offer.
**Problem:** A screen packed with items, banners and price tags gives no place to look, and everything on it reads as discounted.
**Do:**
- Show one product, or one idea, per screen, with generous empty space around it.
- Keep the name, a quiet price and a single main action close together.
- Remove competing banners and badges from that screen; move the rest of the range below.
- Use space, not size or color, to say what matters.
**Avoid:** Applying this to comparison grids, search results and reorder lists, where density helps; hiding the price; emptiness that pushes the action below the fold on small screens.
**Build:** A spacing scale with large steps for the hero (for example 48–96 px around the product), a constrained text width, one accent (VIS-01). Check the smallest supported screen: product, name, price and action in the first view. Real product imagery with `alt`.
**Check:** Squint at the screen: is there one obvious thing? Is the action still reachable without scrolling on a small phone?
**Evidence:** practice

## VIS-14 — Pass the glance test before the read test
**When:** Home pages, landing pages and product pages that receive visitors from ads, search or social posts.
**Problem:** Visitors decide whether a site looks trustworthy before reading a word. Owners look at their own site every day and no longer see what a stranger sees in that first glance.
**Do:**
- Make the first screen simple and familiar for its category: one message, one image, one action, a recognizable layout.
- For local services, the first screen answers three questions with one line and one button: what you do, where, and how to reach you now.
- Remove clutter that adds visual complexity without information: stacked banners, competing colors, decorative text.
- Bring the visual quality of the site up to the level of the ads that send traffic to it: same photography, type and care.
- Test with people who have never seen the site: show the first screen for a few seconds, hide it, and ask what the business sells and whether they would trust it.
**Avoid:** Opening with a welcome or a founding year; judging the page yourself after months of work on it; originality that makes the layout unrecognizable; a beautiful first screen that hides what is sold.
**Build:** Keep the first view light: a single hero image with explicit dimensions, system or preloaded fonts, no layout shift. Same message in the page title and the first heading.
**Check:** Five-second test with five strangers: can they say what is sold, for whom, and what to do next?
**Evidence:** research · Visual appeal is judged within 50 ms, and those ratings match longer looks ([Lindgaard et al., 2006, *Behaviour & Information Technology*](https://doi.org/10.1080/01449290500330448)). Low visual complexity and high prototypicality were rated most appealing, already at 17–50 ms ([Tuch et al., 2012, Google](https://research.google/pubs/pub38315/)). In a Stanford study of 2,684 people, "design look" was the most frequent credibility comment, in 46.1% of comments ([Fogg et al., 2002](https://advocacy.consumerreports.org/research/how-do-people-evaluate-a-web-sites-credibility/)). The effect on sales is not measured by these studies. Primacy effect: the first information about someone weighed more than what came later ([Asch, 1946, *Journal of Abnormal and Social Psychology*](https://doi.org/10.1037/h0055756)). Why owners miss it: the curse of knowledge (Camerer, Loewenstein & Weber, 1989, *Journal of Political Economy*), and inattentional blindness: about half of viewers counting passes missed a person in a gorilla suit (Simons & Chabris, 1999, *Perception*).

## VIS-15 — Take every gap from one spacing scale
**When:** Any layout, form or component library.
**Problem:** Gaps of 13, 15 and 19 px look accidental; the eye senses disorder before it can name it.
**Do:**
- Pick gaps from one scale (4, 8, 16, 24, 32, 48) and nothing else.
- Small gaps inside a group, larger gaps between groups (proximity does the grouping).
- Two or three spacing values per screen are usually enough; padding grows with the text size.
**Avoid:** Inventing a new gap per screen, dividers that compensate for bad spacing, equal gaps everywhere.
**Build:** Spacing tokens (`--space-1: 4px` … `--space-6: 48px`); lint for raw pixel values; check with an 8 px grid overlay.
**Check:** With a grid overlay, do edges land on lines? Can you see the groups with the dividers removed?
**Evidence:** standard · [Material Design: spacing methods](https://material.io/design/layout/spacing-methods.html) aligns components to an 8 dp grid (4 dp for small elements and type); grouping by proximity is a Gestalt principle.

## VIS-16 — Balance the weights, not the number of elements
**When:** Heroes, landing sections, cards and any layout with one large image or block.
**Problem:** When the large, dark and saturated elements all sit on one side or at the top, the screen looks like it tips over, before anyone reads it.
**Do:**
- Judge weight by size, darkness, saturation and distance from the center, not by counting items.
- Counter a large neutral mass with a small, vivid element on the other side, such as the accent action.
- Keep a little more mass in the lower half so the layout feels grounded.
**Avoid:** Every heavy element on the left, a top-heavy hero with nothing below, adding filler items to "balance" by count.
**Build:** Check at thumbnail size or squinting; in responsive layouts re-check balance when columns stack.
**Check:** Shrink the screen to a thumbnail: does it look stable, and does the eye land on the action?
**Evidence:** practice · visual weight and balance were described by Rudolf Arnheim in "Art and Visual Perception" (1954); later experiments (McManus et al., 2011) did not confirm his detailed model, so use it as a design heuristic.

## VIS-17 — Align edges to shared lines, center icons by eye
**When:** Buttons with icons or arrows, play buttons, cards, forms and any screen where several blocks stack.
**Problem:** Edges that miss each other by a few pixels and icons centered by their bounding box look careless; people read the screen as harder to use and less trustworthy before they try it.
**Do:**
- Give each column one left edge (and one right edge when blocks share a width), and snap text, fields, images and buttons to it.
- Center asymmetric glyphs by their visual mass, not their box: a play triangle moves right by about a sixth of its width; arrows and chevrons move toward their point.
- Center text in buttons on the cap height and baseline, not the line box, so the label does not look low.
- After any fix, compare the screen at thumbnail size: nothing should look a pixel off.
**Avoid:** Mixed left offsets (40, 46, 52 px) on the same column, a centered play icon that looks pushed left, nudging items by hand on one screen only instead of fixing the shared component.
**Build:** Put optical offsets in the icon component (or in the SVG viewBox), not in each screen; use a layout grid and shared padding tokens; test with a 1 px outline overlay and at 200 % zoom; keep the hit area centered even when the glyph is offset.
**Check:** With an overlay, do left edges share one line? With the bounding box hidden, does each icon look centered in its circle?
**Evidence:** research · [Kurosu & Kashimura, "Apparent Usability vs. Inherent Usability", CHI '95](https://chi1995.chistatic.hosting.acm.org/proceedings/shortppr/mk_bdy.htm) (Hitachi Design Center): across 26 ATM screen layouts, perceived ease of use followed aesthetics more than actual usability; [Tractinsky (1997)](https://chi1997.acm.org/proceedings/paper/nt.html) replicated the link. Optical centering of glyphs is design practice.

## VIS-18 — Design the phone screen first, then widen
**When:** Any site, especially local businesses found through search on a phone.
**Problem:** A desktop layout shrunk onto a phone forces pinching and zooming; links are missed and the visitor leaves.
**Do:**
- Lay out the narrow screen first, in a single column; add columns only when the width allows.
- Put the essentials at the top: what, where, hours, and one large call or directions button.
- Body text of at least 16 px, sections stacking in reading order.
- Touch targets of at least about 44 px, spaced apart, the main ones within thumb reach.
- Keep the same content on phone and desktop; do not cut what people or search engines need.
**Avoid:** Fixed-width layouts, disabling zoom, hover-only menus, tables that overflow the screen, a separate cut-down mobile site.
**Build:** `<meta name="viewport" content="width=device-width, initial-scale=1">`; `min-width` media queries that build up from the phone; fluid images; test at 320 px wide and with text zoomed to 200% (WCAG 1.4.10 Reflow).
**Check:** On a real phone, can you find the address and start a call without zooming, using one thumb?
**Evidence:** case-study · Google finished moving to mobile-first indexing: it crawls and ranks the mobile version of sites ([Google Search Central, October 2023](https://developers.google.com/search/blog/2023/10/mobile-first-is-here)). Related: Fitts's law (1954), bigger and closer targets are faster to hit. See NAV-13.

## VIS-19 — Give every item in a grid the same frame
**When:** Catalogs, galleries, portfolios, menus with photos, search results.
**Problem:** Images of mixed sizes, crops and spacing make the eye jump; nothing can be compared, so people skim and stop on nothing.
**Do:**
- Use one aspect ratio and one cropping rule for every item in a grid.
- Keep the same gap around each item.
- Put the title and price in the same place under every image, in the same style.
- Let an item differ only when it means something (on sale, sold out), and say so in text.
**Avoid:** Masonry layouts for items meant to be compared, captions that shift with title length, mixed photo styles, badges on every card.
**Build:** CSS grid with `repeat(auto-fill, minmax(…))`; `aspect-ratio` with `object-fit: cover` (or `contain` on a neutral background for products); titles clamped to two lines with the full title on the detail page; the grid as a list, each card with its own heading.
**Check:** Blur the page: do you see an even, calm rhythm, where every exception means something?
**Evidence:** research · Law of similarity: Wertheimer (1923) showed that elements that look alike are seen as one group. See CONT-07 and VIS-15.

## VIS-20 — One action, one button, the same everywhere
**When:** Add to cart, book, buy, subscribe: any action repeated across pages and lists.
**Problem:** When the same action is a blue button on one page, a green one on the next and a text link elsewhere, people hunt for it each time and wonder whether it does the same thing.
**Do:**
- Give each action one look, one label and one place: same color, shape, wording and position relative to the price.
- Use that same component on product pages, in lists, in the cart and in emails.
- Follow the placements people know from other sites (cart at top right, logo back to home).
- In a redesign, change the decoration first and leave the button regular customers press most where it was.
**Avoid:** Restyling per page, synonyms for one action, the main action as a plain link, color tests per page that leave nothing matching.
**Build:** One button component with its variants defined once in the design system; labels in a shared string file; visual regression tests to catch one-off styles.
**Check:** Screenshot the main action on five different page types: are look, words and placement identical?
**Evidence:** practice · Jakob's law: people spend most of their time on other sites and expect yours to work the same way ([Nielsen Norman Group](https://www.nngroup.com/articles/end-of-web-design/)). Habits lean on familiar surroundings: in a cinema, people used to eating popcorn there ate as much of it stale as fresh, but not in a meeting room ([Neal, Wood, Wu & Kurlander, 2011](https://doi.org/10.1177/0146167211419863)); carrying this over to interfaces is our reading. See VIS-01 and FB-02.

## VIS-21 — Show a schedule as a real week
**When:** Booking pages for hairdressers, clinics, classes, rentals; staff planning; any list of time slots.
**Problem:** A long list of times ("Mon 9:00, Mon 9:30…") hides the shape of the week, so people scroll and still cannot see where there is room.
**Do:**
- Lay out days as columns and hours as rows, so the screen looks like the week it shows.
- Mark today clearly, and grey out closed days.
- Draw each booking or free slot as a block whose length is its duration.
- Make free slots stand out (one accent), and fill the week in time order when it first appears.
- On narrow screens, show three days at a time with a swipe or arrows, keeping the same grid.
**Avoid:** Labels written inside every block when length already says the duration, mixing several colors for meaning, hiding the free slots behind a "Show more".
**Build:** CSS grid with one row per 15 or 30 minutes; blocks spanning rows; a keyboard-navigable list of free slots behind the grid (buttons with full date and time as their label); time zones handled as in FORM-17 when relevant.
**Check:** In three seconds, can you name the first free two-hour slot this week?
**Evidence:** practice · Natural mapping: controls and displays are easier to use when their layout matches what they stand for (Norman, *The Psychology of Everyday Things*, 1988; [Nielsen Norman Group, natural mappings](https://www.nngroup.com/articles/natural-mappings/)).
