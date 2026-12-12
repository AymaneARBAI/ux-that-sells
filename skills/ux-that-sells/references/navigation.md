# Navigation

## NAV-01 — Back means back
**When:** Lists leading to details, filters, multi-step flows, sheets.
**Problem:** Going back resets scroll and filters, so people start over and stop comparing.
**Do:**
- Restore scroll, filters, sort, loaded pages and the selected item.
- One press = one step; close the top layer (sheet, modal) first.
- Reverse the entry transition, and briefly mark the item they came from.
- On the first screen of an app, ask before Back closes it when something is in progress (a cart, a draft), and say that it will be kept.
- When the app is reopened later, return to the screen and state where the person left.
**Avoid:** Back leading home, Back that quits the whole app from a deep screen, duplicate history entries, filters kept only in memory.
**Build:** State in the URL query; `history.scrollRestoration`; cache list data and page cursors; push a history entry for full-screen overlays. Check bfcache eligibility.
**Check:** Filter, scroll to item 40, open, go back: same filters, same item at the same height? From a detail screen, does the back gesture land one screen up, never outside the app?
**Evidence:** standard · Android's predictive back previews the destination while the gesture is still in progress, so people see where Back leads before letting go ([Android Developers, predictive back](https://developer.android.com/guide/navigation/predictive-back-gesture)); apps that intercept Back must keep that one-step behavior.

## NAV-02 — Keep the tab bar still
**When:** Mobile apps and app-like sites with 3-5 sections.
**Problem:** If tabs move or reorder between screens, learned thumb movements miss.
**Do:**
- Same items, order and place on every main screen.
- Mark the current tab by shape and label, not color alone.
- Tapping the current tab scrolls to top, then returns to that section's root; each tab keeps its own history.
**Avoid:** Reordering by usage, hiding labels, mixing actions and destinations without distinction.
**Build:** Persistent layout shell; `aria-current="page"`; safe-area insets.
**Check:** Close your eyes halfway and switch tabs across five screens: any miss?
**Evidence:** practice

## NAV-03 — Forgive the diagonal toward a submenu
**When:** Hover-opened submenus, mega menus, nested context menus.
**Problem:** The straight path to a submenu crosses the sibling below, and the menu switches.
**Do:**
- Treat the triangle between the pointer and the submenu's near edge as safe while the pointer moves toward it.
- Outside it, or on stopping, react at once.
- Offer full keyboard and touch access.
**Avoid:** One long delay applied to all items: it makes the whole menu sluggish.
**Build:** Point-in-triangle test on `pointermove` using the previous pointer position and the panel's two near corners, with a short (about 100-300 ms) fallback timer. Many menu libraries include a "safe polygon".
**Check:** Move fast and diagonally to the last submenu item ten times: does it switch by mistake?
**Evidence:** practice · a long-used pattern in large store menus.

## NAV-04 — Open menus on click, close them on purpose
**When:** Site navigation, account menus, filter popovers.
**Problem:** A menu that closes at a small slip makes people try repeatedly, and hides the pages behind it.
**Do:**
- Open on click or tap; hover may assist but is never required.
- Leave no dead gap between trigger and panel.
- Close by outside click, Esc, choosing an item, or the trigger again.
**Avoid:** Closing on `mouseleave`; opening on accidental hover near the top of the page.
**Build:** `<button aria-expanded aria-controls>`; the Popover API gives light dismiss; return focus on Esc. Links stay links, with no `role="menu"` for site navigation.
**Check:** Reach every item with a trackpad, finger and keyboard without it closing unasked.
**Evidence:** practice

