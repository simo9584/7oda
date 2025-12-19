import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Skip middleware for install page and API
  if (pathname.startsWith("/install") || pathname.startsWith("/api/install")) {
    return NextResponse.next()
  }

  // Skip for static files and assets
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname.startsWith("/icon") ||
    pathname.includes(".")
  ) {
    return NextResponse.next()
  }

  // Check installation status via cookie or header
  // The actual check happens on the server side
  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
