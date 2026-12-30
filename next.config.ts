import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async headers() {
    // Keep the project and its directly accessible videos and posters out of search.
    const headers = [{ key: "X-Robots-Tag", value: "noindex, nofollow, noimageindex, nosnippet" }];
    return [
      { source: "/projects/ball-balancing-robot", headers },
      { source: "/ball-balancing-robot/:path*", headers },
    ];
  },
};

export default nextConfig;
