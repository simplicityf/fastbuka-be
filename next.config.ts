import type { NextConfig } from "next";
import type { RemotePattern } from "next/dist/shared/lib/image-config";

const apiUrl = new URL(process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000");

const remotePattern: RemotePattern = {
  protocol: apiUrl.protocol.replace(":", "") as RemotePattern["protocol"], // "http" | "https"
  hostname: apiUrl.hostname,
  ...(apiUrl.port ? { port: apiUrl.port } : {}),
  pathname: "/uploads/**",
};

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [remotePattern],
  },
};

export default nextConfig;
