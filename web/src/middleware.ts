import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse, type NextRequest } from "next/server";

const dashboard = createRouteMatcher(["/dashboard(.*)"]);
export default process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
  ? clerkMiddleware(
      async (auth, req) => {
        if (dashboard(req)) await auth.protect();
      },
      { signInUrl: "/sign-in" },
    )
  : (req: NextRequest) => {
      if (dashboard(req))
        return NextResponse.redirect(new URL("/sign-in", req.url));
      if (req.nextUrl.pathname.startsWith("/api/keys"))
        return NextResponse.json(
          { error: "auth_unavailable" },
          { status: 503 },
        );
      return NextResponse.next();
    };
export const config = {
  matcher: [
    "/((?!_next/|v1/|api/health|api/admin/|robots.txt|sitemap.xml|icon.svg|og-default.svg).*)",
  ],
};
