# Keel: where things stand and what's next

Handoff notes for picking Keel up on another computer. Last updated 14 Dec 2026 on `design/keel-mvp-1-followups`. Keel's earlier work is merged into `main` (PRs #5 and #6), so start new work from `main`. [DEVELOPMENT.md](DEVELOPMENT.md) has the full picture of what runs. This file covers only the latest round and what to do next.

## Set up on a new computer

1. Clone **outside any iCloud-synced folder** (not Desktop or Documents with iCloud on). On the iCloud Desktop, file reads stalled for minutes and Expo never started. `~/Code` works.
   ```bash
   git clone --branch main https://github.com/godesign27/go-commerce.git ~/Code/go-commerce-keel-detailed
   cd ~/Code/go-commerce-keel-detailed/keel && npm ci
   ```
2. `keel/ios/` isn't in git (and must never be committed), so build the native app once on that machine: `npm run ios` (`expo run:ios`). It needs Xcode and a simulator. After that, JavaScript changes only need Expo.
3. Start Expo: `npx expo start` (add `--port 8082` if Listly's Expo is already on 8081). The Keel app loads its bundle from Expo. If Keel shows a red "RNGestureHandlerModule could not be found" error, it has loaded Listly's bundle from the wrong port.
4. Checks: `npm run typecheck` and `npm run test:money` (145 tests, all passing).

## Run Keel on a real iPhone

Set up on 13 Dec 2026 on the PM's iPhone. The Debug build loads its screens from Expo on the Mac over Wi-Fi, so the Mac must be on, on the same Wi-Fi, with Expo running.

1. **Disk space.** A device build needs several GB. On the PM's Mac the code lives on the external SSD "Extreme": `~/Code` is a link to `/Volumes/Extreme/Code`, and Xcode's DerivedData is set to `/Volumes/Extreme/Xcode/DerivedData`. Keep the drive plugged in while working.
2. **iPhone.** Connect it by cable and turn on Developer Mode (Settings → Privacy & Security → Developer Mode).
3. **Apple account and team.** In Xcode → Settings → Accounts, sign in to the Apple account. Use the paid **GO design, Inc** team: a free Personal Team build stops opening after 7 days. The team lives in `keel/ios/`, which isn't in git, so set it again whenever `ios/` is regenerated (in Xcode: Keel target → Signing & Capabilities → Team).
4. **Build and install.** `expo run:ios --device` stopped on signing, so build with `xcodebuild`. It creates the signing profile and registers the phone with the team on the first run:
   ```bash
   cd ~/Code/go-commerce-keel-detailed/keel/ios
   xcodebuild -workspace Keel.xcworkspace -scheme Keel -configuration Debug -destination id=<iPhone UDID> -derivedDataPath /Volumes/Extreme/Xcode/DerivedData/Keel-device -allowProvisioningUpdates -allowProvisioningDeviceRegistration build
   xcrun devicectl device install app --device <iPhone UDID> /Volumes/Extreme/Xcode/DerivedData/Keel-device/Build/Products/Debug-iphoneos/Keel.app
   ```
   `xcrun devicectl list devices` lists the UDID. If the phone says the developer isn't trusted: Settings → General → VPN & Device Management → GO design, Inc → Trust. Allow Keel on the local network when asked.
5. **White screen = wrong port.** The iOS build always looks for Expo on port 8081. Passing `RCT_METRO_PORT=8082` to `xcodebuild` doesn't change that. Keel's Expo runs on 8082, so on the phone shake to open the developer menu, tap **Configure Bundler**, and enter the Mac's Wi-Fi address (`ipconfig getifaddr en0`) and port `8082`. The phone remembers it until the app is deleted, or until the Mac's address changes.
6. **Test Pro.** To test more than one job, turn it on in My Biz → Plan → Turn on Pro for testing. It exists only in Debug builds (DD-93).

## Latest: 14 Dec 2026

Merged into `main`: PR #5 (everything up to receipt photos) and PR #6 (the PM's decisions of 14 Dec). This branch, `design/keel-mvp-1-followups`, adds the PM's follow-up answers. Still on the phone only; nothing new in Supabase.

- **Built since 13 Dec** (each checked on the iPhone simulator):
  - costs not linked to a job, and Home's Needs action and This month (S-53, R-38, D-68);
  - Customers under My Biz (R-6, C-8);
  - saved rates (R-7, R-12);
  - iPad popover anchoring, Return submits and pointer hover (Q-155, R-64);
  - receipt photos on costs (R-36), kept only on the phone, with location data removed and the file named by its SHA-256.
- **The PM's decisions of 14 Dec** (`b63cc4c`; PRD v9.17, D-97 to D-102; design doc DD-101):
  - an invoice whose net received is back to $0.00 is Refunded, even if only part was ever paid (Q-170);
  - paid and refunded rows in the Invoices list show the total (Q-173);
  - tapping the chosen cost category again clears it (Q-178);
  - "Labor" on screen, still stored as 'Labour' (Q-186);
  - the editor scrolls to a line added from saved rates (Q-190).
- **Follow-ups on this branch:**
  - Q-194 (`50c768f`, `37d1057`): a never-linked job whose name more than one saved customer shares is counted for none of them. Each of those customers' detail shows "Which {name}?" with Link here, and the job still blocks Delete customer while it's issued.
  - PRD v9.18 (D-103 to D-105): "Show me" on the Pro slideshow, re-subscribing after a lapse, and later briefing channels. The stories are now in line with the PRD.
- **Receipt photos need a new device build** (expo-image-picker, expo-image-manipulator and expo-crypto are native): `npx expo prebuild --platform ios`, then build. The camera hasn't been tried on a real iPhone yet.
- **Simulator test data:** the iPhone simulator has a second synthetic "Demo customer" (added to check Q-194). Delete it in the app if it gets in the way.

## Earlier: 13 to 14 Dec 2026

All four "coming soon" steps on the start page are now built. Everything is stored on the phone only; nothing new in Supabase.

- **Get paid (R-30, R-31, R-33)** (`src/payments.ts`, `src/PaymentScreens.tsx`, commit `9497a18`): record a payment or refund by hand on an issued invoice. A payment is capped at the balance, and any extra is noted as change or a tip and never counted (D-54). A refund is capped at net received (D-48) and never reopens the invoice (D-35). Undo straight after; a later delete keeps an audit line. Design record DD-94; open questions Q-170 to Q-174.
- **See what you made (R-36, R-37, M-30)** (`src/costs.ts`, `src/CostScreens.tsx`, `src/jobCosts.ts`, commit `90d087e`): add, edit and delete costs on a job; the "What this job made" card (billed, received and net received before tax, costs, fees, profit before your own time, or "Costs not added"); the free job's costs prompt and the quiet costs card with Stop reminding me, turned back on in My Biz. The refund sheet's "Add the extra as a cost" works (Q-172 closed). Tested against MF-6 to MF-16 exactly. Design record DD-95; open questions Q-175 to Q-179.
- **How it works** no longer marks any step as coming soon (`802e90b`).
- **Not built yet:** receipt photos, costs not linked to a job (S-53), the Home costs card and Needs action (D-68), processing fees (no card payments), and Supabase tables for payments and costs (Q-174, eng lead).
- **To see it on the iPhone:** these are JavaScript-only changes, so no new install is needed. Start Expo on port 8082 and reopen Keel.

## Earlier: 11 to 13 Dec 2026

**App (built and checked on the simulators)**
- **Invoices (R-22 to R-24)** (`src/invoices.ts`, `src/InvoiceScreens.tsx`): convert an accepted estimate, edit the invoice draft, issue it with a gap-safe INV number and a frozen snapshot, share it. The job header shows the invoice total once invoiced. Recording payments by hand was added on 13 Dec (below); pay links (R-28, R-29) need the backend.
- **iPad two columns (R-63)** (`src/ui.tsx`, `src/DraftWorkspace.tsx`): at 700 pt and wider, Jobs and Invoices show the list beside the open item, and the estimate editor shows a live preview. Checked in portrait and landscape on the iPad Pro 11-inch simulator. The iPhone layout is unchanged. Keyboard and pointer support (R-64) isn't built.

**Backend (CommerceOS Supabase project `kkypjbwkcjecrhetawlm`, shared with Listly)**
- **The `keel` schema is applied** (`supabase/migrations/20261212191003_keel_schema.sql`): business profile, sequences, estimate drafts, issued estimates, answers, invoices. RLS is on and forced, owner-only, with no anon access. Issued records can't be changed or deleted. `supabase/test-keel-schema.sh` runs 17 checks against a throwaway local Postgres (`LC_ALL=en_US.UTF-8`).
- **Not done:** `keel` isn't exposed in the Data API yet (turn that on once sign-in exists); sign-in; sync. A pre-existing `public.rls_auto_enable()` function, not Keel's, is callable by anon. Its owner should restrict it.
- **Sync design for the eng lead:** [docs/engineering/sync-design.md](docs/engineering/sync-design.md). Server-assigned numbers at issue, an ordered outbox, newer edit wins with the loser kept, pull by server time with tombstones. Open questions S-1 to S-11.

**PRD v9.8 to v9.16 (decisions D-88 to D-96) and stories S-98 to S-111**
- D-88: customer change requests with a comment, and a customer–operator thread (R-70, R-71).
- D-89 to D-91, D-93: the morning briefing (R-72 to R-78). It's opt-in and Pro-only, and offered through every channel: ChatGPT GPT, MCP, push and email. It needs the backend. GPT and MCP also wait on the AI-privacy decision (OQ-55 (3), PM + Legal). Email is the one exception to D-36 `[H — PM to confirm]`.
- D-92: sign-in (the shared GO Commerce account) only for Pro and links. Free users who never send a link stay on the phone only.
- D-94 to D-96: the welcome-to-Pro slideshow on Home (R-79, S-111). Six slides that auto-advance. The Pause control was dropped on 15 Dec (D-111): swipe to change slide, an X to close, 10 seconds a slide, looping, with an illustration on each. The briefing slide says "Coming later" until a channel is live. The design is DD-92 in the design doc.

## To do next (14 Dec 2026, evening)

1. **Sign-in** (D-92, D-24): the shared GO Commerce account on Supabase Auth, asked for only at Pro or a first link. Needs Listly's agreement on the shared auth setup, and the Apple and Google provider keys entered in the Supabase dashboard by the owner (never in chat or git). Then expose `keel` in the Data API.
2. **The eng lead reviews the sync design** (S-1 to S-11), then: issue functions, outbox and push, pull, the first-sign-in import, two-device tests.
3. **Eng lead and others:**
   - Q-174: payments and costs tables in the `keel` schema.
   - Q-176: how a refund splits before tax. Needs the eng lead and the accountant advisor.
   - Q-191: keyboard shortcuts.
   - Q-193: receipts in Supabase.
   - OQ-57 (11)(a): whether a ChatGPT or MCP briefing must be reconnected after Pro is renewed. Until that's settled, the "back on" slide may not be true.
   - Q-64 / OQ-55 (3): AI privacy, with Legal.
4. **ux-lead:**
   - OQ-57 (7): whether the slideshow's accessibility position is adequate now that it has no visible pause (D-111). OQ-57 (3) and (9) are closed (D-106, D-107, D-111).
   - The slideshow's illustrations are placeholders until there's an illustration style.
   - Wording for M-56's "back on" variant and M-57.
5. **Real iPhone:** the receipt camera, and the text and email share screens.
6. **The welcome-to-Pro slideshow** (R-79, S-111) is a prototype in test builds only (`e2f1a37`, D-111). The closed state kept with the account, the "welcome back" wording and Switch Control detection aren't built. **The briefing** (R-72 to R-78, S-101) isn't built. Both wait on the backend and the questions above.

## Earlier: up to 9 Dec 2026

### What that round added (commits `abc6288`, `2328749`, `29ae640`)

- **New estimate, AI first (DD-47):** Tap to talk first, then "Type a message instead" (a chat), and "Build it by hand" last.
- **The typed chat** (`src/chatAgent.ts`, `src/ChatCapture.tsx`): drafts lines from the message, then asks for the customer, quantities and tax in the thread, with quick replies.
- **Ask AI (DD-49)** (`src/askAgent.ts`, `src/AskAI.tsx`): a full-screen chat from the header button. It answers how-to questions and questions about the records ("what invoices are outstanding?"), adding figures up only from records on the device.
- **Tab bar (DD-48, DD-50)** (`src/TabBar.tsx`): Home · Jobs · New · Invoices · My Biz, with New as a filled pill and a sparkles icon. It's now on the real Home too, not only in practice.
- **Invoices (renamed from Money):** an "$X owed" total, filters for Unpaid / Paid / All, and a tag on each row. It's in practice only, since the real app has drafts only.
- **Fixes from the simulator:** the chat box now clears after Send (iOS autocorrect was writing the text back), and the New pill's shadow uses a theme colour.

**Both chats are stand-ins, not AI.** They're rule-based and labelled "Test drafter · not AI" and "Practice · not AI". They never guess a quantity, price or tax rate (R-10 to R-12).

### The estimate document (9 Dec 2026)

Prompted by "a shared estimate looks unprofessional". [The research](docs/design/keel-mvp-1/estimate-document-research.md) compares what Jobber, Housecall Pro, Joist, Square and Invoice2go send, and lists what a professional estimate contains.

- **Business profile (R-2)** under My Biz: name, phone, email, address, how long estimates stay valid, invoice due days, and a footer note. It's stored on the device (`src/profile.ts`, `business_profile` table in `src/drafts.ts`, `src/BusinessProfileScreen.tsx`). There's no logo upload yet: the initials stand in for it.
- **The estimate document (R-18)** (`src/EstimateDocument.tsx`): business header, estimate number, date, valid-until, "Prepared for", the job, a lines table, totals and terms. Drafts carry a DRAFT watermark. It's used in the real draft Review screen and in practice.
- **Practice:** the sample jobs have real lines that add up to their totals, and the business is a made-up "Ridgeline Carpentry". "Share estimate" became "Preview and share", which shows the document first.
- **Not done:** producing a PDF and the real share sheet (R-19). That needs `expo-print` and `expo-sharing`, so `npm run ios` again after installing them. Issuing a real draft isn't built either.
- **Open questions 67 to 70** (licence number and signature line, job-site address, scope note, state notices) decide what else goes on the document. Q-67 needs Legal.

### To do next, as of 9 Dec (partly superseded above)

00. **Changing a draft by talking or typing** (R-16, DD-51). Ask AI in the draft editor opens a chat that changes the draft as you go, with Undo. The rules are `src/editAgent.ts` (12 tests, not AI). Check the mic on a real iPhone (Q-74); on the simulator it reports no audio. Q-71 to Q-73 are open. Issue stays off until R-17 is built.
0. **Sharing the estimate** (R-18, R-19). Share offers **Text message**, **Email** or **PDF to another app**, each with the PDF attached (`src/sharePdf.ts`). The page and the message text are pure, tested builders in `src/estimateHtml.ts`, from saved details only. Text and email report whether the message was sent, so a send records "shared" (never "delivered"). The PDF route can't tell, so Keel asks. A draft can be shared from the real draft preview: watermarked DRAFT, no number, and it records nothing. Issued estimates can only be shared in practice until issue and snapshots (R-17) are built. The simulator has no Messages or Mail, so the text and email screens need checking on a real iPhone. Message wording is [H] until ux-copy covers it. A rebuild is needed after pulling (`expo-print`, `expo-sharing`, `expo-file-system`, `expo-mail-composer` and `expo-sms` are native). If `pod install` crashes with an encoding error, run it with `LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8`.
1. **Finish the simulator check of the typed chat.** Run it through to "Open the draft" and check the saved draft: lines, customer and the unpriced flags. The customer question and the Ask AI answer have been checked. The rest hasn't.
2. **Re-check "Build it by hand"** and the talk path. Speech needs a real device or the simulator's microphone access.
   - **Tap to talk works on the iPhone 16e (PM, 2026-12-17).** Words are kept across pauses and after a late error (`src/heardWords.ts`, 6 tests). While listening, a grey arrow turns green once words come through and drafts on tap; Draft estimate is the green arrow everywhere (PM, 2026-12-17) [H] not yet in the design doc. "Before you talk" now has Continue and Type instead buttons on the page.
   - **The iPhone Duo's microphone records only silence** in every app setting tried, so test talking on another iPhone. A phone running a Debug build looks for the app server on port 8081; this session ran Metro on 8082 with a pass-through.
3. **"plus labour" makes no line.** A message mentioning labour without hours drafts no Labour line. Decide whether the drafter should add an unpriced "Labour: how many hours?" line (`src/drafter.ts`, with a test).
4. **Get decisions on open questions 61 to 66.** They're in [the design doc §11](docs/design/keel-mvp-1/ux-keel-design.md). Two of them block things:
   - **Q-64: Ask AI and customer data.** Closed by D-46 and D-58 (2026-12-10): customer names, addresses and contact details may go to the AI; payment data never does. What's still open before a real AI model is used is OQ-55 (3), the PM's and Legal's (`docs/briefs/legal.md`).
   - **Q-65: the AI label.** The New pill and Ask AI show "AI" while this build isn't AI. Needs a PM decision before release.
   - **The others:** Q-61 (two question styles), Q-62 (what the agent may do on its own), Q-63 (talking inside the chat) and Q-66 (a "Partly paid" invoice state for deposits).
5. **Open a pull request** for `design/keel-mvp-1-detailed` when it's ready for review. Don't merge to `main` without the OK.
6. **After that:** the milestones in [DEVELOPMENT.md](DEVELOPMENT.md). The native tab bar (Expo Router native tabs) replaces the JavaScript one. Then saved rates (R-7), real invoices outside practice, and the rest of the Deferred list.

## Rules to keep

- Work on a branch from `main`, never on `main` itself. Commit as you go, and push or merge only when the owner says to.
- **Don't edit the shared GO design system or anything else under `listly/`:** it belongs to Listly, with its own branch and PR. If Keel needs a design-system change, raise it for Listly's branch or a separate PR.
- **Ask before editing the PRD or JTBD files.** Put conflicts in the design doc's open questions instead.
- **Money:** never invent prices or tax rates. Estimates use only the operator's saved rates, and payment and refund amounts must be exact and tested.
- **AI (D-58):** customer names, addresses and contact details may go to the AI provider; payment data never does, and nothing goes to another GO Commerce app. AI drafts never invent facts, and logs are redacted.
- **Data:** use synthetic data only. Never commit `.env` files, `keel/ios/`, `keel/android/` or any secrets.
- **Unknowns:** mark unvalidated assumptions [H] and unknowns [TBD — owner]. List product questions rather than deciding them.
