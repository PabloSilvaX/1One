# Gera as fotos dos frascos (public/produtos/<slug>.webp) a partir do render v2:
# troca o nome no rótulo e coloca o pó na cor de cada produto abaixo do rótulo.
# Uso: exporte a lista de produtos para /tmp/s/products.json (slug, name, dose, powder)
# e rode: python3 scripts/vials.py public/produtos
import json, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

SRC = '/mnt/project-files/frasco/Frasco 1ONE v2 vidro - fundo transparente.png'
OUT = sys.argv[1]
F = '/usr/share/fonts/opentype/inter/'
base = np.asarray(Image.open(SRC).convert('RGBA')).astype(np.float32)
H, W = base.shape[:2]
CX = W / 2

def clean_band(img, y0, y1, x0, x1, thresh):
    """Remove dark text from a horizontal band, rebuilding background as H(x)*V(y)."""
    band = img[y0:y1, :, :3].copy()
    lum = band.mean(axis=2)
    mask = np.zeros_like(lum, bool)
    mask[:, x0:x1] = lum[:, x0:x1] < thresh
    # dilate
    m = Image.fromarray((mask * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(7))
    mask = np.asarray(m) > 0
    # vertical profile from text-free columns
    cols = list(range(x0 - 40, x0 - 8)) + list(range(x1 + 8, x1 + 40))
    V = band[:, cols, :].mean(axis=1)  # (h,3)
    Vn = V / V.mean(axis=0)
    norm = band / Vn[:, None, :]
    Hx = np.zeros((W, 3)); ok = np.zeros(W, bool)
    for x in range(W):
        good = ~mask[:, x]
        if good.sum() >= 10:
            Hx[x] = norm[good, x].mean(axis=0); ok[x] = True
    xs = np.arange(W)
    for c in range(3):
        Hx[:, c] = np.interp(xs, xs[ok], Hx[ok, c])
    # light horizontal smoothing to hide seams
    k = np.ones(9) / 9
    for c in range(3):
        Hx[:, c] = np.convolve(np.pad(Hx[:, c], 4, mode='edge'), k, mode='valid')
    rebuilt = Hx[None, :, :] * Vn[:, None, :]
    out = band.copy()
    region = np.zeros_like(mask); region[:, x0 - 6:x1 + 6] = True
    out[region] = rebuilt[region]
    img[y0:y1, :, :3] = out

def wrap_layer(layer, radius=360):
    """Bend a flat text layer around the bottle (cylinder)."""
    a = np.asarray(layer).astype(np.float32)
    out = np.zeros_like(a)
    for x in range(W):
        u = (x - CX) / radius
        if abs(u) >= 1: continue
        src = CX + radius * np.arcsin(u)
        sx = int(round(src))
        if 0 <= sx < W:
            out[:, x] = a[:, sx] * (1 - 0.35 * u * u)  # fade/darken near edges
    return Image.fromarray(out.clip(0, 255).astype(np.uint8), 'RGBA')

def fit_font(text, name, maxw, start, minsize):
    s = start
    while s > minsize:
        f = ImageFont.truetype(F + name, s)
        if f.getlength(text) <= maxw: return f
        s -= 4
    return ImageFont.truetype(F + name, minsize)

def draw_text(img, text, cy, fontname, start, minsize, maxw, color):
    layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    f = fit_font(text, fontname, maxw, start, minsize)
    d.text((CX, cy), text, font=f, fill=color + (255,), anchor='mm')
    layer = wrap_layer(layer)
    la = np.asarray(layer).astype(np.float32)
    alpha = la[..., 3:4] / 255
    img[..., :3] = img[..., :3] * (1 - alpha) + la[..., :3] * alpha

POWDER = {'branco': (238, 238, 234), 'laranja': (238, 140, 48), 'azul': (70, 130, 245)}

def insert_powder(img, powder, band_h=150, at=1352):
    """Stretch the glass below the label and show the lyophilized cake there."""
    glass = img[522:560].mean(axis=0)  # clear-glass row (keeps vertical highlights)
    band = np.repeat(glass[None], band_h, axis=0)
    if powder in POWDER:
        rng = np.random.default_rng(7)
        lum = glass[:, :3].mean(axis=1)
        alpha = glass[:, 3]
        inner = np.where(alpha > 200)[0]
        xl, xr = inner[0] + 14, inner[-1] - 14
        col = np.array(POWDER[powder], np.float32)
        xs = np.arange(W)
        u = np.clip((xs - CX) / ((xr - xl) / 2), -1, 1)
        shade = 0.62 + 0.38 * np.sqrt(np.clip(1 - u * u, 0, 1))   # round cake shading
        top = 30 + (u * u) * 18                                    # slightly domed top
        noise = rng.normal(0, 1, (band_h, W))
        noise = np.asarray(Image.fromarray(((noise + 3) * 40).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32) / 120 - 1
        for y in range(band_h):
            inside = (xs >= xl) & (xs <= xr) & (y >= top)
            t = (y - top) / band_h
            c = col[None, :] * (shade[:, None] * (1.0 - 0.18 * np.clip(t, 0, 1))[:, None]) * (1 + 0.06 * noise[y][:, None])
            # bright rim on the cake surface
            rim = (inside & (y - top < 3))
            c[rim] = np.minimum(255, c[rim] * 1.12 + 18)
            mix = 0.92
            band[y, inside, :3] = band[y, inside, :3] * (1 - mix) + c[inside] * mix
            band[y, inside, 3] = 255
        # glass highlights back on top (screen)
        hl = np.clip(lum - 120, 0, 255) / 255 * 0.55
        band[..., :3] = 255 - (255 - band[..., :3]) * (1 - hl[None, :, None])
    return np.concatenate([img[:at], band, img[at:]], axis=0)

products = json.load(open('/tmp/s/products.json'))
clean = base.copy()
clean_band(clean, 906, 1010, 90, 705, 125)          # name band
clean_white = clean.copy()
clean_band(clean_white, 1058, 1126, 108, 688, 185)   # "LYOPHILIZED POWDER" line

for p in products:
    liquid = p['powder'] == 'liquido'
    img = (clean_white if liquid else clean).copy()
    label = f"{p['name']}  {p['dose'].replace('MG', ' MG').replace('ML', ' ML').replace('  ', ' ')}"
    if len(label) > 18:
        draw_text(img, p['name'], 940, 'Inter-Black.otf', 92, 40, 560, (12, 22, 70))
        draw_text(img, p['dose'].replace('MG', ' MG').replace('ML', ' ML').replace('  ', ' '), 988, 'Inter-Black.otf', 40, 30, 560, (12, 22, 70))
    else:
        draw_text(img, label, 958, 'Inter-Black.otf', 128, 56, 600, (12, 22, 70))
    if liquid:
        draw_text(img, 'STERILE SOLUTION', 1092, 'Inter-ExtraBold.otf', 66, 40, 520, (12, 22, 70))
    img = insert_powder(img, p['powder'])
    out = Image.fromarray(img.clip(0, 255).astype(np.uint8), 'RGBA')
    out = out.resize((420, int(out.height * 420 / out.width)), Image.LANCZOS)
    out.save(f"{OUT}/{p['slug']}.webp", 'WEBP', quality=86, method=6)
print('ok', len(products))
