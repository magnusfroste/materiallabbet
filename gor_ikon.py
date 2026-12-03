#!/usr/bin/env python3
"""Ikoner för Materiallabbet: ett materialprov (ljus platta med diagonal väv)
och tre mätarrader. Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

BG = (46, 107, 98)      # --accent (teal)
PAPER = (251, 247, 239)
GUL = (232, 185, 74)
DEC = (62, 138, 126)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def prov(d, x, y, s):
    """Materialprovet: ljus platta med diagonala streck."""
    d.rounded_rectangle([x, y, x + s, y + s], radius=int(s * 0.14), fill=PAPER)
    w = max(3, int(s * 0.10))
    d.line([(x + s * 0.18, y + s * 0.82), (x + s * 0.82, y + s * 0.18)], fill=DEC, width=w)
    d.line([(x + s * 0.14, y + s * 0.52), (x + s * 0.52, y + s * 0.14)], fill=DEC, width=max(2, w - 1))
    d.line([(x + s * 0.48, y + s * 0.86), (x + s * 0.86, y + s * 0.48)], fill=DEC, width=max(2, w - 1))


def matare(d, x, y, w, h):
    """Tre staplar som visar hur provet klarar kraven."""
    for i, fyll in enumerate((1.0, 0.7, 0.45)):
        yy = y + i * h
        d.rounded_rectangle([x, yy, x + w, yy + h * 0.62], radius=int(h * 0.3), fill=DEC)
        d.rounded_rectangle([x, yy, x + int(w * fyll), yy + h * 0.62], radius=int(h * 0.3), fill=GUL)


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), BG)
    d = ImageDraw.Draw(im)
    ps = int(S * 0.46)
    prov(d, int(S * 0.10), int(S * 0.12), ps)
    matare(d, int(S * 0.62), int(S * 0.18), int(S * 0.28), int(S * 0.17))
    if not maskable:
        rq = int(S * 0.055)
        d.ellipse([S * .82 - rq, S * .80 - rq, S * .82 + rq, S * .80 + rq], fill=PAPER)
    if maskable:
        full = Image.new("RGB", (S, S), BG)
        inner = im.resize((int(S * 0.8), int(S * 0.8)), Image.LANCZOS)
        full.paste(inner, (int(S * 0.1), int(S * 0.1)))
        im = full
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    print("ikoner klara")


main()