"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { categories, inCategory, products, type Category } from "@/lib/products";

/*
  "Qual é o seu objetivo?" com quadros em movimento (estilo A, escolhido pelo Shadow).
  Grade fixa com todos os objetivos sempre visíveis. O movimento fica DENTRO dos
  quadros (frascos flutuando, moléculas girando devagar, parallax ao rolar) e no
  hover o quadro mostra alguns produtos. Nada foge do clique.
*/

type Goal = { cat: Category; count: number; vials: { src: string; name: string }[]; names: string[] };

function buildGoals(): Goal[] {
  return categories
    .filter((c) => c.id !== "acessorios")
    .map((cat) => {
      const list = products.filter((p) => inCategory(p, cat.id));
      return {
        cat,
        count: list.length,
        vials: list.slice(0, 3).map((p) => ({ src: p.image, name: `${p.name} ${p.dose}` })),
        names: list.slice(0, 4).map((p) => p.name),
      };
    });
}

/* ---------- molécula no estilo da logo (esferas azul-marinho cromadas + bastões prata) ---------- */

const SHAPES: Record<string, { atoms: [number, number, number][]; bonds: [number, number][] }> = {
  a: { atoms: [[50, 50, 13], [86, 34, 9], [20, 78, 10], [74, 86, 7]], bonds: [[0, 1], [0, 2], [0, 3]] },
  b: { atoms: [[30, 40, 10], [62, 28, 12], [88, 52, 8], [70, 82, 10], [36, 76, 7]], bonds: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]] },
  c: { atoms: [[20, 30, 8], [44, 52, 12], [72, 40, 9], [92, 62, 7], [50, 84, 9]], bonds: [[0, 1], [1, 2], [2, 3], [1, 4]] },
};

function Molecule({ shape, id, className = "" }: { shape: keyof typeof SHAPES; id: string; className?: string }) {
  const s = SHAPES[shape];
  return (
    <svg viewBox="0 0 110 110" className={className} aria-hidden>
      <defs>
        <radialGradient id={`atom-${id}`} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#c8d8f7" />
          <stop offset="0.18" stopColor="#3f6fdc" />
          <stop offset="0.55" stopColor="#0f2380" />
          <stop offset="1" stopColor="#060d3a" />
        </radialGradient>
        <linearGradient id={`bond-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#8e97a8" />
          <stop offset="0.5" stopColor="#eef3f9" />
          <stop offset="1" stopColor="#8e97a8" />
        </linearGradient>
      </defs>
      {s.bonds.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={s.atoms[a][0]} y1={s.atoms[a][1]} x2={s.atoms[b][0]} y2={s.atoms[b][1]} stroke={`url(#bond-${id})`} strokeWidth="2.2" strokeLinecap="round" />
      ))}
      {s.atoms.map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill={`url(#atom-${id})`} />
          <ellipse cx={x - r * 0.34} cy={y - r * 0.4} rx={r * 0.32} ry={r * 0.2} fill="white" opacity="0.9" />
        </g>
      ))}
    </svg>
  );
}

/* ---------- quadro de um objetivo ---------- */

const SHAPE_BY_CAT: Record<string, keyof typeof SHAPES> = {
  emagrecimento: "a",
  "sono-foco": "b",
  recuperacao: "c",
  "estetica-longevidade": "b",
  libido: "a",
};

