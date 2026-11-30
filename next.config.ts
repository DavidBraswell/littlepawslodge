import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [ 
      { source: "/testimonials", destination: "/", permanent: true }, // redirect testimonials page to home, since the page is gone
      { source: "/new-page", destintation: "/services", permanent: true}, // redirect new-page visits to services
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
