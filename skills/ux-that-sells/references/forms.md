# Forms and input

## FORM-01 — Keep labels visible above the fields
**When:** Every input.
**Problem:** A placeholder used as a label vanishes on typing: people forget the question, cannot review answers, and may take gray text for a filled value. Floating labels shrink into small text.
**Do:**
- Persistent label above the field; help text below; placeholder only for an example ("e.g. 12 rue des Lilas").
- Mark optional fields in words.
**Avoid:** Placeholder-only fields; essential instructions inside the placeholder; low-contrast floating labels.
**Build:** `<label for>` + `<input>`; hints and errors joined with `aria-describedby`.
**Check:** Fill the form and come back after a break: can every answer be checked without clearing a field?
**Evidence:** research · [NN/g: placeholders in form fields are harmful](https://www.nngroup.com/articles/form-design-placeholders/)

## FORM-02 — Accept any reasonable format, then tidy it
**When:** Phone, card, IBAN, postcode, date, price.
**Problem:** Rejecting spaces, dots or brackets tells people that their own number is wrong.
**Do:**
- Strip separators before validating; store one normalized format (E.164 for phones).
- Format while typing only if the caret stays stable, otherwise on blur.
- Validate when they finish a field, and clear the error as soon as it is fixed.
- Name the real problem: "One digit missing: mobile numbers have 10", not "Invalid".
**Avoid:** Errors on the first keystroke; maximum lengths that cut a pasted value; formats assumed from one country.
**Build:** Use a maintained phone library for parsing. `type="tel" autocomplete="tel"`. Confirm discreetly ("Saved as +33 …").
**Check:** Paste the same value with spaces, dashes, brackets and a country prefix: are all accepted?
**Evidence:** practice

## FORM-03 — Show password rules first, tick them live
**When:** Sign-up, password change.
**Problem:** Rules revealed one refusal at a time turn sign-up into a guessing game.
**Do:**
- List requirements before typing and tick each as it is met.
- Offer show/hide, paste, password managers, and passkeys or sign-in links where possible.
- Keep rules few: favor length over forced symbols.
**Avoid:** Confirm-password fields when show/hide exists; blocking paste; hidden rules; low maximum length.
**Build:** `autocomplete="new-password"`, rules in a list tied by `aria-describedby`, a toggle button with `aria-pressed`. Server: length minimum and breached-password check.
**Check:** Can someone create a valid password on the first try using only what is on screen?
**Evidence:** standard · NIST SP 800-63B rev. 4 rejects composition rules and sets length minimums ([text](https://pages.nist.gov/800-63-4/sp800-63b/passwords)); check it for current numbers. Live ticking is craft practice.

## FORM-04 — Keep the active field and the button above the keyboard
**When:** Any mobile form.
**Problem:** The keyboard covers the field and the action, so people type blind.
**Do:**
- Scroll the focused field into the visible area, label included.
- Keep the primary action reachable just above the keyboard, or in the natural scroll.
- Provide Next/Done via `enterkeyhint`.
**Avoid:** Fixed footers hidden by the keyboard; `100vh` layouts; stealing scroll on every keystroke.
**Build:** Web: `scroll-padding-bottom`, `dvh` units, `visualViewport` resize, or `interactive-widget=resizes-content`. iOS/Android: keyboard-avoiding or inset-aware containers.
**Check:** On a small phone, focus the last field: are label, value and action visible?
**Evidence:** practice

## FORM-05 — Make the whole row the target
**When:** Checkboxes, radios, list selections, toggles.
**Problem:** A tiny square is missed, and the neighbor is hit.
**Do:**
- Make the box, the label and the row padding one target.
- Space rows so that adjacent targets do not overlap.
- Change state immediately on tap.
**Avoid:** Text that looks clickable and is not; nested links inside a selectable row without clear separation.
**Build:** Wrap the input in its `<label>` with padding; `min-height: 44px` (48 on Android).
**Check:** Tap the far end of the row, and the gap between rows: is the right thing selected, every time?
**Evidence:** standard · [WCAG 2.2 target size (24 px minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

## FORM-06 — Show how long a code lives, and offer the next one
**When:** One-time codes, payment holds, reserved seats, sessions.
**Problem:** "Expired" with no warning sends people back to the start.
**Do:**
- Show remaining time from the start, quietly (bar and digits).
- Give one calm notice when it is nearly over.
- On expiry, swap in a primary "Send a new code" right there, keeping the rest of the form.
**Avoid:** Red pulsing timers; artificial pressure on purchases; very short lifetimes; clearing what was typed.
**Build:** `autocomplete="one-time-code" inputmode="numeric"`, a single input (or one that handles paste), automatic submission on completion. Compute remaining time from the server expiry, not from page load. Announce thresholds, not every second.
**Check:** Receive the code on another device, paste it, let it expire, renew: is anything lost or surprising?
**Evidence:** practice · time-limit principles also in WCAG 2.2.1.

## FORM-07 — Preview exactly what will be saved
**When:** Avatar and product photo crops, documents, exports, emails.
**Problem:** The preview shows one framing and the result another; people learn only after approving.
**Do:**
- Show the final shape (circle, 4:5, banner) over the photo *before* confirming.
- Allow drag and zoom, keep faces or products inside by default.
- Keep the original so the crop can be redone.
**Avoid:** Server-side recropping after approval; destructive crops; gestures without a non-drag alternative.
**Build:** Store original + crop rectangle (normalized 0-1) and render every size from that same rectangle.
**Check:** Compare the preview with each place where it appears: identical?
**Evidence:** practice

## FORM-08 — Be forgiving beyond the visible edge
**When:** Small, frequent or fast targets: keyboards, icon rows, sliders, close buttons.
**Problem:** Fingers are wider than targets, so taps land between things.
**Do:**
- Extend the hit area beyond the drawing, without moving the drawing.
- When intent is predictable, resolve ambiguous taps toward the likely target (next letter, next step).
- Keep the visible layout still: visible resizing makes people miss more.
**Avoid:** Overlapping hit areas between a safe and a destructive action; predictions that override a clear tap.
**Build:** A pseudo-element: `.icon{position:relative}.icon::after{content:"";position:absolute;inset:-10px}`. Check that enlarged areas do not overlap.
**Check:** Tap slightly off-center twenty times: how many reach the intended target?
**Evidence:** practice · mobile keyboards are a well-known example of predictive hit areas.