## NAV-05 — Hide the header while reading, return it on scroll up
**When:** Mobile stores and articles with a fixed header.
**Problem:** A permanent bar covers content exactly when people look; removing it entirely costs access to search and cart.
**Do:**
- Hide on downward scroll past a small threshold; return on upward scroll.
- Slide quickly (about 200-300 ms, well under half a second).
- Keep visible at the top, on focus, and while a menu is open.
**Avoid:** Flicker on tiny scrolls, hiding the cart during checkout, layout shift.
**Build:** Compare scroll deltas with about 8 px tolerance; animate `transform: translateY(-100%)`; `scroll-padding-top` for anchors.
**Check:** Is more content visible while reading, and is the menu one small upward scroll away?
**Evidence:** case-study · [Mida: Joseph Joseph header test](https://www.mida.so/case-studies-joseph-joseph-scroll-up-header) (19 days; vendor-reported +15.6% revenue per user for hide-and-return; a fully scrolled-away header did worse than fixed). Not replicated: test on your own audience.

## NAV-06 — Let panels come from an edge and leave the same way
**When:** Filters, carts, menus, detail sheets.
**Problem:** A panel popping up mid-screen has no origin, so people don't know how to dismiss or recall it.
**Do:**
- Enter from the edge closest to its trigger and exit by that same edge.
- Keep the page visible beneath, dimmed.
- After closing, show the result (active-filter count) on the trigger.
**Avoid:** Different in and out directions; nested drawers; losing choices on close.
**Build:** `<dialog>` with focus trap and scroll lock; about 250-300 ms in, slightly faster out; swipe and Esc to close. RTL: use logical directions.
**Check:** After one use, can someone predict where the panel lives?
**Evidence:** practice

## NAV-07 — Keep a toggle under the pointer
**When:** Sidebar collapse, expand/collapse, show more/less, play/pause.
**Problem:** The button moves after being pressed, so reversing means hunting for it.
**Do:**
- Anchor the toggle so that the second press needs zero travel.
- Let content move around it; change only its icon and state.
**Avoid:** Placing the toggle at the moving edge; replacing it with another control at the same spot (accidental presses).
**Build:** Put the toggle in the fixed bar rather than inside the collapsing panel; `aria-expanded`; preserve focus.
**Check:** Press ten times without moving the pointer: does it toggle ten times?
**Evidence:** practice

## NAV-08 — Tabs that overflow must say so
**When:** Document tabs, category pills, horizontal filters.
**Problem:** Hidden tabs are forgotten, and a new tab can open outside the visible area.
**Do:**
- Add scroll arrows or a fade only on sides with more content.
- Scroll the active or newly created tab into view.
- In chip or card rows, size items so that one is visibly cut at the edge at every width: a neat ending looks like the end.
- Keep "New tab" reachable at a stable position.
**Avoid:** Shrinking tabs until titles are unreadable; hiding the close control of the active tab.
**Build:** `overflow-x:auto; scroll-snap-type`; `scrollIntoView({inline:"nearest"})`; observe the ends with IntersectionObserver.
**Check:** Create fifteen tabs: are the active one and the new-tab control always visible?
**Evidence:** practice

## NAV-09 — Never trap a thumb in a map
**When:** Embedded maps, canvases, 3D viewers, carousels and scrollable boxes (reviews, menus, code, tables) inside a scrolling page.
**Problem:** Scrolling the page moves the map, or an inner element captures the thumb and the page is stuck.
**Do:**
- One finger scrolls the page; two fingers move the map (desktop: modifier + wheel to zoom).
- Explain once, at the moment someone tries with one finger.
- Leave side margins and offer an "Open full map" button.
- Scrollable boxes: scroll the box only when the gesture starts inside it; at its end, hand the gesture back to the page; fade the cut edge so people see there is more inside.
**Avoid:** Full-height embeds; permanent instructions; zoom on plain wheel; `overscroll-behavior: contain` on boxes that sit in the page flow.
**Build:** Most map SDKs have cooperative gesture handling; otherwise `touch-action: pan-y` on the wrapper. Provide the address as text and buttons for zoom.
**Check:** Scroll from top to bottom with the thumb starting on the map, then on the scrollable box: does the page always reach its end? Repeat with the keyboard (Tab into the box, arrows, then Tab out).
**Evidence:** case-study · in November 2016 [Google Maps made one-finger scrolling move the page](https://maps-apis.googleblog.com/2016/11/smart-scrolling-comes-to-mobile-web-maps.html) on embedded mobile maps, with two fingers to pan the map.

## NAV-10 — Sheets for choices, pages for work
**When:** Mobile panels, modals, editors, filters.
**Problem:** Typing in a sheet is fragile: one swipe or outside tap can erase it.
**Do:**
- Sheet: short pick that benefits from seeing the list behind (sort, share, confirm).
- Full page: writing, several fields, anything interrupted often.
- Save drafts automatically; if unsaved content would be lost, ask before closing.
**Avoid:** Long forms in a sheet, nested sheets, swipe-to-dismiss on dirty content, a keyboard that covers the only button.
**Build:** Dirty state disables light dismiss; draft in local storage with an expiry and a visible "Draft kept"; sheet as `<dialog>` with focus return; page with a real URL.
**Check:** Write ten words, swipe down, reopen: are they still there?
**Evidence:** practice

## NAV-11 — Pages to find again, scroll to wander
**When:** Catalogs, search results, mail, galleries, feeds.
**Problem:** In an endless list there is no landmark to return to, and select all has no clear scope.
**Do:**
- Use pages or "Load more" when people compare, return or act in bulk.
- Show total, position and current page; give each page its URL.
- With "Load more", show how many are visible out of the total, and keep the footer reachable.
- Bulk actions state their exact scope and count.
- Keep endless scroll for feeds where nobody looks for an earlier item.
**Avoid:** Endless scroll that blocks the footer, losing position on Back, selecting only loaded rows without saying so.
**Build:** `?page=3` in the URL, real links, `aria-current="page"`; restore position (NAV-01); for load more, append and move focus to the first new item.
**Check:** Spot an item, browse on, then find it again: how long does it take?
**Evidence:** practice · consistent with NN/g on [infinite scrolling](https://www.nngroup.com/articles/infinite-scrolling-tips/).

## NAV-12 — Group settings and show their value
**When:** Settings, account and admin lists.
**Problem:** One long list must be reread each time, and the current choice is hidden behind each row.
**Do:**
- Group by the question people have, with short headings.
- Show the present value in the row.
- Mark rows that open another screen; leave plain actions unmarked.
- Put irreversible actions last, apart, with a confirmation (FB-04).
**Avoid:** Alphabetical order for unrelated items, one group per row, red for harmless actions, danger beside a frequent row.
**Build:** Headings with lists; row as a single link or button whose name includes the value; search above about fifteen rows.
**Check:** Can someone tell the current value of three settings without opening any?
**Evidence:** practice

## NAV-13 — Put the frequent action where the thumb rests
**When:** Mobile screens with one repeated action.
**Problem:** A top-corner button forces a grip change on every use.
**Do:**
- Place the main repeated action low, centered or full width, for either hand.
- Leave rare actions at the top.
- Respect the safe area and keep the last row scrollable above the button.
**Avoid:** Destructive actions in the easiest zone, covering content, a bottom button that hides behind the keyboard.
**Build:** `position: sticky; bottom: env(safe-area-inset-bottom)`, matching padding on the list, targets of at least 44 px, DOM order still logical for keyboards.
**Check:** Use the screen with one thumb, left then right: is the main task possible without shifting grip?
**Evidence:** research · Hoober (2013), [observational study](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php): many, not all, use one hand and grips change constantly; phones have grown since.

## NAV-14 — A notification opens what it announced
**When:** Push, email, SMS and in-app alerts.
**Problem:** Landing on the home screen turns an answer into a search.
**Do:**
- Open the exact item, in the state the message describes.
- Highlight what changed once, briefly.
- Let Back return to what was open before.
- If the item is gone or needs sign-in, say so, then continue to it.
**Avoid:** Generic home links, alerts for things that cannot be opened, highlight by color alone, trapping Back.
**Build:** Universal or app links with a fallback URL; build a sensible back stack; keep the destination through sign-in; move focus to the item heading.
**Check:** Tap every alert type cold, warm and signed out: does each reach its subject in one step?
**Evidence:** practice

## NAV-15 — Keep daily destinations in sight
**When:** Apps and mobile sites whose main sections sit behind a menu icon.
**Problem:** Sections out of sight are used less, and people forget they exist.
**Do:**
- Put the three to five most used destinations in a visible bar, each with a word.
- Leave settings, help and legal pages in the menu, and label it "Menu".
- Choose by observed tasks, not by team structure.
**Avoid:** Icons without labels, more than five tabs, the same item in both places under different names, a hidden main menu on wide screens.
**Build:** `<nav aria-label>` with real links; safe-area padding; keep it stable (NAV-02); check that the bar never covers the last row or the keyboard.
**Check:** Ask five people to reach the top task: does anyone open the menu first?
**Evidence:** research · NN/g, [Hamburger menus](https://www.nngroup.com/articles/hamburger-menus/) (2016, 179 participants, 6 sites): on mobile, hidden navigation was used in 57% of cases, navigation mixing visible and hidden links in 86%.

## NAV-16 — One obvious way to search
**When:** Catalogs, listings, property, travel and job sites.
**Problem:** Several entry points to the same results look like different tools, so visitors stop to compare them.
**Do:**
- Keep a single search field, large and near the top.
- On mobile, show the field itself, not only a magnifier icon, when people arrive knowing what they want; fix zero-result searches first (NAV-20), or the visible field exposes them.
- Follow it with the two filters that decide most choices, then show results at once.
- Put the remaining filters behind one labeled control, with the number active.
- Keep the query, filters and scroll position when people come back (NAV-01).
**Avoid:** A floating search button duplicating the bar, results hidden until every filter is set, a dead end on zero results.
**Build:** `<search>` with a labeled `type="search"` input; filters in the URL; announce the result count with `role="status"`; debounce live results; for zero results, offer to loosen the last filter.
**Check:** Ask someone to find an item: do they hesitate about where to start?
**Evidence:** case-study · [Blend Commerce](https://blendcommerce.com/blogs/shopify/exposed-mobile-search-shopify-ab-tests-2026) published Shopify A/B tests (2026) replacing a mobile search icon with a visible field: one store gained about 20% in conversion, another lost about 12% where a fifth of searches returned nothing.

## NAV-17 — A badge must match what is behind it
**When:** Unread counts and dots on tabs, icons, menus and app icons.
**Problem:** A badge that stays lit after a visit, or counts things that are not there, sends people in to check for nothing, and they stop trusting every badge after it.
**Do:**
- Count exactly the items a person will see marked as new behind that entry.
- Clear or lower the badge when the items are seen, on every device signed in.
- Let it shrink or fade briefly instead of vanishing, so the change is noticed.
- Cap large numbers ("99+") and use a plain dot when the count does not matter.
**Avoid:** Badges for promotions, a count kept in a separate store from the list, clearing on open what was never shown (items below the fold of a long list), red for anything that is not waiting.
**Build:** Derive the count from the same query as the list, never from a second counter. Mark as seen when rows enter the viewport or the list opens, then sync. Exit in about 200 ms, instant under reduced motion. Accessible name on the control ("Messages, 3 unread"), not a number read alone; no badge text when zero.
**Check:** Open the entry: does the number equal the rows marked new? Go back: is the badge gone, here and on a second device?
**Evidence:** practice

## NAV-18 — Name each language in its own language
**When:** Language and region switchers.
**Problem:** A list of languages written in the current language is unreadable to exactly the people who need it: those who landed on the wrong one.
**Do:**
- Write every option in its own language and script ("Deutsch", "Français", "日本語").
- Mark the current one, and keep the switcher in the same visible place on every page.
- Keep the person on the same page after switching, and remember the choice.
- Suggest a language from the browser setting, but never lock someone into it.
**Avoid:** Flags alone (a flag is a country, not a language), names translated into the current language, a switcher only in the footer or behind settings, redirecting by location with no way back.
**Build:** Links or a menu with `lang` and `hreflang` on each option so screen readers pronounce them correctly; `aria-current="true"` on the active one; a globe icon plus the language name or code as the trigger label. Store the choice, and send `Content-Language` and `<html lang>` accordingly.
**Check:** Switch the site to a language you cannot read: can you find your way back in one glance, from any page?
**Evidence:** practice

## NAV-19 — Make the "page not found" a way back
**When:** 404 pages, removed products, expired links, mistyped addresses.
**Problem:** A bare "404 Not Found" is a dead end; the visitor closes the tab instead of looking elsewhere.
**Do:**
- Admit the page is missing in one plain sentence, in the brand's voice.
- Offer a way back: home, a search field, and the most requested pages.
- For a removed product, show the closest replacement.
- Before a redesign goes live, list every old address and map each one to its new page.
**Avoid:** Redirecting every old address to the home page; chains of redirects; jargon ("404", "server"), jokes that blame the visitor, redirecting silently to the home page, an error page without the site header.
**Build:** Return a real 404 status; keep the normal header and search; log broken links and redirect the known ones with 301. For a redesign, export old URLs from the sitemap, analytics and inbound links, redirect them one to one on the server, and keep the redirects in place for at least a year.
**Check:** From the error page, can someone reach what they came for in one action? After a redesign, open ten old links from search results and shared messages: does each land on its new page?
**Evidence:** standard · Google Search Central recommends permanent server-side redirects (301) when a page moves ([Google Search Central](https://developers.google.com/search/docs/crawling-indexing/301-redirects)).

## NAV-20 — Suggest after two letters, and forgive typos
**When:** Site search in shops, catalogs, menus and directories.
**Problem:** Exact-match search answers "no results" to a misspelling or a plural, and the visitor leaves.
**Do:**
- Suggest after two or three characters: products with photo and price first, then categories.
- Match typos, plurals, accents and synonyms, and say what was searched ("Results for …").
- Let arrow keys move through suggestions; Enter opens the highlighted one or the full results.
- Never end on an empty page: show the closest matches or popular items.
**Avoid:** Suggestions that reorder while someone moves through them, ads disguised as suggestions, focus stolen from the field.
**Build:** Debounce about 100-200 ms; WAI-ARIA combobox pattern (`role="combobox"`, `aria-activedescendant`); fuzzy matching on the server.
**Check:** Type a common product with one wrong letter: does the right item appear before typing ends?
**Evidence:** case-study · Google says autocomplete cuts typing by about 25% on average ([Google, 2018](https://blog.google/products/search/how-google-autocomplete-works-search/)).

## NAV-21 — Show where people are in a gallery, and where it ends
**When:** Photo galleries, product images, carousels, onboarding slides, stories.
**Problem:** People swipe without knowing how many items remain, tire, and leave before the best ones.
**Do:**
- Show position under the item: dots up to about seven, "3 / 12" beyond; the current one is clearly larger or filled.
- Let the next item peek from the edge so swiping is obvious.
- At the last item, stop with a short elastic bounce instead of looping silently.
- Put the strongest item early, and never hide essentials at the end.
**Avoid:** No indicator; dots too small to see; infinite loops in a gallery that has an end; autoplay that moves while someone is looking.
**Build:** Scroll snap (`scroll-snap-type: x mandatory`) or a carousel library with real overscroll; indicator as `aria-label="Photo 3 of 12"` on the region, buttons for previous and next, arrow keys; no bounce or slide under `prefers-reduced-motion`.
**Check:** Hand the page to someone and ask how many photos there are without letting them swipe to the end.
**Evidence:** practice · since February 2017 Instagram shows dots (company announcement, 22 February 2017) under multi-photo posts so viewers know they can swipe for more. Related: goal-gradient effect, people push harder as the end gets closer.

## NAV-22 — Land every outside link on the promise it made
**When:** QR codes on windows, packaging and flyers; links in social profiles, ads, emails and print.
**Problem:** A code or link that opens the home page breaks the promise printed beside it; the visitor has to search, and on a phone most give up.
**Do:**
- Point each code or link at the exact page its label announces, already set to the right option (an "order for tomorrow" code opens ordering for tomorrow).
- Write that promise next to the code in a few words, so people know why to scan.
- Repeat the essentials on the landing page: hours, address and the next step.
- For a social profile, link to a page listing the items from recent posts, in the same order, each with its price and a buy button.
- Keep printed codes alive: point them at a redirect you control, so the destination can change without reprinting.
**Avoid:** Codes and links to the home page; landing pages that need zoom or an app install; chains of tracking redirects; codes printed too small or on glossy glare; destinations that expire.
**Build:** Short URLs on your own domain redirecting to the target, with campaign parameters; a mobile-first landing page with the action in the first screen; QR codes with a quiet zone and strong contrast, tested at real size and distance; app links that fall back to the web page (see NAV-14).
**Check:** Scan or tap each code and link on a phone with weak signal: does it open the promised page, action visible, in one step?
**Evidence:** practice · The QR code was created by Denso Wave in 1994 and can hold any URL, not only a home page. Instagram has allowed up to five links in a profile bio since April 2023. Related: message match, the landing page repeats the words and image that earned the click.

## NAV-23 — Make the phone number a button
**When:** Locksmiths, plumbers, taxis, clinics, restaurants: any business people call, often in a hurry.
**Problem:** A number shown in an image or tiny text cannot be tapped or copied; people retype it, get a digit wrong and reach someone else.
**Do:**
- On phones, put a large "Call" button at the top of every page that opens the dialer directly.
- Also write the number as plain, selectable text, with the hours it is answered next to it.
- When calling is the main action, keep the button reachable while the page scrolls.
- On desktop, show the number as text and offer another route: a callback request or online booking.
**Avoid:** Numbers inside images, a call button that opens a form, the number hidden behind a chatbot, formats the dialer cannot read.
**Build:** `<a href="tel:+…">` in international format, visible text in the local grouping; an accessible name that includes the number; a target of at least 44 px; `telephone` in `LocalBusiness` structured data; count taps as a conversion.
**Check:** On a phone, from any page, can you start the call with one tap, and does the dialed number match the written one?
**Evidence:** practice · Related: principle of least effort, under stress people take the first path that works. See NAV-13.

## NAV-24 — Give long pages a way back up
**When:** Long menus, catalogs, FAQs, articles and one-page sites on phones.
**Problem:** At the bottom of a long page, returning to the top or another section takes many thumb swipes, and people lose their place.
**Do:**
- After about two screens of scrolling, show a small "Back to top" button near the thumb; hide it again near the top.
- Keep section shortcuts visible at the top (a sticky row of section links), so any section is one tap away.
- Highlight the current section in that row as the page scrolls.
**Avoid:** A back-to-top button covering content or the main action, showing it on short pages, instant jumps that leave people unsure where they are, section links landing under a sticky header.
**Build:** Links to section `id`s; `scroll-padding-top` equal to the sticky header height; smooth scrolling only when reduced motion is not requested; move focus to the target heading; a real link with a text label; IntersectionObserver to set `aria-current` on the current section link.
**Check:** From the last section, can you reach any other section in one or two taps, and does keyboard focus follow?
**Evidence:** practice · Related: user control and freedom, people want to move around and change their path at will. See NAV-05 and NAV-08.
