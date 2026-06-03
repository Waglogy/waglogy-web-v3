import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Geo headers — populated by Vercel/CDN at the edge
  // Access these in server components via headers()
  const country = request.headers.get("x-vercel-ip-country") ?? "US";
  const city = request.headers.get("x-vercel-ip-city") ?? "";
  const region = request.headers.get("x-vercel-ip-country-region") ?? "";

  response.headers.set("x-geo-country", country);
  response.headers.set("x-geo-city", decodeURIComponent(city));
  response.headers.set("x-geo-region", region);

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api).*)",
  ],
};
