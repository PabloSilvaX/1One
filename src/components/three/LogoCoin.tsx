"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";

// Moeda 3D da logo: um disco com espessura, a logo nas duas faces e uma borda
// de cromo serrilhada. Gira no eixo vertical como uma moeda (acelera e desacelera)
// com leve inclinação para a espessura aparecer.

const R = 1; // raio
const T = 0.11; // espessura

// textura de listras verticais para o serrilhado da borda (bump)
function makeReedingTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 8;
  const g = c.getContext("2d")!;
  for (let x = 0; x < 512; x++) {
    const v = 128 + 110 * Math.sin((x / 512) * Math.PI * 2 * 160);
    g.fillStyle = `rgb(${v},${v},${v})`;
    g.fillRect(x, 0, 1, 8);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function Coin({ src, reduced, onReady }: { src: string; reduced: boolean; onReady?: () => void }) {
  const tex = useLoader(THREE.TextureLoader, src);
  const group = useRef<THREE.Group>(null);
  const told = useRef(false);

  const materials = useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    // as tampas do cilindro mapeiam a imagem girada 90°: desgira
    tex.center.set(0.5, 0.5);
    tex.rotation = Math.PI / 2;
    // o verso da moeda usa a mesma logo, desespelhada (a tampa de baixo do cilindro inverte o X)
    const back = tex.clone();
    back.wrapS = back.wrapT = THREE.RepeatWrapping;
    back.repeat.set(1, 1);
    back.needsUpdate = true;
    const face = (map: THREE.Texture) =>
      new THREE.MeshPhysicalMaterial({
        map,
        metalness: 0.35,
        roughness: 0.32,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.1,
      });
    const reeding = makeReedingTexture();
    const edge = new THREE.MeshStandardMaterial({
      color: "#d9e0ea",
      metalness: 1,
      roughness: 0.22,
      bumpMap: reeding,
      bumpScale: 1.4,
      envMapIntensity: 1.6,
    });
    return [edge, face(tex), face(back)];
  }, [tex]);

  useFrame(({ clock }) => {
    const g = group.current;
    if (!g) return;
    if (!told.current) {
      told.current = true;
      requestAnimationFrame(() => onReady?.());
    }
    if (reduced) {
      g.rotation.set(0.18, -0.5, 0);
      return;
    }
    // giro constante e lento: uma volta a cada 8 s, com leve inclinação fixa
    g.rotation.y = (clock.elapsedTime / 8) * Math.PI * 2;
    g.rotation.x = 0.16;
  });

  return (
    <group ref={group}>
      {/* cilindro deitado: as tampas viram as faces da moeda */}
      <mesh rotation-x={Math.PI / 2} material={materials}>
        <cylinderGeometry args={[R, R, T, 128, 1]} />
      </mesh>
    </group>
  );
}

export default function LogoCoin({ src, onReady }: { src: string; onReady?: () => void }) {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(m.matches);
    const on = () => setReduced(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 3.8], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      frameloop={reduced ? "demand" : "always"}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[2.5, 3, 4]} intensity={2.2} />
      <directionalLight position={[-3, -1, 2]} intensity={0.6} color="#8eb2f9" />
      {/* faixas de luz que refletem na face e na borda e "varrem" a moeda quando ela gira */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={6} color="#ffffff" position={[0, 2.5, 3]} scale={[6, 0.6, 1]} />
        <Lightformer form="rect" intensity={3} color="#ffffff" position={[-3, 0, 2]} rotation-y={Math.PI / 3} scale={[0.6, 5, 1]} />
        <Lightformer form="rect" intensity={2} color="#8eb2f9" position={[3, -1, 2]} rotation-y={-Math.PI / 3} scale={[0.8, 4, 1]} />
        <Lightformer form="circle" intensity={1.5} color="#0756f2" position={[0, -3, 1]} scale={3} />
      </Environment>
      <Suspense fallback={null}>
        <Coin src={src} reduced={reduced} onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
