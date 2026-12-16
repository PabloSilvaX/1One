import { products } from "./products.mts";
import { writeFileSync } from "node:fs";
const NAME = { "BACTERIOSTÁTIC": "BACTERIOSTATIC WATER", "HGH FRAG 176 -191": "HGH FRAG 176-191", "SS - 31": "SS-31",
  "TB 500+BPC 157 (WOLVERINE)": "TB-500 + BPC-157 WOLVERINE", "TESA + IPA - BLEND": "TESA + IPA BLEND" };
const LINES = { "TB-500 + BPC-157 WOLVERINE": ["TB-500 + BPC-157", "WOLVERINE"], "BACTERIOSTATIC WATER": ["BACTERIOSTATIC", "WATER"],
  "HGH FRAG 176-191": ["HGH FRAG", "176-191"], "SELANK + SEMAX": ["SELANK +", "SEMAX"], "TESA + IPA BLEND": ["TESA + IPA", "BLEND"], "ÁCIDO ACÉTICO": ["ÁCIDO", "ACÉTICO"] };
function split(n){ if (LINES[n]) return LINES[n]; const w=n.split(" "); if(w.length<2) return [n]; let b; for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(" "),c=w.slice(i).join(" ");const s=Math.max(a.length,c.length);if(!b||s<b.s)b={a,c,s};} return [b.a,b.c]; }
const dose = (d) => { const m = d.replace(/\s+/g, "").match(/^(\d+)(MG|ML)$/i); return m[2].toUpperCase() === "ML" ? `${m[1]} ml` : `${m[1]}mg`; };
const out = products.map((p) => { const label = NAME[p.name] ?? p.name.replace(/\s+/g, " ").trim(); return { slug: p.slug, label, lines: split(label), doseLabel: dose(p.dose), powder: p.powder, lot: "2026-001", fab: "06/2026", val: "06/2028" }; });
writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
console.log(out.length, out.map(o=>o.label+" | "+o.doseLabel).join("\n"));
