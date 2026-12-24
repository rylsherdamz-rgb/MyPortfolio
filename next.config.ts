import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["source.unsplash.com"],
  },
  // Short links for app pages (e.g. rylsher.dev/yuwi/privacy).
  async redirects() {
    return [
      { source: "/yuwi", destination: "/apps/yuwi", permanent: true },
      { source: "/yuwi/:page(privacy|terms|delete-data)", destination: "/apps/yuwi/:page", permanent: true },
    ]
  },
}

export default nextConfig;
