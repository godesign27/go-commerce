# Keel: where things stand and what's next

Handoff notes for picking Keel up on another computer. Last updated 9 Dec 2026 on `design/keel-mvp-1-detailed`. [DEVELOPMENT.md](DEVELOPMENT.md) has the full picture of what runs. This file covers only the latest round and what to do next.

## Set up on a new computer

1. Clone **outside any iCloud-synced folder** (not Desktop or Documents with iCloud on). On the iCloud Desktop, file reads stalled for minutes and Expo never started. `~/Code` works.
   ```bash
   git clone --branch design/keel-mvp-1-detailed https://github.com/godesign27/go-commerce.git ~/Code/go-commerce-keel-detailed
   cd ~/Code/go-commerce-keel-detailed/keel && npm ci
   ```
2. `keel/ios/` isn't in git (and must never be committed), so build the native app once on that machine: `npm run ios` (`expo run:ios`). It needs Xcode and a simulator. After that, JavaScript changes only need Expo.
3. Start Expo: `npx expo start` (add `--port 8082` if Listly's Expo is already on 8081). The Keel app loads its bundle from Expo. If Keel shows a red "RNGestureHandlerModule could not be found" error, it has loaded Listly's bundle from the wrong port.
4. Checks: `npm run typecheck` and `npm run test:money` (39 tests, all passing).

## What the last round added (commits `abc6288`, `2328749`, `29ae640`)

- **New estimate, AI first (DD-47):** Tap to talk first, then "Type a message instead" (a chat), and "Build it by hand" last.
- **The typed chat** (`src/chatAgent.ts`, `src/ChatCapture.tsx`): drafts lines from the message, then asks for the customer, quantities and tax in the thread, with quick replies.
- **Ask AI (DD-49)** (`src/askAgent.ts`, `src/AskAI.tsx`): a full-screen chat from the header button. It answers how-to questions and questions about the records ("what invoices are outstanding?"), adding figures up only from records on the device.
- **Tab bar (DD-48, DD-50)** (`src/TabBar.tsx`): Home · Jobs · New · Invoices · My Biz, with New as a filled pill and a sparkles icon. It's now on the real Home too, not only in practice.
- **Invoices (renamed from Money):** an "$X owed" total, filters for Unpaid / Paid / All, and a tag on each row. It's in practice only, since the real app has drafts only.
- **Fixes from the simulator:** the chat box now clears after Send (iOS autocorrect was writing the text back), and the New pill's shadow uses a theme colour.

**Both chats are stand-ins, not AI.** They're rule-based and labelled "Test drafter · not AI" and "Practice · not AI". They never guess a quantity, price or tax rate (R-10 to R-12).

## Latest: the estimate document (9 Dec 2026)

Prompted by "a shared estimate looks unprofessional". [The research](docs/design/keel-mvp-1/estimate-document-research.md) compares what Jobber, Housecall Pro, Joist, Square and Invoice2go send, and lists what a professional estimate contains.

- **Business profile (R-2)** under My Biz: name, phone, email, address, how long estimates stay valid, invoice due days, and a footer note. It's stored on the device (`src/profile.ts`, `business_profile` table in `src/drafts.ts`, `src/BusinessProfileScreen.tsx`). There's no logo upload yet: the initials stand in for it.
- **The estimate document (R-18)** (`src/EstimateDocument.tsx`): business header, estimate number, date, valid-until, "Prepared for", the job, a lines table, totals and terms. Drafts carry a DRAFT watermark. It's used in the real draft Review screen and in practice.
- **Practice:** the sample jobs have real lines that add up to their totals, and the business is a made-up "Ridgeline Carpentry". "Share estimate" became "Preview and share", which shows the document first.
- **Not done:** producing a PDF and the real share sheet (R-19). That needs `expo-print` and `expo-sharing`, so `npm run ios` again after installing them. Issuing a real draft isn't built either.
- **Open questions 67 to 70** (licence number and signature line, job-site address, scope note, state notices) decide what else goes on the document. Q-67 needs Legal.

## To do next

00. **Changing a draft by talking or typing** (R-16, DD-51). Ask AI in the draft editor opens a chat that changes the draft as you go, with Undo. The rules are `src/editAgent.ts` (12 tests, not AI). Check the mic on a real iPhone (Q-74); on the simulator it reports no audio. Q-71 to Q-73 are open. Issue stays off until R-17 is built.
0. **Sharing the estimate** (R-18, R-19). Share offers **Text message**, **Email** or **PDF to another app**, each with the PDF attached (`src/sharePdf.ts`). The page and the message text are pure, tested builders in `src/estimateHtml.ts`, from saved details only. Text and email report whether the message was sent, so a send records "shared" (never "delivered"). The PDF route can't tell, so Keel asks. A draft can be shared from the real draft preview: watermarked DRAFT, no number, and it records nothing. Issued estimates can only be shared in practice until issue and snapshots (R-17) are built. The simulator has no Messages or Mail, so the text and email screens need checking on a real iPhone. Message wording is [H] until ux-copy covers it. A rebuild is needed after pulling (`expo-print`, `expo-sharing`, `expo-file-system`, `expo-mail-composer` and `expo-sms` are native). If `pod install` crashes with an encoding error, run it with `LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8`.
1. **Finish the simulator check of the typed chat.** Run it through to "Open the draft" and check the saved draft: lines, customer and the unpriced flags. The customer question and the Ask AI answer have been checked. The rest hasn't.
2. **Re-check "Build it by hand"** and the talk path. Speech needs a real device or the simulator's microphone access.
3. **"plus labour" makes no line.** A message mentioning labour without hours drafts no Labour line. Decide whether the drafter should add an unpriced "Labour: how many hours?" line (`src/drafter.ts`, with a test).
4. **Get decisions on open questions 61 to 66.** They're in [the design doc §11](docs/design/keel-mvp-1/ux-keel-design.md). Two of them block things:
   - **Q-64: Ask AI and customer data.** Blocks using a real AI model. Customer and payment data must never go to an AI provider, but "what's outstanding?" needs names and amounts. Needs a decision from PM, engineering and Legal.
   - **Q-65: the AI label.** The New pill and Ask AI show "AI" while this build isn't AI. Needs a PM decision before release.
   - **The others:** Q-61 (two question styles), Q-62 (what the agent may do on its own), Q-63 (talking inside the chat) and Q-66 (a "Partly paid" invoice state for deposits).
5. **Open a pull request** for `design/keel-mvp-1-detailed` when it's ready for review. Don't merge to `main` without the OK.
6. **After that:** the milestones in [DEVELOPMENT.md](DEVELOPMENT.md). The native tab bar (Expo Router native tabs) replaces the JavaScript one. Then saved rates (R-7), real invoices outside practice, and the rest of the Deferred list.

## Rules to keep

- Keep Keel's work on `design/keel-mvp-1-detailed`. Commit as you go, and push only when the owner says to.
- **Don't edit the shared GO design system or anything else under `listly/`:** it belongs to Listly, with its own branch and PR. If Keel needs a design-system change, raise it for Listly's branch or a separate PR.
- **Ask before editing the PRD or JTBD files.** Put conflicts in the design doc's open questions instead.
- **Money:** never invent prices or tax rates. Estimates use only the operator's saved rates, and payment and refund amounts must be exact and tested.
- **AI:** customer and payment data never go to an AI provider or to another GO Commerce app. AI drafts never invent facts, and logs are redacted.
- **Data:** use synthetic data only. Never commit `.env` files, `keel/ios/`, `keel/android/` or any secrets.
- **Unknowns:** mark unvalidated assumptions [H] and unknowns [TBD — owner]. List product questions rather than deciding them.
