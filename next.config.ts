import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Pin the workspace root to this project so Turbopack doesn't pick up the
    // stray package-lock.json in the home directory.
    root: __dirname,
  },
};

export default nextConfig;
