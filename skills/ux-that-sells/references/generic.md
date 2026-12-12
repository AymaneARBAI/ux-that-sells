# Generic look

Defaults that make a page look assembled from a template or produced by a
generator without anyone deciding. None is wrong alone; three or more on one page
usually means nobody chose. Keep one only when you can say what it does for the
reader, or when the brand already owns it.

**Quick scan, twenty tells:** arrow on every button · dots between words · small
label above every heading · cream background by default · one italic word in the
title · sparkle icons · everything in cards · the word "simple" · numbered
sections · blinking green dot · blurred glow · Instrument Serif by reflex · colored
left borders · three blocks with icons · pill above the title · the word "real" ·
made-up figures · two-word sentences · fade-in on every scroll · pixel effect.

## LOOK-01 — Every ornament needs a job
**When:** Adding icons, dots, glows, textures or status lights.
**Problem:** Decoration repeated everywhere carries no information and dilutes the marks that do.
**Do:**
- Keep an arrow for a link that leaves or continues, not for each button.
- Reserve a status light for a live state backed by data, with a word beside it.
- Separate items with space, commas or a list before reaching for middle dots.
- Choose an icon that names the function; sparkles say nothing about it.
**Avoid:** Sparkles on ordinary actions, pulsing green dots, blurred color halos behind cards, pixel or grid effects borrowed from a trend.
**Build:** Delete the ornament, compare, restore only what was missed; hide purely decorative marks from assistive technology.
**Check:** Point at each ornament: can you finish "it is there because…" without saying "it looks modern"?
**Evidence:** practice

## LOOK-02 — Choose type and background from the brand
**When:** Starting a visual direction, or styling a hero.
**Problem:** The same fashionable serif, italic accent and off-white page make unrelated businesses look alike.
**Do:**
- Start from existing brand assets, the trade and the photos; then pick type.
- Emphasize a title by wording, size or position.
- Keep a warm background when it belongs to the brand, not as a default for "premium".
- Use a small label above a heading only where it adds a fact (date, category).
**Avoid:** Instrument Serif by reflex, one italic or colored word in each title, a label over every section.
**Build:** Document three choices with a reason each: typeface, background, accent. Test real titles in every language, with fallback fonts.
**Check:** Swap the logo for a competitor's: does the page still fit just as well? Then it says too little.
**Evidence:** practice

## LOOK-03 — Give each section the shape of its content
**When:** Laying out features, benefits, steps, notices.
**Problem:** Identical cards and rows of three flatten unequal ideas into one rhythm, and nothing leads.
**Do:**
- Let the main point take the most room; use lists, tables, photos or plain text for the rest.
- Use a card only for a thing that can be opened, moved or compared.
- Number only what happens in order.
- Count the real items: two or five is fine.
**Avoid:** Grids of cards with one vague line each, three icon blocks by habit, 01-02-03 on unordered sections, a colored left border on every notice, an announcement pill with nothing new to announce.
**Build:** Write content first, then layout; semantic headings, `<ol>` only for sequences; status needs an icon or word, not a border color alone.
**Check:** Remove all borders and backgrounds: is the grouping still clear?
**Evidence:** practice

## LOOK-04 — Write what only this business could say
**When:** Headlines, subtitles, feature text, buttons.
**Problem:** Interchangeable words and chopped slogans sound confident and say nothing to check.
**Do:**
- Make the first headline say what you sell and for whom; a brand slogan can sit underneath, never instead.
- Name the product, the customer, the place, the time or the result.
- Show ease by naming the steps removed instead of calling it simple.
- Use full sentences where an explanation is due; vary their length.
- Read it aloud to someone in the trade.
**Avoid:** "Simple", "real", "seamless" as proof; pairs of two-word sentences; a contrast formula in every title.
**Build:** Keep a banned-words list in the content guide, and search for it before release.
**Check:** Could a company in another field use this line unchanged? Rewrite it.
**Evidence:** practice · MarketingExperiments (MECLABS), *Clarity trumps persuasion*: clarifying the first seconds of a page beat persuasive wording in their tests.

## LOOK-05 — Publish no figure you cannot trace
**When:** Statistics bands, ratings, customer counts, uptime, demo content.
**Problem:** Placeholder numbers reach production, mislead people and expose the business.
**Do:**
- Attach a source, a date and an owner to each figure.
- Without data, show a concrete fact: a photo, a process, a named service.
- Mark demo values as examples, in the design and in the code.
**Avoid:** Round impressive totals, invented stars, uptime nobody measures, borrowed logos.
**Build:** Load figures from one data file with `source` and `updated`; fail the build when a source is empty.
**Check:** For every number on the page, open its source in under a minute.
**Evidence:** practice

## LOOK-06 — Content is there before the scroll
**When:** Adding entrance effects to sections.
**Problem:** Fading in each block delays reading, feels identical everywhere and hides content if the script fails.
**Do:**
- Render content visible by default.
- Animate one moment that explains something, following MOT-02.
- Trigger early, run once, and stay short (MOT-01).
**Avoid:** The same fade-up on all sections, replay on scroll back, text revealed line by line, gaps when jumping to an anchor.
**Build:** Enhance only when the script runs and motion is allowed; `@media (prefers-reduced-motion: reduce)` shows everything; test printing, find-in-page and no-JavaScript.
**Check:** Jump to the bottom with the End key: is anything blank?
**Evidence:** practice
