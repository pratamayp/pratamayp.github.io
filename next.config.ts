import type { NextConfig } from "next";

const mediaDomains = (process.env.NEXT_PUBLIC_MEDIA_DOMAINS || "")
  .split(",")
  .map((d) => d.trim())
  .filter(Boolean);

const remotePatterns = mediaDomains.map((domain) => ({
  protocol: "https" as const, // Force HTTPS for security
  hostname: domain,
  // port: '', // Optional: Add if your domains use specific ports
  // pathname: '/**', // Optional: Restrict to specific paths if needed
}));

const nextConfig: NextConfig = {
  images: {
    deviceSizes: [320, 420, 640, 750, 828, 1080, 1200, 1920, 2048, 2560],
    qualities: [50, 75, 85, 100],
    remotePatterns: remotePatterns,
  },
  reactStrictMode: true,
  generateEtags: false,
  poweredByHeader: false,
  async headers() {
    if (process.env.DISABLE_SECURITY_HEADERS === "true") return [];

    // CSP is now handled in middleware.ts with nonce-based approach
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          { key: "Permissions-Policy", value: "geolocation=(), microphone=()" },
          { key: "Cross-Origin-Embedder-Policy", value: "unsafe-none" },
          { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
