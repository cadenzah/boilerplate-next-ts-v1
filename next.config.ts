import type { NextConfig } from "next";
import path from 'path';

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    resolveAlias: {
      "~": path.resolve(__dirname),
      "@": path.resolve(__dirname, "src"),
    },
  },
  basePath: process.env.NEXT_PUBLIC_BASE_URL || '',
  reactCompiler: true,
};

export default nextConfig;
