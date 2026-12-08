#!/usr/bin/env python3
"""Ikoner för Matkemin: en tallrik med tre näringsämnen som punkter (gul, röd, grön).
Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

INK = (180, 98, 42)        # appens accent (terrakotta)
PAPER = (255, 253, 247)
GOLD = (232, 181, 58)      # kolhydrat
ROD = (212, 106, 90)       # protein
GRON = (93, 127, 63)       # fett
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), INK)
    d = ImageDraw.Draw(im)
    m = int(S * 0.22) if maskable else int(S * 0.14)
    r = (S - 2 * m) // 2
    cx = cy = S // 2
    w = max(3, int(S * 0.05))
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=PAPER, width=w)
    rr = int(r * 0.34)
    off = int(r * 0.42)
    for (dx, dy), col in (((0, -off), GOLD), ((-off, int(off * .7)), ROD), ((off, int(off * .7)), GRON)):
        d.ellipse([cx + dx - rr, cy + dy - rr, cx + dx + rr, cy + dy + rr], fill=col)
    if not maskable:
        rq = int(S * 0.05)
        d.ellipse([S * .82 - rq, S * .18 - rq, S * .82 + rq, S * .18 + rq], fill=GOLD)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    print("ikoner klara")


main()