function GoalCard({ goal, index, parallax = 0, className = "" }: { goal: Goal; index: number; parallax?: number; className?: string }) {
  const { cat, count, vials, names } = goal;
  const shape = SHAPE_BY_CAT[cat.id] ?? (["a", "b", "c"] as const)[index % 3];
  return (
    <Link
      href={`/produtos?objetivo=${cat.id}`}
      className={`goal-card group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(165deg,#13203f_0%,#0a1124_55%,#070b16_100%)] shadow-[0_20px_50px_-25px_rgba(0,0,0,.9)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-red/60 hover:shadow-[0_30px_60px_-25px_rgba(161,5,17,.5)] focus-visible:outline-2 focus-visible:outline-red-text ${className}`}
    >
      {/* palco: hexágonos da logo, moléculas e frascos */}
      <div className="relative h-56 shrink-0 overflow-hidden sm:h-60">
        <div className="hex-bg absolute inset-0 opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_75%,rgba(7,86,242,.28),transparent_70%)]" />
        <div className="absolute inset-0 will-change-transform" style={{ transform: `translate3d(0, ${parallax * -18}px, 0)` }}>
          <Molecule shape={shape} id={`${cat.id}-1`} className="goal-spin absolute -left-3 top-3 size-20 opacity-90" />
          <Molecule shape={shape === "a" ? "c" : "a"} id={`${cat.id}-2`} className="goal-spin-rev absolute -right-2 bottom-10 size-16 opacity-80" />
        </div>
        <div className="absolute inset-x-0 bottom-0 flex h-[86%] items-end justify-center gap-1 px-6 will-change-transform" style={{ transform: `translate3d(0, ${parallax * 10}px, 0)` }}>
          {vials.map((v, i) => (
            <div
              key={v.src + i}
              className={`goal-vial relative transition-transform duration-500 ease-out ${i === 1 ? "z-10 h-[92%] w-[30%]" : "h-[74%] w-[24%]"} ${
                i === 0 ? "group-hover:-translate-x-2 group-hover:-rotate-6" : i === 2 ? "group-hover:translate-x-2 group-hover:rotate-6" : "group-hover:-translate-y-2"
              }`}
              style={{ animationDelay: `${index * 0.35 + i * 0.6}s` }}
            >
              <Image src={v.src} alt={v.name} fill sizes="90px" className="object-contain object-bottom drop-shadow-[0_14px_14px_rgba(0,0,0,.65)]" />
            </div>
          ))}
        </div>
        <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-ink/70 px-2.5 py-1 text-[11px] font-medium text-silver backdrop-blur">
          {count} {count === 1 ? "produto" : "produtos"}
        </span>
      </div>

      {/* texto */}
      <div className="relative flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg leading-snug font-semibold">{cat.name}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-mute">{cat.description}</p>
        {/* no hover aparecem alguns produtos do objetivo */}
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
          <p className="overflow-hidden text-xs text-silver/80">
            <span className="block pt-2">{names.join(" · ")}{count > names.length ? " e mais" : ""}</span>
          </p>
        </div>
        <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-medium text-brand-2 transition-[gap,color] group-hover:gap-3 group-hover:text-red-text">
          Ver produtos <ArrowRight className="size-4" />
        </span>
      </div>
      {/* linha vermelha que corre na base no hover */}
      <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-red transition-transform duration-500 group-hover:scale-x-100" />
    </Link>
  );
}

/* ---------- grade fixa com parallax ---------- */

function useParallax(ref: React.RefObject<HTMLElement | null>) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        // -1 (entrando por baixo) .. 1 (saindo por cima)
        setP(Math.max(-1, Math.min(1, ((vh / 2 - (r.top + r.height / 2)) / vh) * 2)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [ref]);
  return p;
}

function GridA({ goals }: { goals: Goal[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const p = useParallax(ref);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setShown(true), io.disconnect()), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
      {goals.map((g, i) => (
        <div
          key={g.cat.id}
          className={`goal-enter ${i === goals.length - 1 && goals.length % 2 ? "col-span-2 lg:col-span-1" : ""}`}
          data-shown={shown}
          style={{ transitionDelay: `${i * 110}ms` }}
        >
          {/* colunas alternadas andam em sentidos opostos ao rolar */}
          <GoalCard goal={g} index={i} parallax={i % 2 ? p : -p} className="h-full" />
        </div>
      ))}
    </div>
  );
}

export default function ObjectiveShowcase() {
  return <GridA goals={buildGoals()} />;
}
