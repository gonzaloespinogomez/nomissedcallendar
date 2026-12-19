#!/usr/bin/env python3
"""Bundle the web app into one self-contained HTML file.

The result (dist/noMissedCallEndar.html) inlines the stylesheet, the
fonts, the images and every script, including data/datos-embebidos.js, so it
can be sent by e-mail, put on an intranet or opened offline with a double
click. Run tools/build_embedded_data.py first so the bundled data is current.

Usage:  python3 tools/build_single_file.py [-o dist/noMissedCallEndar.html]
"""
from __future__ import annotations

import argparse
import base64
import mimetypes
import re
import sys

from catalogo_data import ROOT

MIME = {".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png"}


def data_uri(path) -> str:
    mime = MIME.get(path.suffix) or mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    return f"data:{mime};base64," + base64.b64encode(path.read_bytes()).decode("ascii")


def inline_css(href: str) -> str:
    css_path = ROOT / href
    css = css_path.read_text(encoding="utf-8")

    def repl(m):
        target = (css_path.parent / m.group(2)).resolve()
        return f"url({m.group(1)}{data_uri(target)}{m.group(1)})" if target.is_file() else m.group(0)

    css = re.sub(r"""url\((['"]?)(?!data:|https?:)([^'")]+)\1\)""", repl, css)
    return "<style>\n" + css + "\n</style>"


def inline_js(src: str) -> str:
    js = (ROOT / src).read_text(encoding="utf-8").replace("</script", "<\\/script")

    # Image paths written in the configuration (logo, logoSecundario) become data URIs too
    def img_ref(m):
        p = ROOT / m.group(2)
        return f"{m.group(1)}{data_uri(p)}{m.group(1)}" if p.is_file() else m.group(0)

    js = re.sub(r"""(['"])(assets/img/[^'"]+)\1""", img_ref, js)
    return "<script>\n" + js + "\n</script>"


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("-o", "--output", default="dist/noMissedCallEndar.html")
    args = ap.parse_args()
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: inline_css(m.group(1)), html)
    html = re.sub(r'<script src="([^"]+)"></script>', lambda m: inline_js(m.group(1)), html)

    def img_attr(m):
        p = ROOT / m.group(2)
        return f'{m.group(1)}="{data_uri(p)}"' if p.is_file() else m.group(0)

    html = re.sub(r'(src|href)="(assets/img/[^"]+)"', lambda m: img_attr(m), html)
    out = ROOT / args.output
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html, encoding="utf-8")
    print(f"Written {out} ({out.stat().st_size // 1024} KB)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
