#!/usr/bin/env python3
"""Build the normalised, machine-readable copy of the data in data/open/.

The master CSV (data/convocatorias.csv) is "wide": one row per call and two
date columns per year, dates as DD/MM/YYYY and special words inside date
cells. That layout is easy to edit in a spreadsheet but awkward to reuse.
This script derives a "tidy" version from it, without changing the master:

  data/open/calls.csv                 one row per call (UTF-8, comma, RFC 4180)
  data/open/application_windows.csv   one row per call, year and window, ISO 8601 dates
  data/open/categories.csv            categories and families with translations
  data/open/calls.json                the same content as nested JSON
  data/open/date_status.csv           controlled vocabulary of date types

It also (re)writes data/datapackage.json, a Frictionless Data Package
(https://specs.frictionlessdata.io/) that describes every column of the master
files and of data/open/, so the schema follows new year columns. See also
docs/data-model.md.

Usage:  python3 tools/build_open_data.py
"""
from __future__ import annotations

import csv
import json
import re
import sys

from catalogo_data import (DATA, CALLS_CSV, TRANSLATIONS_CSV, DATE_STATUS, SPECIAL_VALUES,
                           declared_status, parse_date, read_config, read_csv, split_multi,
                           strip_accents, years_in)

OUT = DATA / "open"


def norm(s: str) -> str:
    return strip_accents(s or "").lower().strip()


