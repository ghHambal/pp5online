import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { createClient } from 'npm:@supabase/supabase-js@2'

const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!
const SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const CRON_SECRET = Deno.env.get('PRAYER_EQUIPMENT_CLEANUP_SECRET') || 'pp5-prayer-equipment-cleanup-2026'
const BUCKET = 'prayer-equipment-return-proofs'

Deno.serve(async req => {
  if (req.headers.get('x-cron-secret') !== CRON_SECRET) {
    return new Response(JSON.stringify({ error: 'unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } })
  }

  const admin = createClient(SUPABASE_URL, SERVICE_ROLE_KEY)
  const { data: rows, error } = await admin.from('prayer_scanner_equipment_loans')
    .select('id,return_photo_path')
    .not('return_photo_path', 'is', null)
    .lte('proof_delete_after', new Date().toISOString())
    .order('proof_delete_after')
    .limit(100)
  if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } })
  if (!rows?.length) return new Response(JSON.stringify({ deleted: 0 }), { headers: { 'Content-Type': 'application/json' } })

  const paths = rows.map(row => row.return_photo_path).filter(Boolean)
  const { error: removeError } = await admin.storage.from(BUCKET).remove(paths)
  if (removeError) return new Response(JSON.stringify({ error: removeError.message }), { status: 500, headers: { 'Content-Type': 'application/json' } })

  const removedAt = new Date().toISOString()
  let updated = 0
  for (const row of rows) {
    const { error: updateError } = await admin.from('prayer_scanner_equipment_loans')
      .update({ return_photo_path: null, proof_deleted_at: removedAt })
      .eq('id', row.id)
    if (updateError) return new Response(JSON.stringify({ error: updateError.message, deleted: paths.length, updated }), { status: 500, headers: { 'Content-Type': 'application/json' } })
    updated++
  }
  return new Response(JSON.stringify({ deleted: paths.length, updated }), { headers: { 'Content-Type': 'application/json' } })
})
