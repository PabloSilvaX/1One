// Renders the flat 1ONE label (45 x 20 mm model, 1800 x 800 px) for every product via headless Edge.
// Usage: node labels.mjs <edge.exe> <products.json> <logo-cut.png> <inter.woff2> <outDir> [only-slug]
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync, mkdtempSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const [edge, prodFile, logoFile, fontFile, outDir, only] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const products = JSON.parse(readFileSync(prodFile, "utf8")).filter((p) => !only || p.slug === only);
const logo = "data:image/png;base64," + readFileSync(logoFile).toString("base64");
const fontUrl = pathToFileURL(fontFile).href;

// ---------- molecules (fixed art, same on every label, like the model) ----------
// nodes: [x, y, r]; bonds: index pairs. "g" = glossy blue, "p" = pale ghost.
const glossy = {
  n: [
    [1310, 40, 20], [1385, 95, 15], [1255, 150, 30], [1395, 235, 46], [1520, 160, 30], [1505, 330, 32],
    [1330, 400, 24], [1440, 470, 26], [1540, 560, 34], [1390, 600, 22], [1480, 720, 34], [1330, 730, 26],
    [1200, 640, 18], [1160, 270, 16], [1230, 790, 20],
    // bottom-left cluster
    [300, 470, 30], [395, 545, 22], [300, 640, 34], [400, 720, 26], [290, 790, 30], [240, 560, 16],
    // top-left small accent
    [520, 60, 14], [470, 110, 10],
  ],
  b: [
    [0, 1], [0, 2], [2, 3], [1, 3], [3, 4], [3, 5], [4, 5], [5, 6], [5, 7], [6, 13], [7, 8], [7, 9], [8, 10], [9, 10],
    [9, 11], [11, 12], [11, 14], [2, 13],
    [15, 16], [15, 20], [16, 17], [17, 18], [17, 19], [20, 17], [21, 22],
  ],
};
const pale = {
  n: [
    [330, 70, 26], [420, 40, 16], [430, 150, 22], [330, 200, 30], [520, 210, 14], [600, 120, 18], [690, 60, 12],
    [360, 330, 18], [470, 300, 14], [560, 360, 12],
    [1060, 70, 22], [1150, 40, 14], [1120, 160, 12], [990, 160, 14], [1700, 380, 0],
    [1080, 420, 18], [1180, 470, 14], [1010, 520, 12], [1270, 520, 16],
    [620, 760, 16], [700, 700, 12], [560, 690, 14], [880, 760, 12], [1000, 720, 14],
    [1600, 60, 0],
  ],
  b: [
    [0, 1], [0, 2], [2, 3], [0, 3], [2, 4], [4, 5], [5, 6], [3, 7], [7, 8], [8, 9], [2, 5],
    [10, 11], [10, 12], [10, 13], [15, 16], [15, 17], [16, 18], [12, 15],
    [19, 20], [19, 21], [22, 23],
  ],
};
function moleculeSVG(m, kind) {
  const bonds = m.b
    .map(([a, b]) => {
      const [x1, y1, r1] = m.n[a], [x2, y2, r2] = m.n[b];
      if (!r1 || !r2) return "";
      if (kind === "g")
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#163f86" stroke-width="9" stroke-linecap="round"/>` +
          `<line x1="${x1}" y1="${y1 - 2}" x2="${x2}" y2="${y2 - 2}" stroke="#8fb8f2" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>`;
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#d9e1ec" stroke-width="7" stroke-linecap="round"/>`;
    })
    .join("");
  const atoms = m.n
    .filter(([, , r]) => r > 0)
    .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${kind === "g" ? "sg" : "sp"})"/>` +
      (kind === "g" ? `<ellipse cx="${x - r * 0.32}" cy="${y - r * 0.38}" rx="${r * 0.28}" ry="${r * 0.18}" fill="#fff" opacity=".75"/>` : ""))
    .join("");
  return bonds + atoms;
}

const shield = `<g fill="none" stroke="#14295e" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M30 4 L54 13 V31 C54 46 43 55 30 60 C17 55 6 46 6 31 V13 Z"/><path d="M19 32 L27 40 L42 24"/></g>`;
const flask = `<g fill="none" stroke="#14295e" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M22 4 H38 M25 4 V22 L8 54 C6 58 9 61 13 61 H47 C51 61 54 58 52 54 L35 22 V4"/>
  <path d="M15 44 H45" /><circle cx="24" cy="51" r="2.5" fill="#14295e"/><circle cx="34" cy="48" r="2" fill="#14295e"/></g>`;
