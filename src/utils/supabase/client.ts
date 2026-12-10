// utils/supabase/client.ts
// Browser client ที่อ่าน session จาก cookie (ต่างจาก createClient ของ supabase-js ที่ไม่มี session)
// ทำให้การ upload ไป Storage ถูกส่งไปในฐานะ user ที่ login แล้ว (role: authenticated)
import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
