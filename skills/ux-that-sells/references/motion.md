# Motion

Motion is worth adding when it answers *what changed, where did it come from,
where do I look*. If it answers none of these, leave it out. All values below are
starting points to tune by eye; every pattern needs a reduced-motion version.

## MOT-01 — Match duration to the size of the change
**When:** Setting any duration.
**Problem:** Too slow and people wait for the interface to finish; too fast and they miss where things came from.
**Do:**
- Press feedback: about 80-160 ms.
- Small reveals, menus, sheets: about 200-300 ms (larger decorative reveals up to about 700 ms).
- Full storytelling scenes: about 1-1.2 s, rare, and never in front of a task.
- Exits faster than entrances; frequent actions faster than rare ones.
- Ease out on arrival, ease in on exit; make it interruptible.
**Avoid:** One global duration; animation that blocks input; linear easing for movement.
**Build:** Tokens: `--t-press:120ms; --t-ui:240ms; --t-reveal:600ms; --ease-out:cubic-bezier(.2,.8,.2,1)`. Animate `transform` and `opacity`.
**Check:** Do it twenty times in a row: is it still pleasant? Can you act before it ends?
**Evidence:** practice

## MOT-02 — One element leads, the rest follow
**When:** Page or section entrances, hero scenes.
**Problem:** When everything moves at once, the eye has nowhere to go.
**Do:**
- Choose one leader (usually the headline or the product).
- Bring the rest in order of importance, then stop everything.
- End on the action.
**Avoid:** Looping decoration next to text; replaying entrances on each scroll; hiding content until scripts run.
**Build:** A short timeline (leader, +120 ms support, +120 ms action; total under about 1 s). Server-render the final state.
**Check:** Where did the eye go in the first second? Is the page completely still afterwards?
**Evidence:** practice

## MOT-03 — Stagger lists with tiny, shrinking gaps
**When:** Lists, grids, menus and search results appearing.
**Problem:** A block appearing all at once gives no starting point; a slow stagger makes people wait.
**Do:**
- Bring rows in from the top, one after another.
- Begin around 60 ms and shrink (50, 40, 30, 20), then show the rest together.
- Cap the whole sequence around 400 ms.
**Avoid:** Constant delay across 30 rows; staggering on each filter change; delaying data that is ready.
**Build:** `delay = [0,60,110,150,180,200][i] ?? 200`; only on first appearance.
**Check:** Is the first row readable immediately? Is the last one in before anyone reaches for it?
**Evidence:** practice

## MOT-04 — Close the gap, don't teleport
**When:** Adding, removing, sorting or filtering rows; any layout that rearranges itself on rotation, resize or expand.
**Problem:** A row disappears and everything snaps, so people lose their place.
**Do:**
- Fade the row first, *then* slide the others into the space.
- For insertion, open the space first and then fade in.
- Keep the surrounding rows legible throughout.
- When a whole layout reflows, such as after turning a phone, move each block from its old place to its new one, in reading order with a short stagger, instead of cutting to the new arrangement.
**Avoid:** Animating height row by row on long lists (jank); animating all rows at once on re-sort with hundreds of items.
**Build:** FLIP, `document.startViewTransition`, or your framework's list transitions: about 120 ms fade, then 200 ms move. Move focus to the next row.
**Check:** Follow one neighbor with your eyes during deletion: did you lose it? Rotate the device while reading: can you keep your eye on the headline and find the button without searching?
**Evidence:** practice

