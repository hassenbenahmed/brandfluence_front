import { NextRequest, NextResponse } from "next/server";

// Public routes that do NOT require authentication
const PUBLIC_ROUTES = [
  "/",
  "/login",
  "/register",
  "/about",
  "/contact",
  "/api/public",
  "/favicon.ico",
  "/unauthorized",
];

// Base route access configuration
const PROTECTED_ROUTES = {
  INFLUENCER: ["/influencer"],
  COMPANY: ["/company"],
  ADMIN: ["/admin"],
};

// ✅ Utility to check if a path is allowed for a role
function canAccessPath(pathname: string, role: string): boolean {
  console.log("🔍 Checking access:", { pathname, role });

  // Allow ADMIN, INFLUENCER, and COMPANY to access /admin routes
  if (pathname.startsWith("/admin")) {
    const hasAccess = ["ADMIN"].includes(role);
    console.log("🔐 Admin route check:", { role, hasAccess });
    return hasAccess;
  }

  // Check if user can access their role-specific routes
  const allowedPaths =
    PROTECTED_ROUTES[role as keyof typeof PROTECTED_ROUTES] || [];
  return allowedPaths.some((p) => pathname.startsWith(p));
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const url = req.nextUrl.clone();

  console.log("🚀 Middleware running for:", pathname);

  // Skip _next internal routes and static files
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon.ico") ||
    pathname.startsWith("/.well-known")
  ) {
    console.log("⚙️ Internal/static route, skipping");
    return NextResponse.next();
  }

  // Skip auth for public routes
  if (
    PUBLIC_ROUTES.some(
      (path) => pathname === path || pathname.startsWith(path + "/")
    )
  ) {
    console.log("✅ Public route, allowing access");
    return NextResponse.next();
  }

  const token = req.cookies.get("token")?.value;
  const refreshToken = req.cookies.get("refreshToken")?.value;
  const userRole = req.cookies.get("userRole")?.value;

  console.log("🍪 Cookies:", {
    hasToken: !!token,
    hasRefresh: !!refreshToken,
    userRole,
  });

  // No token or role -> redirect to login
  if (!token || !refreshToken || !userRole) {
    console.log("❌ Missing credentials, redirecting to login");
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  try {
    // Decode token payload (no verification, just read exp)
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1], "base64").toString()
    );
    const exp = payload.exp * 1000;
    const now = Date.now();

    if (now < exp) {
      // Token is still valid
      console.log("✅ Token valid, checking path access");
      if (!canAccessPath(pathname, userRole)) {
        console.log("🚫 Access denied, redirecting to /unauthorized");
        url.pathname = "/unauthorized";
        return NextResponse.redirect(url);
      }
      console.log("✅ Access granted");
      return NextResponse.next();
    }

    console.log("⏰ Token expired, attempting refresh");
    // Token expired → refresh it
    const refreshResponse = await fetch(
      `${req.nextUrl.origin}/api/refresh-token`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
      }
    );

    if (!refreshResponse.ok) throw new Error("Refresh failed");

    const data = await refreshResponse.json();
    const newToken = data.token;
    const newRefresh = data.refreshToken;

    const res = NextResponse.next();
    res.cookies.set("token", newToken, { httpOnly: true, path: "/" });
    res.cookies.set("refreshToken", newRefresh, { httpOnly: true, path: "/" });

    console.log("✅ Token refreshed successfully");
    return res;
  } catch (err) {
    console.log("❌ Error in middleware:", err);
    // Refresh failed → clear cookies and redirect to login
    const res = NextResponse.redirect(new URL("/login", req.url));
    res.cookies.delete("token");
    res.cookies.delete("refreshToken");
    res.cookies.delete("userRole");
    return res;
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (public folder)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
