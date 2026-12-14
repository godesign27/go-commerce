---
title: Keel MVP 1 — requests to the GO mobile design system
owner: ux-lead (Keel)
audience: the owner of the GO mobile design system (`listly/`, copied into Keel as `node_modules/@go-commerce/mobile-design-system`)
status: draft for a Listly issue or PR; nothing here changes the design system
created: 2026-12-14
sources: accessibility-review.md §9.2 (review 339138e); ux-keel-design.md Q-200; checked against GoButton.tsx, GoCard.tsx and contracts/components.json (package 0.1.0)
---

# Requests to the GO mobile design system (from Keel, 2026-12-14)

Keel can't edit the GO design system, because Listly shares it. This file lists five gaps that came out of Keel's
accessibility review (accessibility-review.md §9.2), one section per gap, so each can go straight into a Listly issue or PR.
File:line references are to Keel's `keel/src/` at main **4f34359**. Every proposed API is a proposal [H]. Prop names
follow the React Native accessibility props that GoButton already uses.

**What's there today (package 0.1.0):**
- `GoButton` takes `label`, `onPress`, `disabled`, `variant`, `size`, `loading` and `icon`. It sets
  `accessibilityLabel={label}` itself (GoButton.tsx:27) and has the states default, pressed, disabled and loading.
- `GoCard` takes `children` only (GoCard.tsx:4).

| # | Request | Priority | WCAG 2.2 |
|---|---|---|---|
| 1 | GoButton: override the accessible name and the hint | **High** | 2.4.6, 2.5.3, 1.3.1 |
| 2 | GoButton `selected`, and a segmented control | Medium | 4.1.2, 1.3.1 |
| 3 | GoButton pointer hover on iPad | Low | none (an R-64 / HIG polish item) |
| 4 | A confirmation-with-Undo component (no timer) | **High** | 2.2.1, 4.1.3, 2.4.3 |
| 5 | GoCard: a header slot and grouping | Medium | 1.3.1, 2.4.6, 2.4.10 (AAA, a guide only) |

## 1. GoButton: an accessible-name and hint override (Keel Q-200)

**Problem.** A button's accessible name is always its visible `label`. When the same short label repeats, VoiceOver
and Voice Control users can't tell the buttons apart:
- "Delete" on every payment and refund (PaymentScreens.tsx:265);
- "Edit" and "Delete" on every job cost (CostScreens.tsx:259-260) and on every cost not linked to a job (CostScreens.tsx:383);
- "Link here" on each "Which {name}?" job (CustomerScreens.tsx:190);
- "Call", "Text" and "Email" (CustomerScreens.tsx:141-148).

**WCAG.** 2.4.6 Headings and Labels, and 1.3.1 Info and Relationships. 2.5.3 Label in Name limits the fix: the
spoken name has to start with the visible words.

**Proposed API.**
```ts
export type GoButtonProps = {
  // ...existing props
  /** The spoken name when the visible label alone is ambiguous, e.g. "Delete payment of {amount}, {date}".
   *  Must start with the visible label (WCAG 2.5.3). Defaults to `label`. */
  accessibilityLabel?: string
  /** What happens, when the label doesn't say it. Read after a pause; never put required information here. */
  accessibilityHint?: string
}
```
Pass both through to the `Pressable` (GoButton.tsx:25-28). Add them to `contracts/components.json` under GoButton.props, with
the 2.5.3 rule in the description. In dev builds, `validate.mjs` could warn when the override doesn't start with `label` [H].

**Keel's workaround today.**
- "Link here" is also offered as a VoiceOver custom action on its row, through ListRow `actions` (ui.tsx:391, from 72efd79).
- Each row's own label carries its context (PaymentScreens.tsx:259, CostScreens.tsx:249).
- The Delete and Edit buttons themselves are still read bare.

## 2. GoButton `selected`, and a segmented control

**Problem.** GoButton has no selected state, and GO has no segmented control or chip, so a choice between a few options
can't be built from GO parts. Keel's review found Active / Archived built as two GoButtons, with the selected one shown
only by the primary style, so VoiceOver said "Active, button" in both states.

**WCAG.** 4.1.2 Name, Role, Value and 1.3.1 Info and Relationships, because the state must be programmatic, not only
visual.

**Proposed API.**
```ts
// GoButton
  /** For a toggle-like button: sets accessibilityState.selected and a selected style (not just `variant`). */
  selected?: boolean

// New: GoSegmentedControl
export type GoSegmentedControlProps<T extends string> = {
  /** Group name, spoken first ("Show"). */
  label: string
  options: readonly T[]
  value: T
  onChange: (value: T) => void
  /** Visible text per option; defaults to the option itself. */
  describe?: (option: T) => string
  disabled?: boolean
}
```
- Roles: `radiogroup` on the container and `radio` with `accessibilityState.checked` on each option, the same as Keel's
  composed `Choice`.
- Each option is at least 44 pt.
- Selection isn't shown by colour alone (WCAG 1.4.1): add a check or weight.
- States: add `selected` to the GoButton contract.

