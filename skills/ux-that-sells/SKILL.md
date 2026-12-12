---
name: ux-that-sells
description: Field-tested UI/UX patterns for building websites, online stores and apps that feel effortless and convert better. Use this skill whenever you build, redesign, review, audit or fix any user interface - landing page, product page, pricing, cart, checkout, payment, form, login, password, menu, tab bar, modal, toast, list, chat, gallery, video player, dashboard, animation or micro-interaction - and whenever the user says a page "feels slow", "feels cheap", "doesn't convert", "loses customers", "people abandon the cart/form", "looks generic", "looks AI-made", or asks how to sell more, even if they never say "UX". Also use it to choose animation durations, button states, error messages, confirmation dialogs and mobile touch behavior.
license: MIT
metadata:
  version: "1.17.0"
---

# UX that sells

A library of small, concrete interface rules. Each one starts from a moment where
a real person hesitates, gets lost, or gives up, and says exactly what to build
instead and how to check it.

The underlying idea: people rarely leave because a page is ugly. They leave
because it made them **wait, guess, remember, or worry**. Remove those four and
both comfort and sales improve.

## Pick a mode

| The user wants | Do this |
|---|---|
| **Build** something new | Route → read the matching reference → build it in from the start → run the checks |
| **Review** an existing page/app | Walk the real flow → match problems to patterns → report with the format below |
| **Fix** one complaint | Find the pattern in `references/index.md` → apply it → verify that pattern's *Check* |

Read only the references the task needs. `references/index.md` lists every
pattern in one line each; start there when unsure.

| If the work touches… | Read |
|---|---|
| Product page, price, sizes, delivery, landing page story, launch, asking permission, loyalty progress, sign-in timing, adding to cart, product scale, specs, reviews, setting the scene, project portfolios, sold-out items, showing service prices | `references/selling.md` |
| Cart, checkout, account creation, coupon, card payment, abandoned carts | `references/checkout.md` |
| Inputs, labels, phone, password, one-time code, keyboard, checkboxes, switches, dates, sliders, error timing, photo crop, session expiry, time zones, default choices, file uploads, multi-step sign-ups | `references/forms.md` |
| Button states, loading, toasts, confirm/delete, undo, likes, refresh, saved settings, camera scanning, offline, page speed, hover and clickable cards | `references/feedback.md` |
| Menus, tabs, back, headers, drawers, sheets, sidebars, pagination, settings, notifications, embedded maps, QR codes and outside links, error pages and redirects, call buttons, back to top | `references/navigation.md` |
| Chat, feeds, video, captions, empty states, heroes and carousels, product demo videos, link previews, FAQs, opening hours, photo zoom, before/after, skip intro | `references/content.md` |
| Any animation: duration, order, transitions, scroll depth, lists moving, swipes, reduced motion | `references/motion.md` |
| A new page or redesign that must not look templated or AI-generated | `references/generic.md` |
| Color emphasis, hierarchy, showing numbers, charts, shadows, dark mode, spacing, text on photos, corner geometry, mobile-first layout, grids, consistent buttons | `references/visual.md` |

A typical store page needs `selling.md` + `feedback.md`; a checkout needs
`checkout.md` + `forms.md` + `feedback.md`.

## Order of attention

Fix in this order, because a polished animation on a checkout that charges twice
is worth nothing:

1. **Blocks or breaks** - the person cannot finish, pays twice, loses their work.
2. **Worries** - hidden costs, unclear danger, no sign of security, no way back.
3. **Slows** - extra taps, hidden options, memory work, lost position.
4. **Feels off** - abrupt jumps, competing accents, mistimed motion.

## Working rules

- **Answer every action.** Something visible changes the instant someone acts,
  shows the wait if there is one, and ends in a clear result (FB-01 to FB-03).
- **Keep people where they were.** Position, filters, playback time, typed text
  and selection survive navigation and updates.
- **Show, don't make them remember or calculate.** Labels, totals, dates,
  available sizes, remaining time.
- **Accept human input.** Understand it first; complain last and specifically.
- **Make danger look different and make mistakes reversible.**
- **One accent, one leader.** A single focal point per view, in color and motion.
- **Match the project.** Use its existing stack, components and tokens. The
  snippets are sketches of behavior, not a style to paste in.

## Non-negotiables

Several patterns involve motion, timing or persuasion, where a nice idea can hurt
someone. Keep these true in every implementation:

- Respect `prefers-reduced-motion`: swap travel, parallax and bounce for a short
  fade or nothing. The information must still come across.
- Everything works by keyboard and screen reader, with visible focus. Hover is
  never the only way in. State changes are announced (`aria-live`, `aria-expanded`,
  `aria-busy`), and color is never the only signal.
- Touch targets: at least 24×24 CSS px (WCAG 2.2 AA); aim for about 44-48.
- Time limits that matter are visible and can be renewed.
- **Persuade honestly.** Real discounts, real stock, real dates, real reviews,
  real security signals. No fake urgency, hidden costs, pre-ticked options, or
  guilt-worded buttons. Trust is what makes the sale repeat.

## Evidence

Every pattern carries a level, so you can say how sure you are:

- `research` - published user research or an academic paper
- `standard` - an accessibility, security or platform standard, or law
- `case-study` - one company's reported result, usually vendor-published
- `practice` - sound craft reasoning, not measured here

Never promise a conversion lift from these. A number from someone else's site is a
reason to test, not a forecast. Don't invent statistics or quote one that is not
written in the pattern; if a claim matters to a decision, check the linked source,
since figures age.

## Review format

Use this when auditing. Report only problems actually seen in the code or screens;
if something couldn't be checked (no mobile view, no payment sandbox), say so.

```markdown
## Verdict
One or two sentences: the biggest thing costing this page customers or comfort.

## Fix first
1. **[Pattern ID] Problem in plain words** - where (file:line or screen)
   - What the person experiences:
   - Change:
   - Done when:

## Then
(same shape, shorter)

## Already good
What to keep, so nobody "improves" it away.

## Not checked
```

Keep "Fix first" to five items at most; merge related ones, and put the overflow
at the top of "Then". Order by the list above, and by effort when tied.

The patterns are a lens, not the whole review. Also report what they don't cover:
plain bugs (data not sent, errors ignored), contrast, missing product photo,
returns, contact and legal links, broken layout. Mark those `[General]`.
Present `SELL-03` and every `case-study` pattern as something to test, not a fix. If nothing is wrong in an area, don't manufacture a finding.

## Before calling it done

- [ ] Walk the main task on a narrow phone width with one thumb
- [ ] Walk it again with the keyboard only
- [ ] Throttle the network: every action still answers immediately
- [ ] Double-click / double-tap the submit buttons
- [ ] Go back, refresh, and return: is everything where it was?
- [ ] Trigger each error: does the message name the actual problem and the fix?
- [ ] Turn on reduced motion
- [ ] Scan for the twenty generic tells in `references/generic.md`; justify or remove each
- [ ] Run the *Check* line of each pattern used
