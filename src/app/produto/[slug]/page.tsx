import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, ChevronRight, FlaskConical, MessageCircle, Truck } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Vial from "@/components/product/Vial";
import ProductCard from "@/components/product/ProductCard";
import { BuyBox } from "@/components/product/AddToCart";
import { formatBRL, getLine, getProduct, products } from "@/lib/products";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return { title: product?.name ?? "Produto" };
}

export default async function ProductPage({ params }: Params) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const line = getLine(product.line);
  const color = line?.color ?? "#2F6BFF";
  const related = products.filter((p) => p.line === product.line && p.slug !== product.slug).slice(0, 4);

  const info = [
    { icon: FlaskConical, title: "Laudo e procedência", text: "[CONFIRMAR documentação disponível por lote com o cliente]" },
    { icon: MessageCircle, title: "Finalização", text: "O pedido é confirmado pelo WhatsApp e fica válido por 24h." },
    { icon: Truck, title: "Envio e rastreio", text: "Postagem em até [PRAZO] após a confirmação. Rastreio por e-mail." },
  ];

  return (
    <div className="container-x pt-32 pb-16">
      <nav className="flex flex-wrap items-center gap-1.5 text-sm text-mute">
        <Link href="/" className="hover:text-white">Início</Link>
        <ChevronRight className="size-3.5" />
        <Link href={`/produtos?linha=${line?.slug}`} className="hover:text-white">{line?.code}</Link>
        <ChevronRight className="size-3.5" />
        <span className="text-white/90">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <Reveal className="glass relative aspect-square overflow-hidden rounded-[2rem]">
          <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 50% 65%, ${color}66, transparent 60%)` }} />
          <div className="orbit absolute inset-[12%] rounded-full border border-dashed border-white/10" />
          <div className="orbit-reverse absolute inset-[22%] rounded-full border border-white/5" />
          <Vial color={color} label={product.name} className="absolute inset-0 m-auto h-[72%] drop-shadow-[0_40px_50px_rgba(0,0,0,.6)]" />
          <span className="absolute left-6 top-6 rounded-full border border-white/15 bg-ink/70 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-cyan backdrop-blur">
            PUREZA {product.purity}
          </span>
        </Reveal>

        <Reveal delay={120} className="flex flex-col">
          <p className="eyebrow" style={{ color }}>{line?.name} · {product.category}</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">{product.name}</h1>
          <p className="mt-2 text-sm text-mute">{product.presentation}</p>
          <p className="mt-6 font-display text-4xl font-bold">{formatBRL(product.price)}</p>
          <p className="mt-6 leading-relaxed text-white/75">{product.description}</p>

          <div className="glass mt-7 rounded-2xl p-5">
            <p className="font-display text-sm font-semibold tracking-wide">Para que serve</p>
            <ul className="mt-3 grid gap-2">
              {product.purpose.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-sm text-white/80">
                  <BadgeCheck className="size-4 text-cyan" /> {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7">
            <BuyBox slug={product.slug} />
          </div>

          <div className="mt-8 grid gap-3">
            {info.map((i) => (
              <div key={i.title} className="flex gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-4">
                <i.icon className="mt-0.5 size-5 shrink-0 text-brand-2" />
                <div>
                  <p className="text-sm font-semibold">{i.title}</p>
                  <p className="mt-0.5 text-sm text-mute">{i.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="font-display text-3xl font-bold tracking-tight">Da mesma linha</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 90}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
