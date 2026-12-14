---
title: Safari extension: preservation and security plan
date: 2026-11-28
status: Extension preserved, excluded from production builds. Hand-off redesign planned (P1), not built.
---

# Safari extension: preservation and security plan

## What it does today (preserved, unchanged)

`listly/targets/safari/` (Safari Web Extension, built with `@bacons/apple-targets`):

- `content.js` runs only on `poshmark.com`, `www.mercari.com`, `www.facebook.com/marketplace` and
  `m.facebook.com/marketplace` (`manifest.json`).
- The app opens the sell page with the listing in the URL fragment (`#listly=` base64url JSON: title,
  description, price, brand, size, condition, photo links).
- The script reads the fragment, removes it from the address bar, and keeps the listing in that tab's
  `sessionStorage` until the form is filled, then deletes it.
- It fills the fields through marketplace-specific selectors. It attaches photos by downloading them from
  30-minute signed links into the page's file input. **It never submits.**
- `SafariWebExtensionHandler.swift` is Xcode's template: no native messaging is used.
- No passwords, page reading beyond the form, messages, inventory or buyer data.

## How it's kept out of production (implemented)

| Layer | Control |
|---|---|
| Native build | `listly/app.config.js` removes the `@bacons/apple-targets` plugin, so the target isn't generated, unless `LISTLY_BUILD=development` **and** `LISTLY_DEV_EXTENSION=1`. With no variables set, the build is production. |
| App code | The registry returns `MANUAL_ASSIST` for Poshmark, Mercari and Facebook in production, so the Fill button isn't shown; `fillOnMarketplace()` throws if called anyway. |
| Remote activation | None possible: no remote config and no `expo-updates`; the flag is fixed at build (`Constants.expoConfig.extra`). |
| Release check | Run `npx expo prebuild --clean` for release builds, so a stale `ios/` folder can't carry the target. Check the archive has no `ListlySafari.appex` (APP_STORE_SUBMISSION_CHECKLIST.md). |

The source stays in the same branch, as an isolated module that's only compiled into development builds. That
follows this project's working rule of developing on the PR branch only. A separate development branch would
need the founder's go-ahead.

## Security weaknesses to fix before any authorized use (P1)

| # | Weakness | Proposed fix |
|---|---|---|
| X-1 | The whole listing, and signed photo links, travel in the page URL fragment. The fragment never reaches the server, but it's visible to the page's own scripts before the extension removes it. | **Extension-controlled hand-off.** The app writes the listing to App Group storage, shared by the app and the extension (needs an App Group entitlement on both targets). The URL carries only a random one-time handle (`#listly=h_…`). The content script asks the extension's native handler for it via `browser.runtime.sendNativeMessage` (needs the `nativeMessaging` permission). The handler returns it once and deletes it. |
| X-2 | The listing sits in the marketplace page's own `sessionStorage` | Keep it in the extension's memory (`browser.storage.session`, if Safari supports it `[UNCONFIRMED]`) or re-fetch by handle; never in page-owned storage. |
| X-3 | Photo links last 30 minutes | Shorten to about 5 minutes and sign them when the seller taps Fill; one use where Supabase allows `[UNCONFIRMED]`. |
| X-4 | Payload has no expiry | Handles expire after 5 minutes; the handler deletes expired entries on every call. |
| X-5 | Page check is by domain only | Also check the path is the sell page (`/create-listing`, `/sell/`, `/marketplace/create/`) and the form fields exist; stop with "Listly couldn't fill this page" if they don't. |
| X-6 | Fills as soon as the page loads | Require a deliberate tap: the extension shows "Fill with Listly" on the page, or its toolbar button; nothing happens otherwise. |
| X-7 | Selector drift | If any required selector is missing, fill nothing, tell the seller, and point to Copy listing. |
| X-8 | Website permissions | Keep `matches` to the three sell paths, not whole domains, where Safari allows it `[UNCONFIRMED]`. |

## Limits found

- iOS can't tell the app whether the extension is on: `SFSafariExtensionManager` is macOS only
  `[UNCONFIRMED]`. The design doc's PQ-34 check-in proposal now applies to development builds only.
- Safari grants access per website, so "on" means "on, and allowed on that marketplace".
