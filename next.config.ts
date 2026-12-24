import type { NextConfig } from "next"

// Static export: `npm run build` writes plain files to out/ for Apache hosting.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
}

export default nextConfig
