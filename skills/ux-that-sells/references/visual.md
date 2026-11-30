# Visual emphasis

## VIS-01 — One accent color, one job
**When:** Any screen with an intended action.
**Problem:** With color on links, icons, charts and badges, nothing stands out and the eye wanders.
**Do:**
- Reserve the accent for the action you want pressed; make the rest neutral.
- One filled primary per view; secondary actions are outlined or plain.
- Use semantic colors (error, success) only for their meaning, with text or an icon.
**Avoid:** Accent as decoration; two filled buttons side by side; brand color on every heading.
**Build:** Separate tokens: `--accent-action`, `--text`, `--muted`, `--danger`. Check contrast (4.5:1 text, 3:1 controls).
**Check:** Blur the screen: is there one spot of color, and is it the right one?
**Evidence:** practice

## VIS-02 — Three numbers beat a wall of them
**When:** Annual reviews, results, about pages, dashboards' first view, pitch pages.
**Problem:** A dozen figures at once are skipped, and none is remembered.
**Do:**
- Choose one headline number and reveal it alone; then at most two more.
- Give each a plain label in human terms ("customers who stayed").
- End with a short recap and one message.
**Avoid:** Unsourced or rounded-up figures; charts for decoration; count-up animations that delay reading.
**Build:** The real value in the HTML; count-up under about 1 s with `font-variant-numeric: tabular-nums`; reduced motion shows it directly. Details go behind a link.
**Check:** One minute later, can someone quote a number and what it meant?
**Evidence:** practice

## VIS-03 — Make joined shapes share their curve
**When:** Tabs attached to a panel, nested cards, notches, connected menus.
**Problem:** A tab with ordinary corners looks stuck on rather than part of the surface.
**Do:**
- Round the outer top corners and add an inverted curve at the foot, where tab meets panel.
- Nested radii: inner = outer - padding.
- Give all connected corners one shared radius token, and animate them together.
**Avoid:** Mixed radii on one object; a 1 px seam between tab and panel.
**Build:** Foot curves with pseudo-elements and `radial-gradient(circle at 0 0, transparent var(--r), var(--panel) 0)`, or an SVG path; `corner-shape` where supported.
**Check:** Zoom to 400%: is the outline one continuous line at every state?
**Evidence:** practice
