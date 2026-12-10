import type { Metadata } from "next";

export const metadata: Metadata = { title: "Trocas e devoluções" };

export default function ExchangesPage() {
  return (
    <div className="container-x max-w-3xl pt-36 pb-20">
      <p className="eyebrow">Políticas</p>
      <h1 className="mt-3 font-display text-5xl font-bold tracking-tight">Trocas e devoluções</h1>
      <div className="glass mt-10 space-y-5 rounded-3xl p-8 leading-relaxed text-white/75">
        <p>[TEXTO DA POLÍTICA DE TROCAS – fornecido pelo cliente]</p>
        <p>
          Ressarcimento somente mediante <strong className="text-white">vídeo de abertura da caixa</strong>, gravado do
          lacre até a conferência dos produtos.
        </p>
        <p>Pedidos não confirmados pelo WhatsApp expiram em 24 horas.</p>
      </div>
    </div>
  );
}
