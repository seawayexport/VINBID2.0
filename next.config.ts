import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.bid.cars',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'bid.cars',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
