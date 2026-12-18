import type { NextConfig } from "next";

const isDevelopment = process.env.NODE_ENV === "development";
const analyticsUrl = process.env.NEXT_PUBLIC_PLAUSIBLE_SCRIPT_URL || "https://plausible.io/js/script.js";
const analyticsOrigin = URL.canParse(analyticsUrl) ? new URL(analyticsUrl).origin : "";
const analyticsSource = analyticsOrigin.startsWith("https://") ? ` ${analyticsOrigin}` : "";

const contentSecurityPolicy = [
  "default-src 'self'",
  // The App Router embeds hydration scripts in prerendered HTML.
  `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""}${analyticsSource}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://cdn.sanity.io https://images.unsplash.com",
  "font-src 'self'",
  `connect-src 'self'${analyticsSource}${isDevelopment ? " ws: wss:" : ""}`,
  "object-src 'none'",
  "base-uri 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  allowedDevOrigins: [
    "*.run.app",
    "*.asia-southeast1.run.app",
    "*.googleusercontent.com",
    "10.83.57.29",
    "localhost",
    "localhost:3000",
    "localhost:3001",
    "127.0.0.1",
  ],
  async redirects() {
    return [
      {
        source: "/grow-your-business",
        destination: "/",
        permanent: true,
      },
      {
        source: "/launch-your-business",
        destination: "/",
        permanent: true,
      },
      {
        source: "/free-growth-audit",
        destination: "/contact?type=growth-audit",
        permanent: true,
      },
      {
        source: "/business-guidance-call",
        destination: "/contact?type=consultation",
        permanent: true,
      },
      {
        source: "/insights/category/:slug*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/services/:slug",
        destination: "/services#:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
