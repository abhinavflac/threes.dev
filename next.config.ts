import type { NextConfig } from "next";
import { networkInterfaces } from "node:os";

function getLanDevOrigins() {
  const hosts = new Set<string>();

  for (const addresses of Object.values(networkInterfaces())) {
    for (const address of addresses ?? []) {
      if (address.family === "IPv4" && !address.internal) {
        hosts.add(address.address);
      }
    }
  }

  return Array.from(hosts);
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: getLanDevOrigins()
};

export default nextConfig;
