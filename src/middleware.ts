/* eslint-disable no-console */
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { buildCSP, generateNonce } from "./lib/csp";

export async function middleware(req: NextRequest) {
  // Generate nonce and build CSP
  const nonce = generateNonce();
  const csp = buildCSP(nonce);

  // Clone the request headers so we can modify them
  const requestHeaders = new Headers(req.headers);

  // Set the nonce and CSP in the REQUEST headers
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  // Create response with the modified request headers
  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  // Set CSP header on the RESPONSE (for the browser)
  if (process.env.DISABLE_SECURITY_HEADERS !== "true") {
    response.headers.set("Content-Security-Policy", csp);
  }

  // Store nonce in response headers
  response.headers.set("x-nonce", nonce);

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - logos (public logos)
     * - images (public images)
     * - videos (public videos)
     */
    "/((?!_next/static|_next/image|favicon.ico|logos|images|videos).*)",
  ],
};
