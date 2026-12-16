// Wraps each flat label (1800x800) around the v2 vial render and adds the coloured powder below it.
// Usage: node wrap.cjs <sharp-dir> <frasco.png> <products.json> <flatDir> <outDir> [only-slug]
const sharp = require(process.argv[2]);
const fs = require("fs");
const [, , , SRC, PROD, FLAT, OUT, ONLY] = process.argv;

const TOP = 598, H_EDGE = 697, SAG = 55;      // label top row, height at the silhouette, extra height at the front (perspective)
const R0 = 350, SX = 0.94, FC = 820;          // cylinder radius (px), screen px per flat px at the front, flat x facing the camera
const FW = 1800, FH = 800;
const POWDER = { branco: [238, 238, 234], laranja: [238, 140, 48], azul: [70, 130, 245] };

(async () => {
  const { data: b0, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  const base = Float32Array.from(b0);
  // per-row bottle extents
  const ext = [];
  for (let y = 0; y < H; y++) {
    let l = -1, r = -1;
    for (let x = 0; x < W; x++) if (b0[(y * W + x) * 4 + 3] > 200) { if (l < 0) l = x; r = x; }
    ext.push([l, r]);
  }
  const products = JSON.parse(fs.readFileSync(PROD, "utf8")).filter((p) => !ONLY || p.slug === ONLY);
  for (const p of products) {
    const { data: lab } = await sharp(`${FLAT}/${p.slug}.png`).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const img = Float32Array.from(base);
    const sample = (fx, fy, out) => {
      fx = Math.min(FW - 1.001, Math.max(0, fx)); fy = Math.min(FH - 1.001, Math.max(0, fy));
      const x0 = fx | 0, y0 = fy | 0, ax = fx - x0, ay = fy - y0;
      for (let c = 0; c < 3; c++) {
        const i00 = (y0 * FW + x0) * 3 + c, i10 = i00 + 3, i01 = i00 + FW * 3, i11 = i01 + 3;
        out[c] = (lab[i00] * (1 - ax) + lab[i10] * ax) * (1 - ay) + (lab[i01] * (1 - ax) + lab[i11] * ax) * ay;
      }
    };
    const s = [0, 0, 0];
    for (let y = TOP - 4; y < TOP + H_EDGE + SAG + 6; y++) {
      const [l, r] = ext[y];
      if (l < 0) continue;
      const cx = (l + r) / 2, R = (r - l) / 2 - 0.5;
      for (let x = Math.ceil(cx - R); x <= Math.floor(cx + R); x++) {
        let acc = [0, 0, 0], cov = 0;
        for (let sy = 0; sy < 3; sy++) for (let sxi = 0; sxi < 3; sxi++) {
          const xs = x + (sxi + 0.5) / 3 - 0.5, ys = y + (sy + 0.5) / 3 - 0.5;
          const u = (xs - cx) / R;
          if (Math.abs(u) >= 1) continue;
          const th = Math.asin(u), ct = Math.cos(th);
          const v = (ys - TOP) / (H_EDGE + SAG * ct);
          if (v < 0 || v > 1) continue;
          sample(FC + (th * R0) / SX, v * FH, s);
          acc[0] += s[0]; acc[1] += s[1]; acc[2] += s[2]; cov++;
        }
        if (!cov) continue;
        const u = (x - cx) / R, th = Math.asin(Math.max(-0.999, Math.min(0.999, u))), ct = Math.cos(th);
        const v = (y - TOP) / (H_EDGE + SAG * ct);
        // diffuse light from the upper left + falloff at the silhouette + darker lip at top/bottom edges
        let shade = (0.72 + 0.28 * Math.cos(th + 0.25)) * Math.pow(0.35 + 0.65 * ct, 0.45);
        const edge = Math.min(v, 1 - v) * (H_EDGE + SAG * ct);
        if (edge < 10) shade *= 0.88 + 0.012 * edge;
        // glossy laminate: two specular strips that line up with the glass highlights, plus a broad sheen
        const spec = 0.30 * Math.exp(-(((x - 211) / 9) ** 2)) + 0.16 * Math.exp(-(((x - 602) / 8) ** 2)) + 0.07 * Math.exp(-(((x - 300) / 70) ** 2));
        const a = cov / 9, i = (y * W + x) * 4;
        for (let c = 0; c < 3; c++) {
          let val = (acc[c] / cov) * shade;
          val = 255 - (255 - val) * (1 - spec);
          img[i + c] = img[i + c] * (1 - a) + val * a;
        }
        img[i + 3] = Math.max(img[i + 3], 255 * a);
      }
    }
    const out = insertPowder(img, W, H, p.powder);
    const buf = Buffer.from(out.data.map((v) => Math.max(0, Math.min(255, Math.round(v)))));
    const pipe = sharp(buf, { raw: { width: W, height: out.h, channels: 4 } });
    await pipe.clone().resize(420).webp({ quality: 88, effort: 6 }).toFile(`${OUT}/${p.slug}.webp`);
    if (ONLY) await pipe.clone().png().toFile(`${OUT}/${p.slug}.full.png`);
    process.stdout.write(".");
  }
  console.log("\nvials", products.length);

  function insertPowder(img, W, H, powder, bandH = 150, at = 1352) {
    // average clear-glass row (rows 522..560) repeated as a band below the label
    const glass = new Float32Array(W * 4);
    for (let y = 522; y < 560; y++) for (let k = 0; k < W * 4; k++) glass[k] += img[y * W * 4 + k] / 38;
    const band = new Float32Array(bandH * W * 4);
    for (let y = 0; y < bandH; y++) band.set(glass, y * W * 4);
    if (POWDER[powder]) {
      let xl = -1, xr = -1;
      for (let x = 0; x < W; x++) if (glass[x * 4 + 3] > 200) { if (xl < 0) xl = x; xr = x; }
      xl += 14; xr -= 14;
      const col = POWDER[powder], CXp = W / 2;
      let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      for (let y = 0; y < bandH; y++) for (let x = xl; x <= xr; x++) {
        const u = Math.max(-1, Math.min(1, (x - CXp) / ((xr - xl) / 2)));
        const top = 30 + u * u * 18;
        if (y < top) continue;
        const shade = 0.62 + 0.38 * Math.sqrt(Math.max(0, 1 - u * u));
        const t = Math.min(1, (y - top) / bandH);
        const n = 1 + 0.05 * (rnd() - 0.5) * 2;
        const i = (y * W + x) * 4;
        for (let c = 0; c < 3; c++) {
          let cv = col[c] * shade * (1 - 0.18 * t) * n;
          if (y - top < 3) cv = Math.min(255, cv * 1.12 + 18);
          band[i + c] = band[i + c] * 0.08 + cv * 0.92;
        }
        band[i + 3] = 255;
      }
      for (let y = 0; y < bandH; y++) for (let x = 0; x < W; x++) {
        const lum = (glass[x * 4] + glass[x * 4 + 1] + glass[x * 4 + 2]) / 3;
        const hl = (Math.max(0, lum - 120) / 255) * 0.55, i = (y * W + x) * 4;
        for (let c = 0; c < 3; c++) band[i + c] = 255 - (255 - band[i + c]) * (1 - hl);
      }
    }
    const data = new Float32Array((H + bandH) * W * 4);
    data.set(img.subarray(0, at * W * 4), 0);
    data.set(band, at * W * 4);
    data.set(img.subarray(at * W * 4), (at + bandH) * W * 4);
    return { data, h: H + bandH };
  }
})();
