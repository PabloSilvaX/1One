"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";

// Fundo 3D: moléculas metálicas (como na logo), malha hexagonal, poeira de
// partículas e uma nebulosa em shader. A câmera reage ao mouse e ao scroll.

const BRAND = "#2F6BFF";
const INK = "#05070D";

/* ---------- utilitários ---------- */

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

type Input = { x: number; y: number; scroll: number };

function useInput() {
  const input = useRef<Input>({ x: 0, y: 0, scroll: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      input.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      input.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      input.current.scroll = max > 0 ? window.scrollY / max : 0;
    };
    onScroll();
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return input;
}

/* ---------- moléculas ---------- */

type Atom = { pos: THREE.Vector3; r: number; glow: boolean };
type Bond = { a: THREE.Vector3; b: THREE.Vector3 };

function buildMolecule(rand: () => number) {
  const atoms: Atom[] = [{ pos: new THREE.Vector3(), r: 0.32, glow: rand() > 0.5 }];
  const bonds: Bond[] = [];
  const branches = 2 + Math.floor(rand() * 3);
  for (let i = 0; i < branches; i++) {
    const dir = new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize();
    const p1 = dir.clone().multiplyScalar(0.9 + rand() * 0.3);
    atoms.push({ pos: p1, r: 0.2 + rand() * 0.06, glow: rand() > 0.75 });
    bonds.push({ a: atoms[0].pos, b: p1 });
    if (rand() > 0.45) {
      const dir2 = dir
        .clone()
        .add(new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(1.4))
        .normalize();
      const p2 = p1.clone().add(dir2.multiplyScalar(0.75));
      atoms.push({ pos: p2, r: 0.15 + rand() * 0.05, glow: rand() > 0.7 });
      bonds.push({ a: p1, b: p2 });
    }
  }
  return { atoms, bonds };
}

const UP = new THREE.Vector3(0, 1, 0);

function Molecule({ seed, materials }: { seed: number; materials: Materials }) {
  const { atoms, bonds } = useMemo(() => buildMolecule(seeded(seed)), [seed]);
  const ref = useRef<THREE.Group>(null);
  const speed = useMemo(() => 0.08 + seeded(seed + 7)() * 0.18, [seed]);

  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * speed;
    ref.current.rotation.x += dt * speed * 0.4;
  });

  return (
    <group ref={ref}>
      {atoms.map((a, i) => (
        <mesh
          key={`a${i}`}
          position={a.pos}
          scale={a.r}
          geometry={materials.sphere}
          material={a.glow ? materials.glow : materials.atom}
        />
      ))}
      {bonds.map((b, i) => {
        const dir = b.b.clone().sub(b.a);
        const len = dir.length();
        const mid = b.a.clone().add(b.b).multiplyScalar(0.5);
        const quat = new THREE.Quaternion().setFromUnitVectors(UP, dir.normalize());
        return (
          <mesh
            key={`b${i}`}
            position={mid}
            quaternion={quat}
            scale={[1, len, 1]}
            geometry={materials.cylinder}
            material={materials.bond}
          />
        );
      })}
    </group>
  );
}

type Materials = ReturnType<typeof createMaterials>;

function createMaterials() {
  return {
    sphere: new THREE.SphereGeometry(1, 48, 48),
    cylinder: new THREE.CylinderGeometry(0.045, 0.045, 1, 16),
    atom: new THREE.MeshPhysicalMaterial({
      color: "#1a3a9e",
      metalness: 1,
      roughness: 0.12,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.6,
    }),
    glow: new THREE.MeshStandardMaterial({
      color: "#0b1d55",
      emissive: BRAND,
      emissiveIntensity: 2.4,
      metalness: 0.6,
      roughness: 0.2,
    }),
    bond: new THREE.MeshStandardMaterial({
      color: "#cfd8ff",
      metalness: 1,
      roughness: 0.22,
      envMapIntensity: 1.4,
    }),
  };
}

