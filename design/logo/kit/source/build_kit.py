"""Build the Crave Pay (Pindai) logo kit masters: symbol, small cut, reversed cut, outlined wordmark, lockups."""
import os, sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

FONT, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)
BLUE, INK, WHITE = "#2D3FE7", "#0F172A", "#FFFFFF"
f = lambda v: f"{v:.2f}".rstrip("0").rstrip(".")


def rr(x0, y0, x1, y1, r, cw=True):
    """rounded rectangle path, clockwise (cw) or counter-clockwise."""
    if cw:
        return (f"M{f(x0 + r)} {f(y0)}H{f(x1 - r)}A{r} {r} 0 0 1 {f(x1)} {f(y0 + r)}V{f(y1 - r)}"
                f"A{r} {r} 0 0 1 {f(x1 - r)} {f(y1)}H{f(x0 + r)}A{r} {r} 0 0 1 {f(x0)} {f(y1 - r)}"
                f"V{f(y0 + r)}A{r} {r} 0 0 1 {f(x0 + r)} {f(y0)}Z")
    raise NotImplementedError


def pindai(o=(32, 224), ro=56, i=(76, 180), ri=20, core=(104, 152), rc=10, gap=(92, 164)):
    """C-shaped finder ring (open on the right between gap[0]..gap[1]) + solid core."""
    o0, o1 = o; i0, i1 = i; g0, g1 = gap
    ring = (f"M{o1} {g0}V{o0 + ro}A{ro} {ro} 0 0 0 {o1 - ro} {o0}H{o0 + ro}A{ro} {ro} 0 0 0 {o0} {o0 + ro}"
            f"V{o1 - ro}A{ro} {ro} 0 0 0 {o0 + ro} {o1}H{o1 - ro}A{ro} {ro} 0 0 0 {o1} {o1 - ro}V{g1}"
            f"H{i1}V{i1 - ri}A{ri} {ri} 0 0 1 {i1 - ri} {i1}H{i0 + ri}A{ri} {ri} 0 0 1 {i0} {i1 - ri}"
            f"V{i0 + ri}A{ri} {ri} 0 0 1 {i0 + ri} {i0}H{i1 - ri}A{ri} {ri} 0 0 1 {i1} {i0 + ri}V{g0}Z")
    return ring + rr(core[0], core[0], core[1], core[1], rc)


SYMBOL = pindai()                                                       # master (≥ 48 px)
SMALL = pindai(o=(20, 236), ro=50, i=(80, 176), ri=14, core=(108, 148), rc=6, gap=(96, 160))  # ≤ 32 px
REVERSED = pindai(i=(74, 182), ri=21, core=(105, 151), rc=9.5, gap=(90, 166))  # thinned for light-on-dark

# ---------- wordmark: Plus Jakarta Sans ExtraBold(750) outlined, with GPOS pair kerning
font = TTFont(FONT)
font = instantiateVariableFont(font, {"wght": 750})
gs, cmap, hmtx = font.getGlyphSet(), font.getBestCmap(), font["hmtx"]
upm, cap = font["head"].unitsPerEm, font["OS/2"].sCapHeight


def kern_table():
    pairs = {}
    if "GPOS" not in font:
        return pairs
    gpos = font["GPOS"].table
    for lk in gpos.LookupList.Lookup:
        subs = lk.SubTable
        for st in subs:
            if lk.LookupType == 9:
                st = st.ExtSubTable
            if getattr(st, "LookupType", 2) != 2 or not hasattr(st, "Format"):
                continue
            cov = st.Coverage.glyphs
            if st.Format == 1:
                for i, g1 in enumerate(cov):
                    for pvr in st.PairSet[i].PairValueRecord:
                        v = getattr(pvr.Value1, "XAdvance", 0) or 0
                        pairs.setdefault((g1, pvr.SecondGlyph), v)
            elif st.Format == 2:
                c1, c2 = st.ClassDef1.classDefs, st.ClassDef2.classDefs
                for g1 in cov:
                    k1 = c1.get(g1, 0)
                    for g2 in hmtx.metrics:
                        k2 = c2.get(g2, 0)
                        rec = st.Class1Record[k1].Class2Record[k2]
                        v = getattr(rec.Value1, "XAdvance", 0) or 0
                        if v:
                            pairs.setdefault((g1, g2), v)
    return pairs


KERN = kern_table()


