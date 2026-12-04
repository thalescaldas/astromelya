import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async rewrites() {
    return [{ source: "/orbit", destination: "/orbit/index.html" }];
  },
  // Rota antiga em português → rota definitiva em inglês (permanente).
  async redirects() {
    return [
      { source: "/projetos", destination: "/projects", permanent: true },
      { source: "/projetos/:slug*", destination: "/projects/:slug*", permanent: true },
    ];
  },
  // Laboratório: nunca indexar (complementa a meta robots da página).
  async headers() {
    return [
      {
        source: "/orbit/sw.js",
        headers: [
          { key: "Service-Worker-Allowed", value: "/orbit" },
          { key: "Cache-Control", value: "no-cache" },
        ],
      },
      {
        source: "/lab/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive, noimageindex" }],
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
  },
};

export default nextConfig;
