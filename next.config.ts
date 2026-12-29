import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Images are resized by Cloudflare, not Vercel. See src/lib/image-loader.ts.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
