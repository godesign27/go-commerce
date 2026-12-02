---
title: Connect Listly to eBay (sandbox)
date: 2026-12-02
status: How-to. Sandbox only. Production needs eBay's approval first (docs/compliance/APP_STORE_SUBMISSION_CHECKLIST.md §eBay).
---

# Connect Listly to eBay (sandbox)

What you need: an eBay developer account, your Supabase project (Listly's is the one whose migrations start
`20261115…`), and the app running on your Mac. Never paste keys into a chat; they go in the Supabase dashboard.
`<SUPABASE_URL>` below is your project's URL, `https://<project-ref>.supabase.co`.

## Already done (checked 2026-12-02)

- Every migration up to `storekit_purchases` is applied.
- The `ebay` Edge Function is deployed, without JWT verification, with the review, duplicate guard and
  account-deletion route.
- Not yet: the eBay keys (unknown: the secrets can't be read), and the `account` and `purchases` functions.

## 1. eBay developer keys (developer.ebay.com)

1. Sign in at developer.ebay.com → **Application Keysets** → create a **Sandbox** keyset. Note the **App ID
   (Client ID)** and the **Cert ID (Client Secret)**.
2. In the keyset, open **User Tokens** → **Get a Token from eBay via Your Application** → add an **eBay Redirect
   URL**. eBay generates a **RuName** (a long name, not a URL). Fill in:
   - **Your auth accepted URL:** `<SUPABASE_URL>/functions/v1/ebay/callback`
   - **Your auth declined URL:** the same URL. Listly treats a missing code as "cancelled".
   - **Your privacy policy URL:** required by eBay. `[TBD — founder: Listly's privacy policy URL, B-8]`
   - Turn on OAuth for it, and save. Note the **RuName**.
3. **Sandbox test seller:** developer.ebay.com → **Sandbox user** → create a test user. Sign in to
   sandbox.ebay.com with it once.

## 2. Supabase secrets (Dashboard → Edge Functions → Secrets)

| Name | Value |
|---|---|
| `EBAY_CLIENT_ID` | the sandbox App ID |
| `EBAY_CLIENT_SECRET` | the sandbox Cert ID |
| `EBAY_RUNAME` | the RuName from step 1.2 |
| `EBAY_ENV` | `sandbox` |
| `LISTLY_TOKEN_KEY` | 32 random bytes, base64. Make one with `openssl rand -base64 32`. Keep it: changing it makes saved eBay connections unreadable, and sellers must reconnect |

Optional now, required before production (account-deletion notices):

| Name | Value |
|---|---|
| `EBAY_DELETION_VERIFICATION_TOKEN` | 32 to 80 letters, digits, `_` or `-`, of your choosing |
| `EBAY_DELETION_ENDPOINT` | `<SUPABASE_URL>/functions/v1/ebay/account-deletion`, exactly as you register it with eBay |

Don't set `EBAY_PRODUCTION_VERIFIED` yet.

## 3. Deploy the functions (Terminal, in your `go-commerce` folder, on the latest branch)

```bash
cd listly
supabase functions deploy ebay --no-verify-jwt --project-ref <project-ref>
supabase functions deploy account --project-ref <project-ref>
supabase functions deploy purchases --no-verify-jwt --project-ref <project-ref>
```

`ebay` is redeployed to pick up the latest wording. `--no-verify-jwt` is required for `ebay` and `purchases`,
because eBay and Apple call them without a Listly session; the functions check the seller's session
themselves on every other route.

**Check the keys are in:**

```bash
curl -s -X POST <SUPABASE_URL>/functions/v1/ebay/start -H 'Content-Type: application/json' -d '{}'
```

`"Sign in to Listly first."` means the keys are set. `"eBay isn't set up on the server yet (missing eBay keys)."`
means step 2 isn't done.

## 4. Connect in the app (simulator)

1. Run the app (`npx expo run:ios`), and sign in with a **real Listly account** (email). eBay connects to the
   Listly account, so on-device mode can't connect.
2. Profile → **Marketplaces and connections** → **Connect with eBay**.
3. eBay's sandbox sign-in opens. Sign in with the **sandbox test seller**, not your real eBay account, and agree.
4. You're back in Listly, and eBay shows **Connected**.

If it says "Bad return address": the app's return link must start `listly://`, `exp://` or `exps://`. A dev
build uses `listly://`.

## 5. Publish a test listing

1. Once only, in the sandbox: sandbox.ebay.com → your test seller → set up a **shipping**, **payment** and
   **return** policy (Seller Hub → business policies). Listly uses the first of each. Without them, eBay
   refuses the listing, and Listly says so.
2. In Listly: do a haul → **Copy to your marketplaces** → **eBay** tab → set a **price** → read the review →
   **Publish to eBay**. Give a ZIP code when it asks (once).
3. **"View on eBay"** opens the listing on sandbox.ebay.com.
4. Tap **Publish to eBay** again on the same item: it should say it's already live, with no second listing.

## If something goes wrong

| What you see | Cause |
|---|---|
| "missing eBay keys" | Step 2 |
| "LISTLY_TOKEN_KEY must be 32 bytes" | Regenerate with `openssl rand -base64 32` |
| eBay page: invalid redirect / RuName | `EBAY_RUNAME` doesn't match, or the accepted URL in step 1.2 is wrong |
| "This eBay sign-in link has expired" | More than 15 minutes on eBay's page; start again |
| "eBay needs a shipping, payment and return policy" | Step 5.1 |
| "Enter the ZIP code you ship from" | Expected once |
| "Your eBay connection has expired" | Reconnect. After the scope change (orders removed, identity added), connections made before 2026-11-28 must reconnect once |
| Logs | Supabase Dashboard → Edge Functions → ebay → Logs (tokens are redacted) |

Unconfirmed details to watch on the first run: the eBay identity lookup (the connected username shows on the
review), the policy opt-in at connect, and the reconciliation after a lost publish response
(`[verify]` notes in `listly/supabase/functions/ebay/index.ts`).
