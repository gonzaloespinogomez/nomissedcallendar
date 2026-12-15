# Contributing

Thank you for helping improve the catalogue. Contributions in English, Spanish
or Catalan are welcome.

## Reporting a wrong date or a missing call

Open an issue with the call name, the year, the correct date and a link to the
official source (BOE, funder website, call text). Data corrections are also
sent to the Zenodo dataset in its next version.

## Changing the data

1. Edit `data/convocatorias.csv` (and `data/traducciones_convocatorias.csv`
   for the Catalan and English texts). Keep UTF-8, the `;` separator and dates
   as `DD/MM/YYYY`. See `docs/data-model.md`.
2. Run:
   ```bash
   python3 tools/validate_data.py
   python3 tools/build_embedded_data.py
   python3 tools/build_open_data.py
   ```
3. Commit the CSV files together with the regenerated files.

## Changing the code

- No framework and no build step: plain ES2015+ JavaScript loaded by
  `<script>` tags in `index.html`, in the order listed there.
- Keep all interface texts in `src/i18n/` with the same key in `es.js`,
  `ca.js` and `en.js`; never write user-facing text directly in the code.
- Keep everything that a centre may want to change in `src/configuracion.js`.
- Check the result in a browser both by opening `index.html` directly and
  through `python3 -m http.server`.
- Accessibility: keyboard navigation, visible focus, text alternatives and
  colour never as the only cue.

## Code of conduct

Be respectful and constructive. Harassment of any kind is not accepted.
