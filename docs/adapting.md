# Adapting the catalogue to another centre

The catalogue was designed as a reusable template ("blueprint"). A research
centre, university or funding office can run its own copy in four steps.

1. **Fork or download** this repository.
2. **Configure** `src/configuracion.js`:
   - identity: `centro` (short name), `centroNombre` (full name), `unidad`
     (office or service; empty to omit), `centroWeb` (link of the logo),
     `logo` and optional `logoSecundario` (e.g. a parent organisation). They
     replace the placeholders shown in the header, tab title, footer and
     `.ics` alerts (`{centro}`, `{centroNombre}`, `{unidad}` in `src/i18n/`);
   - `categorias` and `familias`: your classification of calls, with
     translations and colours (keep one colour per family; the palette in the
     file is checked for colour-vision deficiencies);
   - `perfiles`: target groups (e.g. predoctoral, postdoctoral);
   - `avisosPorDefecto`, `horaAviso`: default reminders of the `.ics` alerts;
   - `anyosHistorico`: how many past years the calendar shows.
3. **Brand**: replace the placeholder `assets/img/logo-centro.svg` with your
   logo (or point `logo` to another file) and adjust colours and fonts in
   `assets/css/estilos.css` if needed.
4. **Data**: start from the CSV in `data/` (you may keep the calls that apply
   to you and add your own), then follow [updating-data.md](updating-data.md).

Please keep the MIT licence notice of the code and cite the software and the
dataset (see `CITATION.cff`) if you build on them.
