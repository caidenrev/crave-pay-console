"""Generate Crave Pay logo concepts (black, 256x256 symbols + exploration lockups)."""
import math, os, sys

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
f = lambda v: f"{v:.2f}".rstrip("0").rstrip(".")


def svg(body, w=256, h=256):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">'
            f'{body}</svg>\n')


def circ_intersections(c1, r1, c2, r2):
    (x1, y1), (x2, y2) = c1, c2
    d = math.hypot(x2 - x1, y2 - y1)
    a = (r1 * r1 - r2 * r2 + d * d) / (2 * d)
    h = math.sqrt(r1 * r1 - a * a)
    xm, ym = x1 + a * (x2 - x1) / d, y1 + a * (y2 - y1) / d
    return [(xm + h * (y2 - y1) / d, ym - h * (x2 - x1) / d),
            (xm - h * (y2 - y1) / d, ym + h * (x2 - x1) / d)]


def large_arc(c, p, q):
    """large-arc flag for a clockwise (sweep=1) arc from p to q around centre c."""
    t0 = math.atan2(p[1] - c[1], p[0] - c[0])
    t1 = math.atan2(q[1] - c[1], q[0] - c[0])
    return 1 if (t1 - t0) % (2 * math.pi) > math.pi else 0


# A: Gigitan - a coin with a bite that leaves a C; the bite edge is three tooth scallops
def concept_a(cx=148, cy=128, R=106, teeth=((216, 70, 31), (198, 128, 31), (216, 186, 31))):
    T = [((x, y), r) for x, y, r in teeth]  # top to bottom
    top = min(circ_intersections((cx, cy), R, *T[0]), key=lambda q: q[1])
    bot = max(circ_intersections((cx, cy), R, *T[-1]), key=lambda q: q[1])
    d = f"M{f(top[0])} {f(top[1])}A{R} {R} 0 1 0 {f(bot[0])} {f(bot[1])}"
    pts = [bot]
    for i in range(len(T) - 1, 0, -1):
        pts.append(min(circ_intersections(*T[i], *T[i - 1]), key=lambda q: q[0]))
    pts.append(top)
    for i, (c, r) in enumerate(reversed(T)):
        p, q = pts[i], pts[i + 1]
        d += f"A{r} {r} 0 {large_arc(c, p, q)} 1 {f(q[0])} {f(q[1])}"
    return f'<path d="{d}Z" fill="#000"/>'


# B: Pindai - a C drawn as a QR finder pattern (open ring + solid core)
def concept_b():
    ring = ("M224 102V88A56 56 0 0 0 168 32H88A56 56 0 0 0 32 88V168A56 56 0 0 0 88 224H168"
            "A56 56 0 0 0 224 168V154H180V160A20 20 0 0 1 160 180H96A20 20 0 0 1 76 160V96"
            "A20 20 0 0 1 96 76H160A20 20 0 0 1 180 96V102Z")
    core = ("M114 104H142A10 10 0 0 1 152 114V142A10 10 0 0 1 142 152H114A10 10 0 0 1 104 142V114"
            "A10 10 0 0 1 114 104Z")
    return f'<path d="{ring}" fill="#000"/><path d="{core}" fill="#000"/>'


def capsule(r0, r1, w, ang, cx=128, cy=128):
    a = math.radians(ang)
    ux, uy = math.cos(a), math.sin(a)
    nx, ny = -uy, ux
    h = w / 2
    p0 = (cx + ux * r0, cy + uy * r0)
    p1 = (cx + ux * r1, cy + uy * r1)
    A = (p0[0] + nx * h, p0[1] + ny * h); B = (p1[0] + nx * h, p1[1] + ny * h)
    C = (p1[0] - nx * h, p1[1] - ny * h); D = (p0[0] - nx * h, p0[1] - ny * h)
    return (f"M{f(A[0])} {f(A[1])}L{f(B[0])} {f(B[1])}A{f(h)} {f(h)} 0 0 0 {f(C[0])} {f(C[1])}"
            f"L{f(D[0])} {f(D[1])}A{f(h)} {f(h)} 0 0 0 {f(A[0])} {f(A[1])}Z")


# C: Kilau - a heavy round C whose mouth throws three rays (the rays of today's burst icon)
def concept_c(cx=118, cy=128, Ro=96, Ri=55, gap=45, rays=(-24, 0, 24), r0=72, r1=118, rw=19):
    a = math.radians(gap)
    po = lambda r, s: (cx + r * math.cos(s * a), cy + r * math.sin(s * a))
    o1, o2, i2, i1 = po(Ro, -1), po(Ro, 1), po(Ri, 1), po(Ri, -1)
    ring = (f"M{f(o1[0])} {f(o1[1])}A{Ro} {Ro} 0 1 0 {f(o2[0])} {f(o2[1])}"
            f"L{f(i2[0])} {f(i2[1])}A{Ri} {Ri} 0 1 1 {f(i1[0])} {f(i1[1])}Z")
    rr = "".join(capsule(r0, r1, rw, ang, cx, cy) for ang in rays)
    return f'<path d="{ring}" fill="#000"/><path d="{rr}" fill="#000"/>'


def lockup(sym_body):
    # exploration only: wordmark uses live <text> (to be outlined in the final kit)
    body = (f'<g>{sym_body}</g>'
            f'<text x="300" y="168" font-family="Plus Jakarta Sans, Inter, Segoe UI, Arial, sans-serif" '
            f'font-weight="800" font-size="118" letter-spacing="-4" fill="#000">Crave Pay</text>')
    return svg(body, 860, 256)


for key, fn in (("a", concept_a), ("b", concept_b), ("c", concept_c)):
    body = fn()
    open(os.path.join(OUT, f"concept-{key}-symbol.svg"), "w", encoding="utf-8").write(svg(body))
    open(os.path.join(OUT, f"concept-{key}-lockup.svg"), "w", encoding="utf-8").write(lockup(body))
print("ok")
