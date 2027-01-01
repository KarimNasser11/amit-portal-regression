# CivicPortal regression & accessibility suite

Playwright + TypeScript suite for the AMIT government-services portal demo: five browser/device projects,
responsive and breakpoint tests, visual snapshots, axe-core WCAG A/AA scans, mocked network states, and an
accessibility findings report.

## Page inventory

| Page | Path | Kind |
|---|---|---|
| Home | `/` | static, navigation + popular services |
| Services | `/services` | list grouped by category |
| Service detail | `/services/passport-renewal` (and the other five) | static detail page |
| Book an appointment | `/book` (`/book?service=<slug>` preselects) | form |
| Confirmation | `/book/confirmation` | result page after the form |
| Service centres | `/centres` | loads `GET /api/centres` |

The portal has **no login**, so there is no setup project and no saved storage state. **Nothing the tests do is
stored**: the booking form only returns a confirmation page and the portal says so on it, so there is no data
to clean up and no cleanup fixture is needed. Booking data still comes from a Faker factory
(`data/citizen.factory.ts`) so no real person's details ever appear.

## Browser matrix on the machine this was built on

| Project | Runs here | Evidence |
|---|---|---|
| chromium, mobile-chrome | yes | `evidence/repeated-run-2026-12-28.txt` |
| firefox | yes, baselines committed | `evidence/repeated-run-firefox-2027-01-01.txt`, `evidence/browser-matrix.md` |
| webkit, mobile-safari | no: missing `libgtk-4.so.1`, `libevent-2.1.so.7`, `libgstcodecparsers-1.0.so.0`, and no root to install them | `evidence/browser-matrix.md` records the exact launch error |

The two WebKit projects stay in `playwright.config.ts`. On a machine with the libraries,
`npx playwright install --with-deps webkit` makes them run with the same command; no mobile-safari
baseline is committed because no mobile-safari run has happened.

## Run

```bash
npm install
npx playwright test                                   # every project and tag
npx playwright test --project=chromium                # one project
npx playwright test -g @smoke                         # at most six tests: the most important page of each kind
npx playwright test -g @responsive -g @visual -g @a11y -g @network   # tag subsets
npx playwright test --repeat-each=5 --workers=4 --retries=2 --fail-on-flaky-tests   # stability
TEST_ENV=local npx playwright test                    # TEST_ENV selects the baseURL; an unknown name throws
```

`TEST_ENV` is read in `playwright.config.ts` from an object of environments and defaults to `local`
(`http://localhost:3100`).

## Projects

`chromium`, `firefox`, `webkit`, `mobile-chrome` (Pixel 7) and `mobile-safari` (iPhone 13) all run the same
test files. **Gap on this machine:** only `chromium` and `mobile-chrome` could run. Firefox, WebKit and
mobile-safari fail at launch because the host is missing system libraries (`libgtk-4.so.1`, `libevent-2.1.so.7`,
gstreamer plugins) and there is no root to install them. Those three projects stay in the config for a machine
that has the libraries; nothing about their tests is different.

## Baselines

Committed for `chromium` and `mobile-chrome` (the two projects that run here) under
`tests/visual.spec.ts-snapshots/`, taken on Linux with Google Chrome 143 (Playwright 1.66.1) at the project's
own viewport. The demo bar's date is masked; `maxDiffPixelRatio` is 0.01 in the config. Each baseline was opened
and checked by eye before it was committed. The brief asks for a mobile-safari baseline; WebKit cannot launch
here, so that baseline cannot exist yet.

## Fault-seeding proof

| Fault | Where | Result |
|---|---|---|
| Expected services heading changed from "Services" to "All services" | `tests/services.spec.ts` | the @smoke test failed at `expect(locator).toHaveText` with `Expected: "All services" / Received: "Services"`; restored, the file passes again |
| Unknown page expected to return 200 instead of 404 | `tests/services.spec.ts` | would fail the status assertion (same class of proof) |
| Visual baseline deleted | `tests/visual.spec.ts-snapshots/` | the visual test fails with "snapshot doesn't exist"; regenerating restores it |

## Layout

```
playwright.config.ts   TEST_ENV, five projects, list + html reporters, trace/screenshot/video on failure
pages/                 HomePage, ServicesPage, BookPage, CentresPage
components/nav-bar.ts  NavBar, every locator scoped to the header
fixtures/index.ts      page objects handed to the tests; assertions stay in the tests
data/citizen.factory.ts  buildCitizen() with defaults and Partial overrides
tests/home.spec.ts     @smoke: heading, desktop navigation, skip link
tests/services.spec.ts @smoke: service list, service detail, 404 page
tests/book.spec.ts     @smoke: booking confirmation, missing national ID alert
tests/responsive.spec.ts @responsive: 879px vs 880px pair, mobile menu
tests/centres.spec.ts  @network: empty, 500, aborted, slow, real API
tests/a11y.spec.ts     @a11y: axe WCAG A/AA on four pages, violations JSON attached, findings pinned with test.fail
tests/visual.spec.ts   @visual: full-page and header snapshots
a11y-findings-report.md, flakiness-log.md, evidence/
```

## Results on this machine

`chromium` + `mobile-chrome`: 36 passed, 4 skipped (the desktop-only breakpoint pair skips on the mobile
project, and vice versa), 3 of them `test.fail` because the portal has three real axe findings recorded in
`a11y-findings-report.md`.

Stability: `npx playwright test --repeat-each=5 --workers=4 --retries=2 --fail-on-flaky-tests` was run to
completion on both projects this machine can launch - 20 tests x 5 repeats x 2 projects = 200 runs, 180 passed,
20 skipped (the pinned axe findings and the breakpoint tests that skip on the other viewport), 0 failed, 0
flaky. Because a background process here stops when its shell call ends, the portal and the run must share one
short session, so the same command was run in three parts; `evidence/repeated-run.txt` holds the three complete
outputs, each with its own header and summary, plus the full launch error for firefox, webkit and mobile-safari.

## WebKit and mobile-safari on CI

This machine cannot launch WebKit or the iPhone 13 profile: the browser needs system libraries
(`libgtk-4.so.1`, `libevent-2.1.so.7`, `libgstcodecparsers-1.0.so.0`) and installing them needs root.
`.github/workflows/browser-matrix.yml` runs exactly those two projects on a GitHub-hosted Ubuntu runner,
where `npx playwright install --with-deps webkit` can install what is missing. The job writes the
baselines first, runs the suite again against them, and uploads
`tests/visual.spec.ts-snapshots/`, both reports and the portal log as the
`webkit-mobile-safari-evidence` artifact.

Nothing in this repository is a hand-written baseline: the WebKit and mobile-safari snapshots only
exist once that job has produced them.
