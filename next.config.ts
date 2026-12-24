import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  experimental: { globalNotFound: true },
  redirects: async () => [
    {
      source: "/:path*",
      has: [{ type: "host", value: "www.mateusneres.dev" }],
      destination: "https://mateusneres.dev/:path*",
      permanent: true,
    },
    { source: "/portfolio", destination: "/#portfolio", permanent: true },
  ],
};

export default nextConfig;
