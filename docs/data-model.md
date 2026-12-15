# Data model

The machine-readable description of every file and column is
[`data/datapackage.json`](../data/datapackage.json)
([Frictionless Data Package](https://specs.frictionlessdata.io/data-package/)).
It can be checked with `frictionless validate data/datapackage.json`.
This page explains the same model for people.

## Master files (edited by hand)

Both are UTF-8 CSV files (with BOM, so that Excel opens them correctly),
separated by `;`. Their layout is the one of the Zenodo dataset
([doi:10.5281/zenodo.24747642](https://doi.org/10.5281/zenodo.24747642)), so
the same file can be published there and used here.

### `data/convocatorias.csv` — one row per call

| Column | Required | Content |
|---|---|---|
| `ID` | yes | Stable identifier, lowercase with hyphens (`erc-starting-grant`). Used as key by all files and in shared links. Never change it once published. |
| `Short name` | yes | Short name shown in the interface. |
| `Call` | yes | Full name of the call. |
| `Objective` | yes | Purpose of the call (Spanish). |
| `Category` | yes | Object of the funding (level 1). Must match the `nombre` of a category in `src/configuracion.js` (accents and case are ignored). |
| `Funding Body` | yes | Funding body (level 2). |
| `YYYY Application window open` / `closed` | — | One pair per year. `DD/MM/YYYY`, or one of the special values below. Several windows in a year: separate them with ` \| ` in both columns, in the same order. |
| `YYYY Status` | optional | Kind of date for that year (see table below). Empty = published/confirmed. |
| `YYYY Notes` | optional | Notes on that edition (Spanish). |
| `YYYY Source URL` | optional | Link to the source of those dates. |
| `Link` | optional | Web page of the call. |
| `Notes` | optional | General notes (Spanish). |
| `Profile` | optional | Level 3: `Predoc`, `Postdoc` or `Predoc\|Postdoc`. Empty = for everyone. |
| `Next window open` / `closed` / `status` | optional | Next window declared by hand when it does not fit a year column (supported by the app, not used in the current data). |

New years are added as new column pairs; the app and the tools detect them
from the header.

**Special values in date cells**

| Value | Meaning |
|---|---|
| `NO DATA` | No information was collected for that year. |
| `NOT ACTIVE` | There was no call that year. |
| `COMPLEX` | Several calls or cut-off dates that cannot be summarised; see notes. |
| `DISCONTINUED` | The programme was discontinued or merged into another. |

**Values of `YYYY Status`** (matched by keywords, also in Spanish)

| Text | Code in `data/open/` |
|---|---|
| `Confirmed by the funding body` (or empty) | `confirmed` |
| `Estimate by the funding body` | `funder_estimate` |
| `Estimate based on previous year` | `previous_year_estimate` |
| `Not active` | `not_active` |
| `Discontinued (confirmed by the funding body)` | `discontinued` |
| `N/A (multiple calls)` | `multiple_calls` |

### `data/traducciones_convocatorias.csv` — translations

`ID` plus, for each free-text column of the master file, a `_ca` (Catalan)
and `_en` (English) column: `Objective_ca`, `Objective_en`, `Notes_ca`,
`Notes_en`, `2027 Notes_ca`, `2027 Notes_en`, etc. Empty cells fall back to
Spanish.

### Categories (`src/configuracion.js`)

Three levels of classification: **category** (object of the funding, 17),
grouped into **families** (7, which set the colour), **funding body**, and
**profile**. The category list, with translations and colours, is exported to
`data/open/categories.csv`.

## Normalised files (`data/open/`, generated)

Created by `tools/build_open_data.py`. Do not edit them by hand. UTF-8 without
BOM, comma-separated, RFC 4180 quoting, dates in ISO 8601 (`YYYY-MM-DD`).

| File | Grain | Main columns |
|---|---|---|
| `calls.csv` | one row per call | `call_id`, names, objective and notes in es/ca/en, `category_es`, `category_en`, `family_id`, `funding_body`, `profiles` |
| `application_windows.csv` | one row per call × year × window | `call_id`, `year`, `window`, `opens`, `closes`, `date_status`, notes in es/ca/en, `source_url` |
| `categories.csv` | one row per category | names and short names in es/ca/en, family, colour |
| `date_status.csv` | vocabulary | `code`, `description` |
| `calls.json` | nested | each call with its `application_windows` array |

Years with `NO DATA` and no notes are left out of `application_windows.csv`.
The `year` is the edition year used in the master file, which can differ from
the calendar year of the dates (a "2026" call may open in November 2025).

## Relation with the Zenodo dataset

| Item | Where |
|---|---|
| Published, citable dataset (versioned) | Zenodo, [doi:10.5281/zenodo.24747642](https://doi.org/10.5281/zenodo.24747642); previous series 2019–2025: [doi:10.5281/zenodo.21295261](https://doi.org/10.5281/zenodo.21295261) |
| Working copy used by the app | `data/convocatorias.csv` (same layout) |
| Translations, category metadata, normalised copy | only in this repository |

When the data change substantially, publish a new version of the Zenodo
record with the updated `convocatorias.csv` and update the DOI in
`CITATION.cff`, the README files and `src/i18n/*.js`.
