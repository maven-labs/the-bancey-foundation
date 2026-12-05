import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.graphassets.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      // Placeholder images used during development
      {
        protocol: "https",
        hostname: "www.gatesfoundation.org",
        pathname: "/-/media/**",
      },
      {
        protocol: "https",
        hostname: "www.fordfoundation.org",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "assets.weforum.org",
        pathname: "/article/image/**",
      }
    ]
  },
};

export default nextConfig;
