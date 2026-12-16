import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CreditCard,
  EyeOff,
  FlaskConical,
  Lock,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Truck,
  UserCog,
  UserRound,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { SpinningLogo } from "@/components/ui/Logo";
import Ticker from "@/components/layout/Ticker";
import ProductCard from "@/components/product/ProductCard";
import ObjectiveShowcase from "@/components/home/ObjectiveShowcase";
import { products } from "@/lib/products";
import { whatsappLink } from "@/lib/whatsapp";

// Textos em primeira versão. O que está entre [colchetes] é suposição ou
// depende de confirmação do cliente antes de publicar.
const trust = [
  { icon: FlaskConical, title: "Laudo por lote", text: "Cada lote é analisado por laboratório independente antes de ir para a prateleira. [CONFIRMAR laboratório e se o laudo fica disponível ao cliente]" },
  { icon: ShieldCheck, title: "Seus dados protegidos", text: "Conexão criptografada e dados usados só para processar o seu pedido." },
  { icon: Truck, title: "Envio rastreado", text: "Todo pedido sai com código de rastreio, enviado por e-mail e WhatsApp." },
  { icon: MessageCircle, title: "Atendimento humano", text: "Você fala direto com o nosso time pelo WhatsApp, do pedido à entrega." },
];

const steps = [
  { icon: ShoppingBag, title: "Monte o pedido", text: "Escolha os produtos e adicione ao carrinho. Não precisa pagar nada no site." },
  { icon: UserRound, title: "Informe seus dados", text: "Nome, contato e endereço de entrega. Se tiver cupom, aplique aqui." },
  { icon: MessageCircle, title: "Confirme no WhatsApp", text: "O pedido chega pronto ao nosso time, que confirma valores e pagamento. Ele fica válido por 24 horas." },
  { icon: PackageCheck, title: "Receba em casa", text: "Postagem em até [PRAZO] após a confirmação, com rastreio do envio à entrega." },
];

const security = [
  { icon: Lock, text: "Conexão segura (HTTPS) em todas as páginas do site" },
  { icon: CreditCard, text: "Nenhum pagamento é feito no site: nada de cartão digitado aqui" },
  { icon: EyeOff, text: "Seus dados são usados só para o pedido e nunca vendidos" },
  { icon: UserCog, text: "Acesso aos pedidos restrito à equipe da 1ONE [CONFIRMAR quando o painel estiver no ar]" },
];

export default function Home() {
  const featured = products.filter((p) => p.featured);

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-center pt-28 pb-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_22%_50%,rgba(13,13,13,.78),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_42%_62%_at_76%_52%,rgba(7,86,242,.20),rgba(7,86,242,.05)_45%,transparent_72%)] lg:block" />
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Reveal>
              <p className="eyebrow flex items-center gap-3">
                <span className="h-0.5 w-8 rounded-full bg-red-text" /> Loja oficial 1ONE Premium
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
                Produtos de alta pureza, com laudo por lote e procedência rastreável. Você monta o pedido aqui e fecha
                direto com o nosso time pelo WhatsApp.
              </p>
            </Reveal>
            <Reveal delay={360} className="mt-9 flex flex-wrap gap-3">
              <Link href="/produtos" className="btn-primary shine !px-7 !py-3.5">
                Ver produtos <ArrowRight className="size-4" />
              </Link>
              <a href={whatsappLink("Olá! Vim pelo site da 1ONE Premium.")} target="_blank" rel="noopener noreferrer" className="btn-red !px-7 !py-3.5">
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
              <span className="grid size-11 place-items-center rounded-2xl bg-brand/10 text-brand-2 ring-1 ring-brand/25">
                <t.icon className="size-5" />
              </span>
              <h3 className="mt-5 font-display font-semibold">{t.title}</h3>
              <p className="mt-1.5 text-sm text-mute">{t.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* OBJETIVOS (substitui as "linhas"; pedido do cliente: clicar no objetivo e ver os produtos) */}
      <section id="objetivos" className="container-x scroll-mt-24 py-16">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Catálogo</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">Qual é o seu objetivo?</h2>
            <p className="mt-4 text-white/65">
              Escolha o que você quer alcançar e veja na hora todos os produtos indicados para isso, com uma explicação
              simples de cada um.
            </p>
          </div>
          <Link href="/para-que-serve" className="btn-ghost">
            Para que serve cada produto <ArrowRight className="size-4" />
          </Link>
        </Reveal>
        <ObjectiveShowcase />
      </section>

      {/* PUREZA */}
      <section id="pureza" className="container-x scroll-mt-24 py-16">
        <Reveal className="glass relative overflow-hidden rounded-[2rem] p-8 sm:p-14">
          <div className="absolute -left-24 top-1/2 size-96 -translate-y-1/2 rounded-full bg-brand/15 blur-[100px]" />
          <div className="relative grid items-center gap-12 lg:grid-cols-[auto_1fr]">
            <div className="relative mx-auto grid size-56 place-items-center sm:size-64">
              <div className="absolute inset-0 rounded-full shadow-[0_0_40px_-8px_rgb(255,255,255,.25),inset_0_0_40px_-8px_rgb(255,255,255,.15)]" />
              <svg viewBox="0 0 200 200" className="absolute inset-0 -rotate-90">
                <defs>
                  <linearGradient id="ring" x1="0" x2="1">
                    <stop offset="0" stopColor="#0756f2" />
                    <stop offset="1" stopColor="#dce6f2" />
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
                Pureza é o que separa um produto premium do resto. Por isso cada lote da 1ONE passa por análise em
                laboratório independente, e só é liberado se atingir o padrão mínimo de 99%. O número do lote vai no
                rótulo, então dá para ligar o frasco que você recebeu ao laudo daquele lote.
              </p>
              <p className="mt-3 max-w-2xl text-xs text-mute">
                [CONFIRMAR com o cliente: percentual mínimo, método de análise (ex.: HPLC), nome do laboratório e se o
                número do lote aparece no rótulo.]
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
          <div className="absolute inset-x-10 top-[3.25rem] hidden h-px bg-gradient-to-r from-brand/0 via-brand/60 to-brand/0 opacity-70 lg:block" />
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 110} className="glass card-hover relative rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-white/[0.14] to-white/[0.03] ring-1 ring-white/15">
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
            Pedidos não confirmados no WhatsApp expiram em 24 horas. Ressarcimento somente mediante vídeo de abertura da
            caixa, gravado do lacre até a conferência dos produtos.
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
              O site serve só para montar o pedido. Pagamento e confirmação acontecem numa conversa direta com o nosso
              time pelo WhatsApp, então você sabe exatamente com quem está falando. Do nosso lado, pedimos só os dados
              necessários para entregar e cuidamos deles como se fossem nossos.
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
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-brand/25 bg-gradient-to-br from-[#071773] via-[#0a0f33] to-[#0d0d0d] p-10 text-center sm:p-16">
          <div className="led absolute inset-0 opacity-60" />
          <div className="absolute -right-20 -top-20 size-72 rounded-full bg-brand/30 blur-[90px]" />
          <h2 className="relative font-display text-3xl font-bold tracking-tight sm:text-5xl">Pronto para o padrão 1ONE?</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-white/80">
            Monte seu pedido em minutos e finalize direto com nosso time pelo WhatsApp.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/produtos" className="btn-red shine !px-7 !py-3.5">
              Montar meu pedido <ArrowRight className="size-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
