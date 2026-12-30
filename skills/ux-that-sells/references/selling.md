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
- State the saving in plain words or in currency, label both prices, and give the offer's start and end dates.
**Avoid:** Illegible prices, fake "before" prices, striking through a price nobody paid. Treat this as something to test, not a law: on a price-led page, findability can matter more.
**Build:** `<s>` with a visually hidden "Previous price" and a "Sale price" label for screen readers. In the EU, an announced reduction must reference the lowest price of at least the previous 30 days (Price Indication Directive, art. 6a; check national rules).
**Check:** Is the reduction real and documented? Was the crossed-out price the lowest of the previous 30 days? Is the price to pay identifiable in one second at arm's length?
**Evidence:** research · Coulter & Coulter (2005), "Size Does Matter", *Journal of Consumer Psychology* 15(1) ([PDF](https://production.wordpress.uconn.edu/businessmarketing/wp-content/uploads/sites/724/2014/08/size-does-matter.pdf)). Lab experiments; the effect on a live store needs testing. In France, since 28 May 2022, the reference price of an announced reduction is the lowest price of the previous 30 days (Code de la consommation, art. L112-1-1, from the EU Omnibus Directive). Related: anchoring, which only works honestly when the anchor is true.

## SELL-04 — Make the page answer four questions, in order
**When:** Landing pages, home pages, service pages.
**Problem:** Each scroll is a silent question. If the next section answers a different one, people leave.
**Do:**
- **What is it?** Outcome in one headline, plus the real product visible.
- **How does it work?** Three or four short, numbered steps. For an unfamiliar service, they answer who does what, when, and when payment happens.
- **Can I trust it?** Verifiable proof: named reviews, real work, guarantees, address.
- **What now?** One action, worded as the result ("Plan my week"), repeated where the decision happens.
**Avoid:** A ready-made theme whose section order nobody chose; steps that leave the payment moment unclear; opening with company history; proof before people know what it is; several equal calls to action; a blank-looking section while reveals wait to play.
**Build:** One `<section>` per question with a heading that answers it. Content is in the HTML; reveal motion only decorates it.
**Check:** Read only the headings. Do they answer the four questions in sequence? Can someone act without scrolling back up? After reading the steps, can a newcomer say what happens first, next and last?
**Evidence:** practice · Related: processing fluency, what is easy to understand feels easier to do. See VIS-14 for the first screen.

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
- Give something useful first, freely and in full (a guide, a tool, a sample), before asking for an email; put the request after it, tied to that value.
- Wait for the moment when the permission helps, such as just after an order.
- Ask for a rating only after a task is complete and went well (order confirmed, delivery received), never over a field the person is typing in.
- Say the concrete benefit and limit ("One message when it ships, nothing else").
- Show your own small card first; open the system prompt only after a yes.
- Make "Not now" equally easy, and keep a setting to change it later.
- Keep another way to finish after a refusal (type the code, pick the city), with a link to the right settings screen.
**Avoid:** Prompts on load, sign-up walls before any content, gifts that only unlock after giving an email, stacked prompts, re-asking every visit, vague "Stay updated", blocking the task.
**Build:** Trigger `Notification.requestPermission()` only inside the click handler of your soft prompt. Store a dismissal date and do not ask again soon.
**Check:** At the time of asking, can the person name what they gain? Is the task still possible after a refusal? Has the visitor received something useful before the first request?
**Evidence:** research · Reciprocity: people who had received a small unrequested favor bought more raffle tickets from the giver ([Regan, 1971, *Journal of Experimental Social Psychology*](https://doi.org/10.1016/0022-1031%2871%2990025-4)). Peak-end rule: an experience is judged mostly by its most intense moment and its end ([Kahneman et al., 1993, *Psychological Science*](https://doi.org/10.1111/j.1467-9280.1993.tb00589.x)), so ask at the end of a good moment. Apple shows the system review prompt at most three times a year per app ([Apple, Ratings and reviews](https://developer.apple.com/app-store/ratings-and-reviews/)).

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
- Place the request right after a first success, and word the way out neutrally ("Later").
- Keep everything done so far after sign-in.
**Avoid:** Walls on the first screen, a "skip" link nobody can find, losing the draft or basket at sign-up. When nothing exists without an account (banking), sign-in first is right, with a short explanation.
**Build:** Anonymous session id merged on sign-in; return to the exact pending action; `autocomplete` on every credential field; passkeys where available.
**Check:** Install fresh: how many useful things can someone do before the first form?
**Evidence:** practice · Apple's [Managing accounts](https://developer.apple.com/design/human-interface-guidelines/managing-accounts) guidance also advises delaying sign-in. Duolingo credits moving its sign-up screen back a few steps with about 20% more daily users ([First Round Review](https://review.firstround.com/the-tenets-of-a-b-testing-from-duolingos-master-growth-hacker/)); one product, company account.

## SELL-10 — Let the cart open over the shelf, and stay
**When:** Add to cart where baskets often hold several items.
**Problem:** Sending people to another page after each addition costs them their place; a confirmation that fades leaves them unsure and they add twice.
**Do:**
- Confirm in a side panel or banner that stays until dismissed, with the page still behind it.
- Show photo, chosen variant, quantity and price, then two exits: keep shopping and check out.
- Update the cart badge, and make a second addition explicit ("Add another").
- Return focus and scroll to the exact starting point on close.
**Avoid:** Auto-closing panels, upsells that bury the confirmation, opening the panel again for every click of a quantity stepper. A single-item shop may go straight to checkout.
**Build:** `<dialog>` with `showModal()` if it blocks the page, otherwise a labelled region; Escape and Back close it; announce "Added" with `role="status"` only once the server agrees; reduced motion: fade.
**Check:** Add three different items: how many times did you have to find your place again?
**Evidence:** research · NN/g on [cart feedback](https://www.nngroup.com/articles/cart-feedback/) (2018) recommends persistent confirmation; it does not rank side panels above cart pages, so test yours.

## SELL-11 — Show the size next to something familiar
**When:** Furniture, decor, bags, tools, jewelry, packaged goods: anything whose size matters.
**Problem:** A cut-out on an empty background has no scale, so people guess from the photo.
**Do:**
- Include one photo with a hand, a person or a common object, at true proportions.
- Write the main dimension on or beside that photo, in local units.
- Keep it early in the gallery, and repeat dimensions as text.
**Avoid:** Composites with false proportions, props smaller than normal, dimensions only inside an image.
**Build:** Alt text that states the comparison and the measure; structured `height`, `width`, `depth`; for rooms, offer an in-context or AR view as an extra.
**Check:** Hide the text: can three people estimate the size within a reasonable margin?
**Evidence:** research · Baymard on [in-scale images](https://baymard.com/research-articles/in-scale-product-images): 42% of test users tried to judge size from the images.

## SELL-12 — Translate each specification into a moment
**When:** Technical products, services with options, plans.
**Problem:** Ratings, codes and units mean little until people relate them to their own day.
**Do:**
- Lead with the use, keep the figure beside it ("Survives rain · IPX4").
- On an offer page, open with what the purchase changes in the buyer's life, as two or three concrete moments, then list what is included.
- State the condition behind the figure (volume, temperature, load).
- Keep the full sheet one tap away for those who compare.
- Prefer words that can be felt ("soft against the skin in the morning") before words that measure ("350 g/m²"), and keep the measures below.
- Tell a short, true story about the object or its making when it has one.
- Show the person using it and what they become with it (the runner, the calm commute, the finished room), not only the object; let the text describe that life, then the specification.
**Avoid:** Replacing the figure with a vague promise, picturing an outcome the offer cannot deliver, uses the product is not rated for, unexplained acronyms.
**Build:** A short benefit list, then a `<table>` with row headers; same units across comparable products.
**Check:** Can a newcomer say what each line changes for them, and an expert still find the number?
**Evidence:** research · Possessions become part of how people see themselves ([Belk, 1988, *Journal of Consumer Research*](https://doi.org/10.1086/209154)); objects people imagine owning spontaneously activate the medial prefrontal cortex, linked to self-processing ([Kim & Johnson, 2013, *SCAN*](https://pmc.ncbi.nlm.nih.gov/articles/PMC4090970/)). Action words activate the matching motor areas when read (Hauk, Johnsrude & Pulvermüller, 2004, *Neuron*). Case: the Significant Objects project (Rob Walker & Joshua Glenn, 2009) resold thrift objects bought for $128.74 for $3,612.51 on eBay after adding a short invented story by a writer to each listing. None of these measures sales on a store; test the page.

## SELL-13 — Let reviews look as mixed as they are
**When:** Any page with ratings or testimonials.
**Problem:** A flawless score raises doubt, and removing criticism hides what the next customer needs to know.
**Do:**
- Show average, count, distribution and recent reviews together.
- Make critical reviews reachable, and answer them with a fix.
- Say how reviews are collected and whether purchases are verified.
**Avoid:** Writing, buying, filtering or hiding reviews; a score without a count; stars on new products with no reviews.
**Build:** Accessible rating text ("4.4 out of 5, 212 reviews"); filter by score; structured data only for reviews shown on the page.
**Check:** Can someone find the main complaint in two taps, and your answer to it?
**Evidence:** research · Spiegel Research Center, [How Online Reviews Influence Sales](https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales): purchase likelihood was highest around 4.2-4.5 stars, varying by product. An observation, not a target to engineer.

## SELL-14 — Make leaving as easy as joining
**When:** Subscriptions, trials, memberships, newsletters, accounts.
**Problem:** A loud way in and a hidden way out earns a month of revenue and costs trust, complaints and, in many places, fines.
**Do:**
- Give refusal a real button, the same size and shape as acceptance, with neutral words ("No thanks").
- Offer cancellation through the same channel as sign-up, in a comparable number of steps.
- Show the end date, what stays available until then, and any refund, then confirm by email.
- Limit retention to one optional offer that can be skipped in one press.
**Avoid:** Refusals worded as a loss, gray text links for "no", several "are you sure" screens, phone-only cancellation, pre-checked renewals.
**Build:** A cancel link in the account menu; `<button>` for both choices with equal contrast (4.5:1) and target size; focus order that does not favor one; idempotent cancel endpoint; a clear error path with a way to reach a person.
**Check:** Count the presses to join and to leave: are they about equal, including by keyboard?
**Evidence:** case-study · The FTC's [2025 settlement with Amazon](https://www.ftc.gov/news-events/news/press-releases/2025/09/ftc-secures-historic-25-billion-settlement-against-amazon) requires a conspicuous decline button and simple cancellation. Check local consumer law too.

## SELL-15 — Offer a short set of plans, and recommend one honestly
**When:** Pricing pages, packages, service levels.
**Problem:** People judge a price against its neighbors. Too many or near-identical plans turn a decision into homework.
**Do:**
- Show about three plans that differ in ways a customer can name.
- Make the one that suits most people the visual lead: position, contrast, and the only filled button.
- Keep the other plans plain, with the same information in the same order, so comparison stays fair.
- Tell who each plan is for, and list differences rather than everything.
- Use "most chosen" only when your own data says so; otherwise write "recommended for…".
**Avoid:** A plan that exists only to make another look better, invented popularity, hiding the cheapest plan, burying the billing period.
**Build:** A list of cards with a heading each; badge text inside the heading so it is announced; on mobile keep price order and let the lead stand out by style, not by shuffling the reading order.
**Check:** Cover the prices: can someone say which plan fits them, and why?
**Evidence:** research · Isolation effect: an item that differs from the rest of a series is noticed and remembered more ([von Restorff, 1933, *Psychologische Forschung*](https://doi.org/10.1007/BF02409636)). Asymmetric dominance: Huber, Payne & Puto (1982). Choice overload is not universal: a meta-analysis by Scheibehenne, Greifeneder & Todd (2010) found a mean effect near zero, with wide variation. Test the number of plans on your own page. Ariely's classroom example with three Economist subscriptions (web $59, print $125, print + web $125): 84% chose print + web; without the print-only option, 32% did and 68% chose web only ([decoy effect](https://en.wikipedia.org/wiki/Decoy_effect); Predictably Irrational, 2008). A demonstration on 100 students, not a field test; a third plan should still be useful to someone.

## SELL-16 — Let the button say the result, and answer the doubt below it
**When:** Main calls to action: book, request, start, buy.
**Problem:** "Submit" describes the form, not the gain, and leaves the last objection unanswered.
**Do:**
- Verb plus outcome, in the customer's words ("Book my table").
- One line underneath for the main worry: cost, commitment, cancellation.
- Add social proof only if it is real, recent and allowed.
- Give it the sole accent color on screen (VIS-01) and at least 44 px of height.
**Avoid:** Pressure countdowns, invented crowds, labels that change meaning between screens, a promise the next page does not keep.
**Build:** Native `<button>` or `<a>` according to what it does; `aria-describedby` linking the reassurance; visible focus; respect `prefers-reduced-motion` for hover effects.
**Check:** Read the button alone, out of context: is it clear what happens next?
**Evidence:** practice

## SELL-17 — Open with the visitor, not the company
**When:** Home pages, service pages, about sections, first lines of ads and emails.
**Problem:** A page whose sentences all start with "we" talks about the business while the visitor is looking for their own problem, and does not find it.
**Do:**
- Start with the visitor's situation or goal, in their words, in the first line.
- Say what changes for them, then how you do it.
- Place the company's story, years and credentials right after, as proof of that claim.
- Keep "we" for commitments: what you will do, and what happens next.
**Avoid:** A headline about the company's passion or history, addressing everyone at once, flattering copy with no concrete situation, promising outcomes you cannot guarantee.
**Build:** Read the page's first screen and count sentences whose subject is the company versus the visitor; rewrite until the visitor leads. One primary situation per page, others linked. Proof next to the claim it supports (LOOK-05 for figures, SELL-13 for reviews).
**Check:** Cover the logo: can a stranger tell within five seconds whether this page is for them, and what they would get?
**Evidence:** practice

## SELL-18 — Set the scene before the offer
**When:** Product pages, landing pages and categories where the first screen frames the choice.
**Problem:** What surrounds an offer (images, colors, first words) steers which qualities people weigh; left to chance, it can push them toward price when the product's strength is comfort, taste or quality.
**Do:**
- Decide which quality should guide the choice, and show it before the offer: comfort for a sofa, freshness for food, calm for a spa.
- Give that setting the hero image, the background and the first line; the product follows.
- For a genuine promotion, lead with the price instead.
- Keep the setting true to the product: it frames the facts, it never replaces them.
- Present the same facts with care: a sharp photo, the maker or origin, one sensory line. Presentation changes perceived value at the same price.
**Avoid:** Imagery that promises what the product does not deliver, backgrounds that hide the price or conditions, ambient effects that slow the page or never stop moving.
**Build:** Hero placed above the product block, compressed and sized (CONT-10, VIS-11); a text alternative that describes the scene; test hero variants against a real goal (add to cart, quote request), not clicks.
**Check:** Show the page for five seconds to someone new: which quality do they name first, and is it the one you chose?
**Evidence:** research · [Mandel & Johnson, *When Web Pages Influence Choice*](https://business.columbia.edu/sites/default/files-efs/pubfiles/1156/when_web_pages_influence_choice.pdf) (Journal of Consumer Research, 2002): a background of clouds on a furniture site made comfort weigh more in sofa choices, a background of coins made price weigh more. [North, Hargreaves & McKendrick](https://www.nature.com/articles/36484) (Nature, 1997): French wine outsold German wine in a supermarket while French music played, and the reverse with German music. Context sets value: in the Washington Post's *Pearls Before Breakfast* (Weingarten, 2007), a star violinist playing incognito in a metro station stopped 7 of 1,097 passers-by.

## SELL-19 — Keep discounts rare and the price explained
**When:** Product pages, catalogs and newsletters of brands that want to hold their price.
**Problem:** A permanent discount teaches customers to wait for the next one and lowers the value they see in the product.
**Do:**
- Keep the regular price stable and visible; reserve reductions for a few announced occasions.
- Explain the price with specific, checkable facts: the material, where and by whom it is made, how long it lasts.
- Show what is included rather than how much is taken off.
**Avoid:** Fake "was" prices, countdowns that reset, a discount badge on every product, vague claims ("premium quality") instead of facts.
**Build:** Price component with a single price by default and an optional, dated sale state; product facts in structured data (`Product`, `Offer`).
**Check:** How many days a year does the product sell at full price? Can a visitor name two facts that justify it?
**Evidence:** research · The same wine labeled at a higher price was rated more pleasant and raised medial orbitofrontal activity ([Plassmann, O'Doherty, Shiv & Rangel, 2008, *PNAS*](https://www.pnas.org/doi/10.1073/pnas.0706929105)). Over about eight years of panel data, promotions made consumers more price-sensitive in the long run (Mela, Gupta & Lehmann, 1997, *Journal of Marketing Research*).

## SELL-20 — Answer an inquiry while the visitor is still there
**When:** Booking, quote and contact requests, especially outside opening hours.
**Problem:** A question left for "within 3 working days" sends the visitor to the next result; the first business to answer usually gets the booking.
**Do:**
- Answer the common questions (availability, price, hours, location) instantly, from your real data.
- Offer the next concrete step in the same place: a free slot, a booking link.
- Let people book a real free slot themselves, at any hour, with an instant confirmation and a reminder the day before.
- Hand the request to a person with name, contact and context already filled in.
- Say plainly when a human will follow up, and that the instant answer is automated.
**Avoid:** "Call us to book" as the only way in, a contact form as the only door, auto-replies that say nothing, an assistant that invents availability or prices, hiding the phone number behind the bot.
**Build:** Read availability and prices from the same source as the booking system; log every handoff; keep the conversation keyboard and screen-reader accessible (`role="log"`, labelled input); store nothing the visitor did not type.
**Check:** At 2 a.m., can a visitor get a correct answer and a confirmed next step without waiting for you?
**Evidence:** research · [Harvard Business Review, "The Short Life of Online Sales Leads" (2011)](https://hbr.org/2011/03/the-short-life-of-online-sales-leads): in an audit of 2,241 U.S. companies, 37% answered a web lead within an hour and 23% never answered; firms that responded within an hour were far more likely to qualify the lead. Present bias explains why an answer now outweighs a promise for later.

## SELL-21 — Raise the value before you cut the price
**When:** Offers, service pages, ads and pricing that are not converting.
**Problem:** A discount makes the same offer cheaper, not better, and trains buyers to wait for the next one.
**Do:**
- Describe the outcome the buyer wants, in the words they use for it.
- Raise belief that they will get it: real reviews, examples, a guarantee you can honour.
- Shorten the wait for a first result, and say when it comes.
- Remove effort: what is prepared, included or done for them.
- Give each ad or section one of these four levers, and measure which one is weak.
**Avoid:** Inventing results, testimonials or guarantees; stacking vague bonuses; dropping the price before testing the four levers.
**Build:** One block per lever on the page; proof placed next to the claim it supports; the time to first result stated as a fact, not a promise.
**Check:** Without touching the price, can you point to what makes this offer more likely, faster and easier than last month?
**Evidence:** practice · the four levers (dream outcome, perceived likelihood, time delay, effort and sacrifice) come from Alex Hormozi's value equation in "$100M Offers" (2021), a practitioner framework rather than a study.

## SELL-22 — Let a recognizable name, not the padlock, carry trust
**When:** Any site that takes payments, logins or personal details, especially businesses with a shop or a local presence.
**Problem:** Visitors read the padlock as "this site is safe", but it only means the connection is encrypted: a copy of the site can show it too.
**Do:**
- Use one short domain everywhere: shop window, receipts, invoices, emails, social profiles.
- Show the business name, real address and phone on every page, including the payment step.
- Send emails from the site's own domain and link only to it.
- When payment moves to a provider, say so by name before the hand-off.
**Avoid:** "100% secure" badges, several look-alike domains, payment pages on an unrelated domain without explanation.
**Build:** Redirect secondary domains to one canonical host; SPF, DKIM and DMARC on the sending domain.
**Check:** After one visit, can a customer recall the address? Do every email and receipt show the same one?
**Evidence:** case-study · Google replaced the padlock with a neutral icon in Chrome 117 (2023), saying HTTPS no longer signals a trustworthy site ([Chromium blog, May 2023](https://blog.chromium.org/2023/05/an-update-on-lock-icon.html)). Familiar things are preferred: the mere-exposure effect (Zajonc, 1968).

## SELL-23 — Prove the work with real, dated projects
**When:** Craftspeople, builders, agencies, designers: any service sold on the quality of past work.
**Problem:** "Careful, made-to-measure work" is what every competitor writes, so it proves nothing and the visitor keeps comparing.
**Do:**
- Publish a projects page: each project with its own photos, town, date and the client's request in one line.
- Add a short quote from the client, with first name and permission, under the photos.
- Let people filter by type of job so they find one like theirs.
- End each project with the next step: ask for a similar job.
**Avoid:** Stock photos, undated galleries, adjectives instead of facts, quotes used without consent, a single flawless showcase project.
**Build:** One page per project (shareable and indexable) with `<figure>` and `<figcaption>`, dates in `<time>`, `alt` text describing the work; filters as links or buttons with `aria-pressed`; images sized with `srcset`.
**Check:** Can a visitor find a project like theirs in two taps, and say where and when it was done?
**Evidence:** research · Social proof: Cialdini, *Influence* (1984): people rely on what others like them have already chosen. See CONT-19 for before and after views.

## SELL-24 — Turn "sold out" into "tell me when it is back"
**When:** Out-of-stock products, sold-out dates, seasonal items, waiting lists.
**Problem:** A page that only says "sold out" is a dead end; the visitor leaves and buys elsewhere.
**Do:**
- Offer a small step: a "Notify me" button that asks for an email address and nothing else.
- Give the expected return date when known, or say honestly that it is not.
- Send one message when stock is back, with a direct link to buy, then nothing more.
- Suggest close alternatives that are in stock.
**Avoid:** Removing sold-out items from the site without explanation, requiring an account, adding the address to a newsletter without consent, invented scarcity.
**Build:** Keep the product page live with `OutOfStock` or `BackOrder` availability in structured data; a short form with a labelled email field and a `role="status"` confirmation; a one-time alert deleted once sent, with an unsubscribe link.
**Check:** On a sold-out product, can someone sign up in under ten seconds, and do they receive exactly one message when it returns?
**Evidence:** research · Foot-in-the-door: people who agreed to a small request were more likely to accept a larger one ([Freedman & Fraser, 1966, *Journal of Personality and Social Psychology*](https://doi.org/10.1037/h0023552)).

## SELL-25 — Show prices, or a range and what moves it
**When:** Services, quotes, made-to-order work: any offer currently priced "on request".
**Problem:** "Prices on request" makes people imagine the worst; many never ask and pick the competitor who shows a figure.
**Do:**
- Publish a simple grid: the service, the main variable (size, duration, area) and a "from" price.
- When the price really varies, give a range and say plainly what makes it go up or down.
- Say what is included and what is not.
- Place the booking or quote action right under the grid.
**Avoid:** "From" prices almost nobody gets, fees revealed at the end, ranges so wide they say nothing, prices only in a PDF or an image.
**Build:** A real `<table>` with header cells (or a stacked list on small screens), prices as text with the currency; `Offer` structured data only for fixed prices; a visible date of last update.
**Check:** Can a visitor estimate their own price within a reasonable range without contacting you?
**Evidence:** research · Ambiguity aversion: people prefer a known risk to an unknown one ([Ellsberg, 1961, *Quarterly Journal of Economics*](https://doi.org/10.2307/1884324)).

## SELL-26 — Test one product per row on mobile when the detail sells
**When:** Mobile catalogs of products chosen by look or texture: food, fashion, furniture, art, crafts.
**Problem:** Two products per row shrink each photo to a thumbnail; the detail that makes people buy (a texture, a cut, a finish) is invisible, so they scroll past.
**Do:**
- Test a single column: one large photo, name, price and add button per row.
- Keep two columns for products chosen by name, size or specification.
- Offer a density switch when both kinds of shoppers exist, and remember the choice.
- Keep one photo ratio across the grid so rows do not jump.
**Avoid:** Three products per row on phones; cropping the product to fit; changing the layout site-wide without a test.
**Build:** CSS grid with `grid-template-columns` driven by a density toggle (`<button aria-pressed>`); `aspect-ratio` on images; `srcset` sized for full width; `loading="lazy"` below the first rows.
**Check:** On a phone, can a shopper judge the key detail of a product without opening it?
**Evidence:** case-study · [Clean Commit](https://cleancommit.io/ab-tests/single-column-product-grid/) published a Shopify A/B test (2025) where a single-column grid raised revenue per visitor by about 63%; it is one store, with no sample size given, and another single-column test of theirs lowered conversion, so test on your own catalog. Baymard rates most mobile product lists mediocre or worse (2024).

## SELL-27 — Show what a real deadline will cost, not only what it gives
**When:** Reminders, carts, welcome offers and bookings with a genuine expiry date or a limited real stock.
**Problem:** "Save 10 €" reads as a bonus people can skip; the same offer framed as something they are about to lose weighs more, because losses loom larger than equal gains.
**Do:**
- Name what is at stake and when it ends: "Your 10 € voucher ends Sunday at 23:59".
- State the deadline once, in plain words, next to the action.
- Keep the offer usable after the reminder: one tap to apply it.
**Avoid:** Countdowns that reset, invented stock, deadlines that are extended every week, red alarms on every page; a fake loss destroys trust once noticed.
**Build:** Expiry stored server-side and shown from that date; `<time datetime>` for the deadline; no auto-refreshing timer for screen readers (announce once with `aria-live="polite"` if it changes).
**Check:** Is the deadline true for every customer, and does the offer really end when it says?
**Evidence:** research · Loss aversion: [Tversky & Kahneman, *Advances in Prospect Theory*](https://doi.org/10.1007/BF00122574) (Journal of Risk and Uncertainty, 1992) estimated a median loss-aversion coefficient of 2.25; later meta-analyses find smaller but still positive values, so treat "about twice" as an order of magnitude.

## SELL-28 — List the richest real option first when options sit side by side
**When:** Price lists, plans, menus, boxes or bundles shown in a row or a horizontal carousel.
**Problem:** People judge each price against the one they saw just before; starting from the cheapest makes every next step feel like an extra cost.
**Do:**
- Order side-by-side options from the most complete to the simplest.
- Make the first option genuinely better (more pieces, longer aging, more service), and say how.
- Keep prices and contents equally readable for every option.
**Avoid:** A fake premium option nobody can buy, hiding the cheapest option, mixing orders between pages.
**Build:** One ordered data list rendered in the same order on mobile and desktop; equal card sizes (VIS-19); prices as text, not images.
**Check:** Is the first option real, available, and worth its price on its own?
**Evidence:** research · [Suk, Lee & Lichtenstein, *The Influence of Price Presentation Order on Consumer Choice*](https://doi.org/10.1509/jmr.11.0309) (Journal of Marketing Research, 2012): options presented in descending price order led to more expensive choices than ascending order, when price signals quality. Vertical lists may behave differently, so test the layout you use.

## SELL-29 — Let people say no in plain words
**When:** Discount pop-ups, newsletter prompts, upsells, cookie and permission requests: any offer with a decline button.
**Problem:** Decline buttons written to shame ("No, I prefer paying full price") pressure people and make the brand feel manipulative, even when they lift sign-ups.
**Do:**
- Write the refusal as a neutral choice: "No thanks", "Not now".
- Give it the same size, contrast and reach as the accept button.
- Close the prompt at once and do not show it again in the same visit.
**Avoid:** Guilt, irony or insults in the decline text; a tiny gray "x"; re-opening the prompt on every page.
**Build:** Two real `<button>` elements of equal weight; `Esc` and the close button both dismiss; focus returns to where it was; store the refusal (cookie or account) for at least a few weeks.
**Check:** Read the decline text aloud to a customer: would they feel respected?
**Evidence:** research · [Mathur et al., *Dark Patterns at Scale*](https://arxiv.org/abs/1907.07032) (Princeton, CSCW 2019) found confirmshaming on 164 shopping sites, most often in pop-ups trading an email for a discount. Luguri & Strahilevitz (Journal of Legal Analysis, 2021) found it can raise acceptance in the short term: it is a dark pattern, not a proven loss of sales, so the case rests on trust and regulation.

## SELL-30 — Let people live with it before the decision is final
**When:** Clothing, furniture, equipment, software, subscriptions: anything people hesitate over because they cannot judge it from a page.
**Problem:** Before purchase, the shopper only sees the cost. People value a thing more once it is theirs, and a page alone cannot give that feeling.
**Do:**
- Offer a real trial or a home try-on, with the length stated next to the price ("Try it at home for 30 days").
- Say what a return involves in the same place: who pays, how long it takes, when the money comes back.
- For software, let people keep the work they made during the trial, whatever they decide.
- Remind them before the trial ends, with the date and a one-step way to stop.
**Avoid:** Trials that convert silently, return costs revealed after delivery, a return form harder to find than the order button.
**Build:** Trial length and return terms as text on the product page and in the confirmation email; a return started from the order page without calling; the end date as `<time datetime>`.
**Check:** Can a customer send it back, or cancel, in the same number of steps it took to order?
**Evidence:** research · [Kahneman, Knetsch & Thaler, *Experimental Tests of the Endowment Effect and the Coase Theorem*](https://doi.org/10.1086/261737) (Journal of Political Economy, 1990): people given a mug asked for about $7 to part with it, while those without one offered about $3. This is a lab result on ownership, not a measured effect of free trials: test it, and count returns.

## SELL-31 — Let customers finish the product themselves
**When:** Gifts, boxes, meals, furniture, prints, plans: products that can be composed or personalized.
**Problem:** A ready-made item is easy to compare on price alone. A thing the customer helped make is worth more to them.
**Do:**
- Give a small, real part to do: choose the three jars, write the card, place the photo.
- Start from a good default, so that nobody faces an empty builder.
- Show the result after each choice, with the price up to date.
- Keep it short enough to finish in one sitting, and save it if they leave.
**Avoid:** Long configurators, choices that change nothing, losing the creation at login or checkout.
**Build:** Real form controls (radio groups, text fields) next to the preview; announce price changes with `aria-live="polite"`; store the draft locally until the order.
**Check:** Do people who start the builder finish it? If many stop, remove a step.
**Evidence:** research · [Norton, Mochon & Ariely, *The IKEA effect: When labor leads to love*](https://doi.org/10.1016/j.jcps.2011.08.002) (Journal of Consumer Psychology, 2012): people bid 63% more for a plain storage box they had assembled than for the same box already built. The effect disappeared when they failed to finish.

## SELL-32 — Treat "free" as a strong signal, and keep it clean
**When:** Free delivery thresholds, samples, gifts with purchase, free tiers.
**Problem:** Free is not just a very low price: it can pull people away from the option that suits them better, and a hidden condition turns the pleasure into distrust.
**Do:**
- Make the free thing useful on its own, and say in the same line what it depends on.
- Next to a free option, state what the paid one adds, in one plain sentence.
- Prefer one clearly free element (delivery, a sample) to several tiny discounts.
**Avoid:** "Free" with a card required and no mention of it, a gift added to the cart that starts a paid plan, raising the price to fund the gift.
**Build:** The condition as text beside the word "free", not in a footnote or tooltip; show the 0 line in the order summary; announce a reached threshold with `role="status"`.
**Check:** Would the customer still call it free after reading the receipt?
**Evidence:** research · [Shampanier, Mazar & Ariely, *Zero as a Special Price*](https://doi.org/10.1287/mksc.1060.0254) (Marketing Science, 2007): with the price gap between two products kept constant, far more people chose the cheaper one once it cost nothing, and far fewer chose the better one.

## SELL-33 — Among near-identical options, give the middle to the best one
**When:** Short lists or rows of similar items: scents, colors, bundles, time slots.
**Problem:** When nothing separates the options, position helps decide, and the ends of the list are weak places for the item you would recommend.
**Do:**
- In a short set of similar items, place the one you honestly recommend in the center, and say why in a few words.
- Keep a meaningful order when there is one: price, size, date or alphabet comes first.
- Reorder from real results, not from what is overstocked.
**Avoid:** Breaking a sorted list to push an item, a "most popular" badge without the numbers behind it.
**Build:** Put the order in the data, so that DOM, keyboard and screen order match; do not reposition with CSS `order`. For descending price rows, see SELL-28.
**Check:** With labels hidden, is the order still explainable to a customer?
**Evidence:** research · [Rodway, Schepman & Lambert, *Preferring the One in the Middle*](https://doi.org/10.1002/acp.1812) (Applied Cognitive Psychology, 2012): people picking among five items, including identical pairs of socks hung vertically, favored the center. Placing a best offer there is an inference, so test it.

## SELL-34 — State the good share, and keep the full figure within reach
**When:** Composition, success rates, availability, satisfaction, anything expressed as a percentage.
**Problem:** The same fact reads better or worse depending on which side is named, so a clumsy label can make a good product look poor.
**Do:**
- Lead with the share the customer wants: "80% cotton", "9 orders in 10 arrive the next day".
- Give the other side too when it affects health, money or safety.
- Use the same framing for every product being compared.
**Avoid:** Positive wording that hides a risk or a fee, switching the framing between your product and a competitor's.
**Build:** Store the raw value once and generate both wordings from it; keep the complete composition as text on the product page.
**Check:** If the sentence were flipped, would the customer feel misled?
**Evidence:** research · [Levin & Gaeth, *How Consumers Are Affected by the Framing of Attribute Information*](https://doi.org/10.1086/209174) (Journal of Consumer Research, 1988): beef described by its lean share was rated better than the same beef described by its fat share. The gap shrank after tasting: wording does not rescue a weak product.

## SELL-35 — Before charging for bad behavior, ask if it will read as a price
**When:** Late returns, missed appointments, late pick-ups, last-minute changes.
**Problem:** A small fee can replace a sense of obligation with a tariff: people pay it and stop feeling late.
**Do:**
- Start with what prevents the problem: a dated reminder, one-tap rescheduling, a note about who is waiting.
- If a fee is needed, cover the real cost, and show it before booking.
- Watch the behavior itself after launch, not only the fees collected.
**Avoid:** A symbolic fee, a surprise charge after the fact, assuming that removing the fee restores the old habits.
**Build:** The rule and amount as text above the confirm button; reminder with reschedule and cancel links; a log of late cases before and after.
**Check:** Did lateness fall, or did it only become paid?
**Evidence:** research · [Gneezy & Rustichini, *A Fine Is a Price*](https://doi.org/10.1086/468061) (The Journal of Legal Studies, 2000): in daycare centers that introduced a fine for late pick-up, lateness increased, and it did not drop back when the fine was removed.
