"use client";

import Link from "next/link";
import { useState } from "react";
import { Info } from "lucide-react";

// Apenas interface: a autenticação (Supabase Auth + 2FA) e o salvamento dos
// dados entram na próxima etapa. Os campos do cadastro são uma suposição
// [CONFIRMAR com o cliente quais dados serão obrigatórios].

type Mode = "entrar" | "cadastro";

export default function AccountForms({ initialMode }: { initialMode: Mode }) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [notice, setNotice] = useState(false);

  const switchTo = (m: Mode) => {
    setMode(m);
    setNotice(false);
    window.history.replaceState(null, "", m === "cadastro" ? "/conta?modo=cadastro" : "/conta");
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(true);
  };

  const tab = (m: Mode, label: string) => (
    <button
      type="button"
      role="tab"
      aria-selected={mode === m}
      onClick={() => switchTo(m)}
      className={`flex-1 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
        mode === m ? "bg-white text-ink font-semibold" : "text-white/60 hover:text-white"
      }`}
    >
      {label}
    </button>
  );

  return (
    <>
      <div role="tablist" className="mt-8 flex gap-1 rounded-full border border-white/10 bg-ink/60 p-1">
        {tab("entrar", "Entrar")}
        {tab("cadastro", "Criar conta")}
      </div>

      {mode === "entrar" ? (
        <form onSubmit={submit} className="mt-6 space-y-4">
          <input className="input" type="email" placeholder="E-mail" autoComplete="email" required />
          <input className="input" type="password" placeholder="Senha" autoComplete="current-password" required />
          <div className="flex justify-end">
            <button type="button" className="text-xs text-brand-2 hover:underline" onClick={() => setNotice(true)}>
              Esqueci minha senha
            </button>
          </div>
          <button type="submit" className="btn-red w-full">Entrar</button>
          <p className="text-center text-sm text-mute">
            Ainda não tem conta?{" "}
            <button type="button" onClick={() => switchTo("cadastro")} className="font-semibold text-brand-2 hover:underline">
              Criar conta
            </button>
          </p>
        </form>
      ) : (
        <form onSubmit={submit} className="mt-6 space-y-4">
          <input className="input" type="text" placeholder="Nome completo" autoComplete="name" required />
          <input className="input" type="email" placeholder="E-mail" autoComplete="email" required />
          <input className="input" type="tel" placeholder="Telefone / WhatsApp (com DDI)" autoComplete="tel" required />
          <div className="grid gap-4 sm:grid-cols-2">
            <input className="input" type="password" placeholder="Senha" autoComplete="new-password" minLength={8} required />
            <input className="input" type="password" placeholder="Confirmar senha" autoComplete="new-password" minLength={8} required />
          </div>

          <details className="group rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <summary className="cursor-pointer list-none text-sm font-semibold text-white/85">
              <span className="mr-2 inline-block transition-transform group-open:rotate-90">›</span>
              Endereço de entrega <span className="font-normal text-mute">(opcional, agiliza o pedido)</span>
            </summary>
            <div className="mt-4 space-y-3">
              <input className="input" type="text" placeholder="CEP / ZIP code" autoComplete="postal-code" />
              <input className="input" type="text" placeholder="Endereço e número" autoComplete="street-address" />
              <div className="grid grid-cols-[1fr_96px] gap-3">
                <input className="input" type="text" placeholder="Cidade" autoComplete="address-level2" />
                <input className="input" type="text" placeholder="Estado" autoComplete="address-level1" />
              </div>
            </div>
          </details>

          <label className="flex items-start gap-3 text-xs leading-relaxed text-white/70">
            <input type="checkbox" required className="mt-0.5 size-4 shrink-0 accent-[#dce6f2]" />
            <span>
              Li e aceito os{" "}
              <Link href="/termos" className="text-brand-2 hover:underline">Termos de uso</Link> e a{" "}
              <Link href="/privacidade" className="text-brand-2 hover:underline">Política de privacidade</Link>.
            </span>
          </label>

          <button type="submit" className="btn-red w-full">Criar conta</button>
          <p className="text-center text-sm text-mute">
            Já tem conta?{" "}
            <button type="button" onClick={() => switchTo("entrar")} className="font-semibold text-brand-2 hover:underline">
              Entrar
            </button>
          </p>
        </form>
      )}

      {notice && (
        <p className="pop-in mt-5 flex items-start gap-2 rounded-2xl border border-white/15 bg-white/[0.05] p-4 text-sm text-white/80">
          <Info className="mt-0.5 size-4 shrink-0 text-brand-2" />
          As contas ainda não estão ativas. Por enquanto, monte seu pedido no carrinho e finalize pelo WhatsApp.
        </p>
      )}
    </>
  );
}
