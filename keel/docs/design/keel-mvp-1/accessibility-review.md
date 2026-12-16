---
type: design
product: go-commerce-keel
feature: keel
aliases: [Keel MVP 1, Keel V1, keel-mvp-1]
status: draft
author: ux-lead (accessibility-review)
created: 2026-11-29
updated: 2026-12-16 # §2.7 rewritten for the PM's slideshow redesign (design doc DD-105, PRD D-111; built in e2f1a37), with findings SL-1 to SL-6 for the PM; §6 rows; §8 note. Earlier, 2026-12-15: §2.7: resume only on Play and Show me on M-52 to M-54 (the PM, design doc DD-104). Earlier, 2026-12-14: §2.7, §6 and §8 to PRD D-103 (touching or focusing a slide pauses it); new §9, review of the builds since 13 Dec (DD-94 to DD-102), findings for eng. Earlier, 2026-12-12: Q-158 closed ("Say Coming later"): §2.7 six slides, "of 6", M-56 (b) interval rechecked. Earlier the same day: Welcome-to-Pro slides auto-advance (the PM, "Auto-advance"; DD-92 revised): §2.7 rewritten for auto-advance (interval, Pause/Play, stop rules, VoiceOver, Switch Control, Reduce Motion, off screen, last slide) [H]; §6 row; §8 note. Earlier the same day: Welcome-to-Pro slideshow (design doc DD-92; R-79, D-94, S-111; not built): new §2.7, proposals for OQ-57 (3), (6) and (7) [H]; §6 rows; §8 build note. Earlier, 2026-12-11: First-run tips built (DD-87, commit 8461dc7): §5 notes on the build, focus moving into the tip (Q-117); §6 checks. Earlier the same day: Ask AI in the action bar (DD-86, commit fb8a2c3): §2.1 order and names, §6 checks. Earlier the same day: Four PM decisions (commit 82f221f): §2.1 chat-screen controls in the action bar (DD-83), §2.4 sample tag dropped (DD-82), §2.5 measurement Check this (DD-85), §6 checks. Earlier the same day: Q-107 answered: the job summary header on the live draft editor too (DD-81, commit fbc2711); §2.6 updated, the unit build note done. Earlier the same day: The job summary card in sample records (DD-81, commit 677f3ad): new §2.6, §6 checks. Earlier the same day: Every way back in the action bar (DD-78 to DD-80, commit 1c3b6c9): §2.1 reading order and names, §2.4 Leave sample records and Not now, §6 checks. Earlier the same day: Free banner card: accessibilityRole "summary" dropped (commit ec4b7f8), §2.4 and §6 updated. Earlier the same day: PM app changes (commit c2df3b9): §2.4 notes on the Free banner insight card and the sample records bar (DD-76, DD-77) [H]; §6 device check. Earlier the same day: PRD v9.2, D-82: new §2.5, units read in full, the unit question and the "Quantity missing" line state (DD-72 to DD-75) [H]; §6 device checks; §8 build note. Earlier the same day: Free plan tightened (log rows 42 to 45): new §2.4, locked actions and the Pro upgrade screen (DD-69 to DD-71) [H]; §8 build notes. Earlier the same day, notes only: icons are decorative and every control keeps a text label (DD-68, commit de209a4; §2.1, §6). Earlier the same day, notes only: PM decisions on PRD v8.6 (log row 27): My Biz → Help stays and opens the written steps offline (§2.1, §5); the PRD-conflict notes cleared (R-62 rewritten in v8.6, D-69); empty-state drawings (DD-67) added to §2.1 and §6. Earlier the same day, notes only: the "?" is replaced by Ask AI on each screen (PM decision log row 24; decided by the PM 2026-12-11, PRD R-62 not yet changed); the dark accent's [H] is cleared (log row 25, PRD v8.5), still not checked as rendered. Earlier, 2026-12-10, note only: the accent is now plum #8E2C8A (PRD D-45, design DD-45); the #1F4FB8 rows below are history, recomputed plum figures are in ux-keel-design.md DD-45. The review itself wasn't re-run
source:
  - keel/docs/prd/keel-mvp-1.md v9.14 (commit 8ed769c, 2026-12-12; read only: R-79, D-94, M-51 to M-56, OQ-57; R-5, R-38, R-42, R-44, R-47, R-61, R-62, R-72, R-75, R-78; D-11, D-24, D-34, D-84, D-85, D-92, D-93) and keel/docs/stories/keel-mvp-1-stories.md (commit 5f70227; S-111)
  - keel/docs/prd/keel-mvp-1.md v6 (R-52, R-61, R-63, R-64, R-67; D-10, D-11, D-33)
  - keel/docs/design/keel-mvp-1/detailed-prototype.html (2026-11-29)
  - keel/docs/design/keel-mvp-1/ux-keel-design.md (DD-09, DD-18, DD-20; DD-69 to DD-71, 2026-12-11)
  - docs/design/go-commerce-app-identity.md (§7 accent contrast; read from the main checkout, not on this branch)
published: []
---

# Accessibility review: Keel MVP 1, detailed design

**Scope:** the detailed-design prototype ([`detailed-prototype.html`](detailed-prototype.html)), 120 states,
on iPhone and on iPad at three sizes. **Bar:** PRD R-52 (VoiceOver, Dynamic Type to the largest size,
44 × 44 pt targets, announced status changes, a tap alternative to hold-to-talk, errors that name the problem
and the fix), on both devices (R-63, R-64), and WCAG 2.2 AA where it applies to a native app.

**This is design guidance, not certification.** The prototype is HTML in a browser. The checks below
were run on that HTML, so they show the *design* meets the bar. They don't show the built Expo app does.
Every check that needs a device, VoiceOver itself or the real type ramp is listed in §6 as **Not run**.

**Who this is for.** Jess isn't confident with technology (D-10), often has dusty or gloved hands, and
sometimes uses an iPad for bigger text (persona). Large targets, plain words, bigger text and no
reliance on colour help Jess as much as they help anyone using assistive technology.

## 1. Summary

