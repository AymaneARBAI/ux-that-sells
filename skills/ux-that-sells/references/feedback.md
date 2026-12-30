# Feedback and states

## FB-01 — Answer within a tenth of a second
**When:** Every press, tap, drag or submit.
**Problem:** Two silent seconds read as broken: people press again or leave.
**Do:**
- Change something on *press* (scale, shade, ripple), before the network replies.
- Under about 1 s: no loader needed, just the pressed state, then the result.
- Over 1 s: show the wait (FB-03). Approaching 10 s: show progress and allow leaving or cancelling.
**Avoid:** Waiting for the server to show any sign; spinners that flash for 100 ms.
**Build:** `:active { transform: scale(.97); transition: transform 80ms }`; delay spinners by about 300 ms and then keep them visible for at least 400 ms.
**Check:** With a 3 s artificial delay, is it obvious that each press was received?
**Evidence:** research · [NN/g response-time limits: 0.1 s, 1 s, 10 s](https://www.nngroup.com/articles/website-response-times/)

## FB-02 — Give a button its full life
**When:** Primary actions.
**Problem:** A button that looks the same before, during and after leaves people doubting.
**Do:**
- Rest → hover/focus → pressed → working → done (or error), each distinct.
- Transform in place: label to progress to a check with a past-tense word ("Sent").
- Keep width and position steady so nothing jumps.
- At rest it must already read as pressable: clear contrast with what is behind it, a filled shape or slight depth, and a visible reaction when a pointer or finger comes close.
**Avoid:** Success shown only by color; effects for mouse users only; staying on "done" when the action can be repeated.
**Build:** A single `data-state` attribute drives styles; `role="status"` announces the outcome; preserve focus.
**Check:** Screenshot each state in grayscale: can you tell them apart?
**Evidence:** practice

## FB-03 — Give the wait a shape
**When:** Anything over about a second: payment, upload, search, generation.
**Problem:** An undefined wait feels longer and riskier than the same wait with progress.
**Do:**
- Real progress when measurable; named steps when not ("Checking card… Booking…").
- For several seconds, show the steps as separate segments and check each one off when it truly ends.
- Put it where the person acted, then confirm in the same place.
- Use skeletons that match the final layout for content, so nothing moves when it arrives; keep a spinner for short, shapeless waits.
- When the work has slow and fast parts, run the slow ones first and let the bar finish briskly: people judge a wait mostly by how it ends.
- If it runs long, say so in words, state what has not happened yet ("Your card has not been charged"), and offer retry or cancel that cannot charge twice.
**Avoid:** Fake bars that stall at 99%, steps that tick on a timer instead of real events, full-screen blockers for a local action, layout shift when content arrives.
**Build:** `<progress>` or `role="progressbar"`; reserve dimensions; optimistic updates with rollback for low-risk actions.
**Check:** At any moment, can the person tell that it is working, and whether they may leave?
**Evidence:** research · [Harrison, Amento, Kuznetsov & Bell, *Rethinking the Progress Bar*](https://www.chrisharrison.net/index.php/Research/ProgressBars) (UIST 2007): bars that sped up toward the end felt faster than steady ones of the same length. Pace the display within the real progress only; never invent it. [Buell & Norton, *The Labor Illusion*](https://doi.org/10.1287/mnsc.1110.1376) (Management Science, 2011): showing the work being done during a search could make people value the service more, even when it took longer; show real steps only. Studies on skeletons versus spinners are small and disagree: in [Viget's 2017 test](https://viget.com/articles/a-bone-to-pick-with-skeleton-screens) the skeleton felt longest, while [Bill Chung's mobile tests](https://uxdesign.cc/what-you-should-know-about-skeleton-screens-a820c45a571a) found a minor gain, better with slow, steady motion than fast. Test on your own page; see also [NN/g on skeleton screens](https://www.nngroup.com/articles/skeleton-screens/). Pair with `aria-busy` and stop shimmer under reduced motion. Google reported that 53% of mobile visits are likely to be abandoned when a page takes over 3 seconds to load ([Google, 2016](https://blog.google/products/admanager/the-need-for-mobile-speed/)).

## FB-04 — Make confirmations say exactly what happens
**When:** Dialogs before consequences: delete, cancel, send, publish.
**Problem:** "Are you sure? Cancel / OK" makes people guess which button destroys what.
**Do:**
- Title names the object and act ("Delete this invoice?"); body gives the one consequence that matters, in a sentence.
- Buttons repeat the verb ("Keep invoice" / "Delete invoice").
- The safe or expected action is the clear primary; the destructive one looks different and sits apart.
- Prefer undo (FB-05) when the act can be reversed.
**Avoid:** Yes/No, double negatives ("Cancel cancellation?"), destructive as default focus, confirming trivial acts.
**Build:** `<dialog>`, focus on the safe action, Esc = safe, return focus after closing. For irreversible mass deletes, require typing the name.
**Check:** Cover the title and read only the buttons: is the result still clear?
**Evidence:** practice

## FB-05 — Let deletion leave gently, and offer undo
**When:** Removing items, archiving, clearing.
**Problem:** Instant disappearance looks like an error, and leaves no way back.
**Do:**
- Fade the item, then close the gap (MOT-04).
- Name what was removed, with an Undo that stays long enough to use.
- Undo restores the exact position and briefly marks the item.
- For swipe-to-delete, let the row slide out under the finger, then close the gap; the Undo bar sits within thumb reach.
**Avoid:** Undo in a hidden menu only; permanent server deletion before the undo period ends; toast as the sole recovery route for important data.
**Build:** Soft delete plus a delayed purge; a trash view for valuable data; keyboard-reachable Undo and pause the timer on hover or focus.
**Check:** Delete the wrong item by accident: is it back in one action, in the same place?
**Evidence:** case-study · Gmail's Undo Send began in Gmail Labs in 2009 and became a standard setting in 2015, with a delay of up to 30 seconds ([NPR, 2015](https://www.npr.org/sections/thetwo-way/2015/06/24/417117823/gmail-now-features-a-way-to-ease-senders-remorse)): a short delay before the irreversible step makes one-tap recovery possible.

## FB-06 — Keep a message as long as it takes to read, plus a beat
**When:** Toasts and transient confirmations.
**Problem:** A message that vanishes early might as well not exist.
**Do:**
- Scale duration with length: about 2 s for one or two words, 4 s for a short sentence, longer with an action (roughly `2000 + 250 × words` ms is a safe start, above 5 s with Undo).
- Pause on hover, focus and when the tab is hidden.
- Put errors and anything requiring a decision inline, without auto-dismiss.
**Avoid:** Fixed duration for every message; stacking many; covering the primary action.
**Build:** `role="status"` for confirmations, `role="alert"` for urgent errors; swipe and close button.
**Check:** Ask someone to read it aloud calmly: is it still there at the end?
**Evidence:** practice · durations are starting points; slower readers and screen-reader users need more.

## FB-07 — Make small rewards feel alive, once
**When:** Like, save, add to favorites, complete a task.
**Problem:** A one-frame icon swap acknowledges nothing.
**Do:**
- Fill the shape from its center over about 300 ms.
- One small overshoot, then rest.
- Roll the counter by exactly one.
- Make undoing quieter than doing.
**Avoid:** Confetti for routine acts, repeated bounces, animation delaying the actual save.
**Build:** Optimistic update, `aria-pressed`, rollback with a message on failure. Reduced motion: instant fill.
**Check:** Tap quickly ten times: does the final state match the server, with no queued animations?
**Evidence:** practice

## FB-08 — Make refresh visible from pull to result
**When:** Pull-to-refresh, live lists, sync.
**Problem:** Nothing appears to happen, then content silently changes.
**Do:**
- Show an indicator that follows the pull and starts at once.
- State the last update time.
- Slide new items in and mark them; say "Already up to date" when nothing changed.
**Avoid:** Swapping the list in place; moving what the person is reading; a gesture as the only way to refresh.
**Build:** Keep the scroll anchor, insert above with a "new" marker, also offer a button; `aria-live="polite"` summary.
**Check:** After refreshing, can you say whether anything is new, and what?
**Evidence:** practice

## FB-09 — Show where things went
**When:** Add to cart, save to gallery, move, archive, download.
**Problem:** The item vanishes; it was added, but nobody saw where.
**Do:**
- Move the item itself toward its destination, shrinking as it goes.
- Land with one small settle, then mark the new spot briefly and update its counter.
- If the destination is off screen, send it to its entry point (cart icon) and offer "View".
- Combine channels for actions that are easy to repeat by mistake: motion, a changing count, a short haptic on mobile, and the button's text ("Added").
**Avoid:** Long flights, blocking input, celebrating before the save succeeds.
**Build:** FLIP or the View Transitions API; animate transform only; about 300-500 ms. Reduced motion: highlight the destination.
**Check:** Ask "where is it now?" right after the action: is the answer immediate?
**Evidence:** practice · phone camera "clicks" are synthetic sounds, kept so people know the photo was taken.

## FB-10 — Keep a setting the moment it changes
**When:** Preference switches and selects without a submit.
**Problem:** Someone returns and finds the old value: trust in every other setting drops.
**Do:**
- Apply and save at once; confirm quietly, then let the note fade.
- If saving fails, restore the true value and offer retry.
- Show the same state on every screen and device.
- Queue offline changes and label them as waiting.
**Avoid:** A hidden save button, success before the server agrees without rollback, a modal for each switch, two places that disagree.
**Build:** Optimistic update with rollback; one source of truth; version or timestamp to resolve conflicts; polite `role="status"`.
**Check:** Change, leave at once, reopen on another device: is it the same?
**Evidence:** practice

## FB-11 — Never make typing wait for results
**When:** Search-as-you-type, filters, autocomplete, live validation.
**Problem:** When each keystroke waits for a request or a heavy render, letters show late, people think they mistyped, type again and end up with a garbled query.
**Do:**
- Show each character the instant it is typed; the field never waits for anything.
- Let results follow after a short pause in typing, and ignore answers to older queries.
- Keep the previous results visible, dimmed, until the new ones are ready.
- Put the loading sign on the results, never inside or over the field.
**Avoid:** Disabling or re-rendering the input while fetching, a request per keystroke with answers applied in arrival order, clearing the list on every letter, moving focus away from the field.
**Build:** Input state updated synchronously; query debounced by about 150–300 ms, previous request cancelled (`AbortController`) or its answer discarded by sequence number; heavy lists rendered at lower priority or virtualized. `aria-busy` on the results region and a polite live message for the count ("12 results"), not for every keystroke. Enter still submits immediately.
**Check:** Throttle the network and type fast: does every letter appear at once, and do the final results match the final text? Make the answer to a short prefix arrive last on purpose: does it still lose to the full word?
**Evidence:** practice

## FB-12 — Show each stage of a camera scan
**When:** QR codes, barcodes, cards, documents or receipts read through the camera.
**Problem:** The preview looks the same whether the code is seen or not, so people move the phone, wait and retry, which makes reading even harder.
**Do:**
- Show where to aim before anything is found.
- As soon as a code is detected, snap the frame onto it.
- While decoding, show a brief activity cue on that frame.
- On success, confirm in place (a check, a light haptic or sound) and open the result at once.
- If nothing is read after a few seconds, say what to try: closer, more light, or typing the code.
**Avoid:** A static overlay that never reacts, success shown only by a page change, an endless spinner, no manual alternative, asking for the camera before the person chose to scan (SELL-06).
**Build:** Drive the frame from the scanner's detection callback (the bounding box from `BarcodeDetector` or the native SDK); announce "Code found" and the result in a live region; under reduced motion replace the sweep with a steady highlight; keep an "Enter the code" link visible.
**Check:** Aim at a code, then at a blank wall: can you tell the two states apart before any page opens?
**Evidence:** practice

## FB-13 — Say you are offline, and keep what already loaded
**When:** Apps and sites used on mobile networks: catalogs, orders, messages, timetables, accounts.
**Problem:** When the connection drops and the screen goes blank or freezes without a word, people cannot tell whether their phone or the service is broken, and they close it.
**Do:**
- Say it in one calm line where it will be seen: offline, and what happens next.
- Keep everything already loaded on screen and readable.
- Mark actions that need the network as waiting, or queue them, instead of failing silently.
- When the connection is back, refresh on its own, say so briefly, then clear the notice.
**Avoid:** Blank screens, endless spinners, raw error codes, modals that block reading, alarming red banners for an ordinary situation, asking people to reload by hand.
**Build:** Listen to `online`/`offline` events and also treat failed requests as a signal; keep the last good data (HTTP cache, service worker or local store) with its timestamp; notice in a `role="status"` region; retry with backoff; queued writes with a visible pending state.
**Check:** Turn on airplane mode on a loaded page, then off: does the content stay, is the state explained, and does it update without a tap?
**Evidence:** practice

## FB-14 — One status that changes shape, not a stack of toasts
**When:** Apps with frequent confirmations, errors and ongoing tasks.
**Problem:** Toasts that pile up in a corner push each other away before they are read, and vanish with the information.
**Do:**
- Keep one status area in a fixed place.
- Let it grow for what needs a decision (an error with its reason and one action), and shrink back for simple confirmations.
- Queue messages instead of stacking them; keep ongoing tasks (upload, timer) visible in the same place.
**Avoid:** Several toasts at once, errors that disappear on a timer, morphing that hides the text while it moves.
**Build:** A single live region (`role="status"`, `role="alert"` for errors); errors stay until handled; reduced motion swaps the morph for a fade; durations per FB-06.
**Check:** Trigger three events in a row: can you read each one, and does the error wait for you?
**Evidence:** practice · Apple introduced the Dynamic Island with iPhone 14 Pro in 2022, one area that adapts to show alerts, notifications and activities ([Apple Newsroom](https://www.apple.com/newsroom/2022/09/apple-debuts-iphone-14-pro-and-iphone-14-pro-max/)).

## FB-15 — End the task on a success mark people can feel
**When:** Payment done, booking made, form sent, account created.
**Problem:** The happiest moment of the journey ends on a grey sentence, and people are not sure it worked.
**Do:**
- Close a circle first (the system has it), then draw the check: short stroke down, longer stroke up, then a brief settle.
- Keep it to about one second, large enough to see at a glance, with the result in words underneath ("Booked · Saturday 2:30 pm").
- Follow with what happens next; the mark is the moment, the summary is the proof.
**Avoid:** A mark that loops or bounces for seconds; success only in colour; a confetti burst on routine actions; animation that delays the next step.
**Build:** SVG paths animated with `stroke-dashoffset`; the result text in `role="status"`; under `prefers-reduced-motion` show the finished mark at once.
**Check:** Watch someone complete the task: do they relax at the mark, or reread the screen?
**Evidence:** research · [peak-end rule](https://en.wikipedia.org/wiki/Peak%E2%80%93end_rule): Kahneman, Fredrickson, Schreiber & Redelmeier, *When More Pain Is Preferred to Less* (Psychological Science, 1993): experiences are remembered mostly by their peak and their end.

## FB-16 — Make the first screen useful before the page finishes
**When:** Product pages, catalogs, landing pages, especially on mobile networks.
**Problem:** A blank screen for a second or two sends people back to the results before anything appears.
**Do:**
- Send the name, price and main image first; load reviews, recommendations and lower images as they come near.
- Serve images at the size displayed, in modern formats, with the main image prioritized.
- Reserve space for everything so nothing jumps as it arrives.
- Measure on a mid-range phone and a slow connection, not on the office computer.
**Avoid:** Full-page spinners, waiting for all scripts before showing any text, heavy hero videos, third-party scripts blocking the first paint, lazy-loading the main image.
**Build:** HTML rendered on the server; `fetchpriority="high"` on the main image and `loading="lazy"` below the fold; `srcset` with AVIF or WebP; `font-display: swap`; `width`/`height` or `aspect-ratio` on media; track Core Web Vitals from real users (LCP under 2.5 s, CLS under 0.1).
**Check:** Throttle a mid-range phone to slow 4G: are name, price and photo visible within about 2.5 s, without anything jumping?
**Evidence:** research · In Deloitte's "Milliseconds Make Millions" (2020), commissioned by Google, a 0.1 s faster mobile site went with 8.4% more conversions for retail sites ([Deloitte](https://www.deloitte.com/ie/en/services/consulting/research/milliseconds-make-millions.html)). Correlational. See FB-01 for feedback on actions.

## FB-17 — Show what can be clicked before the click
**When:** Clickable cards, product tiles, list rows, images that open something.
**Problem:** When nothing reacts under the pointer, people click titles and photos at random and conclude the site is broken.
**Do:**
- On hover and on keyboard focus, change the item visibly: a slight lift or shadow, a border or an underline, and a pointer cursor.
- When a card leads to one place, make the whole card the target; keep its action (add, book) in the same spot on every card.
- On touch screens, show that action at rest, since there is no hover to reveal it.
- Keep the change small and quick (about 150-200 ms).
**Avoid:** Actions revealed only on hover; images and titles that look clickable but are not; several hidden competing links in one card; movements that push neighbors around.
**Build:** One real `<a>` per card, stretched over it with a pseudo-element, secondary buttons layered above with their own focus; `:hover` and `:focus-visible` styled together; hover-only polish inside a `(hover: hover)` media query; transforms rather than layout changes; under `prefers-reduced-motion`, replace the lift with a color change.
**Check:** Tab through the grid, then hover each card: does everything clickable announce itself, and nothing else?
**Evidence:** research · Affordances and signifiers: Norman, *The Psychology of Everyday Things* (1988). Flat, signifier-less elements cost time: in Nielsen Norman Group's eye-tracking study ([Moran, 2017](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/)), pages with weak signifiers took 22% longer to scan, and 9 of 24 participants on a flat jewelry page never looked at the link. See FB-02 and FORM-05.

## FB-18 — Let a changed number count to its new value
**When:** Loyalty points, balances, totals, scores, stock levels, statistics that update while people watch.
**Problem:** A number that swaps in one frame is easy to miss; people do not notice the change, or not which way it went.
**Do:**
- Count from the old value to the new one, at a pace the eye can follow (about 0.4-0.8 s, faster for small changes).
- Keep each digit in place while it counts (VIS-06).
- Show the direction and the gap next to it: an arrow and "+30", in words as well as color.
- Animate only changes the person caused or is waiting for; let routine refreshes update quietly.
**Avoid:** Counting on every refresh, slot-machine spins that delay reading, color alone for up or down, counting the final total of a payment.
**Build:** Interpolate with `requestAnimationFrame` and an ease-out; `font-variant-numeric: tabular-nums`; announce only the settled value in an `aria-live="polite"` region; under `prefers-reduced-motion`, show the new value at once with the "+30" label.
**Check:** Change the value while looking elsewhere on the screen: can you still tell it changed, which way, and by how much?
**Evidence:** research · Change blindness: about half the people asking a stranger for directions did not notice that the stranger had been replaced by someone else ([Simons & Levin, 1998, *Psychonomic Bulletin & Review*](https://doi.org/10.3758/BF03208840)). Changes that happen in a single cut are easily missed.

## FB-19 — Show that someone is on the other side of a chat
**When:** Contact chat on a business site, support, booking by message, marketplace conversations.
**Problem:** A message sent into a silent box leaves people unsure anyone will read it, so they leave or call a competitor.
**Do:**
- Show who answers (name, photo of the person or team) and an honest status: online, or the usual reply time.
- Put their messages on one side and the person's on the other, with distinct surfaces.
- Show a typing indicator while a real person is writing, and stop it when they stop.
- Let each new message rise and settle one at a time, then hold still.
- Answer quickly; when nobody is available, say when the reply will come and offer another channel.
**Avoid:** A fake typing indicator or invented agent, "online" when nobody is, automatic replies that pretend to be a person, messages that jump in all at once.
**Build:** Send typing events with a short timeout; an `aria-live="polite"` log for new messages; respect `prefers-reduced-motion` by fading instead of sliding; timestamps and a delivered/read state.
**Check:** Send a message from the site: within a few seconds, do you know whether a person has seen it and when an answer will come?
**Evidence:** research · Across 1.25 million inbound sales leads, firms that responded within an hour were nearly seven times as likely to qualify the lead as those that responded later ([Oldroyd, McElheran & Elkington, 2011, *Harvard Business Review*](https://hbr.org/2011/03/the-short-life-of-online-sales-leads)).

## FB-20 — Show people their place in the line, and who is really behind them
**When:** Virtual queues, ticket launches, support lines, click and collect at busy hours, waiting lists.
**Problem:** Online, a person who waits sees nobody. With no place, no movement and no company, leaving costs nothing.
**Do:**
- Give the position as a number, and update it as soon as it changes.
- Say how many are ahead first; add how many are waiting behind when that number is real.
- Give an estimated time as a range, and offer to notify the person so they can leave the screen.
- Keep the place through a reload, a lost connection or a locked phone, and say so.
**Avoid:** Invented crowds, a position that moves backward without explanation, a line shown when there is no wait, using the count to pressure people into buying.
**Build:** Position from the server, never computed in the browser; a token stored so the place survives a reload; an `aria-live="polite"` region that announces meaningful changes, not every tick; no looping animation under `prefers-reduced-motion`.
**Check:** Join the line, close the tab, come back: is your place still there, and does the number behind you match the server?
**Evidence:** research · [Zhou & Soman, *Looking Back*](https://doi.org/10.1086/346247) (Journal of Consumer Research, 2003): as the number of people behind grew, those waiting felt better and were less likely to leave. The study covers queues in general; showing the count on a site is our application. See FB-03 for shorter waits.
