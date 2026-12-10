// Catálogo provisório. Nomes, textos e preços são [PLACEHOLDER] até o cliente
// enviar o catálogo aprovado — depois isto passa a vir do Supabase.

export type Line = {
  slug: string;
  code: string;
  name: string;
  tagline: string;
  color: string;
};

export type Product = {
  slug: string;
  name: string;
  line: string;
  category: string;
  price: number;
  purity: string;
  presentation: string;
  summary: string;
  description: string;
  purpose: string[];
  featured?: boolean;
};

export const lines: Line[] = [
  {
    slug: "linha-01",
    code: "LINHA 01",
    name: "[NOME DA LINHA 01]",
    tagline: "[Descrição curta da linha – catálogo do cliente]",
    color: "#2F6BFF",
  },
  {
    slug: "linha-02",
    code: "LINHA 02",
    name: "[NOME DA LINHA 02]",
    tagline: "[Descrição curta da linha – catálogo do cliente]",
    color: "#22D3EE",
  },
  {
    slug: "linha-03",
    code: "LINHA 03",
    name: "[NOME DA LINHA 03]",
    tagline: "[Descrição curta da linha – catálogo do cliente]",
    color: "#8B5CF6",
  },
];

const base = {
  purity: "≥ 99% [CONFIRMAR]",
  presentation: "[APRESENTAÇÃO – ex.: frasco 10 mg]",
  summary: "[Resumo de uma linha – para que serve o produto]",
  description:
    "[DESCRIÇÃO DO PRODUTO – texto conforme documentação aprovada pelo cliente.]",
  purpose: ["[Indicação 01]", "[Indicação 02]", "[Indicação 03]"],
};

export const products: Product[] = [
  { ...base, slug: "produto-01", name: "[PRODUTO 01]", line: "linha-01", category: "[CATEGORIA]", price: 890, featured: true },
  { ...base, slug: "produto-02", name: "[PRODUTO 02]", line: "linha-01", category: "[CATEGORIA]", price: 1290, featured: true },
  { ...base, slug: "produto-03", name: "[PRODUTO 03]", line: "linha-01", category: "[CATEGORIA]", price: 740 },
  { ...base, slug: "produto-04", name: "[PRODUTO 04]", line: "linha-02", category: "[CATEGORIA]", price: 1590, featured: true },
  { ...base, slug: "produto-05", name: "[PRODUTO 05]", line: "linha-02", category: "[CATEGORIA]", price: 980 },
  { ...base, slug: "produto-06", name: "[PRODUTO 06]", line: "linha-03", category: "[CATEGORIA]", price: 2150, featured: true },
  { ...base, slug: "produto-07", name: "[PRODUTO 07]", line: "linha-03", category: "[CATEGORIA]", price: 1180 },
  { ...base, slug: "produto-08", name: "[PRODUTO 08]", line: "linha-03", category: "[CATEGORIA]", price: 1390 },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getLine = (slug: string) => lines.find((l) => l.slug === slug);

export const formatBRL = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
