// Cupons de exemplo. A validação definitiva vai para o Supabase (tabela com
// RLS) — no front fica só a prévia, o valor final é confirmado no WhatsApp.

export type Coupon = { code: string; percent: number };

const coupons: Coupon[] = [
  { code: "BEMVINDO10", percent: 10 },
  { code: "PREMIUM5", percent: 5 },
];

export const findCoupon = (code: string) =>
  coupons.find((c) => c.code === code.trim().toUpperCase());
