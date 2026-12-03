import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  // The Worker serves images as-is; the portrait is already small.
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;

// Lets `next dev` use Cloudflare bindings locally.
initOpenNextCloudflareForDev();
