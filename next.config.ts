import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  output: 'export',
  // Every page is exported as <route>/index.html, so a plain static host serves /frosthood/ without rewrites.
  trailingSlash: true,
  images: {
    // `output: 'export'` has no image optimization server — serve files as-is.
    unoptimized: true,
  },
};

export default nextConfig;
