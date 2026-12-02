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
**Avoid:** Fake bars that stall at 99%, steps that tick on a timer instead of real events, full-screen blockers for a local action, layout shift when content arrives.
**Build:** `<progress>` or `role="progressbar"`; reserve dimensions; optimistic updates with rollback for low-risk actions.
**Check:** At any moment, can the person tell that it is working, and whether they may leave?
**Evidence:** practice · Studies on skeletons versus spinners are small and disagree; see [NN/g on skeleton screens](https://www.nngroup.com/articles/skeleton-screens/). Pair with `aria-busy` and stop shimmer under reduced motion.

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
**Avoid:** Undo in a hidden menu only; permanent server deletion before the undo period ends; toast as the sole recovery route for important data.
**Build:** Soft delete plus a delayed purge; a trash view for valuable data; keyboard-reachable Undo and pause the timer on hover or focus.
**Check:** Delete the wrong item by accident: is it back in one action, in the same place?
**Evidence:** practice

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
**Avoid:** Long flights, blocking input, celebrating before the save succeeds.
**Build:** FLIP or the View Transitions API; animate transform only; about 300-500 ms. Reduced motion: highlight the destination.
**Check:** Ask "where is it now?" right after the action: is the answer immediate?
**Evidence:** practice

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
**Check:** Throttle the network and type fast: does every letter appear at once, and do the final results match the final text?
**Evidence:** practice
