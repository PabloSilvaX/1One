"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { LogoLockup } from "@/components/ui/Logo";
import { useCart } from "@/lib/cart-store";
import { getProduct } from "@/lib/products";
import { useHydrated } from "@/lib/use-hydrated";

const nav = [
  { href: "/produtos", label: "Produtos" },
  { href: "/#objetivos", label: "Objetivos" },
  { href: "/para-que-serve", label: "Para que serve" },
  { href: "/#pureza", label: "Laudos" },
  { href: "/#como-comprar", label: "Como comprar" },
  { href: "/quem-somos", label: "Quem somos" },
  { href: "/#contato", label: "Contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const hydrated = useHydrated();
  const pathname = usePathname();
  const count = useCart((s) => s.items.reduce((n, i) => (getProduct(i.slug) ? n + i.qty : n), 0));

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
        <Link href="/" aria-label="1ONE Premium – início" className="flex items-center" onClick={() => setOpen(false)}>
          <LogoLockup />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            const current = item.href === pathname;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={`group relative whitespace-nowrap rounded-full px-3.5 py-2 text-sm transition hover:text-white ${current ? "text-white" : "text-white/75"}`}
              >
                {item.label}
                {/* linha vermelha: aparece no hover e fica fixa na página atual */}
                <span className={`absolute inset-x-4 bottom-1 h-0.5 origin-left rounded-full bg-red-text transition-transform duration-300 group-hover:scale-x-100 ${current ? "scale-x-100" : "scale-x-0"}`} />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/conta" className="btn-red hidden !px-5 !py-2.5 sm:inline-flex">
            Entrar
          </Link>
          <Link href="/carrinho" className="btn-ghost !px-4 !py-2.5" aria-label="Carrinho">
            <ShoppingBag className="size-4" />
            <span className="hidden sm:inline">Carrinho</span>
            {hydrated && count > 0 && (
              <span key={count} className="pop-in grid min-w-5 place-items-center rounded-full bg-red px-1.5 text-[11px] font-bold text-white shadow-[0_0_0_2px_rgb(13_13_13),0_0_12px_-2px_rgb(161_5_17/.9)]">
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
        <nav className="glass container-x mt-3 flex flex-col gap-1 rounded-2xl !bg-[#0d0d0d]/95 py-3 shadow-[0_24px_60px_-20px_rgb(0_0_0/.9)] lg:hidden">
          {[...nav, { href: "/conta", label: "Entrar" }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={
                item.href === "/conta"
                  ? "btn-red mt-2 !justify-center !rounded-xl !py-3"
                  : "rounded-xl px-4 py-3 text-white/80 hover:bg-white/5 hover:text-white"
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
