import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old multi-page routes now live as sections on the home page.
  async redirects() {
    return [
      { source: "/projects", destination: "/#experience", permanent: true },
      { source: "/works", destination: "/#work", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/services", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
