import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const { pathname } = request.nextUrl;

  // Public routes that don't require authentication
  const publicRoutes = ["/", "/login", "/register", "/verify-email"];
  const isPublicRoute = publicRoutes.some((route) =>
    pathname.startsWith(route)
  );

  // If no token and trying to access protected route, redirect to login
  if (!token && !isPublicRoute) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // If user has token, check their role
  if (token) {
    try {
      // Get user role and staff status from cookies
      const userRole = request.cookies.get("userRole")?.value;
      const isStaff = request.cookies.get("isStaff")?.value === "true";

      // Decode JWT token to check expiration
      const payload = JSON.parse(
        Buffer.from(token.split(".")[1], "base64").toString()
      );

      // Check if token is expired
      const currentTime = Math.floor(Date.now() / 1000);
      if (payload.exp && payload.exp < currentTime) {
        // Token expired, redirect to login and clear cookies
        const loginUrl = new URL("/login", request.url);
        const response = NextResponse.redirect(loginUrl);
        response.cookies.delete("token");
        response.cookies.delete("userRole");
        response.cookies.delete("isStaff");
        return response;
      }

      // Role-based access control

      // Admin routes - only for staff/admin users
      if (pathname.startsWith("/admin")) {
        if (!isStaff) {
          // Not an admin, redirect based on their role
          if (userRole === "influencer") {
            return NextResponse.redirect(new URL("/influencer", request.url));
          } else if (userRole === "company") {
            return NextResponse.redirect(new URL("/company", request.url));
          }
          // Default redirect to home
          return NextResponse.redirect(new URL("/", request.url));
        }
      }

      // Influencer routes - only for influencers
      if (pathname.startsWith("/influencer")) {
        if (userRole !== "influencer" && !isStaff) {
          // Not an influencer, redirect based on their role
          if (isStaff) {
            return NextResponse.redirect(new URL("/admin", request.url));
          } else if (userRole === "company") {
            return NextResponse.redirect(new URL("/company", request.url));
          }
          return NextResponse.redirect(new URL("/", request.url));
        }
      }

      // Company routes - only for companies
      if (pathname.startsWith("/company")) {
        if (userRole !== "company" && !isStaff) {
          // Not a company, redirect based on their role
          if (isStaff) {
            return NextResponse.redirect(new URL("/admin", request.url));
          } else if (userRole === "influencer") {
            return NextResponse.redirect(new URL("/influencer", request.url));
          }
          return NextResponse.redirect(new URL("/", request.url));
        }
      }

      // If logged in user tries to access login/register, redirect to their dashboard
      if (pathname.startsWith("/login") || pathname.startsWith("/register")) {
        if (isStaff) {
          return NextResponse.redirect(new URL("/admin", request.url));
        } else if (userRole === "influencer") {
          return NextResponse.redirect(new URL("/influencer", request.url));
        } else if (userRole === "company") {
          return NextResponse.redirect(new URL("/company", request.url));
        }
      }
    } catch (error) {
      console.error("Error decoding token:", error);
      // If token is invalid, clear all auth cookies and redirect to login
      const loginUrl = new URL("/login", request.url);
      const response = NextResponse.redirect(loginUrl);
      response.cookies.delete("token");
      response.cookies.delete("userRole");
      response.cookies.delete("isStaff");
      return response;
    }
  }

  return NextResponse.next();
}

// Configure which routes to run middleware on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (images, etc.)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.png|.*\\.jpg|.*\\.jpeg|.*\\.gif|.*\\.svg).*)",
  ],
};
