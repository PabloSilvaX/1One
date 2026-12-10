import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  DatabaseBackup,
  FlaskConical,
  KeyRound,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Truck,
  UserCog,
  UserRound,
  Users,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { SpinningLogo } from "@/components/ui/Logo";
import Ticker from "@/components/layout/Ticker";
import ProductCard from "@/components/product/ProductCard";
import { lines, products } from "@/lib/products";
import { whatsappLink } from "@/lib/whatsapp";

const trust = [
  { icon: ShieldCheck, title: "Dados protegidos", text: "Conexão criptografada e dados tratados conforme a LGPD." },
  { icon: FlaskConical, title: "Laudo por lote", text: "[CONFIRMAR documentação com o cliente]" },
  { icon: Truck, title: "Envio rastreado", text: "Código de rastreio enviado por e-mail." },
  { icon: MessageCircle, title: "Atendimento direto", text: "Suporte pelo WhatsApp para dúvidas sobre o seu pedido." },
];

const steps = [
  { icon: ShoppingBag, title: "Escolha", text: "Navegue pelas linhas e adicione os produtos ao carrinho." },
  { icon: UserRound, title: "Informe seus dados", text: "Preencha cadastro e endereço e aplique seu cupom." },
  { icon: MessageCircle, title: "Finalize no WhatsApp", text: "O pedido completo chega ao nosso time. Válido por 24h." },
  { icon: PackageCheck, title: "Receba", text: "Postagem em até [PRAZO], com rastreio por e-mail." },
];

const security = [
  { icon: KeyRound, text: "Login protegido e senhas criptografadas" },
  { icon: Users, text: "Dados de clientes isolados por regras de acesso" },
  { icon: DatabaseBackup, text: "Backups automáticos e registro de ações no painel" },
  { icon: UserCog, text: "Painel administrativo com perfis e permissões" },
];

