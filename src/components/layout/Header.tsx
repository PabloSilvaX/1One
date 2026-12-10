"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { LogoMark, Wordmark } from "@/components/ui/Logo";
import { useCart } from "@/lib/cart-store";
import { useHydrated } from "@/lib/use-hydrated";

const nav = [
  { href: "/produtos", label: "Produtos" },
  { href: "/#linhas", label: "Linhas" },
  { href: "/#pureza", label: "Laudos" },
  { href: "/#como-comprar", label: "Como comprar" },
  { href: "/#contato", label: "Contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const hydrated = useHydrated();
  const count = useCart((s) => s.items.reduce((n, i) => n + i.qty, 0));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass border-x-0 border-t-0 py-3" : "border-b border-transparent py-5"
      }`}
    >
      <div className="container-x flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <LogoMark />
          <Wordmark />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative rounded-full px-4 py-2 text-sm text-white/75 transition hover:text-white"
            >
              {item.label}
              <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-gradient-to-r from-brand to-cyan transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/conta" className="btn-ghost hidden !px-5 !py-2.5 sm:inline-flex">
            Entrar
          </Link>
          <Link href="/carrinho" className="btn-ghost !px-4 !py-2.5" aria-label="Carrinho">
            <ShoppingBag className="size-4" />
            <span className="hidden sm:inline">Carrinho</span>
            {hydrated && count > 0 && (
              <span key={count} className="pop-in grid min-w-5 place-items-center rounded-full bg-brand px-1.5 text-[11px] font-bold">
                {count}
              </span>
            )}
          </Link>
          <button
            className="btn-ghost !p-2.5 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="glass container-x mt-3 flex flex-col gap-1 rounded-2xl py-3 lg:hidden">
          {[...nav, { href: "/conta", label: "Entrar" }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-white/80 hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
