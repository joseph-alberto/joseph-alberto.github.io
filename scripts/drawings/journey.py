"""Separate cut-outs of the space drawing for the front page journey. Writes public/drawings/journey/*.svg."""
import os
import space as sp
from sketch import S, layer
OUT = os.path.join(S, "journey")
os.makedirs(OUT, exist_ok=True)
def save(name, box, body):
    open(os.path.join(OUT, name + ".svg"), "w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{box}">{body}</svg>')
k = sp.k
astronaut = '<g transform="rotate(-9 190 420)">' + layer(sp.pack) + layer(k.legs) + layer(k.body) + layer(sp.suit) + layer(k.head) + layer(sp.helmet) + "</g>"
save("astronaut", "96 262 190 280", astronaut)
save("rocket", "1226 240 244 304", layer(sp.rocket) + layer(sp.pole) + layer(sp.flag))
save("ringed", "1012 96 248 170", layer(sp.ringed))
save("planet", "278 88 96 96", layer(sp.small))
save("mug", "-8 -54 60 94", layer(sp.mug))
save("moon", "0 492 1600 230", '<path fill="var(--bg)" d="M-10 570H1610V730H-10z"/>' + layer(sp.moon))
print(sorted(os.listdir(OUT)))
