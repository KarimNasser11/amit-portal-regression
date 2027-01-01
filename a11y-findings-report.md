# CivicPortal accessibility findings report

Scope: the AMIT government-services portal demo (build 1.0.0) at `http://localhost:3100`, pages Home,
Services, Service detail, Book an appointment and Service centres. Automated checks: axe-core 4.10 through
`@axe-core/playwright`, tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, run in Chromium 1440x900. Every run
attaches the full violations JSON next to the test (`testInfo.attach`).

## Findings from automated scans

| ID | Page | axe rule | Impact | Elements | What a citizen experiences | Status |
|---|---|---|---|---|---|---|
| A11Y-01 | /book (appointment form) | `label` | critical | 1 | The "Confirm that the information is correct" checkbox has no `<label for>`, no `aria-label` and no text of its own, so a screen-reader user hears an unnamed checkbox and cannot tell what it confirms | Open - axe test marked `test.fail` with annotation A11Y-01 |
| A11Y-02 | / (home) | `link-name` | serious | 3 | The three icon-only "go" links in the popular-service tiles have no accessible name; a screen reader announces "link" three times with no destination | Open - `test.fail`, annotation A11Y-02 |
| A11Y-03 | /services | `color-contrast` | serious | 6 | Six pieces of text on the services list fall below the WCAG AA contrast ratio, so low-vision citizens cannot read the service descriptions reliably | Open - `test.fail`, annotation A11Y-03 |

The Service centres page and the service detail page produced no violations with these tags.

## Manual checks (what automation cannot prove)

- **Keyboard order**: tabbing from the top reaches "Skip to main content" first, then the brand, then the
  navigation links in visual order. On the booking form the tab order follows the visual order.
- **Skip link**: it becomes visible on focus and moves focus to `main`. Covered by an automated test.
- **Zoom to 200%**: at 1440px with 200% zoom the layout reflows to the mobile navigation at 720 CSS px, which
  is the documented breakpoint behaviour; nothing overlaps.
- **Focus visible**: every focused control shows the portal's focus ring, including the Menu button.
- **Error announcement**: the booking form's error summary is inside a container with `role="alert"`, so it is
  announced when it appears; asserted through the role in `tests/book.spec.ts`.
- **Reading order vs DOM order**: the popular-service tiles read in the same order visually and in the DOM.

## Limitations

- axe-core finds roughly a third of WCAG issues; contrast, names and structure are covered, but meaning,
  reading level, cognitive load and screen-reader phrasing are not.
- The scans ran in Chromium only. Firefox and WebKit were configured but could not launch on this machine
  (missing system libraries), so cross-engine a11y differences are not measured.
- The mobile viewports were scanned indirectly through the responsive tests, not with a separate axe run.
- `disableRules` is never used; a violation is either fixed in the product or recorded here and pinned with
  `test.fail`, so the suite stays green without hiding anything.
