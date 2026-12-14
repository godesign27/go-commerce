# GO mobile design system

How GO apps look, read and behave on a phone. Read this before building or restyling a screen in any GO app.
Listly is the reference app: when this guide and Listly disagree, raise it rather than copying either silently.

- Tokens: `src/tokens` (spacing, radii, sizes, type). Colour roles: `src/themes`.
- Components and their props: `contracts/components.json`. Agent rules: `AGENTS.md`.
- Listly's own decisions behind this guide: `docs/design/listly-mvp-1/ux-listly-mvp-1-design.md` (DD-45, DD-48 to DD-51).

## Principles (in priority order)

When two principles conflict, the higher one wins.

1. **Say which app this is.**
   Someone opening the app, or coming back to it, knows where they are within a second.
   - *Do:* put the app's brand mark (`GoBrandMark`) at the top of Welcome, every setup step, Home and Plans, and
     use the app's name in Home's greeting ("Welcome to Listly", then "Welcome back").
   - *Don't:* title a screen with only the tab name ("Home"), or ship without an app icon and launch screen.
   - *Trade-off:* the mark takes a line of space. Leave it off task screens (camera, forms) where the job is obvious.
2. **One clear next step.**
   Each screen or section has at most one primary action. Everything else is secondary or ghost.
   - *Do:* put the main action in the glass footer, named for its outcome ("Start your first haul", "Mark sold").
   - *Don't:* stack two primary buttons, or use colour on anything that isn't an action.
3. **Show the real thing, large.**
   Selling apps are about objects. Photos are big enough to judge, not just to recognise.
   - *Do:* use `GoPhotoGrid` where people check photos and `GoHeroPhoto` at the top of an item's page.
   - *Don't:* shrink photos to icon size to fit more rows.
   - *Trade-off:* fewer items per screen. Lists can still use 64 pt thumbnails.
4. **Say what actually happened.**
   Confirmations claim no more than is known.
   - *Do:* keep "Live on eBay" (the service confirmed it) apart from "Marked as listed" (the person told us).
   - *Don't:* say "Posted!" for something the app only copied.
5. **Feel native.**
   Use the platform's own controls where they exist, so the app moves and sounds like iOS.
   - *Do:* use the system tab bar and Liquid Glass, Apple's sign-in button, system sheets and haptics.
   - *Don't:* rebuild a tab bar or a sheet in JavaScript when the system one does the job.
6. **Works for everyone.**
   44 pt minimum targets, 4.5:1 text contrast, visible labels, nothing shown by colour alone, and every glass
   surface falls back to solid when Reduce Transparency is on.

## Colour

Every GO app shares one system and picks **one accent**. The accent is the only colour that means "act".
Green and red are status only (success, danger), never a call to action.

| Accent | Used by | Light action | Dark action |
|---|---|---|---|
| `listly` | Listly | `#1F5FD6` | `#7AAEFF` |
| `emerald` | GO default | `#006840` | `#38DD98` |
| `keel` | Keel | `#8E2C8A` | `#F09AE9` |

Each accent defines the same roles: `background`, `groupedBackground`, `surface`, `color`, `mutedColor`,
`borderColor`, `actionBackground`, `actionPressed`, `actionColor`, `success`, `successSoft`, `danger`.
`npm run validate` checks that every accent has every role and that text pairs pass 4.5:1 in light and dark.

**Adding an app's accent:** add it to `goThemes` in `src/themes`, run `npm run validate`, then check a screen in
both modes. Don't tint the neutrals so far that `mutedColor` fails contrast.

Screens with lists of cards use `groupedBackground`, with cards on `surface`. Plain screens use `background`.

## Type

System font (SF Pro on iOS). Headings tighten slightly as they grow.

| Role | Size / line | Weight | Token |
|---|---|---|---|
| Large title (Welcome) | 34 / 41 | Bold | `$heading` 5 |
| Greeting (Home) | 30 / 36 | Bold | `$heading` 4 |
| Screen title | 28 / 34 | Bold | `$heading` 3 |
| Sheet title | 22 / 28 | Bold | `$heading` 2 |
| Section / row title | 17 / 22 | Semibold | `$heading` 1 |
| Body | 16 / 24 | Regular | `$body` 2 |
| Button (large) | 17 | Semibold | `$body` 3 |
| Helper, metadata | 14 / 20 | Regular, `mutedColor` | `$body` 1 |
| Overline (section label) | 12, uppercase, +tracking | Semibold, `mutedColor` | app style |

## Space, size and shape

- **Spacing** follows a 4 pt base: 4, 8, 12, 16, 24, 32. Screen gutter 16; 24 between sections.
- **Touch targets** are at least 44 × 44 pt.
- **Corner radii:** buttons are **pills** (fully rounded), cards 12, photos 12 to 16, the big item photo 16 to 20,
  sheets and the glass footer 28. A child's radius is never larger than its parent's.

