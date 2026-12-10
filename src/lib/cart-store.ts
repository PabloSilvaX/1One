"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProduct } from "./products";
import { findCoupon, type Coupon } from "./coupons";

export type CartItem = { slug: string; qty: number };

type CartState = {
  items: CartItem[];
  coupon: Coupon | null;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      coupon: null,
      add: (slug, qty = 1) =>
        set((s) => {
          const found = s.items.find((i) => i.slug === slug);
          if (found) {
            return { items: s.items.map((i) => (i.slug === slug ? { ...i, qty: i.qty + qty } : i)) };
          }
          return { items: [...s.items, { slug, qty }] };
        }),
      setQty: (slug, qty) =>
        set((s) => ({
          items: s.items.map((i) => (i.slug === slug ? { ...i, qty: Math.max(1, qty) } : i)),
        })),
      remove: (slug) => set((s) => ({ items: s.items.filter((i) => i.slug !== slug) })),
      clear: () => set({ items: [], coupon: null }),
      applyCoupon: (code) => {
        const coupon = findCoupon(code);
        set({ coupon: coupon ?? null });
        return Boolean(coupon);
      },
      removeCoupon: () => set({ coupon: null }),
    }),
    { name: "1one-cart" },
  ),
);

export function cartTotals(items: CartItem[], coupon: Coupon | null) {
  const lines = items
    .map((i) => ({ ...i, product: getProduct(i.slug) }))
    .filter((l): l is CartItem & { product: NonNullable<ReturnType<typeof getProduct>> } => Boolean(l.product));
  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const discount = coupon ? Math.round(subtotal * coupon.percent) / 100 : 0;
  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  return { lines, subtotal, discount, total: subtotal - discount, count };
}