| Area | Result | Evidence |
|---|---|---|
| Touch targets ≥ 44 × 44 pt | **Pass (prototype)** | 5,202 visible controls in 480 renders (120 states × 4 device sizes): none under 44 pt. One failure found and fixed: the customer's phone link was 17 pt tall |
| Accessible names match visible text | **Pass, one fix** | Every named control starts with its visible label (WCAG 2.5.3). Fixed: the microphone said "Tap to start talking" while showing "Tap to talk"; it now says "Tap to talk" |
| Lock-screen label | **Pass** | The VoiceOver label repeats the visible text ("Keel, now. Payment received. Opens the job after you unlock."), so it never reads out an amount the screen hides (D-33) |
| Contrast on the Keel accent #1F4FB8 (*superseded 2026-12-10: plum #8E2C8A, PRD D-45; white on plum 7.30:1, plum on #F1F5F9 6.66:1, dark pairs 7.11:1 to 10.01:1, figures in ux-keel-design.md DD-45; the prototype still uses #1F4FB8 and needs re-checking once it's updated. 2026-12-11: D-45's dark-mode [H] cleared on those figures, PM log row 25, PRD v8.5; 10.01:1 is #F09AE9 on #020817, 7.11:1 is #2E0A2C on pressed #E77FDF*) | **Pass** | Text 7.32:1 white on accent; 7.18:1 accent on background; 6.69:1 on surface. Marks and focus rings ≥ 6.69:1. Table in §3 |
| Colour never the only cue | **Pass** | Every status is a word in a bordered tag (DD-09). Loss: a "Loss" tag and the sentence "This job lost $246.60". "Check this": a dashed border plus the words. Search matches: bold and underlined, not only shaded |
| Dynamic Type | **Pass (simulated)** | No horizontal overflow in any of the 120 states at accessibility size 1 or the largest size, after rows stack (§4) |
| Tips announced and re-anchored | **Pass (prototype)** | Each tip is announced ("Tip 1 of 2: …"); it stays next to its control on iPhone, after switching to iPad, and on window resize (R-61, R-63) |
| Status changes announced | **Pass (prototype)** | Drafting, issue, share, payment pending and confirmed, refunds, sync and permission results go to a polite live region, with the same words as the screen |
| Keyboard and pointer (iPad) | **Partly** | Esc closes sheets and tips; ⌘N, ⌘F, ⌘S; hover and focus rings. Right-click isn't prototyped (R-64 needs it) |
| Reduced motion | **Pass (prototype)** | The guide pulse and progress bars stop animating with reduced motion |
| Dark mode | **Not checked** | Light only, by decision (Q-20). Dark accent ratios are documented in §3; rendering isn't checked |
| On a device with VoiceOver | **Not run** | §6 |

## 2. VoiceOver (R-52)

### 2.1 Names, roles and order

- **Names match the screen.** Each control's accessible name starts with its visible label. Where a
  control adds context, the context comes after the label: "Delete manual refund of $200.00", "Delete
  the $35.00 cost", "Call or text Pat Henley, (555) 010-0187", "My Biz: business profile and settings".
- **Icon-only controls** have plain names: ✕ is "Close" (or "Close; the draft is saved"); "?" is "Help:
  steps for this screen". *2026-12-11: the "?" is replaced by Ask AI on each screen (decided by the PM 2026-12-11; in PRD R-62 since v8.6, D-69). Ask AI's accessible name must include its visible label (WCAG 2.5.3); My Biz → Help still opens the written steps, offline too (log row 27); what Ask AI shows offline and whether D-10 users find help are design Q-89 and Q-91.* Decorative glyphs (●, +, the business initials) are hidden from VoiceOver.
- **Empty-state drawings (DD-67 [H], `src/EmptyState.tsx`).** The estimate drafts, Jobs and Invoices empty states
  show a drawing of what there are none of. It's decorative: `accessible={false}` with
  `importantForAccessibility="no-hide-descendants"`, so VoiceOver skips it (WCAG 1.1.1, decorative). The card is
  one accessible element whose label is the title, then the how-to-get-one line ("No saved drafts yet. Tap New to
  talk or type a job."). The drawing uses theme colour roles only and carries no information, so it has no contrast
  requirement; the text keeps the usual contrast. Not yet checked with VoiceOver on a device (§6).
- **Icons are decorative (DD-68 [H], `src/icons.tsx`, commit de209a4).** Every SF Symbol (tab bar, list-row badges,
  notices, leading button icons, the "How Keel works" steps) is hidden from VoiceOver (`accessible={false}`,
  `importantForAccessibility="no-hide-descendants"`; WCAG 1.1.1, decorative) and sits beside a visible text label,
  so **every control keeps a text label** and its accessible name still starts with that label (WCAG 2.5.3). No
  meaning is carried by an icon alone: the selected tab is shown by the filled symbol *and* the tab's selected
  state, and an alert notice by its danger-coloured title and the `alert` role, not by the triangle alone (WCAG
  1.4.1). The "How Keel works" card reads each step as one element ("Step 1. Describe the job. Talk or type it.
  …"), in order; the line joining the badges is decorative. *One exception, from before this change:* the draft
  editor's action stack can show icons without names when the user hides them (DD-53, DD-57); names show by
  default, and each icon keeps its accessible name. Icon tints come from theme roles; an icon beside text isn't
  required to meet 3:1 (WCAG 1.4.11 applies only when the icon is needed to understand the control). Not yet
  checked with VoiceOver on a device (§6).
- **Ways back are the first action in the bar (DD-78, 2026-12-11) [H].** The vertical action bar comes **after the
  page content** in VoiceOver order; inside it, after the expand button, the **back or close is the first action**,
  then the screen's other actions, main action last. So a VoiceOver user reads the page, then meets the way back
  first. Each back's name is its label ("Back to Jobs", "Back to My Biz", "Back to job", "Leave sample records",
  "Not now"); the symbols are decorative. With names hidden (DD-57) the names don't change. The VoiceOver escape
  gesture (two-finger Z) should do the same as the bar's top action on every screen that has one [H — eng]. *2026-12-11 (DD-83,
  Q-105 closed):* the chat screens' Close / Done / Cancel are now the bar's only action, pinned above the message box,
  so VoiceOver reaches them after the messages and before the message box [H — check the order on a device]; the bar
  moves with the keyboard, and at large text sizes the gutter and bar are Q-108.
- **Ask AI is the bar's last action on every tab (DD-86, 2026-12-11) [H].** Order in the bar: any way back first, Ask AI
  last, nearest the thumb; the bar still comes after the page content. Name "Ask AI", hint "Opens a chat. Ask how to
  do something, or about your jobs."; `sparkles` is decorative. *Corrected 2026-12-11:* the draft
  editor's own "Ask AI" (change this draft, DD-53) **never appears on the same screen** as the tabs' Ask AI (the
  editor is drawn in place of the tab screen), so there are no two same-named controls and **no WCAG 2.4.6 / 2.5.3
  issue**. One name meaning two jobs on different screens is a consistency question (Q-111), and the hint says which
  job each does.
- **The tab bar** is a navigation landmark named "Main";- **The tab bar** is a navigation landmark named "Main"; the current tab is marked as current (R-39).
  "New" is named "New estimate". On iPad the same five items sit at the top, or in the sidebar variant.
