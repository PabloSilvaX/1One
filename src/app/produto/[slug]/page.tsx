import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, ChevronRight, FlaskConical, MessageCircle, Truck } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Image from "next/image";
import ProductCard from "@/components/product/ProductCard";
import { BuyBox } from "@/components/product/AddToCart";
import { formatBRL, getCategory, getProduct, products } from "@/lib/products";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return { title: product ? `${product.name} ${product.dose}` : "Produto", description: product?.summary };
}

export default async function ProductPage({ params }: Params) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const category = getCategory(product.category);
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);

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
        <Link href={`/produtos?objetivo=${product.category}`} className="hover:text-white">{category?.name}</Link>
        <ChevronRight className="size-3.5" />
        <span className="text-white/90">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <Reveal className="glass relative aspect-square overflow-hidden rounded-[2rem]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_72%,rgba(7,86,242,.20),transparent_60%)]" />
          <div className="absolute inset-[16%] rounded-full border border-white/[0.06]" />
          <div className="absolute inset-x-0 top-[22%] bottom-[16%] flex justify-center">
            <div className="relative h-full w-[46%]">
              <Image
                src={product.image}
                alt={`Frasco ${product.name} ${product.dose}`}
                fill
                priority
                sizes="(max-width: 1024px) 45vw, 260px"
                className="object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,.7)]"
              />
            </div>
          </div>
          <span className="absolute left-6 top-6 rounded-full border border-white/15 bg-ink/70 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-silver backdrop-blur">
            {product.category === "acessorios" ? product.purity.toUpperCase() : `PUREZA ${product.purity}`}
          </span>
          {product.badge && (
            <span className="absolute right-6 top-6 rounded-full bg-red px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-white uppercase">
              {product.badge}
            </span>
          )}
        </Reveal>

        <Reveal delay={120} className="flex flex-col">
          <p className="eyebrow">{category?.name}</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">{product.name}</h1>
          <p className="mt-2 text-sm text-mute">Frasco {product.dose} · {product.powder === "liquido" ? "solução pronta" : "pó liofilizado"}</p>
          <p className="mt-6 font-display text-4xl font-bold text-silver">{formatBRL(product.price)}</p>
          <p className="mt-6 leading-relaxed text-white/75">{product.description}</p>

          <div className="glass mt-7 rounded-2xl p-5">
            <p className="font-display text-sm font-semibold tracking-wide">Para que serve</p>
            <ul className="mt-3 grid gap-2">
              {product.purpose.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-sm text-white/80">
                  <BadgeCheck className="size-4 text-silver" /> {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7">
            <BuyBox slug={product.slug} />
          </div>

          <p className="mt-6 text-xs leading-relaxed text-mute">
            Conteúdo informativo. Não substitui avaliação, prescrição ou acompanhamento de um profissional de saúde habilitado.
          </p>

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
          <h2 className="font-display text-3xl font-bold tracking-tight">Para o mesmo objetivo</h2>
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
