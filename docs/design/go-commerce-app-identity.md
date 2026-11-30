---
type: design
product: go-commerce (suite-wide; applies to Listly and Bizly now)
feature: app-identity
status: draft
author: ux-lead (design-context consult)
created: 2026-11-28
updated: 2026-11-28
source:
  - zaidyn-pm-os shared/product-context/go-commerce/INDEX.md and portfolio.md
  - docs/prd/listly-mvp-1.md (R-2, R-15, R-23, R-31, R-33, R-36, R-37, R-41)
  - bizly/docs/prd/bizly-mvp-1.md (v4: R-1, R-2, R-18, R-28, R-38, R-39, R-62, R-66, R-67; D-10, D-13, D-20, D-R1, D-R2; §15 name clearance)
  - docs/design/listly-mvp-1/initial-prototype.html and bizly/docs/design/bizly-mvp-1/initial-prototype.html (read 2026-11-28)
  - bizly/docs/design/bizly-mvp-1/research-plan.md (neutral-name session build)
  - listly/packages/go-mobile-design-system (README, src/themes/index.ts, contracts/components.json)
  - Web sources in §8, all accessed 2026-11-28
---

# GO Commerce: app identity guideline

**The question (PM):** the app has to show its name so people know which app they're using. What are the
right moments and places?

**The short answer:** show the name at **orientation moments**, the points where someone is deciding,
arriving or checking where they are. Don't stamp it on every screen. Make the sibling apps different
where the system already shows identity: the **icon, the display name and the accent colour**. Today
Listly and Bizly have the same accent colour, and that's the real gap.

Scope: every GO Commerce app. Concrete changes are given for Listly and Bizly (§5). `[H]` marks anything
not yet evidenced.

---

## 1. The principle

**The app's name appears where people orient themselves, not on every screen.** There are three reasons.

1. **Apple says so directly.** The HIG Branding page says to keep the logo out of most screens unless
   it's essential for context, because "people seldom need to be reminded which app they're using". It
   also says branding should always defer to content, and that the launch screen isn't a branding
   opportunity: put branding on a welcome or onboarding screen instead (Apple HIG, Branding; Launching).
   The Toolbars page says not to title a window with the app's name, because the name tells people
   nothing about where they are inside the app (Apple HIG, Toolbars › Titles).
2. **The system already shows identity at most cross-app moments.** iOS shows the icon and display name
   on the Home Screen, in the app switcher, in search, in notifications, in Settings and in share sheets
   (Apple HIG, App icons). Notifications get the app's icon and name automatically, and Apple says not
   to repeat them in the notification text (Apple HIG, Notifications). Permission alerts put the app
   name in the title (Apple HIG, Privacy). If the icon and name are distinct, most "which app is this?"
   moments are handled before our UI draws a pixel.
3. **GO Commerce has a real exception, and it's narrow.** Apple's own wording allows the logo where it's
   "essential for providing context". Sibling apps on one design system, one theme and possibly one
   account [H] are that case. Someone moving between Listly and Bizly may not be able to tell them
   apart. Both prototypes use the same action colour (`#006840`), the same GoCard and the same type
   scale. The answer is a **small, fixed set of orientation points** (§2) plus **per-app colour and
   icon** (§3), not a logo in every header.

There's evidence from families that got this wrong. Google's 2020 Workspace icons shared one four-colour
treatment and were widely criticised as easy to confuse. Google's 2026 refresh dropped the four-colour
rule to make the apps easier to tell apart (TechRepublic, 19 May 2026; 9to5Google, Oct 2020). Adobe's 2020
refresh grouped apps by colour category and drew complaints that apps "look the same" (PetaPixel, June
2020; Creative Bloq). Microsoft's Office icons keep **one colour per app** inside a shared system. Its
design team's article says colour is what differentiates the apps (Microsoft Design, Nov 2018). The
lesson is that **a shared system is fine. A shared accent colour isn't.**

---

## 2. Moments and places

**Must** = required for every GO Commerce app. **Should** = the default, with a reason needed to skip it.
**Avoid** = don't, unless the design lead records an exception.

