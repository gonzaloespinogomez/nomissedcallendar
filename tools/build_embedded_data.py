#!/usr/bin/env python3
"""Regenerate data/datos-embebidos.js from the master CSV files.

Browsers do not let a page opened with a double click (file://) read files
next to it, so the web app also ships a copy of the CSV text inside a
JavaScript file. When the catalogue is served over HTTP (GitHub Pages,
Cloudflare Pages, any web server) the CSV files are read directly and this
file is only a fallback. Run this script after every change to data/*.csv.

The date stored in the file is shown in the app as "data updated on". By
default it is the last modification time of the CSV files; pass --stamp
"DD/MM/YYYY HH:MM" to set it explicitly.

Usage:  python3 tools/build_embedded_data.py [--stamp "DD/MM/YYYY HH:MM"]
"""
from __future__ import annotations

import argparse
import json
import sys
from datetime import datetime

from catalogo_data import CALLS_CSV, DATA, TRANSLATIONS_CSV

OUT = DATA / "datos-embebidos.js"


def read_text(path):
    # Same text the browser gets: no BOM, '\n' line endings
    return path.read_text(encoding="utf-8-sig").replace("\r\n", "\n")


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--stamp", help='update date shown in the app, "DD/MM/YYYY HH:MM"')
    args = ap.parse_args()
    mtime = max(CALLS_CSV.stat().st_mtime, TRANSLATIONS_CSV.stat().st_mtime)
    stamp = args.stamp or datetime.fromtimestamp(mtime).strftime("%d/%m/%Y %H:%M")
    payload = {
        "generado": stamp,
        "archivos": {
            "convocatorias": read_text(CALLS_CSV),
            "traducciones": read_text(TRANSLATIONS_CSV),
        },
    }
    header = (
        f"/* Archivo generado automáticamente el {stamp} — no editar a mano.\n"
        "   Generated file: do not edit by hand. To change the data, edit the CSV\n"
        "   files in data/ and run: python3 tools/build_embedded_data.py */\n"
    )
    OUT.write_text(header + "window.DATOS_EMBEBIDOS = " + json.dumps(payload, ensure_ascii=False, indent=1) + ";\n",
                   encoding="utf-8")
    print(f"Written {OUT} ({stamp})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
