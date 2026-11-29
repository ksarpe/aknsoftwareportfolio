import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  output: 'export',
  images: {
    // `output: 'export'` has no image optimization server — serve files as-is.
    unoptimized: true,
  },
};

export default nextConfig;
