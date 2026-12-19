# Updating the data

The app reads `data/convocatorias.csv` and `data/traducciones_convocatorias.csv`.
`data/datos-embebidos.js` is a copy of both packed as JavaScript, used only
when `index.html` is opened with a double click (browsers block reading local
files from `file://`). From a web server the CSV files are read directly.
**Regenerate it after every change**, or the double-click version keeps the old data.

1. **Edit** `data/convocatorias.csv` with a spreadsheet (Excel, LibreOffice,
   Numbers) and save as *CSV UTF-8* with `;` as separator. Write dates as
   `DD/MM/YYYY`. Add the Catalan and English texts of new or changed rows to
   `data/traducciones_convocatorias.csv`.
2. **Check** the files:
   ```bash
   python3 tools/validate_data.py
   ```
   Fix every `ERROR`. `WARNING` lines are advisory.
3. **Regenerate** the derived files:
   ```bash
   python3 tools/build_embedded_data.py   # data/datos-embebidos.js (date shown in the app = CSV modification time)
   python3 tools/build_open_data.py       # data/open/* and data/datapackage.json
   ```
4. **Look** at the result: open `index.html`, go to *About the data* and
   review the warnings listed there.
5. **Publish**: commit and push. If the site is on GitHub Pages or Cloudflare
   Pages it updates by itself. To share a single-file copy, publish a
   GitHub release: the workflow attaches `noMissedCallEndar-<version>.html` to it
   (or run `python3 tools/build_single_file.py` locally).

## Adding a new year

Add two columns to `data/convocatorias.csv`, `YYYY Application window open`
and `YYYY Application window closed`, and optionally `YYYY Status`,
`YYYY Notes` and `YYYY Source URL` (and `YYYY Notes_ca`/`_en` in the
translations file). No code change is needed.

## Adding a call

Add a row with a new unique `ID`. Use an existing `Category` or add the new
category to `src/configuracion.js` first (otherwise it is shown in grey and a
warning appears).

## Validation in GitHub

`.github/workflows/validate-data.yml` runs the validator, checks that
`data/open/` is up to date and validates the Data Package on every push that
touches the data.