**Keel's workaround today.** Keel's own `Choice` radio group, labelled "Show" [H — copy] (CustomerScreens.tsx:56,
RateScreens.tsx:38, from 72efd79). `Choice` is composed in ui.tsx:304, and the ui.tsx header comment already lists it as a design-system gap.

## 3. GoButton pointer hover on iPad

**Problem.** With a trackpad or mouse on iPad (Keel R-64, design doc DD-99), GoButton shows no hover. Keel's own rows
and action bar do, so on one screen some controls react to the pointer and others don't:
- the rows: ListRow (ui.tsx:393);
- the action bar: ActionStack (ActionStack.tsx:145);
- the GoButtons in the cards on the same screens: no hover.

**WCAG.** No criterion requires hover. This is an Apple HIG and consistency item, so its priority is low.

**Proposed API.** No new props. Inside GoButton, track `onHoverIn` / `onHoverOut` on the `Pressable` and show the hover
with the same background as `pressed` (GoButton.tsx:45). Add `hovered` to the GoButton contract's states. iPhone is
unchanged.

**Keel's workaround today.** None for GoButton.

## 4. A confirmation-with-Undo component (no timer)

**Problem.** GO has no pattern for confirming an action and offering Undo, so each app composes its own lifetime,
announcement and focus rules. Keel composed one from its own Notice and two GoButtons, for recording a payment or refund
by hand (RecordedNotice, PaymentScreens.tsx:166-200). At 4f34359 it closed itself after 8 s unless VoiceOver was on
(PaymentScreens.tsx:176-177). That took Undo away from Switch Control, keyboard and slow users.

**The Keel PM's decision (2026-12-14):** Undo stays until Done, or until the user leaves the screen. There is no timer,
for everyone.

**WCAG.**
- 2.2.1 Timing Adjustable: no time limit on Undo.
- 4.1.3 Status Messages: the confirmation is announced without moving focus.
- 2.4.3 Focus Order: focus goes somewhere sensible after Undo or Done.

**Proposed API.**
```ts
export type GoUndoNoticeProps = {
  /** Shown in bold and announced, e.g. "Payment recorded: {amount} · Manual". */
  title: string
  /** Detail under the title. */
  children?: ReactNode
  /** Spoken on show if different from title + detail. */
  announcement?: string
  onUndo: () => void | Promise<void>
  onDone: () => void
  /** Defaults "Undo" / "Done". */
  undoLabel?: string
  doneLabel?: string
  /** Busy while Undo runs: both buttons disabled, Undo shows loading. */
  busy?: boolean
  /** Where VoiceOver focus goes after Undo or Done; the app owns the target. */
  onFocusAfterClose?: () => void
  icon?: ReactNode
}
```
**Rules to write into DESIGN.md:**
- No `duration` prop and no auto-dismiss. It closes on Done, on Undo, or when the screen goes.
- On show, announce it with `AccessibilityInfo.announceForAccessibility`. Don't move focus there.
- It isn't a modal and doesn't block the screen.
- Undo and Done are GoButtons, md, secondary and ghost.
- After either one, call `onFocusAfterClose`. If it's missing, focus the screen's title [H].
- It stays in the layout, not as a floating toast, so it can't cover content at large text sizes.

**Keel's workaround today.** RecordedNotice, a Keel component. pm-lead is removing the timer per the PM's decision.

## 5. GoCard: a header slot and grouping

**Problem.** GoCard takes children only, so a card's subject is whatever text the app puts first. Keel's review
found Home's costs cards named their job only outside the card. Two paid jobs gave two identical-sounding cards
whose "Add cost" buttons didn't say which job (HomeSections.tsx and CostScreens.tsx:288, 306). Cards are also
missing from VoiceOver's headings rotor unless the app adds a header itself.

**WCAG.**
- 1.3.1 Info and Relationships, and 2.4.6 Headings and Labels: each card's subject should be a heading.
- 2.4.10 Section Headings is AAA. It's listed as a guide only, not as a requirement.

**Proposed API.**
```ts
export type GoCardProps = {
  children: ReactNode
  /** The card's subject, rendered first with accessibilityRole="header" (shows in the headings rotor). */
  title?: string
  /** A line above the title, e.g. the job a card is about ("Fence repair · Pat Henley"). */
  overline?: string
  /** Optional trailing element in the header row (a tag such as "Paid"). Not focusable on its own. */
  headerAccessory?: ReactNode
}
```
- `title` and `overline` are read together as one header: "{overline}, {title}".
- Don't make the whole card one `accessible` element, because it hides the controls inside it.
- Whether React Native can mark the card as an iOS accessibility container, so VoiceOver says "group", is
  [TBD — DS owner + Keel eng lead].

**Keel's workaround today.**
- Each card puts a Keel `SheetTitle` header inside GoCard (for example CostScreens.tsx:206, PaymentScreens.tsx:139 and 244,
  HomeSections.tsx:73, CustomerScreens.tsx:136 and 156).
- The costs card now puts its job's name inside the card (CostScreens.tsx `jobLine`, from 72efd79).

## Not asked here

These are known gaps outside the review's five. They're listed in the design doc §10.2 and aren't repeated here:
- no icon component;
- no toggle (Keel uses React Native `Switch`, RateScreens.tsx);
- no stepper or carousel.
