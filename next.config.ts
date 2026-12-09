import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

export default function nextConfig(phase: string): NextConfig {
  return {
    output: 'export',
    basePath: '/omega',
    trailingSlash: true,
    distDir:
      process.env.NEXT_DIST_DIR ||
      (phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next'),
    images: {
      unoptimized: true,
      formats: ['image/avif', 'image/webp'],
      minimumCacheTTL: 31536000,
    },
  };
}
