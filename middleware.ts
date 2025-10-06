import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Define public routes (no auth required)
  const publicPaths = ["/", "/login", "/signup"];
  const isPublic = publicPaths.some((path) => path === pathname);

  // Read token from cookies
  const token = request.cookies.get("accessToken")?.value;

  // If trying to access a protected route without token → redirect to login
  if (!isPublic && !token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", pathname); // optional: save redirect target
    return NextResponse.redirect(loginUrl);
  }

  // If logged in and tries to access login/signup → redirect to dashboard
  if (isPublic && token && (pathname === "/login" || pathname === "/signup")) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

// Apply middleware to all routes except assets
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
