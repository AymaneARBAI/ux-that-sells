# Content: chat, feeds, video, captions

## CONT-01 — Never yank the reader to the newest message
**When:** Chat, comments, logs, live feeds, AI streaming answers.
**Problem:** A new item arrives and the view jumps, losing what was being read.
**Do:**
- If the reader is at the end, follow. If they scrolled up, stay put.
- Show a small pill with the count ("3 new messages"); jump only when pressed.
- Mark the first unread item.
**Avoid:** Autoscroll on every update; shifting content when images load above.
**Build:** Follow only when the distance to the bottom is under about 80 px; rely on `overflow-anchor`; reserve media dimensions; announce new items politely.
**Check:** Scroll up and receive five items: did the line being read move at all?
**Evidence:** practice

## CONT-02 — One tap pauses, and shows that it paused
**When:** Video and audio players.
**Problem:** Tapping does nothing visible; people tap again, undo their own action, and leave.
**Do:**
- Toggle on the first tap, instantly.
- Show a clear pause/play symbol and keep the current time visible while paused.
- Resume from the same instant.
**Avoid:** First tap only revealing controls without a visible pause button; double-tap conflicts that delay every tap.
**Build:** Real buttons with `aria-label` reflecting the next action; Space/K keys; handle the rejected `play()` promise.
**Check:** In a muted still frame, can you tell playing from paused?
**Evidence:** practice

## CONT-03 — Resume media where it was left
**When:** Feeds, courses, product videos, podcasts.
**Problem:** Scrolling away and back restarts from zero.
**Do:**
- Store the position; pause when mostly off screen; resume on return.
- Come back quietly: keep the mute state, fade sound in.
- Offer "Start over" for long media, and sync across devices when signed in.
**Avoid:** Playing off screen; autoplay with sound; resuming in the last seconds.
**Build:** IntersectionObserver at about 50% visibility; persist `currentTime` every few seconds; do not unload the source. Respect data-saver and reduced motion.
**Check:** Leave at 0:40, scroll ten items, return: does it continue at 0:40?
**Evidence:** practice

## CONT-04 — Put words on screen when they are heard
**When:** Captions, narrated demos, karaoke text, guided tours.
**Problem:** Late captions feel dubbed; early blocks make people read ahead and stop listening.
**Do:**
- Time words or short phrases to the voice, from real timestamps.
- Show one or two lines, broken at natural pauses.
- Highlight the current word lightly, if at all.
**Avoid:** Estimating timing from text length; whole paragraphs at once; burned-in captions as the only version on the web.
**Build:** WebVTT track from word-level timestamps; verify drift at the start, middle and end; let users turn it off and restyle.
**Check:** Watch at normal speed with sound: does any word appear noticeably before or after it is spoken?
**Evidence:** practice · captions are also an accessibility requirement (WCAG 1.2.2).

