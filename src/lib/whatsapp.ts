import { formatBRL } from "./products";
import type { cartTotals } from "./cart-store";

export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "15550000000";
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contato@[DOMINIO].com";

export const whatsappLink = (text?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export type Customer = {
  name: string;
  email: string;
  phone: string;
  cep: string;
  address: string;
  city: string;
  state: string;
};

export function buildOrderMessage(
  orderId: string,
  customer: Customer,
  totals: ReturnType<typeof cartTotals>,
  couponCode?: string,
) {
  const expires = new Date(Date.now() + 24 * 60 * 60 * 1000).toLocaleString("pt-BR");
  const items = totals.lines
    .map((l) => `• ${l.qty}x ${l.product.name} ${l.product.dose} — ${formatBRL(l.product.price * l.qty)}`)
    .join("\n");

  return [
    `*NOVO PEDIDO — 1ONE Premium*`,
    `Pedido: #${orderId}`,
    `Válido até: ${expires} (24h)`,
    ``,
    `*Cliente*`,
    `Nome: ${customer.name}`,
    `E-mail: ${customer.email}`,
    `Telefone: ${customer.phone}`,
    `Endereço: ${customer.address} — ${customer.city}/${customer.state} — CEP ${customer.cep}`,
    ``,
    `*Itens*`,
    items,
    ``,
    `Subtotal: ${formatBRL(totals.subtotal)}`,
    couponCode ? `Cupom ${couponCode}: -${formatBRL(totals.discount)}` : null,
    `*Total: ${formatBRL(totals.total)}*`,
  ]
    .filter((line) => line !== null)
    .join("\n");
}

export const newOrderId = () =>
  `1ONE-${Date.now().toString(36).toUpperCase().slice(-5)}${Math.floor(Math.random() * 90 + 10)}`;
