#!/usr/bin/env python3
"""Copies every image used by the project from arngren.net into ./images
and switches main.js to use the local files.   Usage:  python3 download_images.py"""
import re, pathlib, urllib.request, urllib.parse

BASE = "https://www.arngren.net/sitebuilder/images/"
root = pathlib.Path(__file__).parent
out = root / "images"; out.mkdir(exist_ok=True)

src = "".join((root / f).read_text(encoding="utf-8") for f in ("data.js", "index.html"))
names = sorted(set(re.findall(r'(?:img:\s*|data-img=)"([^"]+)"', src)))

for n in names:
    dest = out / n
    if dest.exists():
        continue
    try:
        req = urllib.request.Request(BASE + urllib.parse.quote(n), headers={"User-Agent": "Mozilla/5.0"})
        dest.write_bytes(urllib.request.urlopen(req, timeout=30).read())
        print("ok  ", n)
    except Exception as e:
        print("FAIL", n, e)

js = (root / "data.js").read_text(encoding="utf-8")
js = js.replace(f'const IMG_BASE = "{BASE}";', 'const IMG_BASE = "images/";')
(root / "data.js").write_text(js, encoding="utf-8")
print(f"\nDone. {len(names)} images listed. data.js now reads from ./images/")
