import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Uncomment and set basePath for GitHub Pages subdirectory deployment:
  // basePath: '/vishal-portfolio',
  // assetPrefix: '/vishal-portfolio/',
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
