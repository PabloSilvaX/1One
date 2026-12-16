import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Eye, FlaskConical, Handshake, MessageCircle, Target } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { SpinningLogo } from "@/components/ui/Logo";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Quem somos" };

// Página provisória: a estrutura está pronta, mas os textos entre [colchetes]
// aguardam as informações reais do cliente (história, equipe, números).

const pillars = [
  { icon: Target, title: "Missão", text: "[MISSÃO – ex.: levar produtos de alta pureza, com procedência comprovada, a quem exige o melhor.]" },
  { icon: Eye, title: "Visão", text: "[VISÃO – onde a 1ONE quer chegar nos próximos anos.]" },
  { icon: Handshake, title: "Valores", text: "[VALORES – ex.: transparência, qualidade sem atalhos, atendimento próximo.]" },
];

const numbers = [
  ["[ANO]", "início da operação"],
  ["[Nº]", "pedidos entregues"],
  ["[Nº]", "lotes analisados"],
  ["≥ 99%", "pureza mínima [CONFIRMAR]"],
];

export default function AboutPage() {
  return (
    <>
      {/* ABERTURA */}
      <section className="container-x pt-36 pb-16">
        <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Reveal>
              <p className="eyebrow flex items-center gap-3">
                <span className="h-px w-8 bg-brand-2" /> Quem somos
              </p>
            </Reveal>
            <Reveal delay={120}>
              <h1 className="mt-6 font-display text-5xl leading-[1.04] font-bold tracking-tight sm:text-6xl">
                A história por trás <span className="text-gradient">do padrão 1ONE.</span>
              </h1>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
                [APRESENTAÇÃO DA EMPRESA – dois ou três parágrafos curtos: como a 1ONE começou, quem está por trás e o
                que motivou a criação da marca.]
              </p>
              <p className="mt-4 max-w-xl leading-relaxed text-white/60">
                [Exemplo de tom: &quot;Nascemos da frustração de não encontrar produtos com procedência clara. Por isso
                cada lote da 1ONE é analisado antes de chegar até você.&quot; – CONFIRMAR com o cliente]
              </p>
            </Reveal>
          </div>
          <Reveal delay={200} className="mx-auto w-full max-w-[340px] px-6">
            <SpinningLogo />
          </Reveal>
        </div>
      </section>

      {/* NÚMEROS */}
      <section className="container-x py-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {numbers.map(([n, l], i) => (
            <Reveal key={l} delay={i * 90} className="glass rounded-3xl p-6 text-center">
              <p className="font-display text-3xl font-bold text-white sm:text-4xl">{n}</p>
              <p className="mt-1 text-xs text-mute">{l}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* MISSÃO / VISÃO / VALORES */}
      <section className="container-x py-16">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">No que acreditamos</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">Missão, visão e valores</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 110} className="glass card-hover rounded-3xl p-7">
              <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-white/[0.14] to-white/[0.03] ring-1 ring-white/15">
                <p.icon className="size-5" />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-mute">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* COMPROMISSO COM PUREZA */}
      <section className="container-x py-16">
        <Reveal className="glass relative overflow-hidden rounded-[2rem] p-8 sm:p-14">
          <div className="absolute -right-24 top-1/2 size-96 -translate-y-1/2 rounded-full bg-white/[0.05] blur-[100px]" />
          <div className="relative grid gap-8 lg:grid-cols-[auto_1fr] lg:items-center">
            <span className="grid size-16 place-items-center rounded-2xl bg-white/[0.06] text-silver ring-1 ring-white/12">
              <FlaskConical className="size-7" />
            </span>
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Nosso compromisso com a pureza</h2>
              <p className="mt-4 max-w-3xl text-white/70">
                [COMO A 1ONE GARANTE A QUALIDADE – origem dos produtos, laboratório parceiro, processo de análise por
                lote e armazenamento. CONFIRMAR com o cliente.]
              </p>
              <Link href="/#pureza" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-2 hover:gap-3 transition-all">
                Ver como funcionam os laudos <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="container-x pt-10 pb-20">
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-brand/25 bg-gradient-to-br from-[#071773] via-[#0a0f33] to-[#0d0d0d] p-10 text-center sm:p-16">
          <div className="led absolute inset-0 opacity-60" />
          <div className="absolute -right-20 -top-20 size-72 rounded-full bg-brand/30 blur-[90px]" />
          <h2 className="relative font-display text-3xl font-bold tracking-tight sm:text-5xl">Quer falar com a gente?</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-white/80">
            Tire dúvidas sobre produtos, laudos ou pedidos direto com o nosso time.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink("Olá! Vim pela página Quem somos da 1ONE Premium.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-red !px-7 !py-3.5"
            >
              <MessageCircle className="size-4" /> Falar no WhatsApp
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
