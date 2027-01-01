"""Cut-outs for the front page journey. Writes public/drawings/journey/*.svg."""
import os
import cat as c
from sketch import S, INK, layer
OUT = os.path.join(S, "journey")
os.makedirs(OUT, exist_ok=True)
CYAN = "var(--c)"
def save(name, box, body):
    open(os.path.join(OUT, name + ".svg"), "w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{box}">{body}</svg>')
class NoCyan:
    """The laptop from the lost page, without its 404."""
    def __init__(s, pen):s.pen = pen
    def fill(s, *a):s.pen.fill(*a)
    def line(s, p, w=2, col=INK, *a):
        if col != CYAN:s.pen.line(p, w, col, *a)
def laptop(p):
    c.laptop(NoCyan(p))
    for x, y, w in ((128, 62, 70), (142, 80, 112), (142, 98, 84), (142, 116, 126), (128, 134, 26)):p.line([(x, y), (x + w / 2, y - 1), (x + w, y)], 3, CYAN if x > 130 else INK, .4, .9)
def leaf(p):
    G = "var(--leaf)"
    p.line([(0, 0), (6, 8), (9, 16)], 1.3, G, .2)
    for q in ([(9, 16), (-5, 20), (-13, 33), (1, 30), (9, 16)], [(9, 16), (4, 32), (10, 48), (16, 32), (9, 16)], [(9, 16), (22, 20), (31, 31), (17, 29), (9, 16)]):p.line(q, 1.5, G, .3)
save("cat", "0 20 420 240", layer(laptop) + layer(c.glass) + layer(c.steam) + layer(c.body) + layer(c.tail) + layer(c.head) + layer(c.zzz))
save("leaf", "-17 -4 52 56", layer(leaf))
print(sorted(os.listdir(OUT)))
