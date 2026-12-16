"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

const LogoCoin = dynamic(() => import("./LogoCoin"), { ssr: false });

// Logo parada por baixo enquanto a moeda 3D carrega (e caso o aparelho não tenha WebGL);
// some quando a moeda já desenhou o primeiro quadro.
export default function LogoCoinLazy({ src, alt }: { src: string; alt: string }) {
  const [ready, setReady] = useState(false);
  return (
    <div className="absolute inset-0">
      <div
        className={`absolute inset-[3%] overflow-hidden rounded-full transition-opacity duration-500 ${ready ? "opacity-0" : "opacity-100"}`}
      >
        <Image src={src} alt={alt} fill priority sizes="(max-width: 768px) 70vw, 360px" quality={90} className="object-cover" />
      </div>
      {/* canvas 15% maior que a área em cada lado: nenhuma parte da moeda é cortada em nenhum ângulo */}
      <div className={`pointer-events-none absolute -inset-[15%] transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`} role="img" aria-label={alt}>
        <LogoCoin src={src} onReady={() => setReady(true)} />
      </div>
    </div>
  );
}
