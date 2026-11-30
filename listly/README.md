# Listly

The Listly mobile app (Expo, iOS first). Screens follow the detailed design in
`docs/design/listly-mvp-1/` and use **shadcn/ui for React Native** (React Native Reusables, NativeWind,
Lucide icons). Components live in `components/ui/` and are owned by this app: edit them, don't wrap them.

From this folder: `npm ci`, copy `.env.example` to `.env.local` and fill it in, then `npx expo start --ios`.

- `app/` — routes (Expo Router): onboarding, the haul (full screen), tabs, item detail, sold, checklist, paywall.
- `components/ui/` — shadcn components, tuned for touch (44 pt minimum, 48–56 pt main buttons).
- `components/listly/` — Listly's shared pieces built on them (screen layout, list rows, chips, Undo bar).
- `global.css` — the theme: shadcn slate neutrals, blue as the only action colour, green and red for status.
- `src/` — app state, permissions, the Supabase sync (`backend.ts`), and the AI stand-ins (`ai.ts`).
- `supabase/migrations/` — the database: profiles, items, the server-enforced trial, private photo storage.
- `DEV_ACCOUNTS.md` — how to sign in during development.

## First-run tips (R-36)

`src/tips` is the tips manager; the GO package draws each tip (`GoCoachmark`). A screen declares up to 3 tips and
wraps each control's view with the ref it gets back:

```tsx
const tips = useTips('home', [{ id: 'start', text: 'Start here. Take photos of everything you want to sell.' }])
<View ref={tips.target('start')} collapsable={false}><Button … /></View>
```

Onboarding, the camera notice, the paywall and confirmations call `useNoTips()`. Screens in a native modal stack
(the haul) render inside `TipsHost`. Profile → Help → Show tips again calls `useTipsControls().reset()`.
Seen state is on the phone for now (decision 2026-11-28), so a new phone shows tips again; R-36 and S-37 ask for
the account, kept as `TODO(R-36)` in `src/tips/storage.ts`. Events go to the console in development.

Demo: `npm run web`, then open `/dev/tips` (on a device: `listly://dev/tips`). Tests: `npm test`.

### iOS acceptance (tips)

Run on a simulator or device, on a screen with tips and on `/dev/tips`:

- [ ] Each tip shows "Tip n of N", one at a time, with Next (Got it on the last) and Skip tips.
- [ ] The tip never covers its control: below it, or above it near the bottom of the screen.
- [ ] VoiceOver reads "Tip 1 of 3: …" when it appears and moves focus to it; focus returns to the control after.
- [ ] The VoiceOver escape gesture (two-finger Z) closes the tip; so does a tap outside it, which still reaches
      what was tapped.
- [ ] At the largest Dynamic Type size (Accessibility sizes on) the text wraps, the buttons stay at least 44 pt,
      and the tip still doesn't cover its control (it scrolls if it has to).
- [ ] Dark mode: the tip uses the dark surface, border and accent; text is legible.
- [ ] Rotate to landscape and back while a tip is open: it re-anchors to its control.
- [ ] With Reduce Motion on, the tip appears without fading.
- [ ] Skip tips: no more tips anywhere, also after relaunching. Show tips again: they come back.
- [ ] No tips during onboarding, on the camera notice, on the paywall or over a confirmation sheet.
- [ ] Each set shows once: relaunch the app and the screen has no tips.

## Backend (Supabase)

Every table uses row-level security: a seller can only read and change their own rows. The plan and the trial
count can't be written from the app; drafting goes through `draft_items()`, which spends free listings on the
server. Photos go to a private bucket, one folder per seller.

**Before launch:** drop `prototype_start_plan()` (it lets a signed-in seller start a plan without paying) and
replace it with server-verified App Store and Google Play purchases.

Still stand-ins: speech recognition, AI grouping and drafting, purchases, Google sign-in. Each is marked
`STAND-IN` or `PROTOTYPE` in the code.

## Safari extension (development build)

The Listly Safari extension (`targets/safari`, DD-46) fills Poshmark, Mercari and Facebook Marketplace sell pages. It needs a development build; Expo Go can't load it.

Simulator, without an Apple developer team:

```bash
npx expo prebuild -p ios --clean
cd ios && xcodebuild -workspace Listly.xcworkspace -scheme Listly -configuration Debug \
  -sdk iphonesimulator -destination 'name=iPhone 17 Pro' -derivedDataPath build \
  CODE_SIGNING_ALLOWED=NO build
cd build/Build/Products/Debug-iphonesimulator
codesign --force --sign - Listly.app/PlugIns/ListlySafari.appex && codesign --force --sign - Listly.app
xcrun simctl install booted Listly.app
npx expo start --dev-client
```

Safari won't enable an unsigned extension, so the two ad-hoc `codesign` lines matter. Then: Settings → Apps → Safari → Extensions → Listly → Allow Extension, and set each marketplace site to Allow.

`patches/expo-modules-jsi+58.0.23.patch` (applied on `npm install`) works around a Swift 6 data-race error under Xcode 26.3 in one line of `JavaScriptObject.swift`. Remove it once Expo ships a fixed `expo-modules-jsi`.
