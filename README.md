# unMissedCallEndar

```text
                              __  __ _               _
 .--o-------o--.    _  _ _ _ |  \/  (_)______ ___ __| |
 |=============|   | || | ' \| |\/| | (_-<_-</ -_) _` |
 | . . . . . . |    \_,_|_||_|_|  |_|_/__/__/\___\__,_|
 | . . . . . . |     ___      _ _ ___         _
 | . . .(*). . |    / __|__ _| | | __|_ _  __| |__ _ _ _
 | . . . . . . |   | (__/ _` | | | _|| ' \/ _` / _` | '_|
 '-------------'    \___\__,_|_|_|___|_||_\__,_\__,_|_|
   a user-centred calendar of fragmented public research funding
```

**A user-centred calendar of fragmented public research funding in Spain.** Open web catalogue and deadline calendar of research funding calls (interface name in Spanish: *Catálogo de financiación*).

[![Code licence: MIT](https://img.shields.io/badge/code%20licence-MIT-blue.svg)](LICENSE)
[![Data licence: CC BY 4.0](https://img.shields.io/badge/data%20licence-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Dataset DOI](https://img.shields.io/badge/dataset%20DOI-10.5281%2Fzenodo.24747642-1682D4.svg)](https://doi.org/10.5281/zenodo.24747642)
<!-- TODO: add the software DOI badge once the first GitHub release is archived on Zenodo:
[![Software DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.XXXXXXX.svg)](https://doi.org/10.5281/zenodo.XXXXXXX) -->

*[Leer en castellano](README.es.md)*

A static, server-free web application that helps researchers and research
managers see **which funding calls exist, when they open and close, and how
reliable each date is**. It is **not tied to any institution**: the name,
logo and website of the research centre, university or company that runs it
are set in one configuration file (`src/configuracion.js`), and until then the
interface shows placeholders that mark where they go.

**Live demo:** <https://gonzaloespinogomez.github.io/unmissedcallendar/> (GitHub Pages)

![Deadline calendar for 2027: confirmed windows (solid), windows forecast by the funder (hatched) and windows estimated from the previous year (dashed)](docs/img/screenshot-calendar.png)

- **Code licence:** [MIT](LICENSE) · **Data licence:** [CC BY 4.0](LICENSES.md)
- **Dataset:** Espino Gómez, G. (2026), Zenodo, [doi:10.5281/zenodo.24747642](https://doi.org/10.5281/zenodo.24747642)
- **How to cite:** see [CITATION.cff](CITATION.cff) (GitHub shows a "Cite this repository" button)
- **Version:** 2.6.0 · [Changelog](CHANGELOG.md)

## Why unMissedCallEndar?

Research funding opportunities are scattered across many bodies and levels
(European, national and regional), each with its own portal, format and
calendar. Researchers and research-support offices have to monitor all of
them, and calls relevant to one centre are easy to miss.

Most portals publish a call only once it is open, with a few weeks to apply.
Yet good proposals take months to prepare: planning needs to know *when* a call
will open, not just that it exists. This information is rarely published in a
structured, reusable form.

unMissedCallEndar brings the calls relevant to a centre into a single calendar
and distinguishes three kinds of dates: **confirmed** (officially published),
**forecast** (announced in advance by the funder) and **estimated** (inferred
from previous years). This lets teams plan ahead instead of reacting.

*A detailed analysis of the funding information landscape is presented in the
accompanying article (forthcoming in Open Research Europe).*

## What it does

| Tab | Purpose |
|---|---|
| **Catalogue** | All calls grouped by object of the funding (category) or by funding body, with search and filters by profile, purpose, funder and status. |
| **Deadline calendar** | Annual timeline of application windows, with up to five previous years for comparison. Three types of date are drawn differently: *published/confirmed*, *forecast by the funder* and *estimated from the previous year*. |
| **Upcoming deadlines** | Calls closing in the next weeks or months. |
| **Alerts** | Download `.ics` reminders (e.g. 90, 60, 30… days before closing) for any calendar app. |
| **About the data** | Sources, update date, estimation rules and the data-quality checks run at load time. |

Interface in Spanish, Catalan and English. The state of the filters is kept in
the URL, so a search can be shared as a link. Colours were chosen to be
distinguishable with colour-vision deficiencies and are never the only cue.

## Quick start

No build step and no dependencies.

```bash
# Option 1: double-click index.html (any operating system; uses data/datos-embebidos.js)

# Option 2: serve it (reads the CSV files directly)
python3 -m http.server 8000   # then visit http://localhost:8000
```

To publish it, upload the repository as is to any static host
(GitHub Pages, Cloudflare Pages, an institutional web server…).
A single self-contained HTML file, which can be e-mailed or used offline, is
attached to every [GitHub release](../../releases) (it is not kept in the
repository). To build it yourself: `python3 tools/build_single_file.py`
(output in `dist/`, ignored by git).

## Repository layout

```
├── index.html               entry point of the web app
├── src/                     JavaScript (no framework, no build)
│   ├── configuracion.js     ← the only file to edit to adapt the catalogue
│   ├── modelo-datos.js      CSV → data model, estimation rules, quality checks
│   ├── aplicacion.js        start-up, data loading, shared filters, navigation
│   ├── vista-*.js           one file per tab
│   ├── componentes.js, utilidades.js, alertas-ics.js, i18n.js
│   └── i18n/                interface texts: es.js (reference), ca.js, en.js
├── assets/                  css/, fonts/ (Montserrat, OFL), img/
├── data/
│   ├── convocatorias.csv            master data (same layout as the Zenodo dataset)
│   ├── traducciones_convocatorias.csv  Catalan and English texts
│   ├── datos-embebidos.js           generated copy for file:// use
│   ├── datapackage.json             Frictionless Data Package: schema of every file
│   └── open/                        normalised copy: CSV (ISO 8601 dates) and JSON
├── tools/                   Python scripts (standard library only)
├── docs/                    architecture, data model, updating and adapting guides
├── CITATION.cff, codemeta.json, LICENSE, LICENSES.md
└── .github/workflows/       data validation on every push; single-file build on each release
```

Source code identifiers and comments are in Spanish; the documentation in
`docs/` is in English.

## Data

**What is included.** 118 calls from 18 funders at European, Spanish national
and Catalan regional level (e.g. ERC, MSCA, EIC, AEI, CSIC, AGAUR, "la Caixa"
Foundation, FECYT), with application windows from 2019 and dates or estimates
for 2027. The selection was made for a research centre of the Spanish National
Research Council (CSIC); other institutions can keep, remove or add calls.

The master file `data/convocatorias.csv` keeps the layout of the
[Zenodo dataset](https://doi.org/10.5281/zenodo.24747642) so that the two
stay in sync: one row per call, two date columns per year
(`2026 Application window open/closed`), dates as `DD/MM/YYYY`, and the words
`NO DATA`, `NOT ACTIVE`, `COMPLEX` or `DISCONTINUED` when there is no date.
An optional `AAAA Status` column says what kind of date it is.

For reuse in other tools, `tools/build_open_data.py` derives a normalised copy
in `data/open/` (one row per application window, ISO 8601 dates, a controlled
vocabulary for the date type, translations, JSON). All files and columns are
described in [`data/datapackage.json`](data/datapackage.json) and
[`docs/data-model.md`](docs/data-model.md).

To change the data, see [Adapting unMissedCallEndar to your data](#adapting-unmissedcallendar-to-your-data).

## Requirements and support

- A current web browser (Chrome/Edge 111+, Firefox 113+, Safari 16.2+), on
  desktop or mobile. Python 3.8+ only for the data tools.
- Found a wrong date or a missing call? Open an issue with the call, the year
  and a link to the official source (see [CONTRIBUTING.md](CONTRIBUTING.md)).

## Adapting unMissedCallEndar to your data

Changing the data is the most common task, and it needs **no change to the
code**. The app reads two CSV files:

| File | What it holds |
|---|---|
| `data/convocatorias.csv` | the calls and their dates (master file) |
| `data/traducciones_convocatorias.csv` | Catalan and English texts for each call |

**What `data/datos-embebidos.js` is.** When `index.html` is opened with a
double click (`file://`), browsers do not let a page read other files on the
disk, so the app cannot open the CSV files. `datos-embebidos.js` is a copy of
both CSV files packed as JavaScript, which the browser *does* load. When the
app runs from a web server (GitHub Pages, Cloudflare Pages, any host) it reads
the CSV files directly and this copy is not used.

> **Important:** after changing a CSV, regenerate `datos-embebidos.js`.
> Otherwise the app opened with a double click keeps showing the **old** data,
> while the web version already shows the new data.

**Steps** (Python 3, no extra packages):

1. Edit `data/convocatorias.csv` in a spreadsheet, or replace it with your own
   file. Keep the **same file name** and the same columns (`ID`, `Short name`,
   `Call`, `Objective`, `Category`, `Funding Body`, then two columns per year:
   `YYYY Application window open` / `closed`). Save as *CSV UTF-8* with `;`
   as separator and dates as `DD/MM/YYYY`.
2. Check it: `python3 tools/validate_data.py` (fix every `ERROR`).
3. Regenerate the derived files:
   ```bash
   python3 tools/build_embedded_data.py   # data/datos-embebidos.js (double-click use)
   python3 tools/build_open_data.py       # data/open/ and datapackage.json (reuse)
   ```
4. Open the app and look at *About the data*: it shows the update date and any
   warning about the new file.
5. Commit and push. The web version updates by itself.

Adding a year, adding a call and adding categories are explained in
[`docs/updating-data.md`](docs/updating-data.md).

## Adapting it to another centre

Edit `src/configuracion.js` (`centro`, `centroNombre`, `unidad`,
`centroWeb`, `logo`, plus categories, colours, profiles and default alerts),
put your logo in `assets/img/` (it replaces the "your logo here" placeholder),
and replace or extend the CSV files. Details in [`docs/adapting.md`](docs/adapting.md).

## Privacy

The app makes no network requests other than reading its own files. It uses
no cookies, analytics or external fonts; it only stores the chosen language,
profile and view options in the browser's `localStorage`.

## Related publications

- **Dataset (2019–2026 and 2027 forecasts):** Espino Gómez, G. (2026).
  *Spanish National Research Council. General funding opportunities.
  Historical data of submission deadlines (2019–2026) and expected 2027
  submission deadlines.* Zenodo.
  [doi:10.5281/zenodo.24747642](https://doi.org/10.5281/zenodo.24747642)
- **Previous dataset (2019–2025):** Zenodo,
  [doi:10.5281/zenodo.21295261](https://doi.org/10.5281/zenodo.21295261)
- **Software Tool Article:** Open Research Europe (in preparation).
  <!-- TODO: add the article DOI when published -->

## Use of AI

The first Catalan and English translations of the call descriptions and notes
(`data/traducciones_convocatorias.csv`) were produced with an AI tool and are
pending human review; the interface says so in *About the data*.

## Disclaimer

Dates are indicative and some are estimates. Always check the official call
before planning an application.

## Origin

unMissedCallEndar originated at the Instituto de Microelectrónica de Barcelona
(IMB-CNM, CSIC) in response to the growing number of research projects and of
applications to funding opportunities handled by the centre. Gathering calls and
deadlines from many funders in one place has made it possible to automate tasks
and has improved planning, participation in calls and the overall efficiency of
the centre. The project is part of the structural improvements carried out under
the María de Maeztu Unit of Excellence programme (CEX2023-001397-M), funded by
MICIU/AEI/10.13039/501100011033.

The public version carries no centre branding: any centre or company can adopt
it with its own name and logo (see [Adapting it to another centre](#adapting-it-to-another-centre)).

## Credits and funding

Design, development and data: Gonzalo Espino Gómez
([ORCID 0009-0003-2393-1764](https://orcid.org/0009-0003-2393-1764)),
Instituto de Microelectrónica de Barcelona (IMB-CNM, CSIC), where the
tool originated and was first used.
This work is part of the structural improvements of the María de Maeztu Unit
of Excellence CEX2023-001397-M, funded by MICIU/AEI/10.13039/501100011033.
