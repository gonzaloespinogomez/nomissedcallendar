# Changelog

Format based on [Keep a Changelog](https://keepachangelog.com/); versions follow
[Semantic Versioning](https://semver.org/).

## [2.6.0] - 2026-12-15

The tool is now called **unMissedCallEndar** (repository slug `unmissedcallendar`).

First open-source release. The application behaves as in 2.5.3; the changes
are about structure, documentation and data interoperability.

### Changed

- Mobile: the active tab is scrolled into view in the narrow tab bar; added a favicon (also inlined in the single-file build).
- README: new section "Adapting unMissedCallEndar to your data" (replacing the CSV, what `datos-embebidos.js` is, regeneration and validation).
- Added the origin of the tool at IMB-CNM (CSIC) and the María de Maeztu acknowledgement (README, CITATION.cff, codemeta.json, "About the data" view and footer).
- Repository reorganised: `js/` → `src/`, `js/idiomas/` → `src/i18n/`,
  `css/`, `fonts/`, `img/` → `assets/`, `datos/` → `data/`. Paths in
  `index.html`, `src/configuracion.js` and interface texts updated.
- The interface now cites the Zenodo dataset by its title and DOI
  (doi:10.5281/zenodo.24747642) instead of "Open Dataset of Research Funding
  Opportunities v1.0.0".
- Interface help texts point to the new tools instead of
  `herramientas/actualizar-datos.html`, which was not distributed.

- The application is no longer tied to IMB-CNM: name, unit, website and
  logo(s) of the organisation are set in `src/configuracion.js` and used
  through the placeholders `{centro}`, `{centroNombre}` and `{unidad}`. By
  default a "your logo here" placeholder and bracketed names are shown.
- Removed the IMB-CNM logo, the QR code of the IMB-CNM deployment and the
  IMB-CNM poster.

### Added
- `README.md` (English) and `README.es.md` (Spanish), `docs/`.
- `LICENSE` (MIT for code), `LICENSES.md` (CC BY 4.0 for data, OFL for the
  font, logos excluded), `CITATION.cff`, `codemeta.json`.
- `data/datapackage.json`: Frictionless Data Package describing every column.
- `data/open/`: normalised copy of the data (CSV with ISO 8601 dates and a
  controlled vocabulary for the date type, plus JSON).
- `tools/`: `validate_data.py`, `build_embedded_data.py`,
  `build_open_data.py`, `build_single_file.py` (Python standard library only).
- GitHub Actions workflows: data validation on every push, and a release
  workflow that builds the single-file HTML and attaches it to each GitHub
  release (`dist/` is not kept in the repository).

## [2.5.3] - 2026-12-02

Last internal version (not published as open source). Catalogue, deadline
calendar with five-year history, upcoming deadlines, `.ics` alerts, profiles
(General, Predoc, Postdoc), interface in Spanish, Catalan and English.
