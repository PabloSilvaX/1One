"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Info, MessageCircle, Tag, Trash2, X } from "lucide-react";
import { cartTotals, useCart } from "@/lib/cart-store";
import { formatBRL } from "@/lib/products";
import { buildOrderMessage, newOrderId, whatsappLink, type Customer } from "@/lib/whatsapp";
import { useHydrated } from "@/lib/use-hydrated";
import { QtyStepper } from "@/components/product/AddToCart";
import Image from "next/image";

const emptyCustomer: Customer = { name: "", email: "", phone: "", cep: "", address: "", city: "", state: "" };

const fields: { key: keyof Customer; label: string; type?: string; span?: boolean; autoComplete: string }[] = [
  { key: "name", label: "Nome completo", span: true, autoComplete: "name" },
  { key: "email", label: "E-mail", type: "email", autoComplete: "email" },
  { key: "phone", label: "Telefone / WhatsApp", type: "tel", autoComplete: "tel" },
  { key: "cep", label: "CEP", autoComplete: "postal-code" },
  { key: "address", label: "Endereço e número", autoComplete: "street-address" },
  { key: "city", label: "Cidade", autoComplete: "address-level2" },
  { key: "state", label: "UF", autoComplete: "address-level1" },
];

export default function CartView() {
  const hydrated = useHydrated();
  const { items, coupon, setQty, remove, applyCoupon, removeCoupon } = useCart();
  const [code, setCode] = useState("");
  const [couponError, setCouponError] = useState(false);
  const [customer, setCustomer] = useState(emptyCustomer);
  const totals = cartTotals(items, coupon);

  if (!hydrated) return <div className="min-h-[70vh]" />;

  if (totals.lines.length === 0) {
    return (
      <div className="container-x grid min-h-[80vh] place-items-center pt-28 text-center">
        <div className="glass rounded-[2rem] px-10 py-14">
          <h1 className="font-display text-3xl font-bold">Seu carrinho está vazio</h1>
          <p className="mt-3 text-mute">Escolha seus produtos para montar o pedido.</p>
          <Link href="/produtos" className="btn-primary mt-8">
            Ver produtos <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    );
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: gravar o pedido no Supabase (status "aguardando", expira em 24h) antes de abrir o WhatsApp.
    const message = buildOrderMessage(newOrderId(), customer, totals, coupon?.code);
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="container-x pt-32 pb-16">
      <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
        Seu <span className="text-gradient">pedido</span>
      </h1>

      <form onSubmit={submit} className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-8">
          <section className="glass rounded-3xl p-2 sm:p-4">
            {totals.lines.map((l) => {
              return (
                <div key={l.slug} className="flex items-center gap-4 border-b border-white/5 p-3 last:border-0">
                  <div className="grid size-20 shrink-0 place-items-center rounded-2xl bg-ink/60 shadow-[inset_0_0_30px_rgba(255,255,255,.06)]">
                    <div className="relative h-16 w-10">
                      <Image src={l.product.image} alt="" fill sizes="40px" className="object-contain" />
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link href={`/produto/${l.slug}`} className="font-display font-semibold hover:text-brand-2">
                      {l.product.name} <span className="font-normal text-mute">{l.product.dose}</span>
                    </Link>
                    <p className="text-sm text-mute">{formatBRL(l.product.price)} cada</p>
                    <div className="mt-2 md:hidden">
                      <QtyStepper value={l.qty} onChange={(v) => setQty(l.slug, v)} />
                    </div>
                  </div>
                  <div className="hidden md:block">
                    <QtyStepper value={l.qty} onChange={(v) => setQty(l.slug, v)} />
                  </div>
                  <p className="w-28 text-right font-display font-semibold text-silver">{formatBRL(l.product.price * l.qty)}</p>
                  <button type="button" onClick={() => remove(l.slug)} aria-label="Remover" className="grid size-9 place-items-center rounded-full text-mute hover:bg-white/5 hover:text-red-400">
                    <Trash2 className="size-4" />
                  </button>
                </div>
              );
            })}
          </section>

          <section className="glass rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold">Seus dados</h2>
            <p className="mt-1 text-sm text-mute">Usados para montar o pedido e enviar o rastreio.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {fields.map((f) => (
                <label key={f.key} className={f.span ? "sm:col-span-2" : ""}>
                  <span className="mb-1.5 block text-xs font-medium text-white/70">{f.label}</span>
                  <input
                    required
                    type={f.type ?? "text"}
                    autoComplete={f.autoComplete}
                    className="input"
                    value={customer[f.key]}
                    onChange={(e) => setCustomer({ ...customer, [f.key]: e.target.value })}
                  />
                </label>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="glass rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold">Resumo</h2>

            <div className="mt-6">
              {coupon ? (
                <div className="flex items-center justify-between rounded-xl border border-red/40 bg-red/10 px-4 py-3 text-sm">
                  <span className="flex items-center gap-2"><Tag className="size-4 text-red-text" /> {coupon.code} (-{coupon.percent}%)</span>
                  <button type="button" onClick={removeCoupon} aria-label="Remover cupom"><X className="size-4" /></button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    className="input"
                    placeholder="Cupom de desconto"
                    value={code}
                    onChange={(e) => { setCode(e.target.value); setCouponError(false); }}
                  />
                  <button type="button" className="btn-ghost shrink-0" onClick={() => setCouponError(!applyCoupon(code))}>
                    Aplicar
                  </button>
                </div>
              )}
              {couponError && <p className="mt-2 text-xs text-red-400">Cupom inválido.</p>}
            </div>

            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between text-white/75"><dt>Subtotal ({totals.count} itens)</dt><dd>{formatBRL(totals.subtotal)}</dd></div>
              {coupon && <div className="flex justify-between text-red-text"><dt>Desconto</dt><dd>-{formatBRL(totals.discount)}</dd></div>}
              <div className="flex justify-between text-white/75"><dt>Frete</dt><dd>[A COMBINAR]</dd></div>
              <div className="flex items-end justify-between border-t border-white/10 pt-4">
                <dt className="font-semibold">Total</dt>
                <dd className="font-display text-3xl font-bold text-white">{formatBRL(totals.total)}</dd>
              </div>
            </dl>

            <button type="submit" className="btn-red mt-7 w-full !py-4 text-base">
              <MessageCircle className="size-5" /> Finalizar pelo WhatsApp
            </button>

            <div className="mt-5 flex gap-3 rounded-xl bg-white/[0.03] p-4 text-xs leading-relaxed text-mute">
              <Info className="size-4 shrink-0 text-brand-2" />
              <p>
                O pedido completo é enviado ao nosso WhatsApp e fica válido por 24h. O rastreio chega por e-mail.
                Ressarcimento somente mediante vídeo de abertura da caixa.
              </p>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}
