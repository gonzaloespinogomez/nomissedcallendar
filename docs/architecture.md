# Architecture

The catalogue is a **static web application**: HTML, CSS and plain JavaScript,
with no framework, no build step, no server-side code and no external
requests. Everything runs in the browser from the files of this repository.

## Loading sequence

`index.html` loads the scripts in this order (the order matters, because each
file adds functions to the global `Catalogo` object used by the next ones):

| # | File | Role |
|---|---|---|
| 1 | `src/configuracion.js` | `Catalogo.CONFIG`: centre, data paths, categories, families, colours, profiles, default alerts. No logic. |
| 2 | `src/utilidades.js` | `Catalogo.util`: CSV parser, dates, text normalisation, escaping, `localStorage` helpers. |
| 3 | `src/i18n.js` | `Catalogo.t(key, params)`: translation lookup with fallback to Spanish; active language from URL, browser or saved choice. |
| 4 | `src/i18n/es.js`, `ca.js`, `en.js` | Interface texts, same keys in the three files. |
| 5 | `src/modelo-datos.js` | `Catalogo.construirModelo()`: CSV text → data model, estimation rules and data-quality warnings. |
| 6 | `src/alertas-ics.js` | Builds iCalendar (`.ics`, RFC 5545) files with reminders. |
| 7 | `src/componentes.js` | Shared UI pieces: call cards, detail panel, tooltips, legends. |
| 8 | `src/vista-catalogo.js`, `vista-calendario.js`, `vista-proximos.js`, `vista-alertas.js`, `vista-datos.js` | One module per tab, each with a `pintar(container)` function. |
| 9 | `data/datos-embebidos.js` | Copy of the CSV text for use without a web server. |
| 10 | `src/aplicacion.js` | Start-up: loads the data, builds the model, renders filters and the active tab, keeps the state in the URL. |

## Data flow

```
data/convocatorias.csv ─┐
data/traducciones_…csv ─┼─► fetch() over HTTP ─────────────┐
                        └─► data/datos-embebidos.js (file://)┴─► construirModelo() ─► views
                                                                   │
                                                                   └─► warnings ─► "About the data" tab
```

When the page is served over HTTP the CSV files are read directly. When it is
opened from disk (`file://`), browsers block that, so the app falls back to
`data/datos-embebidos.js`, which `tools/build_embedded_data.py` regenerates.

## Data model and estimation rules

`modelo-datos.js` turns each CSV row into a call with:

- **windows (`ventanas`)**: dates published in the `AAAA Application window`
  columns;
- **declared estimates (`estimadas`)**: dates whose `AAAA Status` says they
  are a forecast by the funder or an estimate from the previous year;
- **status per year (`estadoAnyo`)**: published, incomplete, estimated, not
  active, discontinued, several calls, no data.

Dates shown in the calendar are of four kinds (`Catalogo.TIPOS`):

| Type | Meaning |
|---|---|
| `pasada` | Published window already closed |
| `confirmada` | Published window not yet closed, or next window confirmed by the funder |
| `organismo` | Forecast announced by the funder |
| `naive` | Estimate: same dates as the last complete year (t+1 = t), shifted by whole years |

The naive estimate is only drawn when the last known information is not
"not active" or "discontinued" and the call does not have several windows
of different kinds (`COMPLEX`). It is never used as the basis of another
estimate.

## State and privacy

The active tab, profile and filters are kept in the URL hash
(`#catalogo?perfil=postdoc&q=erc`) so that a view can be shared. The language,
profile and view options are stored in `localStorage` under keys prefixed
`catalogo.`. There are no cookies, analytics or calls to other servers.

## Internationalisation

Interface texts live in `src/i18n/*.js`. Spanish is the reference: a missing
key in another language falls back to Spanish, and a missing key in Spanish is
shown as the key itself so that it is easy to spot. Call names and funding
bodies are proper names and are not translated; objectives and notes are
translated in `data/traducciones_convocatorias.csv`; category names in
`src/configuracion.js`. To add a language, copy `src/i18n/en.js`, translate
it, add it to `Catalogo.LISTA_IDIOMAS` in `src/i18n.js`, to the language
selector in `index.html` and as new columns in the translations CSV.

## Accessibility

Keyboard navigation for tabs and controls, a "skip to content" link, ARIA
roles for tabs and dialogs, text labels next to every colour, a palette
checked for colour-vision deficiencies, and a fallback system font.
