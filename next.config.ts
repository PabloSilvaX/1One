import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // só para o dev server: libera abrir o site pelo IP da rede local (ex.: no celular)
  allowedDevOrigins: ["192.168.0.83", "192.168.0.*", "192.168.1.*"],
  images: {
    qualities: [75, 90],
  },
};

export default nextConfig;