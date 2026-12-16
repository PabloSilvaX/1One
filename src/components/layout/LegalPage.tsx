// Moldura comum das páginas de política (Termos, Privacidade).

export type LegalSection = { title: string; body: React.ReactNode };

export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: React.ReactNode;
  sections: LegalSection[];
}) {
  return (
    <div className="container-x max-w-3xl pt-36 pb-20">
      <p className="eyebrow">Políticas</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-3 text-sm text-mute">Última atualização: {updated}</p>

      <div className="mt-6 rounded-2xl border border-amber-400/30 bg-amber-400/[0.06] p-4 text-xs leading-relaxed text-amber-100/80">
        Primeira versão para revisão. Trechos entre [colchetes] são suposições e precisam ser confirmados pelo cliente
        e revisados por um advogado antes de o site ir ao ar.
      </div>

      <div className="glass mt-8 space-y-8 rounded-3xl p-8 leading-relaxed text-white/75">
        <div>{intro}</div>
        {sections.map((s, i) => (
          <section key={s.title}>
            <h2 className="font-display text-lg font-semibold text-white">
              {i + 1}. {s.title}
            </h2>
            <div className="mt-2 space-y-3">{s.body}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