export default function Home() {
  const featured = products.filter((p) => p.featured);

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-center pt-28 pb-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_22%_50%,rgba(5,7,13,.78),transparent_70%)]" />
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Reveal>
              <p className="eyebrow flex items-center gap-3">
                <span className="h-px w-8 bg-brand-2" /> Loja oficial 1ONE Premium
              </p>
            </Reveal>
            <Reveal delay={120}>
              <h1 className="mt-6 font-display text-5xl leading-[1.02] font-bold tracking-tight sm:text-6xl xl:text-7xl">
                Padrão premium,
                <br />
                <span className="text-gradient">do lote ao seu endereço.</span>
              </h1>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
                [TEXTO DE POSICIONAMENTO – definir com o cliente] Alta pureza comprovada por laudo, envio rastreado e
                atendimento direto.
              </p>
            </Reveal>
            <Reveal delay={360} className="mt-9 flex flex-wrap gap-3">
              <Link href="/produtos" className="btn-primary shine !px-7 !py-3.5">
                Ver produtos <ArrowRight className="size-4" />
              </Link>
              <a href={whatsappLink("Olá! Vim pelo site da 1ONE Premium.")} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-7 !py-3.5">
                <MessageCircle className="size-4" /> Falar no WhatsApp
              </a>
            </Reveal>
            <Reveal delay={480} className="mt-12 grid max-w-lg grid-cols-3 gap-3">
              {[
                ["≥ 99%", "pureza [CONFIRMAR]"],
                ["24h", "validade do pedido"],
                ["100%", "envio rastreado"],
              ].map(([n, l]) => (
                <div key={l} className="glass rounded-2xl px-4 py-3">
                  <p className="font-display text-xl font-bold whitespace-nowrap text-white sm:text-2xl">{n}</p>
                  <p className="text-[11px] leading-tight text-mute">{l}</p>
                </div>
              ))}
            </Reveal>
          </div>

          <Reveal delay={200} className="px-6 sm:px-12 lg:px-4">
            <SpinningLogo />
          </Reveal>
        </div>

        <a href="#destaques" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.3em] text-mute md:flex">
          ROLE
          <span className="h-10 w-px animate-pulse bg-gradient-to-b from-brand-2 to-transparent" />
        </a>
      </section>

      <Ticker />

      {/* CONFIANÇA */}
      <section id="destaques" className="container-x relative py-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map((t, i) => (
            <Reveal key={t.title} delay={i * 90} className="glass card-hover rounded-3xl p-6">
              <span className="grid size-11 place-items-center rounded-2xl bg-brand/15 text-brand-2 ring-1 ring-brand/30">
                <t.icon className="size-5" />
              </span>
              <h3 className="mt-5 font-display font-semibold">{t.title}</h3>
              <p className="mt-1.5 text-sm text-mute">{t.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* LINHAS */}
      <section id="linhas" className="container-x scroll-mt-24 py-16">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Catálogo</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">Linhas de produtos</h2>
          <p className="mt-4 text-white/65">[DESCRIÇÃO DAS LINHAS – conforme o catálogo aprovado pelo cliente]</p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {lines.map((line, i) => (
            <Reveal key={line.slug} delay={i * 120}>
              <Link
                href={`/produtos?linha=${line.slug}`}
                className="glass card-hover shine group relative flex h-72 flex-col justify-end overflow-hidden rounded-3xl p-7"
              >
                <div
                  className="absolute -right-16 -top-16 size-64 rounded-full opacity-50 blur-3xl transition-opacity duration-500 group-hover:opacity-90"
                  style={{ background: line.color }}
                />
                <span className="absolute right-7 top-6 font-display text-7xl font-bold text-white/[0.06]">0{i + 1}</span>
                <p className="eyebrow relative" style={{ color: line.color }}>
                  {line.code}
                </p>
                <h3 className="relative mt-2 font-display text-2xl font-semibold">{line.name}</h3>
                <p className="relative mt-2 text-sm text-mute">{line.tagline}</p>
                <span className="relative mt-5 inline-flex items-center gap-2 text-sm font-medium text-white/85 transition-all group-hover:gap-3 group-hover:text-white">
                  Ver produtos da linha <ArrowRight className="size-4" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PUREZA */}
      <section id="pureza" className="container-x scroll-mt-24 py-16">
        <Reveal className="glass relative overflow-hidden rounded-[2rem] p-8 sm:p-14">
          <div className="absolute -left-24 top-1/2 size-96 -translate-y-1/2 rounded-full bg-brand/25 blur-[100px]" />
          <div className="relative grid items-center gap-12 lg:grid-cols-[auto_1fr]">
            <div className="relative mx-auto grid size-56 place-items-center sm:size-64">
              <div className="absolute inset-0 rounded-full shadow-[0_0_40px_-4px_rgb(47,107,255,.7),inset_0_0_40px_-4px_rgb(34,211,238,.4)]" />
              <svg viewBox="0 0 200 200" className="absolute inset-0 -rotate-90">
                <defs>
                  <linearGradient id="ring" x1="0" x2="1">
                    <stop offset="0" stopColor="#2F6BFF" />
                    <stop offset="1" stopColor="#22D3EE" />
                  </linearGradient>
                </defs>
                <circle cx="100" cy="100" r="88" fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="10" />
                <circle cx="100" cy="100" r="88" fill="none" stroke="url(#ring)" strokeWidth="10" strokeLinecap="round" strokeDasharray="553" strokeDashoffset="6" />
              </svg>
              <div className="orbit absolute inset-4 rounded-full border border-dashed border-white/10" />
              <div className="text-center">
                <p className="font-display text-6xl font-bold">99<span className="text-3xl text-brand-2">%</span></p>
                <p className="mt-1 text-xs tracking-[0.3em] text-mute">PUREZA MÍNIMA</p>
              </div>
            </div>
            <div>
              <p className="eyebrow">Nosso diferencial</p>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Alta pureza, <span className="text-gradient">comprovada por lote.</span>
              </h2>
              <p className="mt-5 max-w-2xl text-white/70">
                [TEXTO SOBRE LAUDOS E PROCEDÊNCIA – confirmar com o cliente a documentação disponível e o percentual de
                pureza informado.]
              </p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {["Laudo de análise por lote", "Rastreabilidade do lote ao envio", "Armazenamento controlado", "Procedência garantida"].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-sm text-white/85">
                    <BadgeCheck className="size-5 shrink-0 text-cyan" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      {/* DESTAQUES */}
      <section className="container-x py-16">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Mais procurados</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">Em destaque</h2>
          </div>
          <Link href="/produtos" className="btn-ghost">
            Ver todos os produtos <ArrowRight className="size-4" />
          </Link>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 100}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* COMO COMPRAR */}
      <section id="como-comprar" className="container-x scroll-mt-24 py-16">
        <Reveal>
          <p className="eyebrow">Simples e direto</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">Como comprar</h2>
        </Reveal>
        <div className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute inset-x-10 top-[3.25rem] hidden h-px bg-gradient-to-r from-brand via-cyan to-brand opacity-40 lg:block" />
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 110} className="glass card-hover relative rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand/40 shadow-[0_10px_30px_-10px_rgb(47,107,255)]">
                  <s.icon className="size-6" />
                </span>
                <span className="font-display text-4xl font-bold text-white/10">0{i + 1}</span>
              </div>
              <h3 className="mt-6 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-mute">{s.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200}>
          <p className="mt-6 text-center text-xs text-mute">
            Ressarcimento somente mediante vídeo de abertura da caixa. Pedidos não confirmados expiram em 24h.
          </p>
        </Reveal>
      </section>

      {/* SEGURANÇA */}
      <section className="container-x py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Segurança</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Transparência e segurança em cada etapa
            </h2>
            <p className="mt-5 text-white/65">
              [TEXTO SOBRE LAUDOS E PROCEDÊNCIA – confirmar documentação disponível com o cliente]
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {security.map((s, i) => (
              <Reveal key={s.text} delay={i * 90} className="glass card-hover flex items-start gap-4 rounded-2xl p-5">
                <s.icon className="mt-0.5 size-5 shrink-0 text-brand-2" />
                <p className="text-sm text-white/85">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-x pt-10 pb-20">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand via-[#1d4fd8] to-[#0b1d55] p-10 text-center sm:p-16">
          <div className="led absolute inset-0 opacity-60" />
          <div className="absolute -right-20 -top-20 size-72 rounded-full bg-cyan/40 blur-[90px]" />
          <h2 className="relative font-display text-3xl font-bold tracking-tight sm:text-5xl">Pronto para o padrão 1ONE?</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-white/80">
            Monte seu pedido em minutos e finalize direto com nosso time pelo WhatsApp.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/produtos" className="btn-ghost !border-white/40 !bg-white !text-ink !px-7 !py-3.5">
              Montar meu pedido <ArrowRight className="size-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
