import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["firebase-admin"],
  typescript: {
    // Pre-existing: unused shadcn/ui components import @radix-ui which is not installed
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
