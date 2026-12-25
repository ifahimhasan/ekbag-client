import type { NextConfig } from 'next';

const apiUrl = (process.env.API_URL ?? 'http://localhost:5000').replace(/\/+$/, '');

if (process.env.VERCEL && !process.env.API_URL) {
  throw new Error('Add API_URL (the address of ekbag-server) to the environment variables of this Vercel project.');
}

const nextConfig: NextConfig = {
  // The browser only ever talks to this website, which passes /api on to the server.
  // That keeps the login cookie first-party and leaves no room for CORS errors.
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${apiUrl}/api/:path*` }];
  },
  agentRules: false,
  experimental: { agentUpgrade: false },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
