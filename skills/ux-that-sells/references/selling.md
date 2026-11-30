# Selling: product pages, prices, landing pages, launches

## SELL-01 — Show every size and variant as a button
**When:** Any product with sizes, colors, capacities or formats (roughly 2-15 options).
**Problem:** A closed dropdown hides what is in stock. Shoppers overlook it, get an error at "Add to bag", open it, and only then learn their size is gone.
**Do:**
- Lay out every option as a visible button or swatch above the buy button.
- Keep unavailable options in place but clearly disabled (struck through *and* labelled), with a back-in-stock path when it exists.
- Update availability at once when another variant (such as color) changes, and keep the chosen size if it is still available.
- If nothing is chosen, make the buy button point to the choice and say what is missing.
**Avoid:** Silently preselecting a size; hiding sold-out sizes; low-contrast gray as the only signal. For very long lists (30+ options) a searchable picker is fine.
**Build:** Native radio group styled as buttons: `<fieldset><legend>Size</legend><input type="radio" …><label>…`. Announce unavailable options in the label text.
**Check:** Can someone see whether their size is in stock with zero taps, and choose it with one?
**Evidence:** research · [Baymard: buttons for size selection](https://baymard.com/blog/use-buttons-for-size-selection). Baymard's adoption figures vary by article and year, so do not quote a percentage without checking.

## SELL-02 — Give a delivery date, not a shipping speed
**When:** Product page, cart and shipping options for anything delivered or prepared.
**Problem:** "3-5 business days" makes people work out cut-off times, weekends and holidays, and two people get two different answers.
**Do:**
- Show a calendar date or a short range ("Get it Thu 12 - Fri 13 June") next to the buy button and each shipping price.
- State the cut-off when it is real ("Order before 2 pm").
- Compute from stock, preparation time, carrier days, holidays and destination, and refresh during busy periods.
- Prefer a slightly later date you can keep: people read it as a promise.
**Avoid:** Optimistic dates, dates without a destination when it changes the answer, countdowns that reset.
**Build:** Calculate on the server; format with `Intl.DateTimeFormat` in the customer's locale and the delivery timezone. Fall back to a range when confidence is low.
**Check:** Can a customer tell which day it arrives without counting? Does the date match what operations can deliver?
**Evidence:** research · [Baymard: delivery date vs shipping speed](https://baymard.com/blog/shipping-speed-vs-delivery-date) (2023: 41% of benchmarked sites gave no delivery date). Published conversion lifts come mostly from vendors.

## SELL-03 — Test showing a real sale price smaller than the old one
**When:** A genuine reduction shows both old and new prices.
**Problem:** Making the new price huge makes the amount itself feel large.
**Do:**
- Set the previous price larger and the sale price in a smaller size, close together so they are compared at a glance.
- Keep the sale price easy to find and readable: use weight, position or the accent, rather than size, to mark it.
- State the saving in plain words, and label both prices.
**Avoid:** Illegible prices, fake "before" prices, striking through a price nobody paid. Treat this as something to test, not a law: on a price-led page, findability can matter more.
**Build:** `<s>` with a visually hidden "Previous price" and a "Sale price" label for screen readers. In the EU, an announced reduction must reference the lowest price of at least the previous 30 days (Price Indication Directive, art. 6a; check national rules).
**Check:** Is the reduction real and documented? Is the price to pay identifiable in one second at arm's length?
**Evidence:** research · Coulter & Coulter (2005), "Size Does Matter", *Journal of Consumer Psychology* 15(1) ([PDF](https://production.wordpress.uconn.edu/businessmarketing/wp-content/uploads/sites/724/2014/08/size-does-matter.pdf)). Lab experiments; the effect on a live store needs testing.

## SELL-04 — Make the page answer four questions, in order
**When:** Landing pages, home pages, service pages.
**Problem:** Each scroll is a silent question. If the next section answers a different one, people leave.
**Do:**
- **What is it?** Outcome in one headline, plus the real product visible.
- **How does it work?** Three or four short steps.
- **Can I trust it?** Verifiable proof: named reviews, real work, guarantees, address.
- **What now?** One action, worded as the result ("Plan my week"), repeated where the decision happens.
**Avoid:** Opening with company history; proof before people know what it is; several equal calls to action; a blank-looking section while reveals wait to play.
**Build:** One `<section>` per question with a heading that answers it. Content is in the HTML; reveal motion only decorates it.
**Check:** Read only the headings. Do they answer the four questions in sequence? Can someone act without scrolling back up?
**Evidence:** practice

## SELL-05 — Launch over several days, one idea per day
**When:** Announcing a product, feature or opening.
**Problem:** A single announcement gets buried, and nobody is waiting on the day.
**Do:**
- Plan a short run (about five days): a detail, a glimpse, the making-of, the first use, then the launch.
- Reveal one thing per day, with a consistent look so each post is recognized.
- On launch day, bring the pieces together with one clear link that works.
**Avoid:** Showing everything on day one; teasing without a date; a launch post with no action; invented waiting lists or scarcity.
**Build:** A simple calendar: day, single message, visual, call to action. Prepare a launch page that can collect interest before and switch to "available" without changing URL.
**Check:** Can each post be summed up in one sentence? Does the final link lead straight to the product?
**Evidence:** practice

## SELL-06 — Ask for permission after giving value
**When:** Notifications, location, camera, newsletter, app review.
**Problem:** A system prompt at first launch arrives before any reason to accept. A refusal is hard to undo.
**Do:**
- Wait for the moment when the permission helps, such as just after an order.
- Say the concrete benefit and limit ("One message when it ships, nothing else").
- Show your own small card first; open the system prompt only after a yes.
- Make "Not now" equally easy, and keep a setting to change it later.
- Keep another way to finish after a refusal (type the code, pick the city), with a link to the right settings screen.
**Avoid:** Prompts on load, stacked prompts, re-asking every visit, vague "Stay updated", blocking the task.
**Build:** Trigger `Notification.requestPermission()` only inside the click handler of your soft prompt. Store a dismissal date and do not ask again soon.
**Check:** At the time of asking, can the person name what they gain? Is the task still possible after a refusal?
**Evidence:** practice

## SELL-07 — Start progress above zero, honestly
**When:** Loyalty cards, onboarding checklists, profile completion, multi-step programs.
**Problem:** An empty track shows only the distance left, so many people never take the first step.
**Do:**
- Credit something real at the start: a welcome stamp, the step they just finished.
- Keep the remaining effort clear and unchanged by the credit.
- Give the reason for the credit in a few words.
- Show the next reward and how far away it is.
**Avoid:** Padding the target while calling it a gift, fake percentages, progress that moves backward, streaks that punish.
**Build:** A real list or `<progress>` with a text value ("2 of 8, 6 to go"); never rely on filled shapes alone. Store credits with their reason so support can explain them.
**Check:** Compare the effort required with and without the credit: is it the same, and is that stated?
**Evidence:** research · Nunes & Drèze (2006), "The Endowed Progress Effect", *Journal of Consumer Research* 32(4), 504-512. The design had equal effort in both groups; test the size of the effect on your own audience.

## SELL-08 — Write the price with as little as possible
**When:** Price tags, menus, plans, quotes.
**Problem:** Empty decimals and filler words make an amount longer to read and to say, and it can feel larger.
**Do:**
- Drop decimals when they are zero, across the whole list.
- Keep one currency mark, close to the amount.
- Move conditions (per month, before tax) to a smaller line that stays adjacent.
- Follow local grouping rules: long amounts must stay readable.
**Avoid:** Hiding required tax, unit or period information; dropping real cents; removing the currency where several are possible.
**Build:** `Intl.NumberFormat` with `trailingZeroDisplay: "stripIfInteger"`; a no-break space before the symbol where the locale uses one; make sure a screen reader hears amount, currency and period.
**Check:** Read each price aloud: can any word or digit go without changing what is owed?
**Evidence:** research · Coulter, Choi & Monroe (2012), "Comma N' cents in pricing", *Journal of Consumer Psychology* 22(3). Lab studies on commas and cents; test on your own store.

## SELL-09 — Show the product before asking for an account
**When:** Apps, marketplaces, tools and content that have something to show without personal data.
**Problem:** A sign-in wall at launch asks for trust before giving any reason for it.
**Do:**
- Open on real content: browse, search, try, build a basket.
- Ask at the first action that truly needs identity, and say why there.
- Offer a guest path when the law and the task allow it (PAY-01).
- Keep everything done so far after sign-in.
**Avoid:** Walls on the first screen, a "skip" link nobody can find, losing the draft or basket at sign-up. When nothing exists without an account (banking), sign-in first is right, with a short explanation.
**Build:** Anonymous session id merged on sign-in; return to the exact pending action; `autocomplete` on every credential field; passkeys where available.
**Check:** Install fresh: how many useful things can someone do before the first form?
**Evidence:** practice · Apple's [Managing accounts](https://developer.apple.com/design/human-interface-guidelines/managing-accounts) guidance also advises delaying sign-in.
