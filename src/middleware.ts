import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const adminCookie = request.cookies.get("admin")

  // 🔒 إذا المستخدم يحاول دخول /admin بدون تسجيل دخول
  if (pathname.startsWith("/admin") && !adminCookie) {
    const loginUrl = new URL("/login", request.url)
    return NextResponse.redirect(loginUrl)
  }

  // 🚫 إذا المستخدم مسجل دخول ويحاول دخول /login
  if (pathname.startsWith("/login") && adminCookie) {
    const dashboardUrl = new URL("/admin", request.url)
    return NextResponse.redirect(dashboardUrl)
  }

  // ✅ السماح بالمرور لأي صفحات أخرى
  return NextResponse.next()
}

// 🧭 تحديد الصفحات التي يُطبّق عليها الميدل وير
export const config = {
  matcher: ["/admin/:path*", "/login"],
}
