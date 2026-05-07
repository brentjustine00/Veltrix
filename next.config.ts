import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    workerThreads: true,
    optimizePackageImports: ["framer-motion", "gsap"],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
