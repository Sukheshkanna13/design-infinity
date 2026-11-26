import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'designinfinity.co.in' }],
  },
};

export default nextConfig;