- **Sheets and gates** are modal dialogs with a name ("Record a refund", "Issue confirmation, new
  version"). Focus moves to the first control when one opens. Esc, and the VoiceOver escape gesture,
  close a sheet; nothing on a gate closes by accident.
- **Reading order on iPad** follows the two columns: list first, then detail (Jobs, Owed, Customers,
  the editor and its preview). Build note: keep the same order in the Expo view tree, and move focus to
  the detail column when a row is chosen [H — eng].
- **Status tags** are text, so VoiceOver reads "Refunded", "Partly refunded", "Superseded", "Check this".
  Build note: on a job row, put the status word straight after the title in the row's label
  ("Porch railing, Refunded, $530.00"), so it's heard before the address [H].

### 2.2 What's announced

| Event | Announcement (polite) | Source |
|---|---|---|
| Drafting starts | "Drafting your estimate. You can cancel; what you said is kept." | M-01 |
| Draft ready | "Draft ready. 1 line not priced." | M-04 |
| Issued | "Estimate E-0001 issued. Not shared yet." / "…version 2 issued. Version 1 superseded." | M-08 |
| Shared | "Shared via Messages at 4:12 PM. Shown as shared, not delivered." | M-09 |
| Payment pending / confirmed | "Payment pending at the provider. Not counted until confirmed." / "Payment confirmed: $1,168.88. Invoice paid." | M-14, M-15 |
| Refund | "Stripe refunded $200.00. Invoice Partly refunded." / "Refund recorded: $200.00, manual." | M-16, M-22 |
| Cap reached | "Your free AI drafts are used. The manual editor still works." | M-20 |
| Field errors | "Check 2 fields." and focus moves to the first field with an error, whose error text is linked to it | R-52 |
| Tip | "Tip 1 of 2: Tap here and say what the job is…" | R-61 |
| Offline change | "Decline recorded. Saved on this phone; it syncs when you're back online." | R-44, M-35 |

### 2.3 Lock screen and notifications (D-33)

- The default body is only what happened ("Payment received", "A payment didn't go through", "A refund
  was recorded" [H]). The label is the same text. With copy version B on, the label reads the amount
  and invoice number, because they're on screen.
- The customer's name is never in a notification or its label.
- The expanded notification after unlock shows the details and has one action, "Open job". The action
  names what it does, not the app (identity row 11).

### 2.4 Locked actions and the Pro upgrade screen (DD-69, DD-70; added 2026-12-11) [H]

Free becomes view only after the free job or the 3 AI drafts (log rows 42 to 45). Locked actions stay on screen.
Not yet run on a device or in the built app (§6).

- **The locked state is said in words, never by the icon alone** (WCAG 1.1.1, 1.3.3). The `lock.fill` symbol is
  decorative and hidden from VoiceOver (DD-68). The accessible name is the visible label plus **", needs Pro"**:
  "New estimate, needs Pro", "Share draft PDF, needs Pro" (the label comes first, WCAG 2.5.3). The hint is
  **"Opens what Pro adds."** On screen, the words **"Needs Pro"** show beside or under the locked control, so sighted
  users don't depend on the lock either.
- **Never disabled.** A locked control keeps the button role and stays focusable for VoiceOver, Switch Control and
  Full Keyboard Access; a tap or double tap opens the upgrade screen. Don't set `accessibilityState.disabled`, and
  don't dim it below 4.5:1 text contrast (locked buttons move from primary to secondary, they don't fade).
- **The New pill:** name **"New estimate, needs Pro"**, hint "Opens what Pro adds." (instead of "Talk or type the
  job, and it's drafted for you."); role stays tab, as today.
- **List rows** (a read-only draft, My Biz → Plan): the row's name includes its status, e.g. "Fence stain, Pat Ruiz,
  free job" and "Plan, Free, 2 AI drafts left".
- **The upgrade screen** is a modal (`accessibilityViewIsModal`); on open, focus goes to the reason line's title
  (announced, e.g. "Starting another estimate needs Pro."), then the "Keel Pro" heading. "What Pro adds" and "What you
  keep on Free" are headings with list items; icons hidden. **Not now** (*2026-12-11, DD-80: the action bar's top action, read after the page content*) and the close return focus to the control that
  opened it. Escape (the two-finger Z) closes it like Not now.
- **The test-build alert** is a system alert, announced as written; nothing changes after it.
- **The plan card's title is a heading**; its See what Pro adds button is the screen's one primary action.
- **Dynamic Type:** the upgrade screen scrolls; "Upgrade to Pro" and "Not now" stack at accessibility sizes (DD-41);
  "Needs Pro" wraps, never truncates.
- **Counts are read in full:** "2 free AI drafts left", not "2/3".
- **The Free banner as an insight card (DD-77, 2026-12-11) [H]:** the Badge is decorative (hidden, DD-68); VoiceOver
  reads the title, the line, then **See what Pro adds** as a button named by its label. *2026-12-11: the container's
  `accessibilityRole="summary"` (iOS's launch-summary trait) was **dropped** in commit ec4b7f8; the card has no
  container role and reads as its plain contents, in order.* The 6% accent tint
  barely changes the background, so the text keeps its surface contrast; check it in dark mode too. The tint isn't
  the only sign of anything: the words carry the message (DD-09).
- **The sample records bar (DD-76, 2026-12-11) [H]:** the "Sample records" tag is text, read as written; the button's
  name is its label, "Leave sample records" (the symbol is decorative). *2026-12-11 (DD-79): the button is now the
  action bar's top action at a tab's top level, so reading order is the tag, the page, then Leave sample records.* *2026-12-11 (DD-82, Q-104 closed): the tag is
  removed.* VoiceOver users still hear "Leave sample records"; sighted users with action names hidden (DD-57) see only
  the icon, so nothing visible says the records are sample. Recorded as the PM's trade-off, not a WCAG failure.

### 2.5 Quantities said in a unit (D-82, S-90; DD-72 to DD-75; added 2026-12-11) [H]

- **Units are read in full** (S-90 A11Y-BASE; DD-75; `ux-copy.md` §2b.2). The screen shows "400 sq ft", "36.75
  linear ft", "3 rooms"; the line's accessible label reads "400 square feet", "36.75 linear feet", "3 rooms", and
  rates read "per square foot", "per linear foot", "per room". A custom unit is read as typed. Commit c27d6cb already
  does this through `unitSpoken` and `unitSpokenName` (`src/estimate.ts`).
- **The unit pills** (DD-72) are a radio group named for the field ("Line 1 unit"); each option's name is the rate
  form ("per square foot", "per room"), with the selected state, as built. **WCAG 2.5.3 (label in name):** the visible
  text "sq ft" isn't a substring of "per square foot". VoiceOver users hear the clearer words; Voice Control users
  saying "sq ft" may not reach the pill. Not decided by desk review: §6 lists the Voice Control check, and if it
  fails, the name becomes "sq ft, per square foot" [H].
- **Eight unit options wrap** (DD-72); at accessibility sizes they stack, one per row (DD-41), never scroll sideways.
- **The unit question** (M-02 variants, DD-73) is announced like the other questions ("A few questions before the
  draft."); focus moves to its title. Each answer is a button named by its visible label ("Say how many rooms", "Set a
  rate per sq ft" read as "Set a rate per square foot" [H], "Skip, add it before issuing").
- **"Quantity missing"** is a text tag, read with the line ("Line 2, Interior painting, quantity missing. Rooms or
  square feet? Answer to price this line."), never shown by colour alone (DD-09). The line has no total, so no
  amount is read.
- **Check this on a measurement** (DD-85, 2026-12-11) [H]: read like any Check this, with the sum in words: "Heard 12 by 14, worked out as 168 square feet, 12 times 14" [H — eng: make sure "×" is read as "times"].
- **Check this on an approximation** (DD-74) reads like any Check this: the tag, then M-31's heard / set reason, with
  units in full ("Heard about 400 square feet, set as 400 square feet").
- Not yet run on a device or in the built app (§6).

### 2.6 The job summary card, sample records (DD-81; added 2026-12-11) [H]

- **The track drawing is decorative.** The dots, rings, checks and connecting line carry nothing VoiceOver needs: the
  track is one element read as **"Step N of 5, <milestone>"**, and the stage is also said in words by the Tag and the
  next-step line, never by fill or colour alone (DD-09). The Badge's symbol, `person.fill` and `arrow.turn.down.right`
  are decorative (DD-68).
- **Each line row is one element:** "Interior painting, 12 hours × $65.00, $780.00" (MF-1's synthetic figures). *2026-12-11:*
  the label now speaks units in full via `unitSpoken` (commit fbc2711), as DD-75 asks.
- **On the live draft editor (Q-107 closed, commit fbc2711):** the header sits above the editor's title, without the
  lines; reading order is the header (title, customer, "Draft · saved", amount, track, next step), then the editor.
  The save state is text, read as written. Same large-text and dark-mode checks as below (§6).
- **The amount** is read with its label ("Total, $1,029.99" kind); the label should come first in one element [H — eng].
- **Large text: needs checking.** The five milestone labels are 12 pt on one row with `numberOfLines={1}`, so at
  accessibility sizes they'll truncate ("Accep…"). Options for the design team: hide the labels under AX sizes and
  keep the "Step N of 5" line visible, or wrap the track onto two rows. The 30 pt amount should scale and wrap, not
  shrink.
- **Dark mode:** the 6% accent tint behind the track and next-step line must keep the text's contrast (as DD-77); the
  "ahead" outline is a non-text graphic but carries no needed information, so 3:1 (WCAG 1.4.11) isn't required.

### 2.7 The welcome-to-Pro slideshow on Home (DD-92, DD-105; R-79, D-94, D-111, S-111; added 2026-12-12, rewritten 2026-12-16 for the PM's redesign; prototype for test builds, e2f1a37) [H]

The PM redesigned the card on 2026-12-15 (DD-105, PRD D-111): no Back, Next, Done, Play or Pause; swipe; an X; 10 seconds
a slide, looping; a picture on each. This section reviews that card **from the code**. Nothing here was run on a device
or with assistive technology. The findings are for the PM to decide; the design isn't changed here. They're our
answer to PRD OQ-57 (7), "is this adequate?".

**Judgement.** VoiceOver users are served well. The weak spot is everyone else who needs more time or can't swipe: the
card **meets WCAG 2.2.2, but only through the X**. *Updated 2026-12-16:* SL-1 is fixed (the PM, "Add the tap"), so the
swipe now has a single-tap alternative (WCAG 2.5.1, Level A). Until then, on our reading, the card didn't meet it.

**What works, as built**
- **The X** is on every slide, 44 pt, named "Close", with the hint "Hides these messages about Pro." Voice Control can
  say "Tap Close". It has no visible word, an exception to DD-68 (as is "Show me" since 2026-12-16, SL-7). My Biz → Plan → "What Pro gives you" brings the
  card back, so closing it doesn't lose the messages. *(Earlier versions of this section said it did; that stopped
  being true with D-99.)*
- **VoiceOver on:** the card never moves by itself, and stops if VoiceOver is turned on mid-show. The title and line are
  one adjustable element with the value "n of 6"; swiping up or down steps through all six and wraps. "Show me" is its
  own button after it.
- **Illustrations** are decorative and hidden from VoiceOver; the title and line carry the meaning (WCAG 1.1.1).
- **Reduce Motion on:** slides change with no slide-in (R-79 AC 8's "without movement"). But see SL-5.
- **It waits** while less than half the card is on screen, under a tip, or while the app isn't active; then the slide gets
  a fresh 10 seconds. It never takes focus and isn't a live region, so Home's own content is heard first.
- **Dynamic Type:** the card keeps the tallest slide's height, so Home below doesn't jump. There's no footer left to wrap.
- **With tips and the walkthrough (OQ-57 (6)):** never on screen together; the walkthrough, then Home's tips, then the card.

**Findings, open for the PM** (severities as §9.1)

| # | Severity | What's weaker | Breaks | Proposed fix [H] | Open item |
|---|---|---|---|---|---|
| SL-1 | ~~**Major**~~ **Fixed 2026-12-16** (Q-203, the PM: "Add the tap"): a tap on the right half of the picture shows the next slide, the left half the one before, both wrapping. Checked by touch on the iPhone simulator; Voice Control, Switch Control and a keyboard aren't checked (§6) | *As found:* **Swiping is the only way for a sighted touch user to change slide.** VoiceOver's actions don't help them. The card does reach every slide by itself, but the user can't go back to one, or on to one, when they want to: up to 50 seconds' wait to see a slide again. Hard with a tremor, gloves, a mounted phone or a head pointer. | WCAG 2.5.1 Pointer Gestures (A): the card reads the direction of the movement, so a swipe is a path-based gesture, and it isn't essential. Read as a plain drag it's 2.5.7 Dragging Movements (AA) instead, which also asks for a single-pointer way. Auto-advance isn't a way for the user to operate it, so we don't count it | A tap does the same with no new buttons: right side of the picture for the next slide, left side for the one before. Or make the "n of 6" counter a 44 pt tap for the next | Q-203 |
| SL-2 | **Major** | **Switch Control, Voice Control and keyboard focus don't stop it.** The hold works only with a finger. A scan or a spoken command can take longer than 10 seconds; "Show me" then belongs to another slide (M-53's opens New, M-54's an estimate) or is gone (M-55), taking focus with it. Whether a keyboard or a switch can step the slides at all is unchecked (§6). PRD D-103 (1) had focus pause it; D-111 reads the PM's "It's always playing" as replacing that, though the PM wasn't asked about these users. | WCAG 2.2.1, 2.4.3; 2.1.1 if the keyboard can't step the slides | Don't move on while Switch Control is on, or while keyboard focus is in the card. React Native doesn't report Switch Control, so it needs a small native check [H — eng]. Voice Control may not be detectable [H — eng]; SL-1's tap and SL-3's longer time help there | Q-204 |
| SL-3 | **Major** | *Updated 2026-12-16: M-54 and M-55 were shortened and now need about 11 s each by the same allowance, so M-53 (13 s) and M-56 (12 s) are the longest; all four are still a little over 10 s.* *As found:* **10 seconds is short for four of the six slides.** By our own allowance (2 seconds to find the card, then 120 words a minute, sized for less confident readers, D-10), M-53 needs 13 s, M-54 and M-55 15 s, M-56 "Coming later" 12 s; the live M-56 about 21 s. At 10 seconds M-54 and M-55 need about 195 words a minute. Larger text gets no longer. The loop softens this: a missed slide comes round again. | WCAG 2.2.1 Timing Adjustable (A): at risk, since the only extension is the hold (SL-4); R-52 | About 15 seconds for M-53 to M-56, longer at accessibility text sizes; or shorter lines | Q-205, Q-168 |
| SL-4 | **Major** (2.2.2 is met) | **No visible way to pause.** WCAG 2.2.2 asks for pause, stop **or hide**, and the X hides the card, so it's met for anyone who can reach the X. But it's all or nothing: someone distracted by movement must close the messages to stop them, and they move again when reopened. Extra reading time means holding a finger down or swiping back, and nothing says so; a long hold is hard for some people and covers part of the card. With a loop, the movement beside Needs action never ends until the card is closed. | WCAG 2.2.2 (A): met through hide; usability for attention and cognitive needs | Without a Play button: stop after one or two full rounds; or let a tap on the text keep that slide until the next swipe, as D-103 first had it | Q-205 |
| SL-5 | Minor | **Reduce Motion still moves on by itself.** The slide-in is gone, but the picture and text still swap every 10 seconds. People who turn this on often want less change, not only less sliding. DD-92 had it wait for the user. | No WCAG AA failure (2.3.3 is AAA and about the animation, which is removed) | With Reduce Motion on, change only when the user swipes or taps. Needs SL-1 | Q-206 |
| SL-6 | Minor | **VoiceOver details.** After a step, the code announces "2 of 6. {title}" and the element's value and name change too, so it may be said twice. After the X, focus isn't moved, so it may land anywhere. The "Pro · n of 6" line isn't a header, so the rotor can't reach the card. | WCAG 2.4.3, 1.3.1 | Keep one of the two announcements; move focus to the next item on Home after the X; give the counter the header trait | For eng, after a device check (§6) |
| SL-7 | Minor | **"Show me" is an icon with no visible word** (the PM, 2026-12-16, to shorten the card). People may not guess what the arrow does, and Voice Control users can't see the name to say. It also sits on the right half of the picture, where a near miss shows the next slide. | No WCAG AA failure: it's named "Show me", 44 pt, and its outline is strong | Watch for it in the Phase 0 sessions; a short visible word beside the arrow if people miss it | None |

**SL-1, the one we asked for first, is fixed (2026-12-16).** SL-2 comes next.

**History (DD-92; superseded 2026-12-15 by DD-105).** From 2026-12-12 to 2026-12-15 this section specified: an interval
per slide from its word count (8 to 17 s, about 73 s in one pass, 1.5 times longer at accessibility text sizes); a visible
Pause and Play; a pause on any touch or focus (D-103), resumed only on Play; no movement with VoiceOver or Switch Control;
waiting for Play with Reduce Motion; one pass with no loop; and 44 pt Back, Next, Done and Close buttons, with swipe as a
shortcut only (which is how it met 2.5.1). It proposed keeping the visible Pause (Q-196); the PM decided against it.
The full text is in this file at commit 89bca72.

## 3. Contrast

GO Mobile light roles plus Keel's accent (DD-18). Ratios computed with the WCAG formula.

| Pair | Ratio | Needs | Result |
|---|---|---|---|
| White text on accent #1F4FB8 (GoButton, New, avatar) | 7.32:1 | 4.5:1 | Pass |
| White text on pressed #183E91 | 9.83:1 | 4.5:1 | Pass |
| Accent text on background #FCFDFD (wordmark, links, phone link) | 7.18:1 | 4.5:1 | Pass |
| Accent text on surface #F0F6F4 (selected row) | 6.69:1 | 4.5:1 | Pass |
| Accent as a mark (tab indicator, focus ring, walkthrough bar, selected-row bar) on background / surface | 7.18:1 / 6.69:1 | 3:1 | Pass |
| Body and helper text #232925 on background / surface | 14.56:1 / 13.56:1 | 4.5:1 | Pass |
| Tip and strong status tag (background on #232925) | 14.56:1 | 4.5:1 | Pass |
| GO borderColor #627C72 as a control border, on background / surface | 4.44:1 / 4.13:1 | 3:1 | Pass |
| **GO borderColor as small text** | **4.44:1** | 4.5:1 | **Fail — so it isn't used for text.** Helper text uses GO `color`. Proposed role `colorMuted` (GO gap) |
| Lock-screen notification text (white on 16% white over #1a1628) | 10.85:1 | 4.5:1 | Pass (a mock of iOS) |
| Dark: #0A1A3D on accent #8CB2FF / on pressed #6F9BF5 | 8.08:1 / 6.26:1 | 4.5:1 | Pass, documented, not rendered |
| Dark: #8CB2FF on GO dark background #040605 / surface #182420 | 9.61:1 / 7.57:1 | 3:1 (and 4.5:1 as text) | Pass, documented, not rendered (identity guideline §7) |

**Disabled controls** keep full-contrast text and add a border and the not-allowed state; they don't rely
on fading. WCAG exempts disabled controls, but Jess still has to be able to read them.

## 4. Dynamic Type (R-52)

GO Mobile has no Dynamic Type tokens (a GO gap). The prototype simulates it under **Simulate → Text size**:
"Accessibility size 1" scales the GO type roles about 1.35×, "Largest" about 2× [H — the real iOS ramp is
larger at AX5: Body goes from 17 to 53 pt, so check on a device].

What changes at the larger sizes:

- **Label and value rows stack** (money rows, key-value rows, line totals, headers), so an amount never
  sits squeezed beside a long label.
- **Side-by-side buttons stack** (two-up actions, tip buttons, line actions, permission buttons).
- **Buttons grow** to 52 pt and keep their padding; the microphone grows to 160 pt.
- **Tags wrap** instead of truncating.
- **Tab labels don't grow,** as on iOS. The build must support the **Large Content Viewer** (long-press a
  tab to see it large) [H — eng].
- **The PDF preview keeps its own size:** it's the document, not interface text. People pinch to zoom it
  [H].

**Result:** no horizontal overflow in any of the 120 states at either simulated size. Vertical scrolling
gets longer, as expected. Not checked: truncation in the built app, and whether every sheet still shows
its main action without scrolling at AX5 (§6).

## 5. Tips, the walkthrough and help (R-61, R-62)

- **Announced.** Each tip is announced as it appears, with "Tip n of N" and its text. The tip itself is a
  `note` named "Tip n of N", so VoiceOver users can find it again by swiping.
- **Non-blocking.** Focus stays where it was. A tap outside, or Esc, closes that screen's tips. Next and
  Got it are 44 pt.
- **Never covers its control.** It sits below the control, or above it when there's no room.
- **Re-anchors** after a size class change (iPhone to iPad), a rotation or a window resize, and after a
  text-size change, because it's placed again after every render and on resize.
- **Never on** a gate, approval, the paywall, onboarding or during the walkthrough. The new D-33 to
  D-37 and F-14 to F-22 screens add no tips (§4 of the copy deck).
- **"?" on every main screen** is 44 pt, named "Help: steps for this screen", and opens text steps that
  work offline. *2026-12-11: the "?" is replaced by Ask AI on each screen (decided by the PM 2026-12-11; in PRD R-62 since v8.6, D-69). Ask AI's accessible name must include its visible label (WCAG 2.5.3); My Biz → Help still opens the written steps, offline too (log row 27), so text steps stay reachable without a connection.* *What Ask AI itself shows offline is still open (Q-89): until it's answered, the offline steps are two taps away (My Biz, then Help), not one tap from each screen.*
- **As built (DD-87, commit 8461dc7, 2026-12-11) [H].** Announced as "Tip 1 of 2: …"; nothing is dimmed and the
  control keeps a 3 pt ring in the action colour (the ring is decorative; the tip text says which control); no fade
  with Reduce Motion; re-anchors on rotation and resize; Skip tips has the hint "Turns off all remaining tips."; Next
  and Got it are GoButtons. **Differs from the rule above:** the tip is a modal layer and its bubble is
  `accessibilityViewIsModal`, so **VoiceOver focus moves into the tip** rather than staying where it was, and a tap
  outside closes the tip instead of reaching the control beneath. That may be easier for VoiceOver users (the tip is
  where focus is) but it isn't DD-06's "non-blocking"; Q-117 decides. Show tips again (My Biz → Help) is a button
  whose result is announced: "Tips will show again as you open each screen." [H]
- **The walkthrough bar** is a region named "Walkthrough"; Leave is a 44 pt control.

## 6. Not run (needs a device or the built app)

| Check | Why it can't be run here | Owner |
|---|---|---|
| VoiceOver walkthrough of the main loop and of the refund, decline and revise flows, on iPhone and iPad | Needs the built app with real accessibility traits | Eng + design, Phase 1 |
| The real Dynamic Type ramp, AX1 to AX5, including sheets showing their main action | The prototype simulates 1.35× and 2×; AX5 is about 3× | Eng + design |
| Large Content Viewer on the tab bar | System feature | Eng |
| Voice Control: every control reachable by its visible name | Needs iOS Voice Control | Design |
| Switch Control and full keyboard access order in two columns | Needs a device and a keyboard | Eng |
| Right-click menus on iPad (R-64) | Not prototyped | Design, next pass |
| Notification content extension: the expanded notification's label and action (Q-39) | Needs the extension | Eng |
| Dark mode contrast as rendered (Q-20) | Light only, by decision. *The computed plum figures pass and D-45's [H] is cleared (2026-12-11, PRD v8.5); not yet checked on a device or in the built app* | Design, if dark ships in V1 |
| Reduced transparency and Increase contrast | System settings | Eng |
| Empty-state cards (DD-67): VoiceOver reads one element, title then detail, and skips the drawing; the drawing in dark mode and at large text sizes | Needs the built app on a device | Design + eng |
| Icons (DD-68): VoiceOver skips every SF Symbol and reads each label once; the "How Keel works" steps read in order; symbols at the largest text sizes and in dark mode; Voice Control reaches each control by its visible name | Needs the built app on a device | Design + eng |
| Units (DD-72, DD-75): VoiceOver reads "square feet", "linear feet", "rooms" on lines, totals and pills; Voice Control reaches the "sq ft" pill by saying "sq ft" (WCAG 2.5.3); eight pills wrapping and stacking at AX sizes | Needs the built app on a device with VoiceOver and Voice Control | Design + eng |
| Free banner insight card (DD-77): reads as its plain contents (title, line, button) now that the `summary` role is dropped (ec4b7f8); text contrast on the tinted surface in light and dark; the card at AX sizes (button stacks under the text) | Needs the built app on a device | Design + eng |
| Ways back (DD-78 to DD-80): VoiceOver reaches the bar after the page and its back first; the escape gesture matches the bar's top action; Voice Control reaches "Back to …" by name with names hidden; the bar covering list-row values at a tab's top level in sample records (Q-106) at large text sizes | Needs the built app on a device | Design + eng |
| Job summary card (DD-81; sample records and, since Q-107, the live draft editor): the track reads as one "Step N of 5" element; milestone labels at AX1 to AX5 (12 pt, one row, truncating); the 30 pt amount at large sizes; the tinted panel's contrast in dark mode | Needs the built app on a device | Design + eng |
| Chat screens (DD-83): the bar pinned above the message box with the keyboard up, at AX sizes; the gutter matching the bar's real width; VoiceOver order (messages, bar, message box) (Q-108) | Needs the built app on a device | Design + eng |
| Ask AI in the bar (DD-86): order (back first, Ask AI last); Voice Control reaches "Ask AI" by name on the tabs and in the editor; target size with the phone mounted in a car (Q-112); the bar covering Home's content (Q-106) at large text | Needs the built app on a device, and a car mount for Q-112 | Design + eng |
| First-run tips (DD-87): VoiceOver focus into the modal tip and back to the control after Got it or Skip tips; the bubble and ring at AX sizes and in landscape; the tall-control placement (inside the top, no arrow) with VoiceOver; tap-outside behaviour (Q-117) | Needs the built app on a device | Design + eng |
| Welcome-to-Pro card (DD-105): VoiceOver reads the slide as one adjustable element, steps with a swipe up or down and says each new slide once; focus after the X (SL-6); no announcement on Home load; it never moves with VoiceOver on, or after VoiceOver is turned on mid-show | Needs the built app on a device | Eng + design |
| Welcome-to-Pro card at AX5: nothing is cut off with the illustration above the text; the X and the pictures in dark mode; Reduce Motion changes slides with no movement (DD-105) | Needs the built app on a device | Eng + design |
| Welcome-to-Pro auto-advance (DD-105): 10 seconds a slide, looping; stops while a finger is held, off screen, under a tip and in the background. Switch Control, Voice Control and Full Keyboard Access: can each step the slides, press Show me before it changes, and reach the X (SL-2) | Needs the built app on a device | Eng + design |
| Reading level of the copy deck (target about grade 6 [H]) | Needs a review with real users | Research, Phase 0 |

## 7. Fixes made in this pass

1. **Microphone label** matched to its visible text: "Tap to talk".
2. **Help button label** now says what it opens: "Help: steps for this screen".
3. **Phone link** on customer detail made a 44 pt target.
4. **Tips re-anchor** on window resize as well as on re-render.
5. **Text-size simulation** added, with rows, buttons and tags that stack or wrap at accessibility sizes.
6. **Field errors** move focus to the first field with an error and link the error to the field.

## 8. Build notes for engineering

- Give every status tag and money row an accessibility label that reads naturally: "Net received,
  $968.88", not "Net received $968.88 Payments minus refunds" run together.
- Announce status changes with `AccessibilityInfo.announceForAccessibility` (or the platform's
  equivalent), using the copy deck's announcement text.
- Mark the current tab with the selected trait; mark sheets as modal.
- Keep focus where the user was after a toast; move focus into a sheet when it opens and back to the
  control that opened it when it closes.
- Respect Reduce Motion for the walkthrough highlight and progress animations.
- **Locked actions (§2.4, DD-70):** add a `locked` prop to the GoButton call site, the ActionStack item and the New
  pill that swaps the leading symbol for `lock.fill`, appends ", needs Pro" to `accessibilityLabel`, sets the hint
  "Opens what Pro adds." and routes the press to the upgrade screen. Never pass `disabled` for a lock.
- **Units (§2.5, DD-75):** keep using `unitSpoken` / `unitSpokenName` for every line, total and rate label that
  shows a unit, including the unit question's text and the "Quantity missing" tag; if the Voice Control check (§6)
  fails, make the pill's name "sq ft, per square foot" (visible text first).
- **Welcome-to-Pro card (§2.7, DD-105; built for test builds in e2f1a37):** keep what's built: one 10-second timer,
  restarted on every change, run only while the app is `active` (`AppState`), at least half the card is on screen and no
  tip is over it; never while a finger is on the card or `isScreenReaderEnabled()` is true, and stopped on
  `screenReaderChanged`; no slide-in with `isReduceMotionEnabled()`; the slide as one `adjustable` element; illustrations
  hidden from VoiceOver; not a live region; a horizontal swipe that doesn't block Home's vertical scroll. SL-1's tap is built
  (2026-12-16): each half of the picture is a button named "Previous" or "Next" [H], hidden while VoiceOver is on; a hold
  over 350 ms doesn't count as a tap. **Don't build SL-2 to SL-5's fixes until the PM decides** (Q-204 to Q-206); SL-6 can be fixed after a device check. *Until
  2026-12-15 this note described DD-92's card: a timer per slide, Pause and Play, Back, Next and Done, no loop, never
  started under Switch Control, and waiting for Play with Reduce Motion.*

## 9. Review of the builds since 13 Dec (2026-12-14; branch design/keel-mvp-1-review, from main 00cd868)

Approved by the PM (2026-12-14). A **code reading** of the screens built since 13 Dec, against WCAG 2.2 AA on iOS,
`ux-copy.md` and the design doc's decisions (DD-94 to DD-102). Nothing was run on a device: VoiceOver, Dynamic Type at
AX5, contrast in dark mode and Switch Control are still device checks (§6). Findings are for eng to fix; no code was
changed here. Line numbers are at 00cd868, in `keel/src/`.

**Scope:** `PaymentScreens.tsx`, `payments.ts`; `CostScreens.tsx`, `costs.ts`, `jobCosts.ts`, `receipts.ts`,
`HomeSections.tsx`, `DateStepper.tsx` and the Home parts of `DraftWorkspace.tsx`; `CustomerScreens.tsx`, `customers.ts`;
`RateScreens.tsx`, `rates.ts`; `popoverAnchor.tsx`, `ui.tsx`.

**What's right:** 44 pt targets throughout (GoButton md, Choice, ListRow 56 pt, the date stepper); no meaning by colour
alone (Loss is a tag, a row label and a sentence; Choice shows a check mark and weight); Reduce Motion respected by the
footer and the Q-190 scroll; destructive deletes confirmed with the destructive style, and deletions kept as audit
lines (DD-94, DD-95); rate matching as DD-98 says (every word, unit match, a tie prices nothing); "Labor" on screen and
"Tap again to clear." (DD-101); the receipt's location removed and the photo kept on the device (DD-100); "Which
{name}?" as DD-102 says, except finding 1.

### 9.1 Findings

| # | Severity | Where | What's wrong | Breaks | Recommended fix |
|---|---|---|---|---|---|
| 1 | **Blocker** | `CustomerScreens.tsx:183` with `ui.tsx:352` | "Link here" is a GoButton inside a ListRow's Pressable. The row is one accessible element named by its title, so VoiceOver (and Switch Control's item mode) can't reach "Link here": a VoiceOver user can open the job but can never link it (DD-102). | WCAG 4.1.2, 2.1.1 (through assistive tech); DD-102 | Don't nest a control in a pressable row: render the row without `onPress` and put "Open job" and "Link here" as two buttons beneath it, or give ListRow `accessibilityActions` (custom actions "Link here", "Open job") with `onAccessibilityAction`. ListRow is Keel's own (`ui.tsx`), so this is a Keel fix |
| 2 | Major | `ui.tsx:352` (ListRow) | A pressable row's accessible name defaults to its **title only**; `detail`, `extra` (tags) and `trailing` are hidden. Heard as a title alone: Home's Needs action ("INV-0003 is overdue", without the amount, the days or the Overdue tag, `HomeSections.tsx:48`); the rate list and **Add from saved rates**, where the price and unit are never heard before picking (`RateScreens.tsx:46, 135`); customers' "Owes" and last job (`CustomerScreens.tsx:75`); a customer's jobs and amounts (`:168`). | WCAG 1.3.1, 4.1.2 | Default the name to title, detail and any tag text joined with commas; let callers pass a spoken detail (units spoken, see 16) |
| 3 | Major | `ui.tsx:186, 265`; `DraftWorkspace.tsx:554, 586, 593, 600`; `CostScreens.tsx:365-366`; `CustomerScreens.tsx:55, 69, 138`; `RateScreens.tsx:34, 44`; `PaymentScreens.tsx:85` | Status and error text relies on `accessibilityLiveRegion`, which **iOS ignores** (Android only). Not announced on iPhone or iPad: "Cost saved. It's on Home until you link it to a job." and "Cost added to {job}: {amount}." after Add a cost from New; "Costs reminders are back on."; every customer notice (saved, archived, restored, deleted, "{title} is linked to this {name}."); rate notices; "No customers match."; field errors that appear on Save (the cost amount, the payment amount, "Choose how you were paid."). | WCAG 4.1.3, 3.3.1 | In `Helper live` and in `Field` when `error` appears or changes, call `AccessibilityInfo.announceForAccessibility` (an effect keyed on the text). Keep `accessibilityLiveRegion` for Android |
| 4 | Major | `ui.tsx:257` (Field) | A field's error is put in `accessibilityHint`, which VoiceOver reads last, after a pause, and not at all when hints are turned off. | WCAG 3.3.1, 1.3.1 | Put the error in the value, read straight after the name: `accessibilityValue` text "{value}, error: {error}" while there's an error; keep `accessibilityHint` for the hint |
| 5 | Major | `CustomerScreens.tsx:56-59`; `RateScreens.tsx:35-38` | Active / Archived is two GoButtons; which one is on is shown only by the primary style. VoiceOver says "Active, button" for both states. | WCAG 1.3.1, 4.1.2 | Use Keel's `Choice` (a radiogroup with the selected state, `ui.tsx:275`) for the filter. GoButton has no selected state: a design-system gap (9.2) |
| 6 | Major | `PaymentScreens.tsx:41, 110`; `CostScreens.tsx:85`; `CustomerScreens.tsx:228`; `RateScreens.tsx:64`; none on `UnlinkedCostsScreen`, `RatePicker`, `CustomerList`, `CustomerDetail` | Screens replace each other in place (no navigator). Each form **announces** its title, but VoiceOver focus isn't moved, so it stays on an element that no longer exists and lands somewhere arbitrary; the list and detail screens announce nothing. After a sheet or alert closes on a deleted row (a payment, a cost), focus is lost the same way. | WCAG 2.4.3, 4.1.3 | On mount, move focus to the screen's Title (`AccessibilityInfo.setAccessibilityFocus(findNodeHandle(ref))`; Title in `ui.tsx` forwards a ref). After a delete, focus the card's header (Payments, What this job made) |
| 7 | Major | `PaymentScreens.tsx:176-179` | The payment or refund confirmation, with **Undo**, disappears after 8 seconds unless VoiceOver is on. Switch Control, Voice Control and Full Keyboard Access users, and anyone slow, lose Undo. | WCAG 2.2.1; M-15, D-50 (Undo) | Keep it until Done or until the user leaves the invoice; if a timer stays, also skip it for Switch Control and pause it while the card has focus. Whether Undo should last longer is a PM question (9.3) |
| 8 | Major | `PaymentScreens.tsx:155-157` | The secondary "Record {net} refund" button shows when the amount **already equals** net received and sets the same amount: it does nothing, and it has the same name as the primary action in the action bar, which records. `ux-copy.md` §3.19 puts it in the **over** state ("That's more than you received…" then "Record {net} refund"), to set the most. | WCAG 2.4.6, 3.2.4; ux-copy §3.19 | Show it when `check.over`, labelled so it isn't the primary's name (for example "Use {net}, the most you can refund" [H — copy]); never when the amount is already net |
| 9 | Major | `PaymentScreens.tsx:260`; `CostScreens.tsx:249` | A payment or refund row's accessible name drops the note and "+ {extra} change or tip, not counted"; a cost row's drops the note and "edited {date}". | WCAG 1.3.1 | Build the name from everything the Helper line shows |
| 10 | Major | `popoverAnchor.tsx:19, 30-36` | The iPad popover points at the **last touch**. VoiceOver, Switch Control, Voice Control and a keyboard activate controls without a touch, so the share chooser, share sheet and receipt action sheet point at wherever the user last touched, or at a control from an earlier screen. `last` is never cleared. DD-99 says it's "always the control that opened them", which holds only for touch. | DD-99; WCAG 3.2 predictability (not a strict failure) | Anchor to the pressed control's own frame (`measureInWindow` on its ref, passed by the caller), falling back to UIKit's default; clear `last` after each use |
| 11 | Major | `HomeSections.tsx:57-63` | Home's costs cards (M-30) name the job only in a Helper **above** the card; the card's "Add cost" and "Not for this job" don't say which job. With two paid jobs, VoiceOver hears identical cards and buttons. | WCAG 2.4.6, 1.3.1 | Put the job inside the card, as its title ("Add what {job} cost?" [H — copy]) or as a header in the card; at least make the card one group whose name includes the job |
| 12 | Minor | `CostScreens.tsx:267, 287, 304`; `:259` vs `:376` | One action, three names: "Add a cost" (profit card), "Add costs" (free prompt), "Add cost" (quiet card). Delete is secondary on the profit card and ghost on Costs not linked. | WCAG 3.2.4; consistency | One label ("Add a cost" [H — copy]) and one Delete style. A copy decision (9.3) |
| 13 | Minor | `CostScreens.tsx:49-53` | Job picker rows: the name is "{title}, selected" (VoiceOver also reads the selected state, so it's said twice) and drops the customer, so two jobs with the same title can't be told apart. The "Chosen" tag uses `flag`, which `ui.tsx:209` keeps for statuses that block issuing. | WCAG 1.3.1; `ui.tsx` Tag rule | Name "{title}, {customer}" and rely on `accessibilityState.selected`; drop `flag` on Chosen |
| 14 | Minor | `CostScreens.tsx:212, 226, 231` | Rows whose value is "—" (Billed before invoicing, Costs recorded with none, Profit before invoicing) are read with a dash. | WCAG 1.3.1 | Pass `spoken` ("Billed, not yet", "Costs recorded, none") |
| 15 | Minor | `DateStepper.tsx:23-25` | Day before / Day after change the date, but the new date isn't announced; focus stays on the button. | WCAG 4.1.3 | Announce the new label after each step |
| 16 | Minor | `RateScreens.tsx:103, 104, 17` | The Unit choice has no `speak`, and "Rate per sq ft" and the rate line are read letter by letter. §2.5 asks for `unitSpoken` / `unitSpokenName` on every unit label. | §2.5 of this review; WCAG 1.3.1 | Pass `speak` and spoken labels, as the line editor does |
| 17 | Minor | `CostScreens.tsx:158` | The receipt preview has a label but isn't `accessible`, so VoiceOver may skip it. | WCAG 1.1.1 | `accessible accessibilityRole="image"` |
| 18 | Minor | `DraftWorkspace.tsx:1156-1159` | Q-190's scroll uses the line's `y` inside its parent, which is the scroll content's top only if nothing sits above the lines; VoiceOver focus isn't moved to the added line (only announced). | DD-101; WCAG 2.4.3 | Measure relative to the scroll content (`measureLayout`), and move focus to the new line |
| 19 | Minor | `DraftWorkspace.tsx:554, 586, 593, 600` | Notices after a save on Home and My Biz are muted 14 pt Helper text, while the job screen shows the same kind of message as a Notice with an icon ("Cost added", IssuedEstimate). | Consistency | Use Notice for confirmations everywhere |
| 20 | Minor | `HomeSections.tsx:76` | This month's Outstanding note says "… · the same as Invoices" or "The same as Invoices → Unpaid". | Consistency; ux-copy §3.21 | One wording, "the same as Invoices → Unpaid" |
| 21 | Minor | `ui.tsx:248` | Return submits on any iPad, including with the **on-screen** keyboard, where the half-filled-form risk DD-99 avoids on iPhone also applies. | DD-99 | Product note only (Q-189 decided iPad only); see 9.3 |
| 22 | Minor (doc) | `PaymentScreens.tsx:46, 76, 247-251`; `payments.ts:101-112`; `CustomerScreens.tsx:113, 262`; `RateScreens.tsx:94, 131`; `CustomerScreens.tsx:51, 130`; `CostScreens.tsx:360`; `HomeSections.tsx:49` | On-screen strings not in `ux-copy.md`: the over-balance notice's body; "Choose how you were paid." (ux-copy has "…first." as the hint); the payment and refund validation lines; the Payments card notes ("Recorded by you (manual)", "Back to the customer", "Payments minus refunds"); Archive's "{name} still owes {amount}…" paragraph; "Save customer", "Save changes", "Save rate"; "Back to My Biz", "Back to Customers", "Back to the draft", "Back to Home"; Home rows' "{job} · {detail}". | ux-copy (as-built record) | `ux-lead` adds them to §3.19, §3.21 to §3.23 in the next copy pass; no code change |

### 9.2 Design-system gaps (GO design system, shared with Listly; not for Keel to change)

1. **GoButton has no `accessibilityLabel` or `accessibilityHint` override** (already Q-200). Repeated names with no
   context: "Delete" on each payment, refund and cost; "Edit" on each cost; "Link here"; "Call", "Text", "Email".
2. **GoButton has no selected state, and GO has no segmented control** (with the existing pill-choice gap, design doc
   §10.2). Needed for Active / Archived (finding 5).
3. **GoButton has no pointer hover state.** DD-99's hover is on Keel's ListRow and ActionStack only; GoButtons in cards
   show none on iPad with a trackpad.
4. **No confirmation-with-Undo pattern** (a toast or snackbar with a lifetime rule and focus handling). Keel composes one
   (finding 7).
5. **GoCard has no header slot or accessible grouping**, so a card's actions can't carry the card's subject
   (finding 11).

### 9.3 Product and copy questions for the PM (not decided here)

1. **How long Undo lasts** after recording a payment or refund (finding 7): until Done, or a timer? (M-15, D-50.)
2. **One label for adding a cost** ("Add a cost", "Add costs", "Add cost"; finding 12) [H — copy].
3. **Name the job on Home's costs card** ("Add what {job} cost?"; finding 11) [H — copy].
4. **"Stop reminding me"** is first person, against ux-copy §1; the My Biz row was reworded on 14 Dec (7d20582) but the
   button and its confirmation keep "me" [H — copy].
5. **Return on iPad's on-screen keyboard** submits too (finding 21): acceptable under Q-189's "iPad only"?
6. **Receipt photos after a cost is deleted, or a photo replaced or removed**: the file stays on the phone (kept for the
   history). Receipts can show card digits (D-58). Keep, or delete with the cost? [TBD — PM; eng lead for storage]

### 9.4 Not checked here (needs the built app; added to §6)

Contrast of muted text, tags and the Loss tag in dark mode; AX5 layouts of the Payments card, profit card and "Which
{name}?" rows with a trailing button; VoiceOver order on Home with Needs action, costs cards and This month together;
Switch Control on the date stepper; the iPad popovers with VoiceOver and a keyboard.
