#!/usr/bin/env python3
"""Copy css/site.css into the marked style blocks in the HTML pages.

Font URLs in the stylesheet are relative to css/. Pages live next to fonts/,
so the inlined copy rewrites those URLs.
"""
from pathlib import Path

root = Path(__file__).resolve().parents[1]
css = (root / "css" / "site.css").read_text()
css = css.replace('url("../fonts/', 'url("fonts/')
block = "<!-- css:start -->\n<style>\n" + css + "\n</style>\n<!-- css:end -->"
for name in ("index.html", "menu.html", "404.html"):
    path = root / name
    html = path.read_text()
    start = html.find("<!-- css:start -->")
    end = html.find("<!-- css:end -->")
    if start < 0 or end < 0:
        raise SystemExit(f"{name} is missing css markers")
    end += len("<!-- css:end -->")
    path.write_text(html[:start] + block + html[end:])
    print(f"updated {name}")
