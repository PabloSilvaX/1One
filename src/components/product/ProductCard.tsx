import Link from "next/link";
import { formatBRL, getCategory, type Product } from "@/lib/products";
import Image from "next/image";
import { AddToCartButton } from "./AddToCart";

export default function ProductCard({ product }: { product: Product }) {
  const category = getCategory(product.category);

  return (
    <article className="glass card-hover group flex flex-col overflow-hidden rounded-3xl">
      <Link href={`/produto/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_78%,rgba(7,86,242,.16),transparent_60%)]" />
        {/* frasco menor, centralizado (pedido do cliente) */}
        <div className="absolute inset-x-0 top-[14%] bottom-[8%] flex justify-center transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-translate-y-1.5">
          <div className="relative h-full w-[56%]">
            <Image
              src={product.image}
              alt={`Frasco ${product.name} ${product.dose}`}
              fill
              sizes="(max-width: 640px) 45vw, 160px"
              className="object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,.7)]"
            />
          </div>
        </div>
        {product.badge && (
          <span className="absolute right-4 top-4 rounded-full bg-red px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-white uppercase shadow-[0_6px_18px_-8px_rgb(161_5_17/.8)]">
            {product.badge}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="eyebrow !text-[10px]">{category?.short}</p>
          <Link href={`/produto/${product.slug}`} className="mt-1.5 block font-display text-lg font-semibold hover:text-silver">
            {product.name} <span className="text-mute font-normal">{product.dose}</span>
          </Link>
          <p className="mt-1 text-sm text-mute">{product.summary}</p>
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <p className="font-display text-2xl font-bold text-silver">{formatBRL(product.price)}</p>
        </div>
        <AddToCartButton slug={product.slug} className="w-full !py-2.5" />
      </div>
    </article>
  );
}
