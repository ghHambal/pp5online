import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { createClient } from 'npm:@supabase/supabase-js@2.95.3'
import { createZeroWasteHandler } from './handler.js'

Deno.serve(createZeroWasteHandler({
  createClient,
  env: {
    url: Deno.env.get('SUPABASE_URL')!,
    anonKey: Deno.env.get('SUPABASE_ANON_KEY')!,
    serviceKey: Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    zeroWasteToken: Deno.env.get('ZEROWASTE_API_TOKEN'),
    cronSecret: Deno.env.get('ZEROWASTE_CRON_SECRET'),
  },
}))
