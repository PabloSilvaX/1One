# 1ONE Premium — site

Base inicial do e-commerce 1ONE Premium (Opção A — Dark Tech).
O site não cobra online: monta o pedido e envia para o WhatsApp.

## Rodar

```bash
npm install
cp .env.example .env.local   # ajuste o número do WhatsApp
npm run dev                  # http://localhost:3000
```

Node 20.17+ (Tailwind fixado em 4.1.11 por compatibilidade com Node 20.17).

## Estrutura

| Caminho | O que é |
| --- | --- |
| `src/components/three/Scene.tsx` | Fundo 3D (Three.js / React Three Fiber): moléculas, malha hexagonal, partículas, nebulosa, bloom. Reage ao mouse e ao scroll. |
| `src/app/page.tsx` | Home: hero com logo girando, letreiro telão, linhas, pureza, destaques, como comprar, segurança. |
| `src/app/produtos` | Catálogo com filtro por linha (`?linha=`). |
| `src/app/produto/[slug]` | Página de produto ("para que serve", quantidade, relacionados). |
| `src/app/carrinho` | Carrinho, cupom, dados do cliente e envio para o WhatsApp. |
| `src/lib/products.ts` | Catálogo provisório com [PLACEHOLDER] — vai para o Supabase. |
| `src/lib/coupons.ts` | Cupons de exemplo (`BEMVINDO10`, `PREMIUM5`). |
| `src/lib/whatsapp.ts` | Número, link e mensagem do pedido. |
| `src/lib/cart-store.ts` | Carrinho (Zustand, salvo no navegador). |

## Próximas etapas

- Supabase: produtos, pedidos (expiração 24h), cupons validados no servidor, Auth + 2FA, RLS.
- Painel administrativo.
- E-mail com rastreio.
- Textos, preços e fotos reais do cliente.
- Deploy na Netlify.
