import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@electric-sql/pglite"],
  async rewrites() {
    return [
      {
        source: "/video/:path*",
        destination: "/__cursor/assets/video/:path*",
      },
    ];
  },
};

export default nextConfig;
