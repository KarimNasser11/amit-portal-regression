# Flakiness log

| Date | Observation | Cause | Action |
|---|---|---|---|
| 2026-12-24 | `getByLabel(/confirm that the information is correct/i)` timed out for 30s | the confirm checkbox has no label at all (finding A11Y-01) | the booking test addresses the single checkbox by role, with a comment pointing at A11Y-01 |
| 2026-12-24 | the booking submit button was not found by name /book|confirm|submit/ | the button's text is "Send request" | the page object now uses that exact name |
| 2026-12-24 | `getByRole('list')` matched two lists on /centres | the navigation `<ul>` is also a list | the centres page object scopes to the named list "Service centres" |
| 2026-12-24 | the confirmation page had no email text | the portal shows a reference and the service name, not the applicant's email | the test asserts the reference and the service line instead |
| 2026-12-24 | mobile-chrome could not launch chromium | the project used the bundled headless shell, which is not installed here | the project uses `channel: 'chrome'` like the desktop project |
| 2026-12-24 | firefox, webkit and mobile-safari could not launch | the host is missing system libraries (`libgtk-4.so.1`, `libevent-2.1.so.7`, gstreamer plugins) and there is no root to install them | reported as a gap in the README; those projects stay configured for a machine that has the libraries |

No retries locally (`retries: 0`); CI gets 2 retries and keeps trace, screenshot and video on failure.

## 2027-01-01 - repeated run on Firefox, one complete output

Command, run in one piece against the local portal:

```bash
npx playwright test --project=firefox --repeat-each=3 --workers=2 --retries=2 --fail-on-flaky-tests
```

Result: **60 runs, 57 passed, 3 skipped, 0 failed, 0 flaky, 1.7 minutes**, exit 0. The complete,
untrimmed output is `evidence/repeated-run-firefox-2027-01-01.txt`.

The three skips are the responsive test that only applies to mobile projects; the `test.fail` axe
findings (A11Y-01, A11Y-02, A11Y-03) are counted as expected failures, not skips, in this run.

Earlier evidence, kept for history: `evidence/repeated-run-2026-12-28.txt` (chromium and mobile-chrome,
200 runs, 180 passed, 20 skipped, 0 failed, 0 flaky).

Workers note: this machine has one CPU and 1.9 GB of RAM. Five parallel browser workers make every run
slower than one worker (browser start-up thrash, not test time), so the repeated run above uses two.
