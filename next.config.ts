import type { NextConfig } from "next";

const fromHost = (value: string) => [{ type: "host" as const, value }];

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
    // The Linux host blocks loopback TCP, which the default child-process strategy
    // needs. Plain "workerThreads" is ignored on Node >=24.13.1.
    turbopackPluginRuntimeStrategy:
      process.platform === "linux" ? "forceWorkerThreads" : "childProcesses",
  },
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      // The old portfolio had its projects at the root of its own subdomain.
      // These work once that subdomain points to this app.
      {
        source: "/",
        has: fromHost("portfolio.dev-ahmed.com"),
        destination: "https://dev-ahmed.com/projects",
        permanent: true,
      },
      {
        source: "/:slug([a-z0-9-]+)",
        has: fromHost("portfolio.dev-ahmed.com"),
        destination: "https://dev-ahmed.com/projects/:slug",
        permanent: true,
      },
      {
        source: "/:path*",
        has: fromHost("www.dev-ahmed.com"),
        destination: "https://dev-ahmed.com/:path*",
        permanent: true,
      },
      // Addresses of the old WordPress site that search engines know.
      { source: "/wpt-testimonial/:path*", destination: "/#reviews", permanent: true },
      { source: "/home-2", destination: "/", permanent: true },
      { source: "/sitemap_index.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/page-sitemap.xml", destination: "/sitemap.xml", permanent: true },
    ];
  },
};

export default nextConfig;
