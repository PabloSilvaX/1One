// Gera a imagem de prévia do link (Open Graph, 1200x630) usada quando o site é
// compartilhado no WhatsApp, Instagram, LinkedIn etc.
// Rode de novo após trocar logo, frasco ou textos:  npm run gerar:previa
//
// Sai em JPEG (bem menor que PNG): o WhatsApp não mostra prévias muito pesadas.

import { readFile, writeFile } from "node:fs/promises";
import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const file = (p) => new URL(p, root);

const W = 1200;
const H = 630;

// mesmas cores do globals.css
const C = {
  ink: "#0d0d0d",
  navy: "#071773",
  brand: "#0756f2",
  brand2: "#6b9af7",
  silver: "#dce6f2",
  mute: "#8d96a6",
  red: "#f04a56",
};

const font = (pkg, name) => readFile(file(`node_modules/@fontsource/${pkg}/files/${name}`));

// imagens reduzidas antes de embutir: o gerador fica rápido e o arquivo final leve
async function dataUrl(path, height) {
  const buf = await sharp(await readFile(file(path))).resize({ height }).png().toBuffer();
  return `data:image/png;base64,${buf.toString("base64")}`;
}

const [logo, vial, space700, space500, inter400, inter600] = await Promise.all([
  dataUrl("public/logo-1one-v2-512.png", 400),
  dataUrl("public/produtos/frasco-1one-v2.png", 520),
  font("space-grotesk", "space-grotesk-latin-700-normal.woff"),
  font("space-grotesk", "space-grotesk-latin-500-normal.woff"),
  font("inter", "inter-latin-400-normal.woff"),
  font("inter", "inter-latin-600-normal.woff"),
]);

const chip = (text) =>
  h(
    "div",
    {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 18px",
        borderRadius: 999,
        border: "1px solid rgba(220,230,242,.16)",
        background: "rgba(16,18,28,.75)",
        fontFamily: "Inter",
        fontWeight: 600,
        fontSize: 20,
        color: C.silver,
      },
    },
    h("div", { style: { width: 8, height: 8, borderRadius: 8, background: C.brand2 } }),
    text,
  );

const image = h(
  "div",
  {
    style: {
      width: W,
      height: H,
      display: "flex",
      position: "relative",
      background: C.ink,
      fontFamily: "Inter",
      overflow: "hidden",
    },
  },
  // brilho azul atrás da logo e névoa marinho no rodapé
  h("div", {
    style: {
      position: "absolute",
      left: 560,
      top: -120,
      width: 760,
      height: 760,
      borderRadius: 760,
      background: "radial-gradient(circle, rgba(7,86,242,.55) 0%, rgba(7,86,242,.16) 42%, rgba(13,13,13,0) 70%)",
    },
  }),
  h("div", {
    style: {
      position: "absolute",
      left: -200,
      bottom: -380,
      width: 900,
      height: 600,
      borderRadius: 900,
      background: "radial-gradient(circle, rgba(7,23,115,.55) 0%, rgba(13,13,13,0) 70%)",
    },
  }),
  // faixa vermelha fina no topo, como o detalhe do eyebrow do site
  h("div", { style: { position: "absolute", left: 0, top: 0, width: W, height: 6, background: `linear-gradient(90deg, ${C.red}, ${C.brand} 55%, ${C.navy})` } }),

  // logo + frasco
  h("img", { src: logo, width: 370, height: 370, style: { position: "absolute", left: 700, top: 92 } }),
  h("div", {
    style: {
      position: "absolute",
      left: 962,
      top: 560,
      width: 240,
      height: 40,
      borderRadius: 240,
      background: "radial-gradient(ellipse, rgba(0,0,0,.85) 0%, rgba(0,0,0,0) 70%)",
    },
  }),
  h("img", { src: vial, width: 200, height: 380, style: { position: "absolute", left: 978, top: 196 } }),

  // textos
  h(
    "div",
    { style: { position: "absolute", left: 72, top: 78, width: 640, display: "flex", flexDirection: "column" } },
    h(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontFamily: "Space Grotesk",
          fontWeight: 500,
          fontSize: 18,
          letterSpacing: 5,
          color: C.brand2,
        },
      },
      h("div", { style: { width: 34, height: 3, borderRadius: 3, background: C.red } }),
      "LOJA OFICIAL",
    ),
    h(
      "div",
      { style: { display: "flex", marginTop: 26, fontFamily: "Space Grotesk", fontWeight: 700, fontSize: 92, letterSpacing: -3, color: "#fff", lineHeight: 1 } },
      "1ONE",
      h("span", { style: { marginLeft: 22, fontWeight: 500, color: C.brand2 } }, "Premium"),
    ),
    h(
      "div",
      { style: { display: "flex", marginTop: 28, fontFamily: "Space Grotesk", fontWeight: 700, fontSize: 42, lineHeight: 1.15, color: C.silver, letterSpacing: -1, width: 560 } },
      "Padrão premium, do lote ao seu endereço.",
    ),
    h(
      "div",
      { style: { display: "flex", marginTop: 22, fontSize: 23, lineHeight: 1.45, color: C.mute, width: 580 } },
      "Alta pureza, laudo por lote e procedência rastreável. Monte o pedido e finalize pelo WhatsApp.",
    ),
    h(
      "div",
      { style: { display: "flex", gap: 12, marginTop: 34 } },
      chip("Pureza mínima 99%"),
      chip("Laudo por lote"),
      chip("Envio rastreado"),
    ),
  ),
);

const res = new ImageResponse(image, {
  width: W,
  height: H,
  fonts: [
    { name: "Space Grotesk", data: space700, weight: 700, style: "normal" },
    { name: "Space Grotesk", data: space500, weight: 500, style: "normal" },
    { name: "Inter", data: inter400, weight: 400, style: "normal" },
    { name: "Inter", data: inter600, weight: 600, style: "normal" },
  ],
});

const png = Buffer.from(await res.arrayBuffer());
const jpg = await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toBuffer();

// arquivos com estes nomes em src/app viram as tags og:image e twitter:image automaticamente
await writeFile(file("src/app/opengraph-image.jpg"), jpg);
await writeFile(file("src/app/twitter-image.jpg"), jpg);
console.log(`Imagem de prévia gerada: ${Math.round(jpg.length / 1024)} KB (${W}x${H})`);