def write_csv(path, fieldnames, rows):
    with open(path, "w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=fieldnames, lineterminator="\n")
        w.writeheader()
        w.writerows(rows)


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    fields, calls = read_csv(CALLS_CSV)
    _, trans = read_csv(TRANSLATIONS_CSV)
    tr = {t["ID"]: t for t in trans}
    cfg = read_config()
    fam = {f["id"]: f for f in cfg["families"]}
    cats = {norm(c["nombre"]): c for c in cfg["categories"]}
    years = years_in(fields)

    # --- categories.csv ---------------------------------------------------------
    cat_rows = []
    for c in cfg["categories"]:
        f = fam.get(c.get("familia"), {})
        cat_rows.append({
            "category_es": c["nombre"], "category_ca": c["ca"][0], "category_en": c["en"][0],
            "short_es": c["corto"], "short_ca": c["ca"][1], "short_en": c["en"][1],
            "family_id": c["familia"], "family_es": f.get("nombre", ""), "family_ca": f.get("ca", ""),
            "family_en": f.get("en", ""), "colour": c["color"],
        })
    write_csv(OUT / "categories.csv", list(cat_rows[0].keys()), cat_rows)

    # --- date_status.csv ----------------------------------------------------------
    write_csv(OUT / "date_status.csv", ["code", "description"],
              [{"code": k, "description": v} for k, v in DATE_STATUS.items()])

    # --- calls.csv + application_windows.csv ------------------------------------
    call_rows, win_rows, nested = [], [], []
    for r in calls:
        cid = r["ID"].strip()
        t = tr.get(cid, {})
        cat = cats.get(norm(r["Category"]), {})
        profiles = [p.strip() for p in r.get("Profile", "").split("|") if p.strip()]
        call = {
            "call_id": cid,
            "short_name": r["Short name"].strip(),
            "call_name": r["Call"].strip(),
            "objective_es": r["Objective"].strip(),
            "objective_ca": t.get("Objective_ca", "").strip(),
            "objective_en": t.get("Objective_en", "").strip(),
            "category_es": r["Category"].strip(),
            "category_en": cat.get("en", [""])[0],
            "family_id": cat.get("familia", ""),
            "funding_body": r["Funding Body"].strip(),
            "profiles": "|".join(profiles),
            "link": r.get("Link", "").strip(),
            "notes_es": r.get("Notes", "").strip(),
            "notes_ca": t.get("Notes_ca", "").strip(),
            "notes_en": t.get("Notes_en", "").strip(),
        }
        call_rows.append(call)
        windows = []
        for y in years:
            so, sc = r.get(f"{y} Application window open", ""), r.get(f"{y} Application window closed", "")
            status_txt = r.get(f"{y} Status", "")
            year_notes = {
                "notes_es": r.get(f"{y} Notes", "").strip(),
                "notes_ca": t.get(f"{y} Notes_ca", "").strip(),
                "notes_en": t.get(f"{y} Notes_en", "").strip(),
            }
            source = r.get(f"{y} Source URL", "").strip()
            po, pc, ps = split_multi(so), split_multi(sc), split_multi(status_txt)
            if len(po) != len(pc):
                print(f"WARNING {cid} {y}: different number of opening and closing dates; skipped", file=sys.stderr)
                continue
            for i, (o, c) in enumerate(zip(po, pc), start=1):
                st_txt = ps[i - 1] if len(ps) > 1 else ps[0]
                special = SPECIAL_VALUES.get(o.upper()) or SPECIAL_VALUES.get(c.upper())
                do, dc = parse_date(o), parse_date(c)
                decl = declared_status(st_txt)
                if special and not (do or dc):
                    # the Status column, when present, is more precise than the cell word
                    status = decl if decl in ("discontinued", "not_active", "multiple_calls") else special
                elif not (o or c):
                    status = "no_data"
                else:
                    status = decl if decl in DATE_STATUS else "confirmed"
                if status == "no_data" and not any(year_notes.values()):
                    continue  # nothing to say about that year
                w = {
                    "call_id": cid, "year": y, "window": i,
                    "opens": do.isoformat() if do else "",
                    "closes": dc.isoformat() if dc else "",
                    "date_status": status,
                    "status_source_text": st_txt.strip(),
                    **year_notes,
                    "source_url": source if source.lower().startswith("http") else "",
                }
                win_rows.append(w)
                windows.append({k: v for k, v in w.items() if k != "call_id"})
        nested.append({**call, "profiles": profiles, "application_windows": windows})

    write_csv(OUT / "calls.csv", list(call_rows[0].keys()), call_rows)
    write_csv(OUT / "application_windows.csv", list(win_rows[0].keys()), win_rows)
    with open(OUT / "calls.json", "w", encoding="utf-8") as f:
        json.dump({
            "description": "Funding calls and application windows. Derived from data/convocatorias.csv by tools/build_open_data.py.",
            "license": "CC-BY-4.0",
            "source": "https://doi.org/10.5281/zenodo.24747642",
            "calls": nested,
        }, f, ensure_ascii=False, indent=1)
        f.write("\n")
    write_datapackage(fields)
    print(f"{len(call_rows)} calls, {len(win_rows)} application windows, {len(cat_rows)} categories -> {OUT}")
    return 0


DATE_PATTERN = r"^(\d{1,2}/\d{1,2}/\d{4}|NO DATA|NOT ACTIVE|COMPLEX|DISCONTINUED)( \| (\d{1,2}/\d{1,2}/\d{4}|NO DATA|NOT ACTIVE|COMPLEX|DISCONTINUED))*$"


def f(name, type_="string", desc="", **extra):
    d = {"name": name, "type": type_, "description": desc}
    d.update(extra)
    return d


def master_fields(fields):
    known = {
        "ID": f("ID", desc="Stable identifier of the call (lowercase, hyphens). Key shared by all files.",
                constraints={"required": True, "unique": True}),
        "Short name": f("Short name", desc="Short name or acronym shown in the interface."),
        "Call": f("Call", desc="Full name of the call or programme."),
        "Objective": f("Objective", desc="Purpose of the call, in Spanish (translations in traducciones_convocatorias.csv)."),
        "Category": f("Category", desc="Object of the funding (level 1). Must match a category in src/configuracion.js; see open/categories.csv."),
        "Funding Body": f("Funding Body", desc="Funding body or programme owner (level 2)."),
        "Link": f("Link", desc="Web page of the call or programme.", format="uri"),
        "Notes": f("Notes", desc="General notes on the call, in Spanish."),
        "Profile": f("Profile", desc="Career stages the call is aimed at (level 3): Predoc, Postdoc or both separated by '|'. Empty = all."),
    }
    out = []
    for k in fields:
        m = re.match(r"^(\d{4}) (.+)$", k)
        if k in known:
            out.append(known[k])
        elif m and m.group(2).startswith("Application window"):
            edge = "opens" if m.group(2).endswith("open") else "closes"
            out.append(f(k, desc=f"Date the {m.group(1)} application window {edge} (DD/MM/YYYY), or NO DATA, NOT ACTIVE, COMPLEX, DISCONTINUED. Several windows separated by ' | '.",
                         constraints={"pattern": DATE_PATTERN}))
        elif m and m.group(2) == "Status":
            out.append(f(k, desc=f"Type of the {m.group(1)} dates: 'Confirmed by the funding body', 'Estimate by the funding body', 'Estimate based on previous year', 'Not active', 'Discontinued (confirmed by the funding body)', 'N/A (multiple calls)'. Empty = confirmed."))
        elif m and m.group(2) == "Notes":
            out.append(f(k, desc=f"Notes on the {m.group(1)} edition, in Spanish."))
        elif m and m.group(2).startswith("Source"):
            out.append(f(k, desc=f"Source used for the {m.group(1)} dates.", format="uri"))
        else:
            out.append(f(k))
    return out


def write_datapackage(fields):
    _, trans = read_csv(TRANSLATIONS_CSV)
    with open(TRANSLATIONS_CSV, encoding="utf-8-sig") as fh:
        tfields = fh.readline().strip().split(";")
    lang = {"ca": "Catalan", "en": "English"}
    tr_fields = [f("ID", desc="Call identifier (foreign key to convocatorias.csv).")]
    for k in tfields[1:]:
        base, _, code = k.rpartition("_")
        tr_fields.append(f(k, desc=f"{base} in {lang.get(code, code)}."))
    csv_dialect = {"delimiter": ";", "header": True}
    open_dialect = {"delimiter": ",", "header": True}
    windows_vocab = list(DATE_STATUS)
    pkg = {
        "profile": "data-package",
        "name": "nomissedcallendar-data",
        "title": "Research funding calls: catalogue and application windows",
        "description": "Data used by the noMissedCallEndar web app. The master files (convocatorias.csv, traducciones_convocatorias.csv) follow the layout of the Zenodo dataset; the files in open/ are a normalised copy generated by tools/build_open_data.py.",
        "version": "2.6.0",
        "licenses": [{"name": "CC-BY-4.0", "path": "https://creativecommons.org/licenses/by/4.0/", "title": "Creative Commons Attribution 4.0"}],
        "sources": [{"title": "Zenodo dataset", "path": "https://doi.org/10.5281/zenodo.24747642"}],
        "contributors": [{"title": "Gonzalo Espino Gómez", "path": "https://orcid.org/0009-0003-2393-1764", "role": "author", "organization": "IMB-CNM (CSIC)"}],
        "resources": [
            {"name": "convocatorias", "path": "convocatorias.csv", "format": "csv", "mediatype": "text/csv", "encoding": "utf-8-sig",
             "description": "Master file, wide layout: one row per call, two date columns per year.",
             "dialect": csv_dialect, "schema": {"fields": master_fields(fields), "primaryKey": ["ID"]}},
            {"name": "traducciones_convocatorias", "path": "traducciones_convocatorias.csv", "format": "csv", "mediatype": "text/csv", "encoding": "utf-8-sig",
             "description": "Catalan and English translations of the free-text columns of convocatorias.csv.",
             "dialect": csv_dialect, "schema": {"fields": tr_fields, "primaryKey": ["ID"],
                "foreignKeys": [{"fields": ["ID"], "reference": {"resource": "convocatorias", "fields": ["ID"]}}]}},
            {"name": "calls", "path": "open/calls.csv", "format": "csv", "mediatype": "text/csv", "encoding": "utf-8",
             "description": "Normalised: one row per call, with translations.", "dialect": open_dialect,
             "schema": {"primaryKey": ["call_id"], "fields": [
                f("call_id", desc="Stable identifier of the call.", constraints={"required": True, "unique": True}),
                f("short_name", desc="Short name or acronym."), f("call_name", desc="Full name of the call."),
                f("objective_es", desc="Purpose (Spanish)."), f("objective_ca", desc="Purpose (Catalan)."), f("objective_en", desc="Purpose (English)."),
                f("category_es", desc="Category (Spanish, key of categories.csv)."), f("category_en", desc="Category (English)."),
                f("family_id", desc="Family of categories (see categories.csv)."), f("funding_body", desc="Funding body."),
                f("profiles", desc="Predoc, Postdoc or both separated by '|'. Empty = all."),
                f("link", desc="Web page of the call.", format="uri"),
                f("notes_es", desc="Notes (Spanish)."), f("notes_ca", desc="Notes (Catalan)."), f("notes_en", desc="Notes (English).")]}},
            {"name": "application_windows", "path": "open/application_windows.csv", "format": "csv", "mediatype": "text/csv", "encoding": "utf-8",
             "description": "Normalised: one row per call, year and application window. Years with no information and no notes are omitted.",
             "dialect": open_dialect,
             "schema": {"primaryKey": ["call_id", "year", "window"],
                "foreignKeys": [{"fields": ["call_id"], "reference": {"resource": "calls", "fields": ["call_id"]}}],
                "fields": [
                f("call_id", desc="Call identifier."), f("year", "integer", "Edition year (as in the master file columns)."),
                f("window", "integer", "Order of the window within the year (1 unless the call has several cut-offs)."),
                f("opens", "date", "Opening date (ISO 8601). Empty if unknown or not applicable."),
                f("closes", "date", "Closing date (ISO 8601). Empty if unknown or not applicable."),
                f("date_status", desc="Type of date; see date_status.csv.", constraints={"enum": windows_vocab}),
                f("status_source_text", desc="Original text of the 'AAAA Status' column."),
                f("notes_es", desc="Notes on this edition (Spanish)."), f("notes_ca", desc="Notes on this edition (Catalan)."), f("notes_en", desc="Notes on this edition (English)."),
                f("source_url", desc="Source used for these dates.", format="uri")]}},
            {"name": "categories", "path": "open/categories.csv", "format": "csv", "mediatype": "text/csv", "encoding": "utf-8",
             "description": "Categories (object of the funding) and their families, with translations and display colour. Generated from src/configuracion.js.",
             "dialect": open_dialect, "schema": {"primaryKey": ["category_es"], "fields": [
                f(k) for k in ["category_es", "category_ca", "category_en", "short_es", "short_ca", "short_en", "family_id", "family_es", "family_ca", "family_en", "colour"]]}},
            {"name": "date_status", "path": "open/date_status.csv", "format": "csv", "mediatype": "text/csv", "encoding": "utf-8",
             "description": "Controlled vocabulary for application_windows.date_status.", "dialect": open_dialect,
             "schema": {"primaryKey": ["code"], "fields": [f("code"), f("description")]}},
            {"name": "calls_json", "path": "open/calls.json", "format": "json", "mediatype": "application/json",
             "description": "Same content as calls.csv + application_windows.csv, nested by call."},
        ],
    }
    with open(DATA / "datapackage.json", "w", encoding="utf-8") as fh:
        json.dump(pkg, fh, ensure_ascii=False, indent=2)
        fh.write("\n")


if __name__ == "__main__":
    sys.exit(main())
