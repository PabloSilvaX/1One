"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import ProductCard from "./ProductCard";
import Image from "next/image";
import {
  categories,
  formatBRL,
  getCategory,
  inCategory,
  normalizeQuery,
  products,
  searchText,
  type CategoryId,
} from "@/lib/products";

// Filtro por objetivo + lupa de busca. Lista fixa, sem carrossel: o cliente
// pediu que a pessoa clique no objetivo e já veja só os produtos dele.

export default function ProductFinder({ view }: { view: "grid" | "guide" }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const initial = params.get("objetivo");
  const [active, setActive] = useState<CategoryId | null>(
    initial && getCategory(initial) ? (initial as CategoryId) : null,
  );
  const [query, setQuery] = useState(params.get("busca") ?? "");

  const list = useMemo(() => {
    const q = normalizeQuery(query);
    return products.filter((p) => (!active || inCategory(p, active)) && (!q || searchText(p).includes(q)));
  }, [active, query]);

  const select = (id: CategoryId | null) => {
    setActive(id);
    const next = new URLSearchParams(params.toString());
    if (id) next.set("objetivo", id);
    else next.delete("objetivo");
    router.replace(`${pathname}${next.size ? `?${next}` : ""}`, { scroll: false });
  };

  const chip = (selected: boolean) =>
    `inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition sm:px-5 ${
      selected
        ? "border-brand bg-brand/15 font-medium text-white shadow-[0_0_22px_-8px_rgb(7,86,242)]"
        : "border-white/12 bg-white/[0.03] text-white/70 hover:border-white/35 hover:text-white"
    }`;

  return (
    <div>
      <div className="glass flex items-center gap-3 rounded-2xl px-4 py-1.5 focus-within:border-brand/60">
        <Search className="size-5 shrink-0 text-mute" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Busque por nome ou objetivo (ex.: DISP, sono)"
          aria-label="Buscar produto"
          className="w-full bg-transparent py-3 text-[15px] text-white outline-none placeholder:text-mute/80"
        />
        {query && (
          <button type="button" onClick={() => setQuery("")} aria-label="Limpar busca" className="rounded-full p-1.5 text-mute hover:bg-white/5 hover:text-white">
            <X className="size-4" />
          </button>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filtrar por objetivo">
        <button type="button" className={chip(!active)} onClick={() => select(null)} aria-pressed={!active}>{!active && <Dot />}
          Todos
        </button>
        {categories.map((c) => (
          <button key={c.id} type="button" className={chip(active === c.id)} onClick={() => select(c.id)} aria-pressed={active === c.id}>{active === c.id && <Dot />}
            <span className="sm:hidden">{c.short}</span>
            <span className="hidden sm:inline">{c.name}</span>
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-mute" aria-live="polite">
        {list.length} {list.length === 1 ? "produto" : "produtos"}
        {active && <> em <span className="text-white/85">{getCategory(active)?.name}</span></>}
        {query && <> para “{query}”</>}
      </p>

      {list.length === 0 && (
        <div className="glass mt-6 rounded-3xl p-10 text-center">
          <p className="font-display text-lg font-semibold">Nenhum produto encontrado</p>
          <p className="mt-2 text-sm text-mute">Tente outro nome ou fale com a gente no WhatsApp que ajudamos a escolher.</p>
        </div>
      )}

      {view === "grid" ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {list.map((p) => (
            <li key={p.slug} className="glass card-hover flex gap-5 rounded-3xl p-5">
              <div className="grid w-16 shrink-0 place-items-center sm:w-20">
                <div className="relative h-28 w-full sm:h-32">
                  <Image src={p.image} alt={`Frasco ${p.name} ${p.dose}`} fill sizes="80px" className="object-contain" />
                </div>
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <p className="eyebrow !text-[10px]">{getCategory(p.category)?.name}</p>
                <h3 className="mt-1.5 font-display text-lg font-semibold">
                  {p.name} <span className="font-normal text-mute">{p.dose}</span>
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/75">{p.summary}</p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="font-display text-xl font-bold text-silver">{formatBRL(p.price)}</p>
                  <Link href={`/produto/${p.slug}`} className="btn-ghost !px-4 !py-2 text-xs">
                    Ver no catálogo <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ponto vermelho no filtro ativo
function Dot() {
  return <span aria-hidden className="size-1.5 rounded-full bg-red-text shadow-[0_0_8px_rgb(240,74,86)]" />;
}
