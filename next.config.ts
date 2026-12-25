import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Christmas-eve-repository",
  assetPrefix: "/Christmas-eve-repository/",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
