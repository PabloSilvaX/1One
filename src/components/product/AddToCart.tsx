"use client";

import { useState } from "react";
import { Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-store";

export function AddToCartButton({ slug, qty = 1, className = "" }: { slug: string; qty?: number; className?: string }) {
  const add = useCart((s) => s.add);
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      className={`btn-primary shine ${className}`}
      onClick={() => {
        add(slug, qty);
        setAdded(true);
        setTimeout(() => setAdded(false), 1600);
      }}
    >
      {added ? (
        <span key="ok" className="pop-in flex items-center gap-2">
          <Check className="size-4" /> Adicionado
        </span>
      ) : (
        <span className="flex items-center gap-2">
          <ShoppingBag className="size-4" /> Adicionar ao carrinho
        </span>
      )}
    </button>
  );
}

export function QtyStepper({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="inline-flex items-center rounded-full border border-white/15 bg-ink/60">
      <button type="button" aria-label="Diminuir" className="grid size-11 place-items-center rounded-full hover:bg-white/5" onClick={() => onChange(Math.max(1, value - 1))}>
        <Minus className="size-4" />
      </button>
      <span className="w-8 text-center font-display font-semibold tabular-nums">{value}</span>
      <button type="button" aria-label="Aumentar" className="grid size-11 place-items-center rounded-full hover:bg-white/5" onClick={() => onChange(value + 1)}>
        <Plus className="size-4" />
      </button>
    </div>
  );
}

export function BuyBox({ slug }: { slug: string }) {
  const [qty, setQty] = useState(1);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <QtyStepper value={qty} onChange={setQty} />
      <AddToCartButton slug={slug} qty={qty} className="flex-1 !py-3.5" />
    </div>
  );
}