function flag(x, y, w, h) {
  let s = `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="#fff"/>`;
  for (let i = 0; i < 13; i += 2) s += `<rect y="${(i * h) / 13}" width="${w}" height="${h / 13}" fill="#c8202f"/>`;
  const cw = w * 0.42, ch = (h * 7) / 13;
  s += `<rect width="${cw}" height="${ch}" fill="#1f2f6b"/>`;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) s += `<circle cx="${(c + 0.6) * (cw / 6.2)}" cy="${(r + 0.6) * (ch / 5.2)}" r="1.8" fill="#fff"/>`;
  return s + `<rect width="${w}" height="${h}" fill="none" stroke="#9aa3b5" stroke-width="1"/></g>`;
}

function splitName(name) {
  const words = name.split(" ");
  if (words.length === 1) return [name];
  let best = null;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" "), b = words.slice(i).join(" ");
    const score = Math.max(a.length, b.length);
    if (!best || score < best.score) best = { a, b, score };
  }
  return [best.a, best.b];
}

function html(p) {
  const CX = 790;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:L;src:url("${fontUrl}") format("woff2");font-weight:100 900}
html,body{margin:0;background:#fff}
svg{display:block}
text{font-family:L,"Segoe UI",sans-serif}
</style></head><body>
<svg id="lab" xmlns="http://www.w3.org/2000/svg" width="1800" height="800" viewBox="0 0 1800 800">
<defs>
  <radialGradient id="sg" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="#d9ebff"/><stop offset=".16" stop-color="#6ea8f2"/><stop offset=".45" stop-color="#2160c4"/><stop offset=".8" stop-color="#0c2d6e"/><stop offset="1" stop-color="#061a45"/></radialGradient>
  <radialGradient id="sp" cx=".38" cy=".34" r=".72"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#e8eef6"/><stop offset="1" stop-color="#c3cfdf"/></radialGradient>
  <linearGradient id="bandL" x1="0" x2="1"><stop offset="0" stop-color="#0d1736"/><stop offset=".78" stop-color="#121d44"/><stop offset=".9" stop-color="#1d4a93"/><stop offset="1" stop-color="#4a8ae0"/></linearGradient>
  <linearGradient id="bandR" x1="1" x2="0"><stop offset="0" stop-color="#0d1736"/><stop offset=".78" stop-color="#121d44"/><stop offset=".9" stop-color="#1d4a93"/><stop offset="1" stop-color="#4a8ae0"/></linearGradient>
  <linearGradient id="pill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3f82dd"/><stop offset="1" stop-color="#173f8c"/></linearGradient>
  <radialGradient id="halo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".7" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1800" height="800" fill="#fbfcfe"/>
<g opacity=".9">${moleculeSVG(pale, "p")}</g>
<ellipse cx="${CX}" cy="400" rx="330" ry="390" fill="url(#halo)"/>
${moleculeSVG(glossy, "g")}
<rect x="0" width="275" height="800" fill="url(#bandL)"/>
<rect x="1525" width="275" height="800" fill="url(#bandR)"/>
<text transform="translate(150 400) rotate(-90)" text-anchor="middle" dominant-baseline="middle" font-size="40" font-weight="500" letter-spacing="3" fill="#5f93dc">PURE SCIENCE · PURE RESULTS</text>
<text transform="translate(1660 400) rotate(-90)" text-anchor="middle" dominant-baseline="middle" font-size="62" letter-spacing="2" fill="#5f93dc"><tspan font-weight="800">1ONE</tspan><tspan font-weight="400" dx="14">PEPTIDES</tspan></text>
<image href="${logo}" x="${CX - 175}" y="42" width="350" height="164" preserveAspectRatio="xMidYMid meet"/>
<text x="${CX + 14}" y="238" text-anchor="middle" font-size="25" font-weight="800" font-style="italic" letter-spacing="13" fill="#14295e">PEPTIDES</text>
<g id="name"></g>
<g id="pillg"></g>
<g transform="translate(578 474)">${shield}</g>
<text x="662" y="520" font-size="44" font-weight="500" fill="#14295e">≥99% Purity</text>
<line x1="662" y1="542" x2="934" y2="542" stroke="#14295e" stroke-width="3"/>
<g transform="translate(578 588)">${flask}</g>
<text x="662" y="614" font-size="42" font-weight="500" fill="#14295e">Research</text>
<text x="662" y="664" font-size="42" font-weight="500" fill="#14295e">use only</text>
<g font-size="27" font-weight="500" fill="#14295e">
  <text x="1040" y="500">LOT: ${p.lot}</text><text x="1040" y="536">FAB: ${p.fab}</text><text x="1040" y="572">VAL: ${p.val}</text>
</g>
${flag(1040, 598, 150, 76)}
</svg>
<script>
const CX=${CX}, MAXW=560;
const p=${JSON.stringify(p)};
const ns="http://www.w3.org/2000/svg";
const g=document.getElementById("name");
const mk=(t,y,fs)=>{const e=document.createElementNS(ns,"text");e.setAttribute("x",CX);e.setAttribute("y",y);e.setAttribute("text-anchor","middle");e.setAttribute("font-size",fs);e.setAttribute("font-weight","800");e.setAttribute("fill","#0f2150");e.setAttribute("letter-spacing","1");e.textContent=t;g.appendChild(e);return e;};
function fits(lines,fs){g.innerHTML="";const els=lines.map((l,i)=>mk(l,0,fs));const ok=els.every(e=>e.getComputedTextLength()<=MAXW);g.innerHTML="";return ok;}
let lines=${JSON.stringify(null)};
document.fonts.ready.then(()=>{
  let one=[p.label], two=${"p.lines"};
  let fs=60, use=one;
  if(!fits(one,fs)){ use=two; fs=54; while(fs>40&&!fits(two,fs)) fs-=2; }
  if(use.length===1){ mk(use[0],330,fs); } else { mk(use[0],298,fs); mk(use[1],298+fs*0.98,fs); }
  // dose pill
  const pg=document.getElementById("pillg");
  const t=document.createElementNS(ns,"text");t.setAttribute("font-size","42");t.setAttribute("font-weight","800");t.setAttribute("fill","#fff");t.setAttribute("text-anchor","middle");t.setAttribute("x",CX);t.setAttribute("y","430");t.textContent=p.doseLabel;
  pg.appendChild(t);const w=Math.max(200,t.getComputedTextLength()+90);
  const r=document.createElementNS(ns,"rect");r.setAttribute("x",CX-w/2);r.setAttribute("y","380");r.setAttribute("width",w);r.setAttribute("height","66");r.setAttribute("rx","16");r.setAttribute("fill","url(#pill)");
  const hl=document.createElementNS(ns,"rect");hl.setAttribute("x",CX-w/2+6);hl.setAttribute("y","384");hl.setAttribute("width",w-12);hl.setAttribute("height","24");hl.setAttribute("rx","12");hl.setAttribute("fill","#fff");hl.setAttribute("opacity",".14");
  pg.insertBefore(hl,t);pg.insertBefore(r,hl);
  document.title="ready";
});
</script></body></html>`;
}

// ---------- CDP ----------
const port = 9336;
const prof = mkdtempSync(join(tmpdir(), "edgelab-"));
const proc = spawn(edge, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, "--hide-scrollbars", "--no-first-run", "--allow-file-access-from-files", "about:blank"]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(300);
  try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); } catch {}
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pending = new Map();
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expression) => (await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })).result?.result?.value;
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1800, height: 800, deviceScaleFactor: 1, mobile: false });
const tmp = mkdtempSync(join(tmpdir(), "labhtml-"));
for (const p of products) {
  const f = join(tmp, p.slug + ".html");
  writeFileSync(f, html(p));
  await send("Page.navigate", { url: pathToFileURL(f).href });
  for (let i = 0; i < 40; i++) { await sleep(150); if ((await ev("document.title")) === "ready") break; }
  await sleep(150);
  const r = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: 1800, height: 800, scale: 1 } });
  writeFileSync(join(outDir, p.slug + ".png"), Buffer.from(r.result.data, "base64"));
  process.stdout.write(".");
}
console.log("\nlabels", products.length);
ws.close(); proc.kill();
