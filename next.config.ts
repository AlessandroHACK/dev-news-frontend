import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  images: {
    // Imágenes subidas a WordPress.
    remotePatterns: [new URL("http://localhost:8080/wp-content/uploads/**")],
    // En local WordPress corre en localhost (IP privada); Next lo bloquea por defecto.
    dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
  },
  partialPrefetching: true,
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