def wordmark(text, cap_px, tracking=-0.012):
    s = cap_px / cap
    x, parts, prev = 0.0, [], None
    for ch in text:
        g = cmap[ord(ch)]
        if prev:
            x += KERN.get((prev, g), 0)
        if ch != " ":
            pen = SVGPathPen(gs)
            gs[g].draw(TransformPen(pen, (s, 0, 0, -s, x * s, 0)))
            parts.append(pen.getCommands())
        x += hmtx[g][0] + tracking * upm
        prev = g
    d = "".join(parts)
    bp = BoundsPen(gs)
    width = (x - tracking * upm) * s
    return d, width


def bbox_of(text, cap_px):
    s = cap_px / cap
    xs, ys = [], []
    x, prev = 0.0, None
    for ch in text:
        g = cmap[ord(ch)]
        if prev:
            x += KERN.get((prev, g), 0)
        bp = BoundsPen(gs); gs[g].draw(bp)
        if bp.bounds:
            x0, y0, x1, y1 = bp.bounds
            xs += [(x + x0) * s, (x + x1) * s]; ys += [-y1 * s, -y0 * s]
        x += hmtx[g][0] - 0.012 * upm
        prev = g
    return min(xs), min(ys), max(xs), max(ys)


def svg(w, h, body, title, vb_x=0, vb_y=0):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{f(vb_x)} {f(vb_y)} {f(w)} {f(h)}" '
            f'width="{f(w)}" height="{f(h)}"><title>{title}</title>{body}</svg>\n')


def save(name, content):
    open(os.path.join(OUT, name), "w", encoding="utf-8").write(content)


SYM_TOP, SYM_BOT, SYM_L, SYM_R = 32, 224, 32, 224  # artwork bounds of the master symbol
UNIT = 48  # clear-space unit = the core square

palettes = {"color": (BLUE, INK), "ink": (INK, INK), "white": (WHITE, WHITE), "blue": (BLUE, BLUE),
            "reversed": (WHITE, WHITE)}

# symbol masters
for key, (c, _) in palettes.items():
    geo = REVERSED if key in ("white", "reversed") else SYMBOL
    if key == "reversed":
        continue
    save(f"crave-pay-symbol-{key}.svg", svg(256, 256, f'<path d="{geo}" fill="{c}"/>', "Crave Pay"))
save("crave-pay-symbol-small.svg", svg(256, 256, f'<path d="{SMALL}" fill="{BLUE}"/>', "Crave Pay"))

# wordmark + lockups
CAP = 96                       # wordmark cap height in symbol units (half the symbol's 192)
wd, ww = wordmark("Crave Pay", CAP)
wx0, wy0, wx1, wy1 = bbox_of("Crave Pay", CAP)   # y relative to baseline (negative = up)


def text_group(dx, baseline, color):
    return f'<path transform="translate({f(dx - wx0)} {f(baseline)})" d="{wd}" fill="{color}"/>'


# wordmark only (tight)
for key, (_, t) in palettes.items():
    if key == "reversed":
        continue
    w, h = wx1 - wx0, wy1 - wy0
    save(f"crave-pay-wordmark-{key}.svg", svg(w, h, text_group(0, -wy0, t), "Crave Pay"))

# horizontal: symbol 192 tall, gap = 1 unit, caps centred on the symbol
for key, (c, t) in palettes.items():
    if key == "reversed":
        continue
    geo = REVERSED if key == "white" else SYMBOL
    base = 128 + CAP / 2
    tx = SYM_R + UNIT
    body = (f'<g transform="translate({-SYM_L} {-SYM_TOP})"><path d="{geo}" fill="{c}"/>'
            f'{text_group(tx, base, t)}</g>')
    w = tx + (wx1 - wx0) - SYM_L
    h = max(SYM_BOT, base + wy1) - SYM_TOP
    save(f"crave-pay-horizontal-{key}.svg", svg(w, h, body, "Crave Pay"))

# stacked: symbol over wordmark, gap = 1 unit, centred
for key, (c, t) in palettes.items():
    if key == "reversed":
        continue
    geo = REVERSED if key == "white" else SYMBOL
    tw = wx1 - wx0
    W = max(tw, 192)
    sx = (W - 192) / 2 - SYM_L
    base = 192 + UNIT - wy0
    body = (f'<g transform="translate({f(sx)} {-SYM_TOP})"><path d="{geo}" fill="{c}"/></g>'
            f'{text_group((W - tw) / 2, base, t)}')
    save(f"crave-pay-stacked-{key}.svg", svg(W, base + wy1, body, "Crave Pay"))

print("cap", cap, "upm", upm, "kern pairs", len(KERN), "wordmark w", round(wx1 - wx0, 1))
