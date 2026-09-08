#!/usr/bin/env python3
"""WCAG 2.2 contrast checker. Deterministic — never eyeball ratios.

Usage:
  python contrast_check.py FG BG [FG BG ...]     # one or more hex pairs
  python contrast_check.py --pairs pairs.txt      # file: one 'FG BG [label]' per line

Output per pair: ratio, AA verdict (normal text / large text & UI), AAA note.
"""
import sys


def luminance(hex_color: str) -> float:
    h = hex_color.lstrip('#')
    if len(h) == 3:
        h = ''.join(c * 2 for c in h)
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))

    def lin(c):
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4

    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)


def ratio(c1: str, c2: str) -> float:
    l1, l2 = luminance(c1), luminance(c2)
    hi, lo = max(l1, l2), min(l1, l2)
    return round((hi + 0.05) / (lo + 0.05), 2)


def verdict(r: float) -> str:
    if r >= 7:
        return "AAA normal | AA normal | AA large/UI"
    if r >= 4.5:
        return "AA normal | AAA large | AA large/UI"
    if r >= 3:
        return "FAIL normal | AA large/UI only"
    return "FAIL all text and UI"


def check(fg: str, bg: str, label: str = "") -> str:
    r = ratio(fg, bg)
    tag = f"  [{label}]" if label else ""
    return f"{r:>6}:1  {verdict(r):<40} #{fg.lstrip('#')} on #{bg.lstrip('#')}{tag}"


def main(argv):
    args = argv[1:]
    if not args:
        print(__doc__)
        return 1
    if args[0] == "--pairs":
        with open(args[1]) as f:
            for line in f:
                parts = line.split()
                if len(parts) >= 2:
                    print(check(parts[0], parts[1], " ".join(parts[2:])))
        return 0
    if len(args) % 2 != 0:
        print("Provide hex colors in FG BG pairs.")
        return 1
    for i in range(0, len(args), 2):
        print(check(args[i], args[i + 1]))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
