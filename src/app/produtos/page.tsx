import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import ProductFinder from "@/components/product/ProductFinder";

export const metadata: Metadata = { title: "Produtos" };

export default function ProductsPage() {
  return (
    <div className="container-x pt-36 pb-16">
      <Reveal>
        <p className="eyebrow">Catálogo completo</p>
        <h1 className="mt-3 font-display text-5xl font-bold tracking-tight">
          Todos os <span className="text-gradient">produtos</span>
        </h1>
        <p className="mt-4 max-w-2xl text-white/65">
          Escolha o seu objetivo ou busque pelo nome. Não sabe para que serve um produto?{" "}
          <Link href="/para-que-serve" className="inline-flex items-center gap-1 text-white underline-offset-4 hover:underline">
            Veja o guia <ArrowRight className="size-3.5" />
          </Link>
        </p>
      </Reveal>

      <div className="mt-10">
        <Suspense>
          <ProductFinder view="grid" />
        </Suspense>
      </div>
    </div>
  );
}
