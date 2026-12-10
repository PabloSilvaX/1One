// Letreiro LED que corre como telão de estádio.

const rowA = [
  "ALTA PUREZA ≥ 99% [CONFIRMAR]",
  "LAUDO POR LOTE",
  "ENVIO RASTREADO",
  "CUPOM BEMVINDO10 — 10% OFF",
  "ATENDIMENTO DIRETO NO WHATSAPP",
];
const rowB = [
  "1ONE PREMIUM",
  "PADRÃO PREMIUM DO LOTE AO SEU ENDEREÇO",
  "PEDIDO VÁLIDO POR 24H",
  "RASTREIO POR E-MAIL",
  "PRODUTO 100% ORIGINAL",
];

function Row({ items, reverse, duration }: { items: string[]; reverse?: boolean; duration: string }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden">
      <div
        className={`marquee ${reverse ? "marquee-reverse" : ""}`}
        style={{ "--duration": duration } as React.CSSProperties}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
            {doubled.map((text, i) => (
              <span key={i} className="flex items-center gap-8 px-8 py-3 whitespace-nowrap">
                <span className="font-display text-sm font-bold tracking-[0.25em] sm:text-base">{text}</span>
                <span className="size-1.5 rounded-full bg-brand-2 shadow-[0_0_10px_2px_rgb(91,140,255,.9)]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Ticker() {
  return (
    <section aria-label="Destaques" className="relative -rotate-1 border-y border-brand/30 bg-ink/80 backdrop-blur-md">
      <div className="led led-text relative">
        <div className="text-white">
          <Row items={rowA} duration="38s" />
        </div>
        <div className="border-t border-white/5 bg-gradient-to-r from-brand/25 via-cyan/10 to-brand/25 text-brand-2">
          <Row items={rowB} reverse duration="46s" />
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent" />
      </div>
    </section>
  );
}
