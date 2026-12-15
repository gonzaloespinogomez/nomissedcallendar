#!/usr/bin/env python3
"""Check the master data files before publishing them.

Checks: unique and well-formed IDs; required columns; valid dates
(DD/MM/YYYY) or allowed special words; opening date not after closing date;
same number of opening and closing dates when a cell holds several windows;
known categories (src/configuracion.js); known values in 'AAAA Status';
profiles in {Predoc, Postdoc}; translations file with the same IDs.

The web app runs similar checks when it loads and lists them in the
"About the data" tab; this script lets you run them from the command line
(or in continuous integration) without a browser.

Usage:  python3 tools/validate_data.py      (exit code 1 if there are errors)
"""
from __future__ import annotations

import re
import sys

from catalogo_data import (CALLS_CSV, SPECIAL_VALUES, TRANSLATIONS_CSV, declared_status, parse_date,
                           read_config, read_csv, split_multi, strip_accents, years_in)

REQUIRED = ["ID", "Short name", "Call", "Objective", "Category", "Funding Body"]
PROFILES = {"Predoc", "Postdoc"}


def main() -> int:
    errors, warnings = [], []
    fields, rows = read_csv(CALLS_CSV)
    tfields, trows = read_csv(TRANSLATIONS_CSV)
    cats = {strip_accents(c["nombre"]).lower() for c in read_config()["categories"]}
    years = years_in(fields)

    for col in REQUIRED:
        if col not in fields:
            errors.append(f"convocatorias.csv: missing column '{col}'")
    ids = [r["ID"].strip() for r in rows]
    for i in sorted({x for x in ids if ids.count(x) > 1}):
        errors.append(f"duplicate ID '{i}'")
    for r in rows:
        cid = r["ID"].strip()
        if not re.fullmatch(r"[a-z0-9][a-z0-9-]*", cid):
            warnings.append(f"{cid}: ID should be lowercase letters, digits and hyphens")
        for col in REQUIRED:
            if col in r and not (r[col] or "").strip():
                errors.append(f"{cid}: empty '{col}'")
        if strip_accents(r["Category"]).lower().strip() not in cats:
            errors.append(f"{cid}: category '{r['Category']}' is not defined in src/configuracion.js")
        for p in filter(None, (x.strip() for x in r.get("Profile", "").split("|"))):
            if p not in PROFILES:
                errors.append(f"{cid}: unknown profile '{p}'")
        for y in years:
            o, c = r.get(f"{y} Application window open", ""), r.get(f"{y} Application window closed", "")
            po, pc = split_multi(o), split_multi(c)
            if len(po) != len(pc):
                errors.append(f"{cid} {y}: {len(po)} opening vs {len(pc)} closing dates")
                continue
            for a, b in zip(po, pc):
                for v in (a, b):
                    if v and v.upper() not in SPECIAL_VALUES and not parse_date(v):
                        errors.append(f"{cid} {y}: invalid value '{v}' (use DD/MM/YYYY or {', '.join(SPECIAL_VALUES)})")
                    elif v and parse_date(v) and not re.fullmatch(r"\d\d/\d\d/\d{4}", v):
                        warnings.append(f"{cid} {y}: date '{v}' should be written with two digits (DD/MM/YYYY)")
                    elif v and v.upper() in SPECIAL_VALUES and v != v.upper():
                        warnings.append(f"{cid} {y}: special value '{v}' should be upper case")
                if not a and not b:
                    warnings.append(f"{cid} {y}: empty cells (use NO DATA)")
                da, db = parse_date(a), parse_date(b)
                if da and db and da > db:
                    errors.append(f"{cid} {y}: opens {a} after it closes {b}")
            st = r.get(f"{y} Status", "")
            for s in split_multi(st):
                if s and declared_status(s) == "unknown":
                    errors.append(f"{cid} {y}: unknown Status '{s}'")
                elif s and s.strip().lower() == "not active" and s.strip() != "Not active":
                    warnings.append(f"{cid} {y}: Status '{s}' should be written 'Not active'")

    tids = {r["ID"].strip() for r in trows}
    for i in sorted(set(ids) - tids):
        warnings.append(f"{i}: no row in traducciones_convocatorias.csv (texts will be shown in Spanish)")
    for i in sorted(tids - set(ids)):
        warnings.append(f"traducciones_convocatorias.csv: ID '{i}' does not exist in convocatorias.csv")

    for w in warnings:
        print("WARNING", w)
    for e in errors:
        print("ERROR  ", e)
    print(f"{len(rows)} calls, years {years[0]}-{years[-1]}: {len(errors)} errors, {len(warnings)} warnings")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
