import type { NextConfig } from 'next';

const apiUrl = (process.env.API_URL ?? 'http://localhost:5000').replace(/\/+$/, '');

const nextConfig: NextConfig = {
  // The browser only ever talks to this website, which passes /api on to the server.
  // That keeps the login cookie first-party and leaves no room for CORS errors.
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${apiUrl}/api/:path*` }];
  },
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
