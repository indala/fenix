import { NextRequest, NextResponse } from "next/server";
import { supabaseServerClient } from "@/lib/supabaseServerClient";


const ACCESS_TOKEN_COOKIE = "sb_access_token";
const REFRESH_TOKEN_COOKIE = "sb_refresh_token";
const ROLE_COOKIE = "user_role";

/**
 * Proxy function for Next.js 16
 * Protects routes, refreshes tokens, and handles role-based redirects
 */
export async function proxy(req: NextRequest) {
  const { pathname } = new URL(req.url);

  // Public pages that don't require authentication
  const PUBLIC_PATHS = ["/login", "/register", "/api", "/_next", "/favicon.ico"];
  const isPublic = PUBLIC_PATHS.some((path) => pathname.startsWith(path));

  // Cookies
  const accessToken = req.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  const refreshToken = req.cookies.get(REFRESH_TOKEN_COOKIE)?.value;
  const userRole = req.cookies.get(ROLE_COOKIE)?.value; // <-- role stored during login

  // ----------------------------
  // 1️⃣ Redirect logged-in users away from /login or /register
  // ----------------------------
  if (["/login", "/register"].includes(pathname)) {
    if (accessToken && refreshToken && userRole) {
      const redirectUrl =
        userRole === "admin"
          ? "/dashboard/admin"
          : "/dashboard/reseller";

      return NextResponse.redirect(new URL(redirectUrl, req.url));
    }
    return NextResponse.next();
  }

  // ----------------------------
  // 2️⃣ Allow other public paths
  // ----------------------------
  if (isPublic) return NextResponse.next();

  // ----------------------------
  // 3️⃣ Protect all other routes
  // ----------------------------
  if (!accessToken || !refreshToken) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // ----------------------------
  // 4️⃣ Validate or refresh Supabase session
  // ----------------------------
  const { data, error } = await supabaseServerClient.auth.setSession({
    access_token: accessToken,
    refresh_token: refreshToken,
  });

  if (error || !data.session) {
    const response = NextResponse.redirect(new URL("/login", req.url));
    response.cookies.delete(ACCESS_TOKEN_COOKIE);
    response.cookies.delete(REFRESH_TOKEN_COOKIE);
    response.cookies.delete("sb_expires_at");
    response.cookies.delete(ROLE_COOKIE);
    return response;
  }

  // ----------------------------
  // 5️⃣ Update cookies if Supabase refreshed tokens
  // ----------------------------
  const response = NextResponse.next();

  const cookieOptions = {
    httpOnly: true,
    path: "/",
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
  };

  if (data.session.access_token !== accessToken) {
    response.cookies.set(ACCESS_TOKEN_COOKIE, data.session.access_token, cookieOptions);
    response.cookies.set(REFRESH_TOKEN_COOKIE, data.session.refresh_token, cookieOptions);
  }

  // ----------------------------
  // 6️⃣ Role-Based Protection of Dashboard Routes
  // ----------------------------
  if (pathname.startsWith("/dashboard")) {
    if (userRole === "admin" && !pathname.startsWith("/dashboard/admin")) {
      return NextResponse.redirect(new URL("/dashboard/admin", req.url));
    }
    if (userRole === "reseller" && !pathname.startsWith("/dashboard/reseller")) {
      return NextResponse.redirect(new URL("/dashboard/reseller", req.url));
    }
  }

  return response;
}
