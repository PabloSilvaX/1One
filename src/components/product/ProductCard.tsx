import Link from "next/link";
import { formatBRL, getLine, type Product } from "@/lib/products";
import Vial from "./Vial";
import { AddToCartButton } from "./AddToCart";

export default function ProductCard({ product }: { product: Product }) {
  const line = getLine(product.line);
  const color = line?.color ?? "#2F6BFF";

  return (
    <article className="glass card-hover group flex flex-col overflow-hidden rounded-3xl">
      <Link href={`/produto/${product.slug}`} className="relative block aspect-[4/3.4] overflow-hidden">
        <div
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
          style={{ background: `radial-gradient(circle at 50% 70%, ${color}55, transparent 65%)` }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(143,176,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(143,176,255,.06)_1px,transparent_1px)] bg-[size:22px_22px]" />
        <Vial
          color={color}
          label={product.name}
          className="absolute inset-x-0 bottom-3 mx-auto h-[82%] drop-shadow-[0_20px_30px_rgba(0,0,0,.6)] transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-2 group-hover:-rotate-6"
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-ink/70 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-cyan backdrop-blur">
          {product.purity}
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="eyebrow !text-[10px]" style={{ color }}>
            {line?.code} · {product.category}
          </p>
          <Link href={`/produto/${product.slug}`} className="mt-1.5 block font-display text-lg font-semibold hover:text-brand-2">
            {product.name}
          </Link>
          <p className="mt-1 text-sm text-mute">{product.summary}</p>
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <p className="font-display text-2xl font-bold">{formatBRL(product.price)}</p>
        </div>
        <AddToCartButton slug={product.slug} className="w-full !py-2.5" />
      </div>
    </article>
  );
}
