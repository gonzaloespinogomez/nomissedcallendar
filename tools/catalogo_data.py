#                               __  __ _               _
#  .--o-------o--.    _  _ _ _ |  \/  (_)______ ___ __| |
#  |=============|   | || | ' \| |\/| | (_-<_-</ -_) _` |
#  | . . . . . . |    \_,_|_||_|_|  |_|_/__/__/\___\__,_|
#  | . . . . . . |     ___      _ _ ___         _
#  | . . .(*). . |    / __|__ _| | | __|_ _  __| |__ _ _ _
#  | . . . . . . |   | (__/ _` | | | _|| ' \/ _` / _` | '_|
#  '-------------'    \___\__,_|_|_|___|_||_\__,_\__,_|_|
#    a user-centred calendar of fragmented public research funding
"""Shared helpers to read the catalogue's master data files.

Only the Python standard library is used, so the tools run with any
Python >= 3.8 and no installation step.

Master files (edited by hand, same layout as the Zenodo dataset):
  data/convocatorias.csv                 one row per call, one column pair per year
  data/traducciones_convocatorias.csv    Catalan and English texts per call ID
Category metadata (families, colours, translations) lives in
src/configuracion.js, which the web app also reads.
"""
from __future__ import annotations

import csv
import re
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
CALLS_CSV = DATA / "convocatorias.csv"
TRANSLATIONS_CSV = DATA / "traducciones_convocatorias.csv"
CONFIG_JS = ROOT / "src" / "configuracion.js"

DELIMITER = ";"

# Special values allowed in the date cells of the master CSV
SPECIAL_VALUES = {
    "NO DATA": "no_data",
    "NOT ACTIVE": "not_active",
    "COMPLEX": "multiple_calls",
    "DISCONTINUED": "discontinued",
    "DESCONTINUADA": "discontinued",
}

# Controlled vocabulary for the type of date of a window
# (same rules as estadoDeclarado() in src/modelo-datos.js)
DATE_STATUS = {
    "confirmed": "Published or confirmed by the funding body",
    "funder_estimate": "Forecast announced by the funding body",
    "previous_year_estimate": "Estimated as the same dates as the previous edition (+1 year)",
    "not_active": "No call that year",
    "discontinued": "Programme discontinued or merged into another",
    "multiple_calls": "Several calls or cut-off dates; see notes",
    "no_data": "No information collected",
}


def declared_status(text: str) -> str | None:
    """Map the free text of an 'AAAA Status' column to the vocabulary above."""
    t = strip_accents(text or "").lower().strip()
    if not t:
        return None
    if re.search(r"discontinu|descontinu|suprimid", t):
        return "discontinued"
    if re.search(r"not active|no activ|inactiv", t):
        return "not_active"
    if re.search(r"multiple|complex|varias|multiples", t):
        return "multiple_calls"
    if re.search(r"s?timat", t) and re.search(r"previous|anterior", t):
        return "previous_year_estimate"
    if re.search(r"s?timat", t):
        return "funder_estimate"
    if re.search(r"confirm|not verified|no verificad", t):
        return "confirmed"
    return "unknown"


def strip_accents(s: str) -> str:
    import unicodedata
    return "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn")


def parse_date(text: str) -> date | None:
    """DD/MM/YYYY (day or month may have one digit) -> date, else None."""
    m = re.fullmatch(r"\s*(\d{1,2})/(\d{1,2})/(\d{4})\s*", text or "")
    if not m:
        return None
    d, mth, y = (int(x) for x in m.groups())
    try:
        return date(y, mth, d)
    except ValueError:
        return None


def read_csv(path: Path) -> tuple[list[str], list[dict]]:
    with open(path, encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f, delimiter=DELIMITER)
        rows = list(reader)
        return list(reader.fieldnames or []), rows


def years_in(fieldnames: list[str]) -> list[int]:
    ys = set()
    for k in fieldnames:
        m = re.match(r"^(\d{4}) Application window (open|closed)$", k)
        if m:
            ys.add(int(m.group(1)))
    return sorted(ys)


def split_multi(text: str) -> list[str]:
    """A cell may hold several windows separated by '|'."""
    return [p.strip() for p in str(text or "").split("|")]


# --- src/configuracion.js ---------------------------------------------------
_STR = r"'(?:[^'\\]|\\.)*'|\"(?:[^\"\\]|\\.)*\""


def _unquote(tok: str) -> str:
    return tok[1:-1].replace("\\'", "'").replace('\\"', '"')


def _block(src: str, key: str) -> str:
    start = src.index(key + ":")
    i = src.index("[", start)
    depth = 0
    for j in range(i, len(src)):
        if src[j] == "[":
            depth += 1
        elif src[j] == "]":
            depth -= 1
            if depth == 0:
                return src[i + 1 : j]
    raise ValueError(key)


def _objects(block: str) -> list[dict]:
    """Parse the simple object literals used in configuracion.js."""
    out = []
    for obj in re.findall(r"\{(.*?)\}\s*(?:,|$)", block, flags=re.S):
        item = {}
        for key, val in re.findall(r"(\w+)\s*:\s*(" + _STR + r"|\[[^\]]*\]|null)", obj):
            if val.startswith("["):
                item[key] = [_unquote(t) for t in re.findall(_STR, val)]
            elif val == "null":
                item[key] = None
            else:
                item[key] = _unquote(val)
        out.append(item)
    return out


def read_config() -> dict:
    src = CONFIG_JS.read_text(encoding="utf-8")
    src = re.sub(r"//[^\n]*", "", src)  # drop line comments
    return {
        "families": _objects(_block(src, "familias")),
        "categories": _objects(_block(src, "categorias")),
    }
