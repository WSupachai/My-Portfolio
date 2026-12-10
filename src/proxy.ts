// src/proxy.ts (Next.js 16: เดิมคือ middleware.ts)
// ต่ออายุ session ของ Supabase ทุก request และกันหน้า /admin ไม่ให้เข้าถ้ายังไม่ login
import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          response = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // ห้ามมีโค้ดอื่นคั่นระหว่าง createServerClient กับ getUser() (ตามคำแนะนำของ Supabase)
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { pathname } = request.nextUrl
  // /admin/api/* เป็น API อ่านข้อมูลที่หน้า public ใช้ จึงไม่บังคับ login
  const isAdminPage = pathname.startsWith('/admin') && !pathname.startsWith('/admin/api')

  if (!user && isAdminPage) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    url.search = ''
    return NextResponse.redirect(url)
  }

  return response
}

export const config = {
  // ทำงานเฉพาะหน้าที่เกี่ยวกับ auth ไม่ต้องรันกับหน้า public และไฟล์ static
  matcher: ['/admin/:path*', '/login'],
}