## MOT-05 — Carry one shared object between screens
**When:** List to detail, card to page, button to panel.
**Problem:** A cross-fade overlays two unreadable pages, and the break makes people reorient.
**Do:**
- Choose one object that exists in both (photo, button, title) and move it to its new place.
- Fade the remainder out quickly and in afterwards, without overlap.
- Reverse it on return.
**Avoid:** Several travelers; long flights; distorted text while scaling.
**Build:** `view-transition-name` on the shared element in both states, with a plain navigation fallback; native shared-element transitions in apps. About 300-450 ms.
**Check:** Freeze it at the midpoint: is there one clear object, with no text ghosting?
**Evidence:** practice · Same-document view transitions work in all three major engines [since October 2025](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available); check support before relying on the cross-document kind. iOS 18 added a system [zoom transition](https://developer.apple.com/videos/play/wwdc2024/10145) in which the tapped cell becomes the next screen and shrinks back on return.

## MOT-06 — Add depth by speed, gently
**When:** Story or brand pages with layered visuals.
**Problem:** When every layer scrolls at the same rate, the page reads as flat.
**Do:**
- Move distant layers slower and near objects slightly faster; text follows the page.
- Keep differences small (about 0.85-1.1 of scroll speed).
**Avoid:** Parallax on task pages (checkout, forms), on body text, or by scroll hijacking.
**Build:** CSS scroll-driven animations (`animation-timeline: scroll()`), or transform inside `requestAnimationFrame`; disabled under `prefers-reduced-motion`.
**Check:** Scroll quickly up and down for ten seconds: any dizziness or dropped frames?
**Evidence:** practice · motion triggered by interaction should be possible to turn off (WCAG 2.3.3, AAA).

## MOT-07 — Let the word to remember arrive first
**When:** Short animated headlines and taglines (about 3-5 words).
**Problem:** All words weigh the same, so none is retained.
**Do:**
- Decide on the single word worth keeping; reveal it first, in its final place.
- Fill in the others around it at lower emphasis.
- Finish with a normal, readable sentence.
**Avoid:** Scrambling long sentences; layout jumping as words appear; making the meaning depend on the animation.
**Build:** The full sentence is in the DOM in reading order and words are revealed by opacity only, so assistive tech reads it normally.
**Check:** Show it once and ask what they remember: is it the chosen word?
**Evidence:** practice

## MOT-08 — Finish the swipe people began
**When:** Cards, sheets, carousels, swipe actions.
**Problem:** A card that springs back after a clear gesture feels like refusal.
**Do:**
- Follow the finger one to one, with no delay.
- Decide on distance or speed: a short fast flick counts.
- Continue from the release speed; return smoothly when the intent was too small.
- Offer a visible button for the same action, and undo if it removes something.
**Avoid:** Distance-only thresholds, animations that block the next gesture, capturing vertical scroll, hidden swipe as the only way.
**Build:** Pointer events with capture, `touch-action: pan-y`, velocity from the last 100 ms, transform only. Reduced motion: fade. Keyboard: the button.
**Check:** Try slow long, short fast and hesitant gestures: does each end as intended?
**Evidence:** practice

## MOT-09 — Choose the curve by the role of the movement
**When:** Sheets, menus, toasts, reordered rows, anything that travels across the screen.
**Problem:** Constant speed with a dead stop reads as mechanical, and one curve for everything makes exits drag or entrances hesitate.
**Do:**
- Entering, or answering a tap: fast start, soft landing (ease out).
- Leaving for good: gentle start, then faster (ease in), shorter than the entrance.
- Moving from one visible place to another: soft at both ends (ease in-out).
- Following a finger: no curve while it is held; on release, continue from its speed.
**Avoid:** Linear for travel (keep it for progress, spinners and color); ease in on a response to a tap, since it looks like lag; overshoot on errors, money or destructive actions.
**Build:** Tokens: `--enter:cubic-bezier(.2,.8,.2,1)`, `--leave:cubic-bezier(.4,0,1,1)`, `--move:cubic-bezier(.4,0,.2,1)`, each paired with a duration (MOT-01). Transitions, not keyframes, so a reversed gesture starts from the current position. Reduced motion: short fade or instant change, same final state, focus moved at the same moment.
**Check:** Play it at 10% speed: does anything stop dead or start late? Reverse it midway: does it jump?
**Evidence:** practice

## MOT-10 — Let the thumb set the pace of the scroll
**When:** Landing pages, product stories, any scroll-driven animation.
**Problem:** When a page takes over scrolling, a small gesture jumps a whole screen and the motion keeps going after the finger stops; people feel pushed and lose their place.
**Do:**
- Keep native scrolling: the page moves exactly as far and as fast as the gesture.
- Tie scroll effects to position, so stopping the scroll stops the effect.
- Use snapping only for clear, self-contained panels, and keep it gentle.
**Avoid:** Scroll hijacking, changed scroll speed, forced full-screen steps for text people need to read, disabled scrollbars.
**Build:** CSS `scroll-snap` (proximity) or scroll-driven animations instead of wheel interception; never `preventDefault` on wheel or touch; respect `prefers-reduced-motion`; keyboard, Page Down and Space still work.
**Check:** Scroll half a notch and stop: does everything stop with you? Can you reach the footer with the keyboard?
**Evidence:** research · [Nielsen Norman Group, "Scrolljacking 101"](https://www.nngroup.com/articles/scrolljacking-101/): in usability tests, scrolljacking threatened user control, discoverability, attention, efficiency and task success.

## MOT-11 — Show where a dragged item will land
**When:** Reorderable lists, kanban boards, playlists, menus, image order in a listing.
**Problem:** The list gives no sign of where the item will land, so people drop by guesswork, miss, and start again.
**Do:**
- While dragging, open a gap exactly where the item will land; the other items slide aside smoothly.
- Lift the dragged item (scale, shadow) so it reads as held.
- On release, let it settle into the gap without a jump.
- Offer a non-drag way: move up/down buttons or a "Move to…" menu.
**Avoid:** A thin line as the only hint; items that jump instead of sliding; reorder that only works with a mouse.
**Build:** A sortable library with a placeholder element and animated siblings (FLIP); keyboard: Space to pick up, arrows to move, Space to drop, with live announcements ("Item moved to position 3 of 5"); shorter or no slides under `prefers-reduced-motion`.
**Check:** Ask someone to move the fourth item to second place in one try, by touch and by keyboard.
**Evidence:** practice · on the iPhone home screen, other apps move aside to make room while one is dragged.

## MOT-12 — Honor reduced motion with fades, not removal
**When:** Any site with parallax, zooms, sliding images, scroll effects or motion that plays by itself.
**Problem:** Large movement tied to scrolling can make some people dizzy or nauseous, and they leave the page.
**Do:**
- Read the system setting; when less motion is requested, replace travel, zoom, parallax and spin with short opacity fades.
- Keep every piece of content and every state change; only the way it moves changes.
- Stop motion that plays by itself, or give it a visible pause control.
- Keep small essential feedback (focus rings, progress), shortened.
**Avoid:** Ignoring the setting; content that stays hidden because its entrance animation was switched off; endless loops; parallax behind text.
**Build:** A `prefers-reduced-motion: reduce` media query in CSS and `matchMedia` in scripts, listening for changes; motion tokens with a reduced variant; an on-page motion switch when movement is part of the brand.
**Check:** Turn on the reduce-motion setting of the system and scroll the whole page: does anything still slide, zoom or float, and is any content missing?
**Evidence:** standard · [WCAG 2.3.3 Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html); browsers expose the setting as [`prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion). Apple added Reduce Motion to iOS 7 in 2013.

## MOT-13 — Land a map pin with its shadow, once
**When:** "Find us" maps, store locators, delivery addresses, any map with one place that matters.
**Problem:** A small pin that appears in a single frame is lost among streets and labels; people do not see where the place is.
**Do:**
- Bring the main pin down onto the map, with its shadow already on the ground.
- Let the shadow tighten and darken as the pin gets closer: the gap between them reads as height.
- Land without a bounce, then send one soft ring out from the point, once.
- Follow with a label: name, address, open or closed now (CONT-21).
**Avoid:** Pins that bounce or pulse forever, every pin animating at once, a ring that keeps looping, tiny grey pins in the brand's busiest color zone.
**Build:** Animate `transform` and opacity only, about 400-600 ms with an ease-out; run once when the map enters the viewport; under `prefers-reduced-motion`, show the pin in place with a fade; give the pin an accessible name and the address as text beside the map.
**Check:** Glance at the map for one second: can you point to the place without searching?
**Evidence:** research · In Google's 2014 study with Ipsos MediaCT and Purchased, 50% of people who ran a local search on a smartphone visited a store within a day ([Think with Google, *Understanding Consumers' Local Search Behavior*, 2014](https://www.thinkwithgoogle.com/_qs/documents/2940/how-advertisers-can-extend-their-relevance_yaSNdcu.pdf)). Finding the place fast matters; the landing motion uses salience to get there.