| # | Moment / place | Level | What to show | Why | Source |
|---|---|---|---|---|---|
| 1 | **Home Screen icon and display name; App Library; Spotlight; app switcher** | **Must** | A distinct icon per app (its own glyph and background colour) and the bare app name as the display name: `Listly`, `Bizly`. Never `GO Commerce Listly`. | This is where people pick the app, and where they switch between apps. The system shows the icon and name in all of these places. A long display name is truncated under the icon (from memory, not checked: about 12 characters on an iPhone). | HIG App icons (identity shown "throughout the system"); `CFBundleDisplayName` is the name on the Home Screen and the one Siri uses |
| 2 | **Icon in dark, clear and tinted appearances** | **Must** | The same glyph in every appearance. The glyph's **shape** has to tell the apps apart, because tinted and clear icons lose most of their colour. | People can set every icon to one tint, and then colour can't tell Listly from Bizly. | HIG App icons › Appearances ("keep your icon's core visual features the same") |
| 3 | **Text inside the icon** | **Avoid** | No words. A single-letter mnemonic is allowed only if it's the brand. | Text in an icon isn't accessible, is hard to read, and repeats the name shown under it. | HIG App icons ("Include text only when it's essential") |
| 4 | **Launch screen** | **Avoid branding** | A plain background in the first screen's colour, in light and dark. No logo, wordmark or text. | It's on screen too briefly to read, and the HIG calls it "not a branding opportunity". The welcome screen does the job instead (row 5). Expo's default splash shows the icon in the centre (from memory, not checked). Configure it to show the background only. Android 12+ shows the app icon automatically, which is acceptable later. | HIG Launching › Launch screens; HIG Branding; Android SplashScreen docs (they advise against a branding image) |
| 5 | **Onboarding welcome** | **Must** | The **strongest identity moment**: the app icon, the wordmark (the name set as text in the app's accent colour) and the one-line promise. Add "from GO Commerce" in small text **only if** the account is shared [H]. | This is the screen Apple names as the right home for branding. It's the first screen a new user reads. | HIG Branding ("consider displaying a welcome or onboarding screen"); HIG Launching (a splash belongs at the start of onboarding) |
| 6 | **Sign-in and account creation** | **Must** | Name the app in the heading ("Save your listings in Listly", "Sign in to Bizly"). If one GO Commerce account is confirmed [H]: "Use your GO Commerce account. It's the same one you use in Bizly." Sign in with Apple's sheet shows the app's own name (from memory, not checked). | People sign in to an account, not to a screen. With a shared account, they have to know *which* account, and that one sign-in covers both apps. | HIG Privacy (prefer system sign-in); [H] shared account, PRD §15 |
| 7 | **Top-level navigation: the Home header** | **Should** | **Home only:** the wordmark in place of the "Home" large title. The selected Home tab already says "Home". The screen-reader heading reads "Listly, Home". The other tabs (Listings, Jobs, Money, Profile, My Biz) keep their own titles and **no** wordmark. | Home is where people land when they open or switch to the app, so one glance should answer "which app is this?". That makes it Apple's "essential for context" exception, limited to one screen. Whether it helps people who aren't confident with technology (D-10) is [H]; test it in the QuoteBook sessions (§4.3). | HIG Branding (the logo only where "essential for providing context"); HIG Toolbars (other titles describe the location, not the app) |
| 8 | **Profile (Listly) and My Biz (Bizly) screens** | **Should** | The title stays "Profile" or "My Biz". Bizly's top line shows the **user's business** (avatar and name), which is correct: it's their identity, not ours. Put the app's identity in the **About row** at the bottom (row 13). | These screens are about the user. Putting the product name in the header would compete with the business identity that R-66 creates. | Bizly R-66, D-13; HIG Branding ("defers to content") |
| 9 | **Paywall and purchase** | **Must** | Name the app with the plan: **"Bizly Pro"** (Bizly already does this), and **"Listly Reseller plan"** and **"Listly Clear-out Pass"**. The App Store product display names match. | The App Store sheet, the receipt and Settings › Subscriptions list the product by name. A user with two GO subscriptions has to be able to tell which one to cancel (from memory, not checked: Subscriptions groups products by app). Plain "Reseller plan" or "Pro" is ambiguous once there are sibling apps. | Listly R-2, R-31; Bizly paywall; App Store purchase sheet (prototype mock) |
| 10 | **Permission prompts (Info.plist purpose strings)** | **Must** (system) / **Avoid** (repeating it) | iOS writes the app name in the alert title ("“Listly” Would Like to…"). The purpose string describes the use in a sentence and **doesn't need to repeat the name**. The in-app card shown before the system prompt (Listly's camera and microphone step, Bizly's M-34) can name the app in its body. | Apple says the purpose string appears "after your app name". Repeating the name wastes a short sentence. These strings live in Info.plist, so the neutral build has to swap them too (§4.3). | HIG Privacy (purpose strings) |
| 11 | **Notifications** | **Avoid in content** | No app name or icon in the title, body or action labels. The system shows the icon and the app name. Bizly's lock-screen content is the amount and invoice number (D-20, Legal [H]). | When someone hides notification previews, iOS shows only the **icon** and "Notification". That makes the icon's distinctiveness (row 1) the identity carrier. | HIG Notifications ("Avoid including your app name or icon"; button labels "Don't include your app name"); Bizly R-67, D-20 |
| 12 | **Empty states** | **Should (in passing)** | No logo or decorative wordmark. Use the name in a sentence only where it says *who does what* ("Watch how Listly works (2 min)", "Each estimate you start becomes a job here"). | An empty state is about the next action, so content comes first. Naming the app in a help link gives a small, useful cue. | HIG Branding |
| 13 | **Settings and About, with version** | **Must** | The last row of Profile or My Biz: **"About Listly"** (or Bizly), showing the app name, version and build ("Bizly 1.0 (42)"), "from GO Commerce", and the privacy, terms and licence links. The same text is copied into support requests (row 14). | This is where people, support staff and testers confirm *exactly* which app and build they're on. Apple's settings guidance uses "App Name Settings" for the settings title (macOS), and the iOS convention is name and version in About (convention, from memory). | HIG Settings; Listly R-31 ("app version") |
| 14 | **Help, how-to and support** | **Must** | Name the app in the Help title ("How to use Listly", "How to use Bizly"), in the how-to video's title card and in the transcript. "Contact support" pre-fills the app name, version and build. | Support has to route the request to the right app. With a shared backend, a ticket that just says "my invoice is wrong" can't be routed. | Listly R-37; Bizly R-62 |
| 15 | **Shared outputs: Bizly PDFs, share text and pay links** | **Avoid (V1)** | The **business** is the brand. Show its name, logo and contact details (R-18). Don't add a "Sent with Bizly" or "Made with Bizly" footer, and don't put Bizly in the share text (the prototype's "Invoice INV-0001 from Cedar & Pine Painting" is right). The pay link is the provider's hosted page, so it shows the business, not Bizly [H: check the provider's branding settings]. | The job is "look like a real business" (JS-3, DO-9). A third-party footer makes it look like a template, and the client never chose Bizly. The name **isn't cleared** for public use either (PRD §15; [W-17]). Revisit a small, opt-out "Made with Bizly" footer as a growth test only after the name clears and Pro converts [H]. | Bizly R-18, R-28, D-R1, §15 |
| 16 | **Shared outputs: Listly's copied listings, saved photos and CSV** | **Avoid** in listing text / **Should** in files | No "Listed with Listly" in titles or descriptions. It's the seller's listing, and promotional text may break marketplace listing rules [H: check each marketplace's policy]. Keep the photo album name "Listly – {item}" (R-41), because it helps the seller find the photos. Name the CSV export `listly-sales-YYYY-MM.csv`. | Outputs that stay with the user can carry the name for findability. Outputs other people read belong to the seller. | Listly R-8, R-17, R-41 |
| 17 | **Emails and receipts** | **Must** | The sender name and subject line name the app ("Listly: your data export is ready"). Account-level email, if the account is shared [H], comes from "GO Commerce" and lists the apps it covers. Apple sends App Store receipts using the product names from row 9. Bizly sends no email to clients: the user shares from their own phone (G-05). | Email is read out of context, so the subject line is the only orientation. | Bizly G-05; row 9 |
| 18 | **Widgets and share-sheet extensions** (later) | **Should** | Widgets: content first, the app's accent colour and glyph. No logo, unless the widget mixes sources. Share extension: the system shows the icon. The extension's title names the action and the app ("Add to Listly") [H]. | Apple: when a widget uses brand elements, "people seldom need your logo". | HIG Widgets ("Use brand elements thoughtfully") |
| 19 | **Error and offline screens** | **Avoid branding** / **Should** name the actor | No logo. Name the app only to separate **what the app did** from **what someone else did** ("Listly can't reach eBay right now. Your drafts are saved on this phone." "The payment provider didn't confirm this payment. Bizly hasn't marked it paid."). | Errors are about recovery. The app's name earns its place only when it makes clear who's responsible. Both prototypes already do this well (Listly: "Listly never sees or stores your eBay password"). | HIG Branding; suite principle "the user acts on the outside world" |
| 20 | **Cross-app: switching between GO Commerce apps** | **Avoid** an in-app app switcher (V1) | Rely on the iOS app switcher (icon and display name) and the Home wordmark (row 7). No Google-style app grid. A deep link to a sibling app only where a real cross-app task exists [H: none in V1]. | Each app is sold and priced on its own (portfolio). An in-app switcher adds chrome and promotes apps the user didn't ask for. | Portfolio ("Independent apps, shared intelligence"); Square keeps separate apps but folds Invoices and Appointments into POS as modes (Square Help 8458) |
| 21 | **Cross-app: one account, showing which apps you have** | **Should, if the shared account is confirmed** [H] | Profile or My Biz › Account: "Your GO Commerce account", the email, and "Used in: Listly, Bizly". Each app's subscription is shown **separately** ("Listly Reseller: renews 12 Jan" and "Bizly Pro: not subscribed"). Deleting the account warns that it **removes data from every GO Commerce app** and names them. | People have to know that one sign-in, and one deletion, reaches every app. This is the one place GO Commerce as a name is needed, because it names the account. Square shares one account across its apps, and its community answers show users unsure how the apps relate (Square Community). | Listly R-23, R-31; Bizly R-51, R-66; shared account [H] |

---

## 3. Telling sibling apps apart on GO Mobile

### 3.1 What carries identity, in order of strength

1. **The icon glyph (shape).** It survives tinted and clear appearances, hidden notification previews
   and small sizes. Each app needs its own silhouette, not a shared GO Commerce mark with a different
   letter.
2. **The accent colour, one hue per app.** It's applied where Apple says brand colour belongs: the
   primary action, the selected tab, badges and status. It isn't used on every control (HIG Branding:
   apply the accent colour "judiciously").
3. **The display name and the wordmark.** The name set in the app's accent colour, in the GO Mobile
   type scale. It's text, not an image (§6). No custom font is needed [H].
4. **Domain vocabulary, which is already distinct:** a haul, listings and marketplaces in Listly; jobs,
   estimates and invoices in Bizly. This is a strong secondary cue that costs nothing.

**What stays shared:** spacing, radii, the type scale, the components (GoButton, GoCard and the gaps
added later), the surface and background roles, and the semantic status roles. That's what makes the
apps one family.

### 3.2 Naming pattern: recommended

| Pattern | Example | Verdict |
|---|---|---|
| **`<App>` alone, with GO Commerce as an endorsement only where it helps** | Display name `Listly`. The App Store seller is GO Commerce. About says "Listly, from GO Commerce" | **Recommended.** It fits under the icon, matches how each app is sold, and keeps GO Commerce for the account, About, the App Store seller and account emails (rows 5, 13, 17, 21). |
| `GO Commerce <App>` everywhere | `GO Commerce Listly` | **Avoid.** It's truncated under the icon. It puts a platform name nobody shops for in front of the product, and it repeats the name on every surface. |
| A family prefix, as Square does | Square uses "Square Invoices" and "Square Point of Sale" | **Not for us.** It works when the parent brand is the thing people trust and buy (Square payments). GO Commerce isn't a consumer brand, and the portfolio sells each app on its own. |
| An acquired-brand endorsement | Intuit runs Mailchimp as its own platform with its own pricing (Intuit, QuickBooks) | A useful precedent: the parent stays in the background. |

The endorsement wording is **"from GO Commerce"** [H: test it against no endorsement at all for trust
with Bizly's users, D-10].

---

## 4. Listly and Bizly now

### 4.1 Listly (`docs/design/listly-mvp-1/initial-prototype.html`)

What it does today: a text wordmark "Listly" on the **welcome** screen (`welcome()`, `.brand`); the name
in sentences throughout; "Listly 0.1 (prototype)" as the last line of **Profile**; a Home header that just
says "Home"; and a paywall heading "Reseller plan". The action colour is `#006840`, the same as Bizly's.

| Screen (prototype function) | Change |
|---|---|
| `homeNew`, `homeTrial`, `homeScreen` (the `topline` `<h2>Home</h2>`) | Replace the "Home" title with the Listly wordmark (row 7). The heading's accessible name is "Listly, Home". |
| `welcome()` | Keep the wordmark. Add the app icon above it. Add "from GO Commerce" only if the shared account is confirmed. |
| `obAccount()` ("Save your listings") | Name the app or the account in the body: "Create your Listly account…", or with a shared account, "Create your GO Commerce account. It works in Listly and our other apps." [H] |
| `paywall()` plan cards | Rename to "Listly Reseller plan" and "Listly Clear-out Pass", or add a "Listly" top line like Bizly's "Bizly Pro". Match the App Store product names (row 9). |
| `profile()` (last line "Listly 0.1 (prototype)") | Replace it with an **About Listly** row: version, build, "from GO Commerce", legal links. Under Account, show "Used in: Listly, Bizly" only with a shared account. |
| Notification mock (`notifCard`, "Listly · now") | Keep it. It mirrors the system's chrome. The body has no app name, which is correct. |
| Theme | Give Listly its own accent token (§7, G-2). Listly can keep Emerald, so Bizly is the one that changes [H: design lead]. |

### 4.2 Bizly (`bizly/docs/design/bizly-mvp-1/initial-prototype.html`)

What it does today: a text wordmark "Bizly" on the onboarding **welcome** and the **walkthrough offer**
(`wtOfferScreen`). **Home, Jobs and Money** use `brandTop(title)`, which styles the *screen title* with the
`.brand` class, so the brand style is spent on "Home", "Jobs" and "Money". The **My Biz** top line shows
the business avatar and name. The paywall top line says "Bizly Pro". PDFs and share text carry only the
business, which is correct. My Biz has **no version or About row**. There's **no notification mock** yet,
though R-67 exists. The neutral-name switch (`swapName`, `WORKING_TITLE = 'QuoteBook'`) already covers
`#app`, the live region and the page title.

| Screen (prototype function) | Change |
|---|---|
| `brandTop()`, used by Home, Jobs and Money | Split it in two. Screen titles use a plain title style. Only **Home** shows the Bizly wordmark (row 7). Reserve `.brand` for the wordmark. |
| Onboarding welcome (`onboardScreen`, `ob === 'welcome'`) | Keep it. Add the app icon. "from GO Commerce" only with a shared account. |
| `wtOfferScreen` | Fine as it is (still part of onboarding). |
| My Biz screen | Keep the business avatar and name as the top line (R-66). **Add an "About Bizly" row** at the bottom: version, build, "from GO Commerce", legal links (row 13). Under Account, "Used in: …" only with a shared account. |
| `paywallScreen`, `purchaseFailScreen` | Already correct ("Bizly Pro"). |
| `shareSheet`, `compose`, `docPreview` | Already correct. **Keep Bizly out** of PDFs, share text and the pay-link text (row 15). |
| New: the M-34 card and a lock-screen notification mock | Add a mock that shows the system's app label and icon, and an amount and invoice number in the body. No app name in the body (rows 10 and 11). |
| Theme | Bizly needs its own accent hue (§7, G-2). It currently shares Listly's `#006840`. **Decided:** #1F4FB8 (PM, 2026-11-28; applied, see "Applied"). |

### 4.3 The neutral-name research build ("QuoteBook")

**Rule: the name swaps everywhere this guideline places it, and nowhere else changes.** One build-time
value (`APP_DISPLAY_NAME`, plus a wordmark asset and an icon) feeds every row above.

| Where | In the session build |
|---|---|
| Display name, icon | "QuoteBook" and a **neutral icon**, not the Bizly icon in a new colour. Use a separate bundle ID, so the build can sit beside a Bizly test build. TestFlight or internal distribution only, never the App Store (D-R2). |
| Welcome wordmark, Home wordmark, About row, Help title, how-to video and transcript | All say "QuoteBook". **The how-to video has the name in its title card and narration**, so it needs a neutral cut, or the video is hidden in sessions and the written steps are shown instead [H]. |
| Info.plist purpose strings, notification content | Purpose strings live in the Info.plist, so they need a per-build file. The system alert title takes the display name automatically. Notification bodies carry no name (row 11), so nothing changes there. |
| In-app copy ("Bizly only uses your saved prices…", "Watch how Bizly works") | Drawn from the same name constant, never hard-coded. The prototype's `swapName` does this on the DOM. The real app needs it in the string catalogue. |
| Paywall, IAP product names | "QuoteBook Pro" in sandbox products [H]. |
| PDFs, share text, pay links | **No change**, because they never carried the app name (row 15). That's a useful side effect of the guideline. |
| Prototype check | `swapName` covers text nodes and `aria-label`, `title` and `placeholder`. It doesn't swap `data-mf-props`, which is fine: that text is only shown in the prototype controls. Overlays have to render inside `#app` for the swap to reach them. Confirm this for the share sheet and the system prompts before Round 1. |

Add one question to the session guide [H]: on the Home screen, after a task, ask "What's the name of
this app?" This tests whether the Home wordmark (row 7) does its job for users who aren't confident with
technology.

---

## 5. What to tell engineering, in one line each

- One `appIdentity` config per app: display name, wordmark text, icon set, accent theme, App Store
  product names and the support routing tag. The neutral build is just another config.
- Display name = the bare app name. The launch screen = a solid background colour.
- The app name never appears in notification text, purpose strings, PDFs, share text or listing text.
- About row: the name, version and build, copied into every support request.

---

## 6. Accessibility

- **Wordmarks are text, not images.** Render the wordmark as styled text in the GO Mobile type scale, so
  it scales with Dynamic Type and is read as the name. If an image is ever used, it gets
  `accessibilityLabel="Listly"` and `accessibilityRole="header"` on Home. It's never decorative-hidden,
  because on Home it *is* the heading.
- **The Home heading reads as both:** "Listly, Home". The selected tab is still announced (both PRDs
  already require `aria-current` or the selected state).
- **Don't rely on colour alone** (WCAG 2.2 SC 1.4.1). The accent hue is a *supporting* cue. The icon's
  shape, the name and the domain words carry identity for people who can't tell the hues apart, and for
  anyone using a tinted icon appearance.
- **Contrast for each app's accent:** text and labels on the accent need 4.5:1 (SC 1.4.3). The accent as
  a non-text indicator needs 3:1 (SC 1.4.11). Check it in light and dark. GO Mobile's Emerald already
  tunes its action colours for text contrast; every new per-app theme has to meet the same bar.
- **Label in name** (SC 2.5.3) still holds: Bizly's tab is "My Biz: business profile and settings"
  (R-39). The About row's accessible name starts with "About Bizly".
- **Icon text:** none (row 3), so there's no unreadable text to make accessible.

---

## 7. Open questions and design-system gaps

| ID | Item | Owner | Blocks |
|---|---|---|---|
| G-1 | **AppWordmark component** (GO Mobile gap): text wordmark, accent colour, a heading role, Dynamic Type, and a `size` for the welcome screen versus the Home header. | Design lead | §4 Home and welcome changes |
| G-2 | **Per-app theme tokens.** GO Mobile ships **one** theme, Emerald Cyber (`src/themes/index.ts`, light and dark), and both prototypes use `--go-action-bg: #006840`. A per-app accent layer is needed: `actionBackground`, `actionPressed`, `actionColor` and a `brandAccent`, with each app's palette generated through the bundled theme-generator skill and contrast-checked. | Design lead | Telling the apps apart (§3) |
| G-3 | **AboutRow / settings list row** (GO Mobile gap; both prototypes already flag SettingsGroup and ListRow as "not in GO"). | Design lead | Row 13 |
| G-4 | **A notification mock and system-chrome pattern** for prototypes (Bizly has none). | ux-lead | Rows 10 and 11 review |
| Q-1 | **Is there one GO Commerce account across apps?** [H] It decides rows 5, 6, 17 and 21, and the "from GO Commerce" endorsement. | Founder and engineering | Sign-in and account copy |
| Q-2 | **Both icon glyphs.** A design decision; the current icons are placeholders. **Bizly's accent is decided:** #1F4FB8 (pressed #183E91, dark #8CB2FF), PM, 2026-11-28 ("Keep the blue"). Listly keeps GO green. | Design lead | G-2 |
| Q-3 | **Does "from GO Commerce" help or confuse** Bizly's users (D-10)? Test it against no endorsement. | PM (research) | Endorsement wording |
| Q-4 | **Bizly name clearance** (PRD §15, [W-17]). Until it clears, the name stays off every public surface, including any PDF footer. | Founder and Legal | Row 15 revisit, App Store |
| Q-5 | **Marketplace rules on promotional text in listings.** This confirms row 16's "avoid". | PM | None (already avoid) |
| Q-6 | **The payment provider's hosted page:** does it show the business name only, or the platform? | Engineering and Legal | Row 15 |
| Q-7 | **The Expo launch-screen config** for a background-only launch screen (row 4). | Engineering | None |

---

## 8. Sources (all accessed 2026-11-28)

**Platform guidance**
- Apple HIG, Branding: https://developer.apple.com/design/human-interface-guidelines/branding
- Apple HIG, Launching (launch screens): https://developer.apple.com/design/human-interface-guidelines/launching
- Apple HIG, App icons (identity, text, appearances): https://developer.apple.com/design/human-interface-guidelines/app-icons
- Apple HIG, Notifications: https://developer.apple.com/design/human-interface-guidelines/notifications
- Apple HIG, Privacy (purpose strings, request timing): https://developer.apple.com/design/human-interface-guidelines/privacy
- Apple HIG, Toolbars › Titles (don't title with the app name): https://developer.apple.com/design/human-interface-guidelines/toolbars
- Apple HIG, Settings: https://developer.apple.com/design/human-interface-guidelines/settings
- Apple HIG, Onboarding: https://developer.apple.com/design/human-interface-guidelines/onboarding
- Apple HIG, Widgets (brand elements): https://developer.apple.com/design/human-interface-guidelines/widgets
- Apple HIG, Managing notifications (no marketing without consent): https://developer.apple.com/design/human-interface-guidelines/managing-notifications
- Apple, `CFBundleDisplayName`: https://developer.apple.com/documentation/bundleresources/information-property-list/cfbundledisplayname
- Android Developers, Splash screens (Android 12+; branding image discouraged): https://developer.android.com/develop/ui/views/launch/splash-screen
- WCAG 2.2, SC 1.4.1, 1.4.3, 1.4.11, 2.5.3: https://www.w3.org/TR/WCAG22/ (from memory, not re-fetched)

Material 3 has no dedicated in-app branding page that changes these conclusions (from memory, not checked).
Android's own splash-screen guidance is the relevant Google platform rule.

**App families**
- Google Workspace icons, 2020 four-colour set: https://9to5google.com/2020/10/06/new-gmail-icon/ and https://9to5google.com/2020/10/26/new-google-workspace-icons/
- Google Workspace 2026 gradient redesign, aimed at telling the apps apart (TechRepublic, 19 May 2026): https://www.techrepublic.com/article/news-google-workspace-icons-gradient-redesign-android-ios-web/
- Microsoft Design, "Redesigning the Office app icons" (29 Nov 2018; colour differentiates the apps): https://microsoft.design/articles/redesigning-the-office-app-icons-to-embrace-a-new-world-of-work/
- Microsoft 365 icons, 2025 refresh (same colour per app): https://techcommunity.microsoft.com/blog/microsoft365insiderblog/new-microsoft-365-icons-for-the-ai-era/4458674
- Adobe, 2020 brand and icon update: https://blog.adobe.com/en/publish/2020/05/28/evolving-our-brand-identity-uk ; criticism: https://petapixel.com/2020/06/01/adobe-releases-new-photoshop-logo-as-part-of-evolving-band-identity and https://www.creativebloq.com/news/adobe-icon-update-2020
- Intuit and Mailchimp, a separate platform under the parent: https://quickbooks.intuit.com/mailchimp/ and https://mailchimp.com/help/intuit-mailchimp-acquisition-faq/
- Square, family naming on the App Store ("Square Point of Sale (POS)", "Square Invoices: Invoice Maker", "Square Appointments: Scheduler"): https://apps.apple.com/us/app/square-point-of-sale-payment/id335393788 and https://apps.apple.com/us/app/square-invoices-invoicing-app/id1405254630
- Square, modes inside Point of Sale: https://squareup.com/help/us/en/article/8458-use-modes-with-square-point-of-sale
- Square Community, one account across apps: https://community.squareup.com/t5/General-Discussion/Looking-to-switch-to-Square-Appointments/m-p/99740
- Shopify: merchant (Shopify, Shopify POS) and consumer (Shop) apps share branding but serve different jobs: https://help.shopify.com/manual/sell-in-person/faq (the icons weren't checked; from memory, Shopify, Shop and POS use clearly different icon colours and glyphs)

**Not checked live:** the current icons of the Square, Shopify and Intuit apps on a device; truncation
length under the icon; how iOS groups Settings › Subscriptions; the Sign in with Apple sheet's naming;
Expo's default splash. These are marked "from memory" where they're used.

---

## Applied (2026-11-28, PM: "Apply to both")

Targeted edits to both prototypes. Listly's other uncommitted design work was kept: a diff against the
backup shows only the lines listed here changed.

**Listly** (`docs/design/listly-mvp-1/initial-prototype.html`)
- Accent: it keeps GO Emerald, now defined once as `--listly-accent: #006840`. White text on it is
  6.88:1; as a non-text mark it's 6.75:1 on the background and 6.28:1 on surface. GO dark #38DD98 with
  #082219 text is 9.55:1.
- Welcome: a placeholder icon (a price tag [H]) plus the wordmark (row 5).
- Home (every Home variant): the wordmark replaces the "Home" title, as an `h2` read as "Listly, Home"
  (row 7).
- Plans: "Listly Reseller plan" and "Listly Clear-out Pass" on the paywall, Profile, the limit and delete
  screens, the purchase toasts and the flow guide (row 9). **Deliberate exception:** the short plan tag
  beside the Home wordmark still says "Reseller plan" or "Clear-out Pass", because the wordmark already
  names the app.
- The account step says "Create a Listly account" (row 6).
- Profile: an **About Listly** section (version, build, "from GO Commerce", privacy and terms) replaces
  "Listly 0.1 (prototype)". The feedback toast mentions the version (rows 13 and 14).
- Assumptions: notes on identity and the accent, and Q-1.

**Bizly** (`bizly/docs/design/bizly-mvp-1/initial-prototype.html`)
- Accent, **decided by the PM, 2026-11-28 ("Keep the blue")**: **`--bizly-accent: #1F4FB8`** (pressed #183E91, text on it #FFFFFF),
  defined once. It feeds `--go-action-*`. Light: text 7.32:1 (pressed 9.83:1); non-text 7.18:1 on the
  background and 6.69:1 on surface. Dark (documented, not applied): #8CB2FF with #0A1A3D text 8.08:1
  (pressed #6F9BF5, 6.26:1); 9.61:1 on the dark background and 7.57:1 on dark surface.
- Placeholder icon: a document with a tick [H]. The session build uses a neutral grey mark instead.
- `brandTop()` is split. Home uses `homeTop()`: the wordmark `h2`, read as "Bizly, Home". Jobs and Money
  use a plain `h2.scr-title`. "Walkthrough stopped" is no longer styled as the brand. The My Biz top line
  uses `.bizname` (the user's business), so `.brand` now means the wordmark only.
- Welcome: icon plus wordmark. The walkthrough offer keeps the wordmark.
- My Biz: an **About Bizly** row (version, build, "from GO Commerce", privacy and terms). The Plan row
  reads "Bizly Pro". Contact support says it fills in the version.
- New state **Lock screen: payment notification** (R-67, M-15, D-20): the icon and app name as iOS
  supplies them, the amount and invoice number, and no customer. A second copy shows the same
  notification with previews hidden: the icon and "Notification" only. Tapping it opens the paid job.
- Session build: one `APP_NAME` constant feeds every new element, and `swapName` reaches all of them.
  The how-to video and its transcript are hidden; the written steps stay. Help's video button reads "See
  the how-to steps".
- PDFs, share text and pay links: unchanged, with no "Sent with Bizly" (row 15).
- Assumptions: notes on identity, the accent and its contrast, the session build, and Q-1.

**Verified:** both were served over localhost. Every state in the state menu was opened and every control
in every state clicked: Bizly 56 states and 552 clicks, plus 1,482 with the neutral build across
iPhone, iPad portrait and iPad landscape; Listly 66 states and 676 clicks. There were no script errors;
the only console error was the server's missing `/favicon.ico`. There was no horizontal scroll at 375 px
(both), or at 768 and 1180 px for every Bizly device. With the neutral build on, "Bizly" never appeared
in the product UI's text or labels.

**Not applied:** a launch screen (neither prototype has one; a real one is a plain background, row 4);
the M-34 card that turns notifications on (not mocked; the lock screen is reached from the state menu);
dark mode (both prototypes are light only); any shared-account copy (waits on Q-1); and the real icons, which are placeholders for the design lead. (The Bizly accent is no longer a
placeholder: the PM confirmed #1F4FB8 on 2026-11-28.)
