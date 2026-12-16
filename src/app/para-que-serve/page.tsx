import type { Metadata } from "next";
import { Suspense } from "react";
import Reveal from "@/components/ui/Reveal";
import ProductFinder from "@/components/product/ProductFinder";

export const metadata: Metadata = {
  title: "Para que serve cada produto",
  description: "Guia simples da 1ONE Premium: pesquise pelo nome ou pelo objetivo e veja para que serve cada produto.",
};

export default function GuidePage() {
  return (
    <div className="container-x pt-36 pb-16">
      <Reveal>
        <p className="eyebrow">Guia</p>
        <h1 className="mt-3 font-display text-5xl font-bold tracking-tight">
          Para que serve <span className="text-gradient">cada produto</span>
        </h1>
        <p className="mt-4 max-w-2xl text-white/65">
          Pesquise pelo nome ou pelo objetivo que você quer alcançar e veja, em poucas palavras, para que serve cada item
          do catálogo. Use a lupa abaixo para filtrar.
        </p>
      </Reveal>

      <div className="mt-10">
        <Suspense>
          <ProductFinder view="guide" />
        </Suspense>
      </div>

      <p className="mx-auto mt-12 max-w-3xl text-center text-xs leading-relaxed text-mute">
        Conteúdo informativo sobre a finalidade de cada item do catálogo. Não substitui avaliação, prescrição ou
        acompanhamento de um profissional de saúde habilitado.
      </p>
    </div>
  );
}
