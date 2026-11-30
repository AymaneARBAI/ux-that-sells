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
**Avoid:** Prompts on load, stacked prompts, re-asking every visit, vague "Stay updated", blocking the task.
**Build:** Trigger `Notification.requestPermission()` only inside the click handler of your soft prompt. Store a dismissal date and do not ask again soon.
**Check:** At the time of asking, can the person name what they gain? Is the task still possible after a refusal?
**Evidence:** practice