## Components

| Component | Use it for |
|---|---|
| `GoButton` | Every action. Pill-shaped; `primary` (one per section), `secondary` (outlined), `ghost` (text). `lg` 56 pt for a screen's main action, `md` 44 pt inside cards. |
| `GoCard` | Grouping related content on `surface`. |
| `GoBrandMark` | The app's glyph in an accent rounded square, then its name. Required on first-impression screens (principle 1). |
| `GoGlassFooter` | The sticky action area. Liquid Glass on iOS 26+, solid otherwise. Content scrolls under it. |
| `GoPhotoGrid` | Photos people must judge: two across, three above four photos. |
| `GoHeroPhoto` | An item's page: one big square photo, thumbnails that switch it. |
| `GoConfirmSheet` | After an external result: check mark, plain title, a summary of the thing, Done. |
| `GoCoachmark` | A first-run tip pointing at one control: "Tip n of N", the tip, Next (Got it on the last), Skip tips. Drawn through `GoCoachmarkLayer`. |

Props, states and accessibility for each are in `contracts/components.json`.

## Patterns

### Glass bars (iOS 26 Liquid Glass)

- **Tab bar:** use the system tab bar through Expo Router's native tabs (`expo-router/native-tabs`) with SF
  Symbols, so it floats as glass and behaves like iOS. The app's main creation action (Listly: New haul) is the
  `prominent` tab on iOS 27+. Native tabs can't cancel a tap, so an action tab opens a screen that hands off.
- **Footer:** `GoGlassFooter`. The scroll content pads by the footer's height so the last row isn't hidden.
- **Fallback:** with Reduce Transparency on, on iOS before 26, and on Android, both become solid surfaces.
- **Check:** glass over busy photos can lose contrast. Look at real content before shipping.

### Photos

Grid where people judge (grouping, review), hero where they recognise (an item's page), 64 pt thumbnails in
lists. Sample or demo data uses product-only stock photos with no people in them.

### Confirm what happened

`GoConfirmSheet` after something leaves the app (posted, sent, paid). One optional next step ("View on eBay")
above Done. Errors and questions are not sheets: errors stay inline next to what failed.

### First-run tips

Every main screen can teach itself with up to 3 tips, shown one at a time on the first visit (`GoCoachmark`).

- **Where:** main screens and key moments. Never on onboarding, a paywall, a walkthrough or a confirmation.
- **How it looks:** a `surface` bubble with a border and an arrow to the control, below it by default and above it
  when it doesn't fit. It never covers the control; at the largest text sizes it scrolls instead.
- **How it behaves:** non-blocking. A tap outside, Escape, the VoiceOver escape gesture or Android back closes it,
  and the tap still reaches what was tapped. Skip tips turns off every remaining tip in the app; Profile → Help →
  Show tips again brings them back. Each set shows once per person.
- **Accessibility:** announced as "Tip 1 of 3: …", focus moves to the tip and back to the control when it closes,
  44 pt buttons, no fade with Reduce Motion.
- **Words:** plain and short; name the control and what it does for the person. Each app's copy deck holds them.
- **Ownership:** the package draws the tip; the app decides which tips exist, when they show and what was seen.

### Say which app this is

Brand mark on Welcome (large), each setup step (small, beside "Step n of 3"), Home (medium, beside the plan
badge) and Plans (small, above the title). Plan names match the store's product names exactly.

## Writing

Plain, short, specific. Buttons name the outcome. Errors say what happened, that nothing was lost, and what to do.
Never claim what the app can't show. Each app's copy deck holds its exact wording (Listly: `ux-copy.md`).

## Adopting the package in a GO app

```tsx
import { useColorScheme } from 'react-native'
import { TamaguiProvider } from 'tamagui'
import { createGoConfig } from '@go-commerce/mobile-design-system/config'

const config = createGoConfig('listly') // your app's accent

export function Root({ children }: { children: React.ReactNode }) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light'
  return <TamaguiProvider config={config} defaultTheme={scheme}>{children}</TamaguiProvider>
}
```

Install the peers: `tamagui`, `react-native` and `expo-glass-effect` (rebuild the native app after adding it).

## Status and open items

- **Listly** follows this guide through its own NativeWind components (`listly/components`), which predate the
  package. Moving Listly onto the package components is the next step in the package's phased plan; until then,
  change both together.
- **App icon and launch screen:** Listly has neither yet; the brand mark is a placeholder `[TBD — founder]`.
- **Android:** glass falls back to solid; the native tab bar uses Material styling. Not yet reviewed on a device.
