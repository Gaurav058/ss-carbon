import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.sscarbon.co",
          },
        ],
        destination: "https://sscarbon.co/:path*",
        permanent: true,
      },
      {
        source: "/products/p1-powder",
        destination: "/products/pi-powder",
        permanent: true,
      },
      {
        source: "/products/p1-beads",
        destination: "/products/pi-beads",
        permanent: true,
      },
    ];
  },
  turbopack: {
    root: path.resolve(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
