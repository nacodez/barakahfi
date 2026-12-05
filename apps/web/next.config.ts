import path from 'node:path';
import type { NextConfig } from 'next';

const API_URL = process.env.API_URL ?? 'http://localhost:4000';

const nextConfig: NextConfig = {
  // Only the Docker build sets this, so the Cloudflare build stays unchanged.
  ...(process.env.BUILD_STANDALONE === 'true' && {
    output: 'standalone' as const,
    outputFileTracingRoot: path.join(__dirname, '../../'),
  }),
  // cacheComponents stays off: pages returned 500 on Cloudflare Workers with it on, and every
  // page here is static, so there is little to gain from it.
  reactCompiler: true,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  // The browser only ever talks to this origin. Proxying /api to NestJS keeps the
  // httpOnly auth cookies first-party, so no cross-site cookie or CORS problems.
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${API_URL}/api/:path*` }];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
