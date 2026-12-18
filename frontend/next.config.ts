import type { NextConfig } from 'next';

const backendUrl = process.env.BACKEND_INTERNAL_URL || 'http://localhost:4000';
const analyticsUrl = process.env.ANALYTICS_INTERNAL_URL || 'http://localhost:8000';

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  async rewrites() {
    return [
      { source: '/api/v1/creators/:path*', destination: `${backendUrl}/api/v1/creators/:path*` },
      { source: '/api/v1/catalog/:path*', destination: `${backendUrl}/api/v1/catalog/:path*` },
      { source: '/api/v1/subscriptions/:path*', destination: `${backendUrl}/api/v1/subscriptions/:path*` },
      { source: '/api/v1/playback/:path*', destination: `${backendUrl}/api/v1/playback/:path*` },
      { source: '/api/v1/entitlements/:path*', destination: `${backendUrl}/api/v1/entitlements/:path*` },
      { source: '/api/v1/ai/:path*', destination: `${backendUrl}/api/v1/ai/:path*` },
      { source: '/api/v1/analytics/:path*', destination: `${analyticsUrl}/api/v1/analytics/:path*` }
    ];
  }
};

export default nextConfig;