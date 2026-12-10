"use client";

import dynamic from "next/dynamic";

// Three.js só roda no navegador: carregado sem SSR e atrás de todo o conteúdo.
const Scene = dynamic(() => import("./Scene"), { ssr: false });

export default function Background3D() {
  return (
    <div aria-hidden className="bg-3d pointer-events-none fixed inset-0 -z-10">
      <Scene />
    </div>
  );
}