function Molecules({ count }: { count: number }) {
  const materials = useMemo(createMaterials, []);
  const placements = useMemo(() => {
    const rand = seeded(42);
    return Array.from({ length: count }, (_, i) => {
      // distribui em uma coluna alta: a câmera "desce" por ela com o scroll
      const y = 4 - (i / count) * 34 + (rand() - 0.5) * 2;
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (4.2 + rand() * 4.5);
      const z = -4 - rand() * 9;
      return { pos: [x, y, z] as [number, number, number], scale: 0.7 + rand() * 0.8, seed: 100 + i * 13 };
    });
  }, [count]);

  return (
    <>
      {placements.map((p) => (
        <Float key={p.seed} speed={1.2} rotationIntensity={0.6} floatIntensity={1.4} position={p.pos}>
          <group scale={p.scale}>
            <Molecule seed={p.seed} materials={materials} />
          </group>
        </Float>
      ))}
    </>
  );
}

/* ---------- malha hexagonal (grafeno) ---------- */

function HexLattice({
  position,
  rotation,
  cols = 14,
  rows = 10,
  opacity = 0.22,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  cols?: number;
  rows?: number;
  opacity?: number;
}) {
  const { geometry, nodes } = useMemo(() => {
    const size = 0.6;
    const w = Math.sqrt(3) * size;
    const pts: number[] = [];
    const nodeSet = new Map<string, THREE.Vector3>();
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = c * w + (r % 2) * (w / 2) - (cols * w) / 2;
        const cy = r * size * 1.5 - (rows * size * 1.5) / 2;
        for (let k = 0; k < 6; k++) {
          const a1 = (Math.PI / 3) * k + Math.PI / 6;
          const a2 = (Math.PI / 3) * (k + 1) + Math.PI / 6;
          const x1 = cx + size * Math.cos(a1);
          const y1 = cy + size * Math.sin(a1);
          pts.push(x1, y1, 0, cx + size * Math.cos(a2), cy + size * Math.sin(a2), 0);
          nodeSet.set(`${x1.toFixed(2)},${y1.toFixed(2)}`, new THREE.Vector3(x1, y1, 0));
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    const n = new THREE.BufferGeometry().setFromPoints([...nodeSet.values()]);
    return { geometry: g, nodes: n };
  }, [cols, rows]);

  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.z = rotation[2] + Math.sin(clock.elapsedTime * 0.05) * 0.08;
  });

  return (
    <group ref={ref} position={position} rotation={rotation}>
      <lineSegments geometry={geometry}>
        <lineBasicMaterial color={BRAND} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} />
      </lineSegments>
      <points geometry={nodes}>
        <pointsMaterial color="#8fb0ff" size={0.06} transparent opacity={opacity * 2.2} depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
    </group>
  );
}

/* ---------- partículas ---------- */

const dustVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute float aPhase;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.25 + aPhase) * 0.35;
    p.x += cos(uTime * 0.18 + aPhase) * 0.25;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aScale * 28.0 * uPixelRatio / -mv.z;
    vAlpha = 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 1.3 + aPhase * 6.0));
  }
`;

const dustFragment = /* glsl */ `
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vec3(0.55, 0.7, 1.0) * 1.4, a * a * vAlpha);
  }
`;

function Dust({ count }: { count: number }) {
  const ref = useRef<THREE.ShaderMaterial>(null);
  const geometry = useMemo(() => {
    const rand = seeded(7);
    const pos = new Float32Array(count * 3);
    const scale = new Float32Array(count);
    const phase = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * 30;
      pos[i * 3 + 1] = 6 - rand() * 42;
      pos[i * 3 + 2] = -rand() * 18 + 2;
      scale[i] = 0.4 + rand() * 1.6;
      phase[i] = rand() * Math.PI * 2;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aScale", new THREE.BufferAttribute(scale, 1));
    g.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
    return g;
  }, [count]);

  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) } }),
    [],
  );

  useFrame(({ clock }) => {
    if (ref.current) ref.current.uniforms.uTime.value = clock.elapsedTime;
  });

  return (
    <points geometry={geometry}>
      <shaderMaterial
        ref={ref}
        vertexShader={dustVertex}
        fragmentShader={dustFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ---------- nebulosa (fundo em shader) ---------- */

const nebulaFragment = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = uv * 3.0;
    float t = uTime * 0.04;
    float n = fbm(p + vec2(t, -t * 0.7) + fbm(p * 1.4 - t + uScroll * 2.0));

    vec3 ink = vec3(0.02, 0.027, 0.05);
    vec3 deep = vec3(0.04, 0.09, 0.32);
    vec3 brand = vec3(0.18, 0.42, 1.0);
    vec3 cyan = vec3(0.13, 0.83, 0.93);

    // halo que segue o mouse
    vec2 glowPos = vec2(0.68, 0.62) + uMouse * 0.06 - vec2(0.0, uScroll * 0.35);
    float glow = smoothstep(0.55, 0.0, distance(uv, glowPos));

    vec3 col = mix(ink, deep, smoothstep(0.35, 0.85, n));
    col += brand * pow(glow, 2.2) * 0.55;
    col += cyan * smoothstep(0.72, 0.95, n) * 0.08;
    col *= 0.85 + 0.15 * smoothstep(0.0, 0.6, uv.y);
    gl_FragColor = vec4(col, 1.0);
  }
`;

