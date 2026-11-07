import type { NextConfig } from "next";

const securityHeaders = [
  // X-Frame-Options volontairement absent : sur le VPS, nginx le masquait et autorisait
  // arcane-concept-dev.ch à embarquer la boutique. C'est désormais la directive CSP
  // "frame-ancestors" ci-dessous qui contrôle l'embarquement (même comportement qu'avant).
  { key: "X-Content-Type-Options",  value: "nosniff" },
  { key: "X-XSS-Protection",        value: "1; mode=block" },
  { key: "Referrer-Policy",         value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy",      value: "camera=(), microphone=(), geolocation=(), payment=()" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://js.stripe.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: blob: https:",
      "connect-src 'self' https://api.stripe.com https://checkout.stripe.com",
      "frame-src https://js.stripe.com https://hooks.stripe.com",
      "frame-ancestors 'self' https://arcane-concept-dev.ch",
    ].join("; "),
  },
  // HSTS : uniquement en production (Stripe SDK + Auth requièrent HTTPS)
  ...(process.env.NODE_ENV === "production"
    ? [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }]
    : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,

  // Optimisation images
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },

  // En-têtes de sécurité sur toutes les routes
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
