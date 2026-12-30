import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  createUnauthorizedAdminResponse,
  isAuthorizedAdminRequest,
} from "@/lib/admin-basic-auth";

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();

  // 1. HTTP Basic Authentication for /panel and /admin routes
  if (url.pathname.startsWith("/panel") || url.pathname.startsWith("/admin")) {
    if (isAuthorizedAdminRequest(request)) {
      return NextResponse.next();
    }

    return createUnauthorizedAdminResponse();
  }

  return NextResponse.next();
}

// Zdefiniuj dozwolone ścieżki (matcher), aby omijać pliki statyczne, obrazki, _next, API oraz Sanity Studio
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|woff|woff2|css|js|pdf)$).*)',
  ],
};