## CONT-05 — Make the empty state a first step
**When:** New accounts, no results, cleared lists, finished tasks.
**Problem:** "Nothing here" is a dead end at the moment people need direction.
**Do:**
- Say what will appear here, in one sentence.
- Offer one action that fills it, named with a verb.
- Distinguish new, no result, all done and error: each needs its own text.
- Keep text readable; an image supports, never replaces it.
- For no results: repeat the query so a typo shows, suggest a correction or a nearby search, and still show a few items worth a look.
**Avoid:** Pale gray icon and no action, "OK" as the only button, jokes on errors, showing empty while still loading.
**Build:** A heading, text and a real button; announce result changes with `role="status"`; show loading separately; keep filters visible with a clear-filters action.
**Check:** Can a newcomer name what belongs here and how to add the first one? After a search with a typo, is there one tap to a result?
**Evidence:** research · [Baymard Institute: the "No Results" page](https://baymard.com/blog/no-results-page) finds that a large share of e-commerce sites leave shoppers without an effective way to recover from a search with no results.

## CONT-06 — Say one thing at the top, and let people move the rest
**When:** Home page heroes, banners, promotional carousels.
**Problem:** Panels that change on their own leave before they are read, move the target under the finger, and look like advertising.
**Do:**
- Keep one image, one sentence and one action in the hero.
- Place other messages lower as static sections.
- Use carousels for photos of one thing, moved only by the person.
- Show that more exists: a cut-off neighbor, position, arrows.
**Avoid:** Autoplay, several competing offers, dots as the only control, essential content only in panel two or later.
**Build:** CSS scroll snap, buttons with names, focus order in reading order; anything that moves by itself for over 5 s needs a pause control (WCAG 2.2.2).
**Check:** Glance for five seconds: can someone repeat the offer and find its button?
**Evidence:** research · NN/g on [auto-forwarding](https://www.nngroup.com/articles/auto-forwarding/) (2013). On one [university home page](https://erikrunyon.com/2013/01/carousel-interaction-stats/) (2013) about 1% of visitors clicked a feature, 84% of those clicks on the first position; old and specific to that site.

## CONT-07 — Let the photo carry the listing
**When:** Rooms, rentals, restaurants, shops, workshops, before/after work.
**Problem:** Dark, blurred or crooked photos make a good place look like a risk, and no text repairs that first glance.
**Do:**
- Shoot from a corner so two walls show, camera level at chest height, in daylight.
- Straighten verticals, clear surfaces, keep true colors and proportions.
- Lead with the image that shows the most; give it most of the card.
- Keep a consistent ratio so cards align.
- Show the real place, the real dish, the real team; put each price or name right next to its photo.
**Avoid:** Ultra-wide lenses that misstate size, heavy filters, stock photos of another place, text baked into the image.
**Build:** `srcset` and `sizes`, AVIF/WebP, fixed `aspect-ratio`, `fetchpriority="high"` on the lead image only; useful `alt`; a neutral placeholder if loading fails.
**Check:** Show the card for a second: can people say what is offered and whether it looks cared for?
**Evidence:** research · Visual appeal of web pages was judged consistently after 50 ms in Lindgaard et al. (2006), *Behaviour & Information Technology* 25(2). The study covered home pages, not listings.

## CONT-08 — Show the side of the product this person came for
**When:** Catalogs and media with several good images per item, and a known interest.
**Problem:** A single cover must please everyone, so it often says little to each visitor.
**Do:**
- Prepare a few truthful images, each showing a real aspect of the item.
- Choose by context the visitor gave: category browsed, search words, saved items.
- Keep the chosen image stable between list, detail and cart.
- Compare against a fixed default, and measure satisfaction after the click, not clicks alone.
**Avoid:** Implying content that is barely present, inferring sensitive traits, swapping images on every visit, personalizing without the consent local law requires.
**Build:** Pick the variant server-side to prevent flicker; a default when there is no signal or consent; same dimensions and an `alt` per variant.
**Check:** Does the image still describe the item fairly to someone with other tastes?
**Evidence:** research · Netflix reported that artwork was the biggest influence on what members chose to watch and held over 82% of their focus while browsing ([The power of a picture](https://about.netflix.com/en/news/the-power-of-a-picture)). Company data about one service.

## CONT-09 — Let the picture follow the scrub
**When:** Seek bars in video and audio players.
**Problem:** If nothing changes while the bar is dragged, people release blind, land in the wrong place and try again.
**Do:**
- Update the frame, or a preview thumbnail, while the handle moves.
- Enlarge the handle and the track while they are held, with a hit area larger than the visible bar.
- Show the exact time next to the handle during the drag.
- Seek on release to where the handle was let go, and keep the previous state (playing or paused).
**Avoid:** Seeking only on release with no preview, a handle that jumps back while buffering, a tooltip hidden under the finger, restarting playback after every seek.
**Build:** `<input type="range">` or a slider role with `aria-valuetext` giving the time ("2 minutes 14 of 5 minutes"); arrow keys step a few seconds, Page keys step more, Home and End jump. Preview from a thumbnail sprite or low-resolution track; show buffered ranges. Touch target at least 44 px high.
**Check:** With one thumb, land within two seconds of a chosen moment on the first try. Then do it with the keyboard.
**Evidence:** practice

## CONT-10 — Let images arrive, not pop
**When:** Hero images, galleries, product photos, article covers.
**Problem:** An empty box that suddenly becomes a photo, and pushes the text down as it does, makes the page feel slow and unstable.
**Do:**
- Reserve the image's exact space before it loads.
- Show something at once: a tiny blurred version, or the image's dominant color.
- Fade or sharpen into the full image in place, with no movement around it.
- Load the main image first; defer only those below the fold.
**Avoid:** A spinner inside an image box, lazy-loading the main image, placeholders with a different ratio, a long fade that delays a picture already loaded.
**Build:** `width` and `height` attributes or `aspect-ratio`; a blurred placeholder of a few hundred bytes inlined as a background, or a solid color; transition of 200–400 ms, none under reduced motion or when the image comes from cache. `fetchpriority="high"` on the main image, `loading="lazy"` below the fold, `srcset` and `sizes`, real `alt` text from the start.
**Check:** Throttle the network: does anything move when the image lands? Is the first second more than a grey box?
**Evidence:** practice

## CONT-11 — Teach in place, one tip at a time
**When:** First use of an app, new features, unfamiliar gestures.
**Problem:** A slideshow of tips before the product is skipped unread, and forgotten by the time the tip would help.
**Do:**
- Let people in first; explain a control next to it, the first time it becomes relevant.
- Show one tip at a time, and the next only after the previous action was done or dismissed.
- Give every tip a way to close it, and one way to turn all tips off.
- Prefer a design that needs no tip: a clear label, a sensible default, a filled example.
**Avoid:** Mandatory tours, several callouts at once, tips that cover the control they describe, tips that return after being dismissed, teaching a gesture that has no visible alternative.
**Build:** Non-modal popover anchored to the control, reachable by keyboard and announced politely (`role="status"` or a described-by link), dismissed with Escape; dismissal stored per account. Each tip triggered by a state ("has a booking, never invited anyone"), not by a screen count. A help entry where tips can be read again.
**Check:** Skip everything: can a newcomer still complete the main task? Does each tip appear only when its action is possible?
**Evidence:** practice

## CONT-12 — Stage a product demo, don't just film the screen
**When:** Product videos, app store previews, onboarding clips, social posts that show an interface.
**Problem:** A raw capture shows the whole interface at its true size; on a phone it turns into a grey mosaic where nobody can tell what matters or what just happened.
**Do:**
- Crop to the one area where the action happens; drop sidebars, toolbars and unrelated panels.
- Scale that area until its body text reads at phone size.
- Lead the eye with a single pointer or touch mark, one action at a time, with a short pause after each result.
- Play real states in order (choice, selection, confirmation) with plausible, invented data.
**Avoid:** A full desktop shrunk onto a phone, a pointer that wanders, several things changing at once, recordings sped up until nothing is legible, showing features the product does not have.
**Build:** Rebuild the key component in a clean frame (live HTML or a design file) instead of filming the app; script the pointer path; export in the target ratio (9:16 or 1:1); add captions for silent autoplay; provide a still or reduced-motion version.
**Check:** Watch it on a phone at arm's length with the sound off: can you name each step and its outcome?
**Evidence:** practice

## CONT-13 — Show the product in use, with a person
**When:** Hero images, product pages, ads and banners for anything worn, held, used or experienced.
**Problem:** A product alone on a white background tells people what it is, not what it feels like to own it. Visitors remember the picture far more than the title.
**Do:**
- Lead with a photo of the product being used: a hand holding it, a person wearing it, the room after it arrived.
- Keep at least one clean packshot in the gallery for detail and comparison.
- Show the moment the buyer is after (the quiet commute, the finished outfit), not a generic smiling model.
- Match the people and settings to the real audience.
**Avoid:** Stock models unrelated to the product, faces that pull the eye away from the product, edited photos that misrepresent size or color, removing the packshot people need to check details.
**Build:** Hero image with explicit dimensions and `alt` text that describes the scene and the product; responsive `srcset`; lifestyle first, packshot second in the gallery; same crop ratio across products.
**Check:** Show the first screen for three seconds: can people say what the product is and how it is used?
**Evidence:** practice · Mirror neurons fire both when acting and when watching an action ([Gallese, Fadiga, Fogassi & Rizzolatti, 1996, *Brain*](https://doi.org/10.1093/brain/119.2.593)); this is background, not proof that photos with people convert better. Test it on your own pages.

## CONT-14 — Write for scanning, because few words are read
**When:** Landing pages, product descriptions, articles, help pages, any page with more than a few paragraphs.
**Problem:** On an average page people read at most about a quarter of the words. Long, even blocks of text hide the few words that would convince them.
**Do:**
- Put the point in the first two words of headings, list items and paragraphs.
- Use headings, short paragraphs and lists so the eye can jump to what it needs.
- Let images, layout and the buying path carry the first impression; keep text for what images cannot say.
- Cut words that do not answer a visitor's question.
**Avoid:** Walls of text, clever headings that hide the topic, key facts (price, delivery, size) buried mid-paragraph, cutting so much that the details people check disappear.
**Build:** Real heading levels (`h2`, `h3`), lists as `<ul>`, line length around 60–75 characters, key facts in a scannable table or definition list.
**Check:** Read only the headings and bold words: is the message still complete?
**Evidence:** research · Users read at most 28% of the words on an average page, 20% being more likely ([Nielsen, 2008, Nielsen Norman Group](https://www.nngroup.com/articles/how-little-do-users-read/)); based on log data, not on a store.

## CONT-15 — Let customers keep the page alive, with dates
**When:** Local shops, restaurants, makers, services: any site that changes little between redesigns.
**Problem:** A page with the same photos and text for months looks abandoned, and people trust what other customers say more than what the shop says.
**Do:**
- Let customers add a photo of what they bought in one step, with their first name.
- Show reviews with their date, newest first, including the less glowing ones.
- Moderate for abuse, not for praise.
**Avoid:** Fake or bought reviews, undated testimonials, a review section that never changes, posting customer photos without consent.
**Build:** Upload with consent checkbox, size limit and alt text prompt; dates in `<time datetime>`; a "verified purchase" mark only when it is true.
**Check:** Is there anything on the page from the last two weeks that the business did not write?
**Evidence:** practice · Waze builds its live map from drivers' own reports ([Waze Help](https://support.google.com/waze/answer/6071177)); see also SELL-13 on honest, mixed reviews.

## CONT-16 — Essentials first, details on request
**When:** Product pages, service pages, menus, offers with long descriptions.
**Problem:** Hurried visitors scroll past paragraphs to find the price and the button; careful ones cannot find details spread through the text.
**Do:**
- First screen: name, price, delivery or availability, main button.
- Below: details in named sections (composition, care, sizes, reviews) that open in place.
- Make section titles specific enough that scanning them answers questions.
- Open by default the section that decides the purchase, if there is one.
**Avoid:** Price, fees or return terms inside a closed section; sections that close others unexpectedly; text that page search cannot find.
**Build:** `<details><summary>`, or buttons with `aria-expanded` and `aria-controls`; `hidden="until-found"` keeps closed text findable.
**Check:** In five seconds, can a visitor tell the price, the delay and what to press? Can another find care instructions in two taps?
**Evidence:** practice · progressive disclosure ([Nielsen, NN/g, 2006](https://www.nngroup.com/articles/progressive-disclosure/)).

## CONT-17 — Start media silent; sound is the visitor's choice
**When:** Hero videos, product videos, background clips, ads on your own pages.
**Problem:** Sound nobody asked for startles people, who hunt for the control or close the tab.
**Do:**
- Start muted, with the words on screen (captions or titles) so the clip makes sense without sound.
- Give sound its own clear button, labelled, where the eye already is.
- After the tap, fade the sound in over a few hundred milliseconds instead of starting at full volume.
- Remember the choice for the session.
**Avoid:** Unmuted autoplay; a tiny unlabelled speaker icon; resetting to muted on every page; captions burned in too small to read.
**Build:** `<video autoplay muted playsinline>` with a `<track kind="captions">`; a real `<button aria-pressed>` for sound; ramp with the Web Audio API gain or `volume` steps; pause button reachable by keyboard; no autoplay under `prefers-reduced-motion` or data saver.
**Check:** Open the page in a quiet room with the volume up: does anything make a sound before you ask?
**Evidence:** standard · since Chrome 66 (April 2018), [Chrome blocks autoplay with sound](https://developer.chrome.com/blog/autoplay) unless the visitor has interacted with the site; muted autoplay is always allowed. Related: reactance, people resist what is imposed on them.