function Nebula({ input }: { input: React.RefObject<Input> }) {
  const ref = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uScroll: { value: 0 }, uMouse: { value: new THREE.Vector2() } }),
    [],
  );
  useFrame(({ clock }) => {
    const m = ref.current;
    if (!m) return;
    m.uniforms.uTime.value = clock.elapsedTime;
    m.uniforms.uScroll.value = THREE.MathUtils.lerp(m.uniforms.uScroll.value, input.current.scroll, 0.05);
    m.uniforms.uMouse.value.lerp(new THREE.Vector2(input.current.x, input.current.y), 0.04);
  });

  return (
    <mesh renderOrder={-1} frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={ref}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
        vertexShader="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }"
        fragmentShader={nebulaFragment}
      />
    </mesh>
  );
}

/* ---------- câmera ---------- */

function CameraRig({ input, reduced }: { input: React.RefObject<Input>; reduced: boolean }) {
  const target = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera }, dt) => {
    const { x, y, scroll } = input.current;
    const k = 1 - Math.pow(0.001, dt * (reduced ? 0.3 : 1));
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, x * 0.9, k);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, y * 0.5 - scroll * 26, k);
    target.set(camera.position.x * 0.3, camera.position.y - 0.4, -6);
    camera.lookAt(target);
  });
  return null;
}

/* ---------- cena ---------- */

export default function Scene() {
  const input = useInput();
  const { reduced, mobile } = useMemo(
    () => ({
      reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      mobile: window.innerWidth < 768,
    }),
    [],
  );

  return (
    <Canvas
      dpr={[1, mobile ? 1.25 : 1.75]}
      camera={{ position: [0, 0, 8], fov: 50, near: 0.1, far: 80 }}
      gl={{ antialias: false, powerPreference: "high-performance", alpha: false }}
    >
      <color attach="background" args={[INK]} />
      <fog attach="fog" args={[INK, 9, 26]} />

      <Nebula input={input} />

      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 6, 4]} intensity={1.6} color="#dfe8ff" />
      <pointLight position={[-6, -2, 2]} intensity={40} color={BRAND} distance={20} />

      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 5, -6]} scale={[12, 2, 1]} />
        <Lightformer form="rect" intensity={6} color={BRAND} position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[10, 4, 1]} />
        <Lightformer form="ring" intensity={4} color="#9cc0ff" position={[6, 2, 0]} rotation-y={-Math.PI / 2} scale={4} />
        <Lightformer form="rect" intensity={1.5} color="#22D3EE" position={[0, -6, 0]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} />
      </Environment>

      <Molecules count={mobile ? 10 : 18} />
      <HexLattice position={[3, 1, -12]} rotation={[-0.25, -0.35, 0.2]} />
      <HexLattice position={[-5, -12, -11]} rotation={[0.2, 0.45, -0.3]} opacity={0.16} />
      <HexLattice position={[4, -24, -12]} rotation={[-0.15, -0.5, 0.4]} opacity={0.18} />
      <Dust count={mobile ? 700 : 1600} />

      <CameraRig input={input} reduced={reduced} />

      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur intensity={1.1} luminanceThreshold={0.55} luminanceSmoothing={0.2} radius={0.75} />
        <Vignette eskil={false} offset={0.25} darkness={0.75} />
      </EffectComposer>
    </Canvas>
  );
}
