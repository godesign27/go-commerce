---
type: design
product: go-commerce-keel
feature: keel
aliases: [Keel MVP 1, Keel V1, keel-mvp-1]
status: draft
author: ux-lead (accessibility-review)
created: 2026-11-29
updated: 2026-12-12 # Q-158 closed ("Say Coming later"): §2.7 six slides, "of 6", M-56 (b) interval rechecked. Earlier the same day: Welcome-to-Pro slides auto-advance (the PM, "Auto-advance"; DD-92 revised): §2.7 rewritten for auto-advance (interval, Pause/Play, stop rules, VoiceOver, Switch Control, Reduce Motion, off screen, last slide) [H]; §6 row; §8 note. Earlier the same day: Welcome-to-Pro slideshow (design doc DD-92; R-79, D-94, S-111; not built): new §2.7, proposals for OQ-57 (3), (6) and (7) [H]; §6 rows; §8 build note. Earlier, 2026-12-11: First-run tips built (DD-87, commit 8461dc7): §5 notes on the build, focus moving into the tip (Q-117); §6 checks. Earlier the same day: Ask AI in the action bar (DD-86, commit fb8a2c3): §2.1 order and names, §6 checks. Earlier the same day: Four PM decisions (commit 82f221f): §2.1 chat-screen controls in the action bar (DD-83), §2.4 sample tag dropped (DD-82), §2.5 measurement Check this (DD-85), §6 checks. Earlier the same day: Q-107 answered: the job summary header on the live draft editor too (DD-81, commit fbc2711); §2.6 updated, the unit build note done. Earlier the same day: The job summary card in sample records (DD-81, commit 677f3ad): new §2.6, §6 checks. Earlier the same day: Every way back in the action bar (DD-78 to DD-80, commit 1c3b6c9): §2.1 reading order and names, §2.4 Leave sample records and Not now, §6 checks. Earlier the same day: Free banner card: accessibilityRole "summary" dropped (commit ec4b7f8), §2.4 and §6 updated. Earlier the same day: PM app changes (commit c2df3b9): §2.4 notes on the Free banner insight card and the sample records bar (DD-76, DD-77) [H]; §6 device check. Earlier the same day: PRD v9.2, D-82: new §2.5, units read in full, the unit question and the "Quantity missing" line state (DD-72 to DD-75) [H]; §6 device checks; §8 build note. Earlier the same day: Free plan tightened (log rows 42 to 45): new §2.4, locked actions and the Pro upgrade screen (DD-69 to DD-71) [H]; §8 build notes. Earlier the same day, notes only: icons are decorative and every control keeps a text label (DD-68, commit de209a4; §2.1, §6). Earlier the same day, notes only: PM decisions on PRD v8.6 (log row 27): My Biz → Help stays and opens the written steps offline (§2.1, §5); the PRD-conflict notes cleared (R-62 rewritten in v8.6, D-69); empty-state drawings (DD-67) added to §2.1 and §6. Earlier the same day, notes only: the "?" is replaced by Ask AI on each screen (PM decision log row 24; decided by the PM 2026-12-11, PRD R-62 not yet changed); the dark accent's [H] is cleared (log row 25, PRD v8.5), still not checked as rendered. Earlier, 2026-12-10, note only: the accent is now plum #8E2C8A (PRD D-45, design DD-45); the #1F4FB8 rows below are history, recomputed plum figures are in ux-keel-design.md DD-45. The review itself wasn't re-run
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

### 2.7 The welcome-to-Pro slideshow on Home (DD-92; R-79, D-94, S-111; added 2026-12-12, revised the same day for auto-advance; not built) [H]

The PM chose auto-advance (2026-12-12, "Auto-advance"; Q-167 closed). The proposals below keep it accessible; none is
tested, and all are [H]. *Until this revision, this section held that with no auto-advance no pause control was
needed. That no longer applies.*

- **Interval, per slide.** 2 seconds to find the card, plus the slide's words (title, lines and action label; not the
  overline) at **120 words a minute**, rounded up, **never under 8 seconds**. 120 a minute is about half a typical
  adult's silent reading speed: sized for the copy deck's grade 6 target, less confident readers (D-10) and a glance
  between jobs. With the copy in `ux-copy.md` §3.17: M-51 8 s, M-52 9 s, M-54 17 s, M-53 12 s, M-55 15 s, M-56 live
  about 21 s once a channel is live, M-56 "Coming later" (variant (b), chosen; 19 words) 12 s; today's six slides take
  about 73 s in one pass. **At accessibility text sizes (AX1 and up), 1.5 times longer.** A single figure
  for every slide, if one is wanted: **21 seconds**. Phase 0 tests both (Q-168).
- **Pause and Play (WCAG 2.2.2).** The card moves for more than 5 seconds beside other content, so it needs a way to
  pause, stop or hide it. **Pause** is visible on the card from the first slide, first in the footer, GoButton ghost
  md, 44 pt, with `pause.fill` beside the word; it becomes **Play**. Close also hides the card, but it throws the
  messages away, so it isn't the only way to stop: a user who wants to read needs Pause. Play gives the current slide
  a full interval before moving on. Pause and Play swap in place, so focus stays on the control.
