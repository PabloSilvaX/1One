import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import ProductCard from "@/components/product/ProductCard";
import { getLine, lines, products } from "@/lib/products";

export const metadata: Metadata = { title: "Produtos" };

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ linha?: string }> }) {
  const { linha } = await searchParams;
  const active = linha ? getLine(linha) : undefined;
  const list = active ? products.filter((p) => p.line === active.slug) : products;

  const chip = (selected: boolean) =>
    `rounded-full border px-5 py-2 text-sm transition ${
      selected
        ? "border-brand bg-brand/20 text-white shadow-[0_0_24px_-6px_rgb(47,107,255)]"
        : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/30 hover:text-white"
    }`;

  return (
    <div className="container-x pt-36 pb-16">
      <Reveal>
        <p className="eyebrow">Catálogo completo</p>
        <h1 className="mt-3 font-display text-5xl font-bold tracking-tight">
          {active ? active.name : <>Todos os <span className="text-gradient">produtos</span></>}
        </h1>
        <p className="mt-4 max-w-2xl text-white/65">
          {active ? active.tagline : "Conheça a linha completa 1ONE Premium e veja para que serve cada produto."}
        </p>
      </Reveal>

      <Reveal delay={120} className="mt-10 flex flex-wrap gap-2">
        <Link href="/produtos" className={chip(!active)}>
          Todos
        </Link>
        {lines.map((l) => (
          <Link key={l.slug} href={`/produtos?linha=${l.slug}`} className={chip(active?.slug === l.slug)}>
            {l.code}
          </Link>
        ))}
      </Reveal>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 4) * 90}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
