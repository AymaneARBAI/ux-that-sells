# Checkout and payment

## PAY-01 — Let people buy as guests
**When:** Any checkout.
**Problem:** Asking for an account before payment interrupts someone who has already decided.
**Do:**
- Make guest checkout the most visible path; keep sign-in as a quiet link.
- Label the step by what comes next ("Continue"), not by the account ("Register"), and say that an account is optional.
- Offer account creation *after* the order, with the data already filled in (choose a password, done).
**Avoid:** Hiding the guest option below sign-in and register; losing the cart on login.
**Build:** Ask for the email first: it supports guest receipts, cart recovery with consent, and detecting an existing account without forcing it.
**Check:** From cart to payment, is there any screen that cannot be passed without a password?
**Evidence:** research · forced accounts appear among the abandonment reasons in [Baymard's cart abandonment research](https://baymard.com/blog/cart-abandonment-rate-statistics). Jared Spool reports 45% more completed purchases at one unnamed retailer after such a change ([The $300 Million Button](https://articles.centercentre.com/three_hund_million_button/)); author's own account.

## PAY-02 — Show the real total early
**When:** Cart and every checkout step.
**Problem:** Shipping or tax appearing at the last step feels like a trick, and hurts the brand beyond that order.
**Do:**
- Show product, shipping, taxes and total as soon as they can be known; estimate by country or postcode.
- Announce shipping cost or free-shipping threshold on the product page.
- Keep the total visible, and put the amount in the pay button ("Pay €48.00").
**Avoid:** "Calculated at next step" when you could estimate; fees added after the card is entered; pre-ticked extras.
**Build:** One price-breakdown component reused on every step from the same server calculation. Announce changes with `aria-live="polite"`.
**Check:** Does the amount on the first checkout screen equal the amount charged?
**Evidence:** research · extra costs are the top abandonment reason in Baymard's surveys ([40% of users](https://baymard.com/learn/reduce-cart-abandonment); the figure moves between 39% and 48% by year and wording). Airbnb made the total price, fees included before taxes, the default display for guests worldwide in April 2025 (Airbnb Newsroom), after offering it as an option from December 2022.

## PAY-03 — Tuck the promo code behind a link
**When:** Carts and checkouts that accept codes.
**Problem:** An empty code box right before paying tells everyone else that they are overpaying, and sends them off to search.
**Do:**
- Collapse it behind "Have a code?"; people holding a code will look for it.
- Apply eligible promotions automatically, or prefill from a campaign link.
- Show the applied code, the saving and a remove control.
**Avoid:** A prominent empty field beside the pay button; clearing the form when a code fails.
**Build:** `<details>` or a button with `aria-expanded`; errors state why (expired, minimum order, already used).
**Check:** Does a shopper without a code reach payment without being invited to look for one?
**Evidence:** research · [Baymard: promotional fields](https://baymard.com/guidelines/615-how-to-display-promotional-fields) and [NN/g: applying discounts](https://www.nngroup.com/articles/applying-discounts/).

## PAY-04 — Ask only for what the order needs
**When:** Any order, booking, quote or sign-up form.
**Problem:** Every irrelevant field ("Company") adds doubt: is it required, what do I write, why do they want it?
**Do:**
- Justify each field by what breaks without it; remove or defer the rest.
- Use a single full-name field, address lookup, billing same as delivery by default.
- Reveal rare fields on request ("Add a second address line").
- Autofill: correct `autocomplete`, `inputmode` and `type` on every field.
**Avoid:** Splitting phone or names into pieces; asking twice for the same thing; optional marketing questions inside the purchase.
**Build:** `autocomplete="name" / "email" / "tel" / "street-address" / "postal-code" / "cc-number"`; `inputmode="numeric"` for digits.
**Check:** For each field, name who uses the answer and when. Does browser autofill fill the whole form?
**Evidence:** research · [Baymard: form fields per checkout](https://baymard.com/blog/checkout-flow-average-form-fields) (2024 average 11.3; most sites need about 8). Expedia removed an optional "Company" field that some customers filled with their bank's name, then the bank's address, so card address checks failed; its analytics lead put the gain at about $12 million a year (Joe Megibow, 2010, [reported by FlowingData](https://flowingdata.com/2010/11/05/simple-analysis-makes-expedia-extra-12m)).

## PAY-05 — Give payment its own visibly protected space
**When:** Card or bank details on the page.
**Problem:** If card fields look like the address fields above them, people wonder whether this part is safe, even though encryption is the same.
**Do:**
- Enclose payment in its own panel: border, slight tint, a padlock and one short line.
- Keep security cues *inside* that panel, near the card number.
- Show accepted methods and wallets; keep the return policy and contact within reach.
**Avoid:** Padlocks everywhere, invented badges, seals you are not certified for. Perceived security must follow real security.
**Build:** A provider's hosted fields on HTTPS, inside `<fieldset><legend>Secure payment</legend>`.
**Check:** Squint: is the card section distinguishable? Is every security claim true and provable?
**Evidence:** research · [Baymard: perceived security of the payment form](https://baymard.com/blog/perceived-security-of-payment-form), [visually reinforce sensitive fields](https://baymard.com/blog/visually-reinforce-sensitive-fields). Their tests also show that home-made seals can raise *perceived* trust; do not use that.

## PAY-06 — Make the pay button impossible to misread or double-fire
**When:** Pay, order, book, send: any action with consequences.
**Problem:** With no response people press again, and may be charged twice.
**Do:**
- React visibly on press, then lock and show progress in the button itself.
- Keep the label meaningful ("Paying…"), and keep button size stable.
- End in place with an unmistakable success, then a summary: amount, what was bought, when and where it arrives or is collected, order number, and where the receipt was sent.
- On failure: unlock, keep all input, say what went wrong and whether money moved.
**Avoid:** Relying only on a disabled button; moving to an unrelated page as the only confirmation; telling people "do not refresh" as a fix.
**Build:** Client lock **plus** a server idempotency key per order attempt. `aria-busy="true"`, status in `role="status"`. After a timeout, query the payment state rather than resubmitting.
**Check:** Double-tap on a slow network, refresh midway, retry: exactly one charge each time?
**Evidence:** practice · the doubt right after a purchase is the post-decision dissonance described by Leon Festinger (*A Theory of Cognitive Dissonance*, 1957); a clear summary answers it. See FB-01 for the response-time thresholds and FB-15 for the success mark. Server side, Stripe does not execute twice a request resent with the same idempotency key ([Stripe API: idempotent requests](https://docs.stripe.com/api/idempotent_requests)).

## PAY-07 — Check and take the last place in one step
**When:** Limited stock, last seats, appointment slots, tickets.
**Problem:** Two people book the last place in the same second; both get a confirmation, and the business has to refund and apologise.
**Do:**
- Reserve and confirm in one operation that only succeeds if a place is left.
- Tell the second person at once that it is full, and offer what comes next: waiting list, next date.
- Hold a place briefly during payment, and show how long (FORM-06).
**Avoid:** Reading the stock, then writing it in a separate step; confirming before the reservation is stored; a generic error for "sold out".
**Build:** A conditional update (`UPDATE … SET left = left - 1 WHERE id = ? AND left > 0`) or a row lock; idempotency keys against double submits (PAY-06); test with concurrent requests.
**Check:** Fire two bookings for the last place at the same moment: exactly one succeeds, the other sees "full" with a next step.
**Evidence:** practice

## PAY-08 — Keep the cart, and remind once
**When:** Online shops where people add items, then leave before paying.
**Problem:** Most carts are left unfinished; if the cart is empty on return, or on another device, the sale starts again from zero.
**Do:**
- Keep the cart intact for days: on every device for signed-in customers, in the same browser for guests.
- Send at most one reminder, the next day, with photos of the items and a link that reopens the cart as it was, and only to people who agreed to emails.
- Say in the reminder if a price or the stock has changed.
- Make unsubscribing a single click.
**Avoid:** Fake urgency, countdowns, a series of reminders, a discount in every reminder (it teaches people to abandon on purpose), reminding someone who already bought.
**Build:** Cart stored on the server, and in `localStorage` for guests, merged at sign-in; signed restore links that expire; reminders cancelled on purchase; price and stock checked again on restore.
**Check:** Add items on a phone, sign in on a laptop the next day: is the cart there? Is exactly one reminder sent, and none after a purchase?
**Evidence:** research · Baymard Institute puts the average documented cart abandonment rate at 70.22% ([Baymard Institute](https://baymard.com/lists/cart-abandonment-rate), 2025). Related: Zeigarnik effect, an unfinished task stays on the mind.