- **Stops for good on any touch.** A tap anywhere on the card, a swipe on it, Next, Back, the slide's action, Pause, or
  keyboard focus moving into the card **stops auto-advance for good**, not for a few seconds. Only Play starts it
  again; it doesn't restart by itself, on this visit or the next. A user reading or deciding is never overtaken.
- **VoiceOver on:** auto-advance **never starts**, Pause/Play isn't shown, and the card works by Next and Back; content
  never changes under VoiceOver focus or mid-sentence. If VoiceOver is turned on mid-show, it stops at once
  (`AccessibilityInfo` `screenReaderChanged`).
- **Switch Control on:** the same as VoiceOver: never starts, no Pause/Play, Next and Back only. A scan takes time, and
  a slide changing under the scan cursor would move the target. Stops at once if turned on mid-show.
- **Reduce Motion on:** auto-advance **doesn't start**, but **Play** is shown, so it's the user's choice. Slides then
  swap with no slide and no fade (as the tips, DD-87). With Reduce Motion off, a short horizontal move [TBD — design
  team; GO has no motion value for it, §10.2].
- **Off screen and in the background.** The timer runs only while Home is showing, the app is active, at least half the
  card is on screen, and no sheet, alert or tip is over it. When any stops being true, the timer stops; when they're
  all true again, the current slide gets a full interval, so a slide never changes as it comes back into view.
- **After the last slide: no loop.** One pass, then it stops on the last slide; Pause/Play is hidden, Back still works,
  and the card stays until Done or Close. Movement that ends is easier on attention than movement that never does.
- **VoiceOver order and focus.** Home reads Needs action first, then the card, then This month (R-38). The card never
  takes focus when Home opens and isn't a live region, so a user arriving on Home hears their work first. Under
  VoiceOver nothing moves on by itself, so nothing is announced unasked. The overline "Pro · 1 of 6" is a header, for
  the rotor. After Next or Back, focus moves to the new slide's overline and VoiceOver reads "2 of 6. {title}", then
  the line. After Done or Close, focus moves to the next item on Home (This month's heading, or the first Recent jobs
  row) [H], never to the top of the screen.
- **Swipe is a shortcut only (WCAG 2.5.1).** Every move has a button: Pause or Play, Back, Next, Done, Close, each
  44 pt; each is its own element.
- **Names.** Close and Done have the hint "Hides these messages about Pro." Pause: "Stops the slides moving on by
  themselves." Play: "Moves to the next slide after a few seconds." Names are the visible words, for Voice Control. A
  slide's action names its outcome ("Set up the briefing" opens the opt-in; nothing is turned on, R-72). Icons sit
  beside words only (DD-68) and are hidden from VoiceOver.
- **Dynamic Type.** The card grows with text size; its height is the tallest slide's at the current size, so nothing is
  cut off and Home below doesn't jump. At accessibility sizes the footer wraps onto two rows (Pause or Play, Back and
  Next; then Close) [H]; the action stays above them. Intervals lengthen 1.5 times (above).
- **With tips and the walkthrough (OQ-57 (6)).** Never on screen together: the walkthrough, then Home's tips, then the
  card (DD-92). Auto-advance starts only once the card is the only guide showing.
- **iPad.** At regular width the card spans Home's single wider column (DD-11). A hardware keyboard reaches Pause, Back,
  Next and Close in order with Tab, and focus entering the card stops auto-advance; Esc doesn't close it [H].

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
| Welcome-to-Pro card (DD-92): VoiceOver focus after Next, Back, Done and Close; no announcement on Home load | Needs the built app | Eng + design |
| Welcome-to-Pro card at AX5: the footer wraps and nothing is cut off; Reduce Motion swaps slides with no movement | Needs the built app | Eng + design |
| Welcome-to-Pro auto-advance (DD-92): never starts with VoiceOver or Switch Control, stops when either is turned on mid-show, waits for Play with Reduce Motion, stops off screen and in the background, stops for good on a touch, ends on the last slide | Needs the built app | Eng + design |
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
- **Welcome-to-Pro card (§2.7, DD-92; not built):** compose it from GoCard and GoButton only (no third-party carousel);
  *revised 2026-12-12 for auto-advance:* one timer per slide (interval per DD-92), run only while Home is showing, the app
  is `active` (`AppState`), at least half the card is on screen and nothing is over it; never start it when
  `isScreenReaderEnabled()` or `isSwitchControlEnabled()` is true, and stop it on `screenReaderChanged` /
  `switchControlChanged`; with `isReduceMotionEnabled()`, start stopped (Play) and swap slides with no transition;
  stop it for good on any touch, swipe, control press or keyboard focus inside the card; no loop; move VoiceOver focus
  with `AccessibilityInfo.setAccessibilityFocus` to the new overline after Next or Back, and to the next Home item after
  Done or Close; give the overline `accessibilityRole="header"`; don't make the card a live region; let a horizontal
  swipe on the card change slides without blocking Home's vertical scroll.
