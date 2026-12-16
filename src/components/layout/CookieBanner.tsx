"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";

// Guarda a escolha no navegador. Hoje o site só usa armazenamento essencial;
// se entrar Analytics/Pixel, carregue-os apenas quando a escolha for "all".
export const COOKIE_CONSENT_KEY = "1one-cookie-consent";
export type CookieConsent = "all" | "essential";

export default function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(COOKIE_CONSENT_KEY)) setOpen(true);
  }, []);

  const choose = (value: CookieConsent) => {
    localStorage.setItem(COOKIE_CONSENT_KEY, value);
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Aviso de cookies"
      className="pop-in fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl sm:inset-x-6 sm:bottom-6"
    >
      <div className="glass flex flex-col gap-4 rounded-3xl p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,.8)] sm:flex-row sm:items-center sm:p-6">
        <span className="hidden size-11 shrink-0 place-items-center rounded-2xl bg-white/[0.06] text-silver ring-1 ring-white/12 sm:grid">
          <Cookie className="size-5" />
        </span>
        <p className="flex-1 text-sm leading-relaxed text-white/75">
          Usamos apenas o armazenamento essencial para o site funcionar, como o seu carrinho. Saiba mais na{" "}
          <Link href="/privacidade" className="text-brand-2 underline-offset-4 hover:underline">
            Política de privacidade
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => choose("essential")} className="btn-ghost !px-4 !py-2.5">
            Só essenciais
          </button>
          <button type="button" onClick={() => choose("all")} className="btn-primary !px-5 !py-2.5">
            Aceitar
          </button>
        </div>
      </div>
    </div>
  );
}
