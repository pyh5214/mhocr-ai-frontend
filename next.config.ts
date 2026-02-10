import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Image optimization - Allow Googleusercontent domains */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'contribution.usercontent.google.com',
      },
    ],
  },

  /* Experimental features */
  experimental: {
    optimizePackageImports: ['react-icons'],
  },
};

export default nextConfig;
