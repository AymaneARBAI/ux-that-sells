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
- Leave a gap between neighbouring targets with opposite effects (− and +, delete and edit).
**Avoid:** Overlapping hit areas between a safe and a destructive action; predictions that override a clear tap.
**Build:** A pseudo-element: `.icon{position:relative}.icon::after{content:"";position:absolute;inset:-10px}`. Check that enlarged areas do not overlap.
**Check:** Tap slightly off-center twenty times: how many reach the intended target?
**Evidence:** standard · Apple asks for hit targets of at least 44 × 44 points ([Apple HIG](https://developer.apple.com/design/tips/)); Google for 48 × 48 dp, about 9 mm, spaced 8 dp apart ([Android accessibility](https://support.google.com/accessibility/android/answer/7101858)). Mobile keyboards are a well-known example of predictive hit areas.

## FORM-09 — Switches act now, checkboxes wait
**When:** Settings, consent, options in a form.
**Problem:** A switch promises an immediate effect. In a form that is only sent later, nobody knows whether it counted.
**Do:**
- Switch: one setting, effective at once, no save button.
- Checkbox: a yes that takes effect when the form is submitted; also multiple choice.
- Label describes the on state and does not change with it.
**Avoid:** Switches for legal consent, pre-checked consent, a switch followed by "Apply", labels that flip meaning.
**Build:** `<button role="switch" aria-checked>` or `<input type="checkbox" switch>` with fallback; `<input type="checkbox">` in forms. On a failed save, move the switch back and say why.
**Check:** After one tap, without touching anything else: is the effect already real?
**Evidence:** practice

## FORM-10 — Type known dates, pick undecided ones
**When:** Birth dates, expiry dates, bookings, appointments.
**Problem:** A calendar opened on the current month makes a person scroll back through decades for a date they know by heart.
**Do:**
- Known or written on a document: text entry with a visible format and automatic separators.
- Still deciding: calendar with weekdays, unavailable days and price or capacity.
- Accept both in ambiguous cases, and echo the date in words.
- If a year list cannot be avoided, open it on the most chosen years of your real users, not on today, and add decade shortcuts.
**Avoid:** Calendar-only birth dates, month and day in an unstated order, year as a long wheel starting at the current year, clearing the field on error.
**Build:** Birth date: one or three inputs, `inputmode="numeric"`, `autocomplete="bday"` (or `bday-day` etc.). Bookings: grid with arrow keys, `aria-selected`, an equivalent text field. Accept pasted dates and repeat them in full.
**Check:** Enter a date from sixty years ago on a phone: count the gestures.
**Evidence:** standard · [GOV.UK Design System, date input](https://design-system.service.gov.uk/components/date-input/): typed fields for dates people already know, never a calendar as the only way in.

## FORM-11 — Show few options, search many
**When:** Delivery modes, formats, titles, countries, categories.
**Problem:** Two or three choices hidden in a menu cost extra taps and cannot be compared.
**Do:**
- Up to about five: show all as radios or cards with the detail that decides (price, date).
- Many: a field with search, common values first, tolerant to spelling.
- Preselect only when one answer is clearly common and harmless.
**Avoid:** A dropdown for three items, a two-hundred-row wheel, hiding the cost until selection, a default that costs more.
**Build:** `<fieldset>` with native radios and large labels. For many: combobox pattern with arrow keys, announced result count, `autocomplete="country-name"`.
**Check:** Can people see all options and their consequences without opening anything?
**Evidence:** practice

## FORM-12 — Pair a slider with a field
**When:** Budgets, loans, quantities, filters with exact values.
**Problem:** A slider is good for exploring but skips the precise number someone came with.
**Do:**
- The thumb stays under the finger with no visible lag, and the value and its consequence (price, total) change during the drag, not after release.
- Snap to clear steps when values come in steps, so each stop feels certain.
- Let people type the value; the thumb follows.
- Accept values between the steps when the business allows it.
- Show minimum and maximum, and explain a correction.
**Avoid:** Slider-only money entry, silent rounding, tiny thumbs, a value hidden under the finger.
**Build:** `<input type="range">` and a text input bound to one state; `inputmode="decimal"`; correct only on blur; `aria-valuetext` with the unit; arrow and Page keys.
**Check:** Ask for an odd amount: is it reachable in one attempt, by touch and by keyboard? Drag fast on a mid-range phone: does the thumb ever trail the finger?
**Evidence:** research · [Ng et al., Microsoft Research](https://www.microsoft.com/en-us/research/?p=187424), *How fast is fast enough?* (UIST 2012): people notice touch latency of a few milliseconds while dragging. See FB-01.

## FORM-13 — Judge a field after it, not during it
**When:** Email, phone, card, postcode and other formatted inputs.
**Problem:** An error on the first character scolds someone who has not finished.
**Do:**
- Stay quiet while the first attempt is being typed.
- Check on leaving the field; name what is missing and how to fix it.
- Once an error is shown, recheck on every keystroke and clear it at once.
- On submit, focus the first wrong field and keep every value.
**Avoid:** Errors on empty focus, "Invalid" with no reason, color as the only sign, all-capital or oversized warnings, blocking the next field.
**Build:** Validate on `blur` then `input`; `aria-invalid` with `aria-describedby`; `:user-invalid`; a polite live region. Known-length inputs (card number) can be checked when complete.
**Check:** Type a correct value slowly: does red ever appear?
**Evidence:** practice · agrees with Baymard's [inline validation](https://baymard.com/blog/inline-form-validation) guidance.

## FORM-14 — A blocked button must say what is missing
**When:** Any submit that can be unavailable.
**Problem:** A gray button gives no reason, so people reread the form or leave.
**Do:**
- Prefer an enabled button that explains the missing item when pressed.
- If it stays inactive, write the reason beside it.
- Draw attention to the missing input once, gently.
- Change the button visibly the moment the form is ready.
**Avoid:** Silent disabled buttons, low-contrast text as the only clue, repeated shaking, listing errors before any attempt.
**Build:** Keep it focusable with `aria-disabled="true"` and a described reason rather than `disabled`; on press, focus the missing field. Reduced motion: outline instead of pulse.
**Check:** Leave one field empty and press: does the page name it within a second?
**Evidence:** practice

## FORM-15 — Take a one-time code in one field
**When:** Verification codes sent by SMS, email or an authenticator.
**Problem:** A row of single-character boxes breaks paste and autofill, so people retype a code they already hold, and one wrong digit often costs the whole entry.
**Do:**
- Use one input that accepts the full code typed, pasted or filled by the device.
- Strip spaces, dashes and surrounding text from what was pasted before checking it.
- Let the system suggest the code it just received, and submit once the length is reached.
- On a wrong code, keep what was typed, select it or place the caret in it, and say what to do next.
**Avoid:** One input per digit with scripted focus jumps, blocking paste, clearing the field after an error, submitting on a partial code.
**Build:** `<input type="text" inputmode="numeric" autocomplete="one-time-code" maxlength>` with a visible label; boxes, if wanted, are drawn behind a single real input with letter spacing. Web OTP API where available, as an enhancement. Errors in an `aria-live` region and linked with `aria-describedby`. Pair with FORM-06 for the lifetime and resend.
**Check:** Paste "Your code: 481 906" into it: does it fill? Fix only the third digit with the keyboard: do the others stay?
**Evidence:** practice

## FORM-16 — Never lose typed text to an expired session
**When:** Long messages, quote requests, reviews, applications: any form behind a sign-in.
**Problem:** The session times out while someone is writing, the page jumps to a sign-in screen, and the text is gone, so they write it again or give up.
**Do:**
- Warn about a minute before expiry, with one button to stay signed in.
- Save a draft while people type.
- If the session does end, open sign-in on top of the page, not in its place.
- After signing in, return to the same field with the text and caret where they were; send only when asked.
**Avoid:** Silent expiry, a submit redirected to a sign-in page that drops what was sent, warnings that steal focus mid-word, time limits shorter than the task needs.
**Build:** Track expiry on the client; warning as an `alertdialog` with the time left and a keyboard-reachable extend action; draft in `localStorage` or IndexedDB keyed by form; sign-in in a modal that renews the token; on a 401, keep the request and replay it after re-authentication. WCAG 2.2.1 (Timing Adjustable) and 2.2.5 (Re-authenticating).
**Check:** Write a long text, let the session expire, sign in again: is every character still there, in the same place?
**Evidence:** standard · [WCAG 2.2, Re-authenticating](https://www.w3.org/WAI/WCAG22/Understanding/re-authenticating.html)

## FORM-17 — Give every time its time zone
**When:** Appointments, video calls, events, deliveries and deadlines seen by people in other places.
**Problem:** "3 pm" is a different moment in each city; when the page does not say whose 3 pm, each person shows up at their own and the meeting is missed.
**Do:**
- Write the zone next to every time ("3 pm, Paris time").
- Also show the time in the visitor's zone, labeled as theirs.
- Keep both in the confirmation email, the reminders and the calendar invite.
- Show the day as well: for the visitor it may fall on another date.
**Avoid:** Bare times, abbreviations few people know (CEST, EDT), converting without saying so, letting a daylight-saving change shift a booking silently.
**Build:** Store instants in UTC with the event's IANA zone; format with `Intl.DateTimeFormat` and `timeZone`; detect the visitor's zone with `Intl.DateTimeFormat().resolvedOptions().timeZone` and let them change it; calendar files with `TZID` or UTC times; mark up with `<time datetime>`.
**Check:** Set your device to another continent and open the booking page, the email and the invite: do all three name the same moment, with its zone?
**Evidence:** practice

## FORM-18 — Show the limit beside the amount
**When:** Transfers, payments from a balance, credits, quotas, gift cards.
**Problem:** Without the balance in view, people guess; they learn the amount was too high only after pressing pay.
**Do:**
- Show the available balance next to each source account.
- Label the amount field above it (FORM-01), with the currency sign inside.
- Flag an amount over the limit as soon as it is typed, under the field, with the available figure.
- Keep one corner radius and one light border color across the screen, so nothing looks out of place.
**Avoid:** A placeholder as the only label, the error only after submit, heavy borders of different grays.
**Build:** `inputmode="decimal"`, currency as a suffix outside the value, error linked with `aria-describedby`, the pay button disabled only with a visible reason.
**Check:** Type an amount above the balance: do you know why it fails before pressing anything?
**Evidence:** practice

## FORM-19 — Make a file upload answer at every step
**When:** Attachments, photos, documents, plans: any upload.
**Problem:** A drop zone that does not react, a spinner that hides the progress, and a failure at 90% that forces a restart make people doubt the file arrived.
**Do:**
- Put the upload inside the form that needs it, instead of asking for files by email; on phones, offer the camera and the photo library.
- React before the drop: border, background and text change while a file is over the zone.
- Show real progress (percent, time left), and resume after a cut instead of restarting.
- Give each file its own progress, preview, type and size; one failure never blocks the others, and retries in place.
- Confirm with what was received: thumbnail, name, size, shown as soon as the file is picked, with a control to remove it.
**Avoid:** A spinner only, clearing the selection on error, one bar for ten files, confirming with a file name alone.
**Build:** `dragenter`/`dragleave` states plus a real `<input type="file" accept="image/*" multiple>` (add `capture` only when a fresh photo is required) and a keyboard-reachable button; a remove button per file whose label names the file; chunked or resumable uploads; progress announced politely (`aria-live`); limits on type and size stated before upload.
**Check:** Cut the network at 90%: does the upload resume? Upload three files with one bad one: do the other two finish?
**Evidence:** practice

## FORM-20 — Circles for one answer, squares for several
**When:** Any choice in a form: time slots, options, delivery modes, preferences.
**Problem:** With the wrong control, people cannot tell whether a second tick replaces the first or adds to it.
**Do:**
- One answer: radio buttons (circles) in a group. Several: checkboxes (squares).
- Preselect the most chosen option when the default is harmless, and say why ("Most chosen").
- Show all options when there are about five or fewer; use a select or a search beyond.
- Ask the group's question as its label.
**Avoid:** Checkboxes drawn as circles, radios that untick on a second tap, a paid extra preselected.
**Build:** `<fieldset><legend>` with `<input type="radio" name="slot">`; arrow keys move inside the group, which is one tab stop.
**Check:** Without instructions, can a tester say how many options they may pick?
**Evidence:** standard · the name comes from mechanical preset buttons on old radios, where pressing one released the others; the [WAI-ARIA radio group pattern](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) and platform guidelines keep the convention.

## FORM-21 — Let password managers fill, and never block paste
**When:** Login, sign-up, password change, address and payment forms.
**Problem:** Fields a manager cannot recognize push people to type, reuse or simplify passwords, and they lose a quiet anti-phishing check: a manager will not fill on a look-alike domain.
**Do:**
- Name fields with standard autocomplete tokens: `username`, `current-password`, `new-password`, `one-time-code`, `email`, `cc-number`.
- On a two-step login, keep the username in the form of the password step (it may be hidden).
- Allow paste in every field, confirmation and code fields included.
- Log in on one stable domain so saved credentials match.
**Avoid:** `autocomplete="off"` on login fields, paste blocking, passwords split into boxes, logins spread over several subdomains.
**Build:** `<input autocomplete="username">` + `<input type="password" autocomplete="current-password">`; `new-password` on sign-up so managers offer a strong one.
**Check:** With a password manager, is sign-in one action? Does sign-up accept a generated 20+ character password?
**Evidence:** case-study · in 2017 [Xudong Zheng showed](https://www.xudongz.com/blog/2017/idn-phishing/) a look-alike "apple.com" written with Cyrillic letters that several browsers displayed as the real name; a manager matches the actual domain, so it stays empty on such copies.

## FORM-22 — Make Enter move forward
**When:** Search fields and forms, on mobile and desktop.
**Problem:** People press Enter, or the keyboard's action key, and expect progress; when nothing happens they hunt for the button.
**Do:**
- Submit search and one-field forms on Enter.
- On mobile, label the key with its effect: "Next" between fields, then "Search", "Go" or "Send".
- "Next" moves focus to the following field; only the last field submits, after validation.
- In multi-line text, keep Enter for new lines and show the send shortcut.
**Avoid:** Enter submitting a long form half-filled, Enter silently swallowed, custom inputs that ignore it.
**Build:** A real `<form>` with a submit button; `enterkeyhint="next|search|send|go|done"`; the right `inputmode`.
**Check:** Can the form be completed from the keyboard alone, without touching the screen or mouse between fields?
**Evidence:** practice · the return key's bent arrow is a typewriter move: down one line, back to the start.

## FORM-23 — Preselect what most people choose, never a paid extra
**When:** Order options, sizes, delivery slots, settings, sign-up choices.
**Problem:** A form where every question starts empty makes people stop and weigh each line; a paid extra slipped in as a default destroys trust once noticed.
**Do:**
- Preselect the option most customers already pick, when it is free and harmless: the usual size, the first available slot.
- Leave anything that costs money, and every consent, unchecked; the customer adds it.
- Show the default as a visible choice that changes in one tap.
- Review defaults against real order data from time to time.
**Avoid:** Prechecked paid add-ons, insurance or newsletter boxes; defaults that serve the shop rather than the customer; defaults hidden in a collapsed section.
**Build:** `checked` on the default radio inside a `<fieldset>` with a `<legend>`; the total updates live and says what each option adds; consent checkboxes never prechecked; document why each default was chosen.
**Check:** Submit without touching any option: is the result what most customers would choose, at no extra cost?
**Evidence:** research · Default effect: consent to organ donation was far higher in countries where it was the default ([Johnson & Goldstein, 2003, *Science*, "Do Defaults Save Lives?"](https://doi.org/10.1126/science.1091721)). In the EU, consent to extra payments cannot be inferred from prechecked boxes (Consumer Rights Directive 2011/83/EU, art. 22). See FORM-11.

## FORM-24 — One decision per screen in long sign-ups
**When:** Sign-ups, bookings, onboarding and applications with several distinct decisions.
**Problem:** One screen asking for everything (identity, level, time slot, payment, preferences) gives no obvious place to start, so people put it off.
**Do:**
- Split by decision: one question, or one small group, per screen, in the order people think about it.
- When there are few choices, show them as large buttons so one tap answers and moves on.
- Show a quiet progress indicator with the total number of steps.
- Put payment last, after the choices, with a summary.
- Keep every answer when someone goes back.
**Avoid:** Splitting a short form that fits on one screen, an unknown number of steps, answers lost on Back, optional questions blocking progress.
**Build:** Each step gets its own URL or history entry so Back works (NAV-01); move focus to the step heading; progress as text ("Step 2 of 4"); validate per step; keep a saved draft (FORM-16).
**Check:** Can someone answer the first screen in one tap, and go back two steps without losing anything?
**Evidence:** research · Hick's law: decision time grows with the number of choices ([Hick, 1952, *Quarterly Journal of Experimental Psychology*](https://doi.org/10.1080/17470215208416600)).
