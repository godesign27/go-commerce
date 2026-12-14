// Listly account deletion (PRD R-23, S-36; Apple App Store Review Guideline 5.1.1(v);
// docs/compliance/PRIVACY_DATA_INVENTORY.md). Deletes everything Listly holds for the signed-in seller:
// photos in storage, then the account, which cascades to the profile, items, marketplace connections and
// encrypted tokens, OAuth states, publications, disclosure acknowledgments and audit events.
// Listings already on a marketplace stay there: the seller removes them on the marketplace.
//
// [FOR_COUNSEL] Whether any record (for example purchase or audit records) must be kept after deletion, and
// for how long. Today nothing is kept. [TBD — eng lead] Backups: Supabase point-in-time backups expire on the
// project's schedule; document it in the privacy policy.

import { createClient } from 'npm:@supabase/supabase-js@2'
import { redact } from '../_shared/data-governance.ts'

const env = (k: string) => Deno.env.get(k) ?? ''
const admin = createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'), { auth: { persistSession: false } })
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' }
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...CORS } })

async function deletePhotos(userId: string) {
  const bucket = admin.storage.from('item-photos')
  const { data: folders } = await bucket.list(userId, { limit: 1000 })
  for (const f of folders ?? []) {
    const { data: files } = await bucket.list(`${userId}/${f.name}`, { limit: 1000 })
    const paths = (files ?? []).map((x) => `${userId}/${f.name}/${x.name}`)
    if (paths.length) await bucket.remove(paths)
  }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS })
  const path = new URL(req.url).pathname.replace(/^.*\/account/, '') || '/'
  try {
    const jwt = req.headers.get('Authorization')?.replace(/^Bearer\s+/i, '')
    const { data } = jwt ? await admin.auth.getUser(jwt) : { data: { user: null } }
    const user = data.user
    if (!user) return json({ ok: false, error: 'Sign in to Listly first.' }, 401)

    if (path === '/delete' && req.method === 'POST') {
      const body = await req.json().catch(() => ({}))
      if (body.confirm !== 'DELETE') return json({ ok: false, error: 'Confirm the deletion first.' }, 400)
      await deletePhotos(user.id)
      const { error } = await admin.auth.admin.deleteUser(user.id)
      if (error) throw error
      return json({ ok: true })
    }
    return json({ ok: false, error: 'Not found.' }, 404)
  } catch (e) {
    console.error(redact(String((e as Error)?.stack ?? e)))
    return json({ ok: false, error: 'Couldn’t delete your account. Try again, or contact us.' }, 500)
  }
})
