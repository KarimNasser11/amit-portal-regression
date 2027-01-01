# Browser matrix, run on 2027-01-01

The suite defines five projects. What this machine can actually launch, and what it cannot, is measured,
not assumed.

| Project | Browser build | Result on this machine |
|---|---|---|
| `chromium` | Desktop Chrome (channel chrome) | runs: 20 tests, 19 passed, 1 skipped |
| `mobile-chrome` | Pixel 7 (channel chrome) | runs: 20 tests, 19 passed, 1 skipped |
| `firefox` | Playwright Firefox | runs: 20 tests, 19 passed, 1 skipped, 26 s. Baselines committed: `home-full-firefox-linux.png`, `site-header-firefox-linux.png` |
| `webkit` | Playwright WebKit | **cannot launch here**: `Host system is missing dependencies to run browsers. Missing libraries: libgtk-4.so.1, libevent-2.1.so.7, libgstcodecparsers-1.0.so.0, ...` |
| `mobile-safari` | iPhone 13 (WebKit) | **cannot launch here**, same missing libraries as `webkit` |

The exact launch error, from `npx playwright test --project=webkit --workers=1`:

```text
Error: browserType.launch:
╔══════════════════════════════════════════════════════╗
║ Host system is missing dependencies to run browsers. ║
║ Missing libraries:                                   ║
║     libgtk-4.so.1                                    ║
║     libevent-2.1.so.7                                ║
║     libgstcodecparsers-1.0.so.0                      ║
╚══════════════════════════════════════════════════════╝
```

Installing them needs root (`npx playwright install-deps webkit` or the distribution packages); this
machine has no root, so WebKit and the iPhone 13 profile cannot run here. They stay in the config, they
are not deleted or skipped silently, and on a machine with the libraries installed they run with the
same command:

```bash
npx playwright install --with-deps webkit
npx playwright test --project=webkit --project=mobile-safari
```

No mobile-safari baseline is committed because no mobile-safari run has ever happened here; writing one
from a chromium render would be a fake baseline.
