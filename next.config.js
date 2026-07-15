/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Performance: modern formats, tuned device sizes for a cinematic,
  // image-heavy site so we never ship a desktop-sized hero to a phone.
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [375, 640, 828, 1080, 1440, 1920, 2560],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    remotePatterns: [
      // Populated once a DAM / CMS / CDN is chosen. Left empty on purpose —
      // all Phase 1 imagery references are local placeholders under /public.
    ],
  },

  // Strip the framework fingerprint and lock down a few headers by default.
  poweredByHeader: false,
  compress: true,

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(self)' },
        ],
      },
      {
        // Fonts and static assets get long-lived, immutable caching.
        source: '/fonts/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ]
  },

  experimental: {
    optimizePackageImports: ['lucide-react', 'react-icons', 'framer-motion'],
  },
}

module.exports = nextConfig
