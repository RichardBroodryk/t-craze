import type { NextConfig } from "next";

// Fully static site: every page is pre-built HTML that Google can read.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
