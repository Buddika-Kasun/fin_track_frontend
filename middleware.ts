
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip middleware for Next.js internals & public assets
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/static") ||
    pathname.startsWith("/favicon.ico") ||
    pathname.startsWith("/callback")
  ) {
    return NextResponse.next();
  }

  // Define public routes
  const publicPaths = ["/", "/login", "/signup"];
  const isPublic = publicPaths.includes(pathname);

  // Get token from cookies (middleware cannot access localStorage)
  const token = request.cookies.get("accessToken")?.value;

  // If no token and trying to access a protected route → redirect to login
  if (!isPublic && !token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // If logged in and visiting login/signup → redirect to dashboard
  if (isPublic && token) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

// Apply middleware to all pages (except excluded assets above)
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};


/*
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Lightweight JWT decode without verify
function decodeJWT(token: string) {
  try {
    return JSON.parse(Buffer.from(token.split(".")[1], "base64").toString());
  } catch {
    return null;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const response = NextResponse.next();

  // Public paths
  const publicPaths = ["/", "/login", "/signup"];
  const isPublic = publicPaths.includes(pathname);

  // Get cookies
  const accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;

  // If no token for protected route → redirect
  if (!isPublic && !accessToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // If token exists → Check expiry
  if (accessToken) {
    const tokenData = decodeJWT(accessToken);

    if (tokenData?.exp && Date.now() >= tokenData.exp * 1000) {
      //console.log("Access Token Expired");

      // If refresh token exists → try refresh
      if (refreshToken) {
        try {
          // Call your backend to refresh token
          const refreshResponse = await fetch(`${request.nextUrl.origin}/auth/refresh`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ refreshToken }),
          });

          if (refreshResponse.ok) {
            const { accessToken: newAccess, refreshToken: newRefresh } =
              await refreshResponse.json();

            response.cookies.set("accessToken", newAccess);
            response.cookies.set("refreshToken", newRefresh);

            return response;
          }
        } catch (error) {
          console.error("Refresh failed:", error);
        }
      }

      // Refresh failed → Force logout
      response.cookies.delete("accessToken");
      response.cookies.delete("refreshToken");
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  // If logged in and hitting public route → redirect to dashboard
  if (isPublic && accessToken) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
*/