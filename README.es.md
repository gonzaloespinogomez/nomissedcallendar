# noMissedCallEndar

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

**Un calendario centrado en las personas usuarias para la financiación pública de la investigación, hoy fragmentada, en España** (*a user-centred calendar of fragmented public research funding in Spain*). Catálogo y calendario abiertos de convocatorias de I+D+i.

[![Licencia del código: MIT](https://img.shields.io/badge/licencia%20c%C3%B3digo-MIT-blue.svg)](LICENSE)
[![Licencia de los datos: CC BY 4.0](https://img.shields.io/badge/licencia%20datos-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Dataset DOI](https://img.shields.io/badge/DOI%20dataset-10.5281%2Fzenodo.24747642-1682D4.svg)](https://doi.org/10.5281/zenodo.24747642)
<!-- TODO: add the software DOI badge once the first GitHub release is archived on Zenodo:
[![Software DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.XXXXXXX.svg)](https://doi.org/10.5281/zenodo.XXXXXXX) -->

*[Read in English](README.md)*

Aplicación web estática, sin servidor, que ayuda al personal investigador y de
gestión a ver **qué convocatorias existen, cuándo abren y cierran y qué
fiabilidad tiene cada fecha**. **No está ligada a ninguna institución**: el
nombre, el logo y la web del centro de investigación, universidad o empresa que
la use se configuran en un solo archivo (`src/configuracion.js`); mientras no
se configuren, la interfaz muestra marcadores que indican dónde van.

**Demo:** <https://gonzaloespinogomez.github.io/nomissedcallendar/> (GitHub Pages)

![Calendario de plazos de 2027: plazos confirmados (barra sólida), previstos por el organismo (rayada) y estimados a partir del año anterior (discontinua)](docs/img/screenshot-calendar.png)

- **Licencia del código:** [MIT](LICENSE) · **Licencia de los datos:** [CC BY 4.0](LICENSES.md)
- **Dataset:** Espino Gómez, G. (2026), Zenodo, [doi:10.5281/zenodo.24747642](https://doi.org/10.5281/zenodo.24747642)
- **Cómo citar:** ver [CITATION.cff](CITATION.cff) (GitHub muestra el botón «Cite this repository»)
- **Versión:** 2.6.0 · [Cambios](CHANGELOG.md)

## ¿Por qué noMissedCallEndar?

Las oportunidades de financiación de la investigación están dispersas entre
muchos organismos y niveles (europeo, estatal y autonómico), cada uno con su
propio portal, formato y calendario. El personal investigador y las oficinas de
apoyo a la investigación tienen que vigilarlos todos, y es fácil que se escapen
convocatorias relevantes para un centro.

La mayoría de los portales publican una convocatoria sólo cuando ya está
abierta, con unas pocas semanas para presentar la solicitud. Sin embargo, una
buena propuesta requiere meses de preparación: para planificar hay que saber
*cuándo* se abrirá una convocatoria, no sólo que existe. Esta información
rara vez se publica de forma estructurada y reutilizable.

noMissedCallEndar reúne en un único calendario las convocatorias relevantes
para un centro y distingue tres tipos de fechas: **confirmadas** (publicadas
oficialmente), **previstas** (anunciadas con antelación por el financiador) y
**estimadas** (deducidas de años anteriores). Así los equipos pueden planificar
con antelación en lugar de reaccionar.

*En el artículo que acompaña a la herramienta (de próxima publicación en Open
Research Europe) se presenta un análisis detallado del panorama de la
información sobre financiación.*

## Qué hace

| Pestaña | Para qué sirve |
|---|---|
| **Catálogo** | Todas las convocatorias agrupadas por objeto de la ayuda o por organismo, con buscador y filtros por perfil, objeto, organismo y estado. |
| **Calendario de plazos** | Línea temporal anual de los plazos, con hasta cinco años anteriores para comparar. Distingue tres tipos de fecha: *publicada/confirmada*, *prevista por el organismo* y *estimada a partir del año anterior*. |
| **Próximos plazos** | Convocatorias que cierran en las próximas semanas o meses. |
| **Alertas** | Descarga de avisos `.ics` (p. ej. 90, 60, 30… días antes del cierre) para cualquier calendario. |
| **Sobre los datos** | Fuentes, fecha de actualización, reglas de estimación y comprobaciones de calidad. |

Interfaz en castellano, catalán e inglés. Los filtros se guardan en la
dirección, así que una búsqueda se puede compartir como enlace.

## Cómo usarla

No hay que compilar nada ni instalar dependencias.

```bash
# Opción 1: doble clic en index.html (cualquier sistema; usa data/datos-embebidos.js)

# Opción 2: servirla (lee los CSV directamente)
python3 -m http.server 8000   # y abrir http://localhost:8000
```

Para publicarla basta con subir el repositorio tal cual a cualquier hosting
estático (GitHub Pages, Cloudflare Pages, el servidor web del centro…).
Cada [release de GitHub](../../releases) incluye como descarga un único HTML
autónomo que se puede enviar por correo o usar sin conexión (no se guarda en el
repositorio). Para generarlo: `python3 tools/build_single_file.py` (sale en
`dist/`, que git ignora).

## Estructura

| Carpeta | Contenido |
|---|---|
| `index.html` | Punto de entrada de la aplicación |
| `src/` | JavaScript sin framework. `configuracion.js` es el único archivo que hay que tocar para adaptarla. `i18n/` contiene los textos de la interfaz. |
| `assets/` | Estilos, fuente Montserrat (OFL) e imágenes |
| `data/` | CSV maestros (mismo formato que Zenodo), copia embebida, `datapackage.json` con el esquema y `open/` con los datos normalizados |
| `tools/` | Scripts en Python sin dependencias: validar, regenerar datos, empaquetar |
| `docs/` | Arquitectura, modelo de datos, guía de actualización y de adaptación (en inglés) |

Los nombres internos y los comentarios del código están en castellano.

## Datos

**Qué incluye.** 118 convocatorias de 18 financiadores europeos, estatales y
catalanes (p. ej. ERC, MSCA, EIC, AEI, CSIC, AGAUR, Fundación «la Caixa»,
FECYT), con plazos desde 2019 y fechas o estimaciones para 2027. La selección
se hizo para un centro del Consejo Superior de Investigaciones Científicas
(CSIC); cada institución puede mantener, quitar o añadir convocatorias.

`data/convocatorias.csv` mantiene el formato del
[dataset de Zenodo](https://doi.org/10.5281/zenodo.24747642): una fila por
convocatoria, dos columnas de fecha por año, fechas `DD/MM/AAAA` y las
palabras `NO DATA`, `NOT ACTIVE`, `COMPLEX` o `DISCONTINUED` cuando no hay
fecha. La columna opcional `AAAA Status` indica el tipo de fecha.

`tools/build_open_data.py` genera en `data/open/` una copia normalizada para
reutilizar en otras herramientas: una fila por plazo, fechas ISO 8601,
vocabulario controlado para el tipo de fecha, traducciones y JSON. Todas las
columnas están descritas en [`data/datapackage.json`](data/datapackage.json)
(estándar Frictionless) y en [`docs/data-model.md`](docs/data-model.md).

Para cambiar los datos, ver [Adaptar noMissedCallEndar a tus datos](#adaptar-nomissedcallendar-a-tus-datos).

## Requisitos y soporte

- Un navegador actual (Chrome/Edge 111+, Firefox 113+, Safari 16.2+), en
  ordenador o móvil. Python 3.8+ sólo para las herramientas de datos.
- ¿Una fecha errónea o falta una convocatoria? Abre una *issue* con la
  convocatoria, el año y el enlace a la fuente oficial (ver
  [CONTRIBUTING.md](CONTRIBUTING.md)).

## Adaptar noMissedCallEndar a tus datos

Cambiar los datos es la tarea más habitual y **no requiere tocar el código**.
La aplicación lee dos archivos CSV:

| Archivo | Qué contiene |
|---|---|
| `data/convocatorias.csv` | las convocatorias y sus fechas (archivo maestro) |
| `data/traducciones_convocatorias.csv` | textos en catalán e inglés de cada convocatoria |

**Qué es `data/datos-embebidos.js`.** Cuando `index.html` se abre con doble
clic (`file://`), el navegador no deja que la página lea otros archivos del
disco, así que la aplicación no puede abrir los CSV. `datos-embebidos.js` es
una copia de los dos CSV empaquetada como JavaScript, que el navegador *sí*
carga. Cuando la aplicación se sirve desde un servidor web (GitHub Pages,
Cloudflare Pages o cualquier alojamiento) lee los CSV directamente y esta copia
no se usa.

> **Importante:** después de cambiar un CSV, regenera `datos-embebidos.js`.
> Si no, la aplicación abierta con doble clic seguirá mostrando los datos
> **antiguos**, aunque la versión web ya muestre los nuevos.

**Pasos** (Python 3, sin paquetes adicionales):

1. Edita `data/convocatorias.csv` con una hoja de cálculo, o sustitúyelo por tu
   propio archivo. Mantén **el mismo nombre de archivo** y las mismas columnas
   (`ID`, `Short name`, `Call`, `Objective`, `Category`, `Funding Body` y dos
   columnas por año: `AAAA Application window open` / `closed`). Guárdalo como
   *CSV UTF-8* con `;` como separador y fechas `DD/MM/AAAA`.
2. Compruébalo: `python3 tools/validate_data.py` (corrige todos los `ERROR`).
3. Regenera los archivos derivados:
   ```bash
   python3 tools/build_embedded_data.py   # data/datos-embebidos.js (uso con doble clic)
   python3 tools/build_open_data.py       # data/open/ y datapackage.json (reutilización)
   ```
4. Abre la aplicación y revisa «Sobre los datos»: muestra la fecha de
   actualización y los avisos sobre el archivo nuevo.
5. Haz commit y push. La versión web se actualiza sola.

Cómo añadir un año, una convocatoria o una categoría se explica en
[`docs/updating-data.md`](docs/updating-data.md) (en inglés).

## Adaptarla a otro centro

Edita `src/configuracion.js` (`centro`, `centroNombre`, `unidad`,
`centroWeb`, `logo`, además de categorías, colores, perfiles y avisos por
defecto), pon tu logo en `assets/img/` (sustituye al marcador «Tu logo aquí»)
y sustituye o amplía los CSV. Detalles en [`docs/adapting.md`](docs/adapting.md).

## Privacidad

La aplicación sólo lee sus propios archivos: no usa cookies, analítica ni
fuentes externas. Guarda en el `localStorage` del navegador el idioma, el
perfil y las opciones de vista.

## Publicaciones relacionadas

- **Dataset (2019–2026 y previsiones 2027):** Espino Gómez, G. (2026).
  *Spanish National Research Council. General funding opportunities.
  Historical data of submission deadlines (2019–2026) and expected 2027
  submission deadlines.* Zenodo.
  [doi:10.5281/zenodo.24747642](https://doi.org/10.5281/zenodo.24747642)
- **Dataset anterior (2019–2025):** Zenodo,
  [doi:10.5281/zenodo.21295261](https://doi.org/10.5281/zenodo.21295261)
- **Software Tool Article:** Open Research Europe (en preparación).
  <!-- TODO: añadir el DOI del artículo cuando se publique -->

## Uso de IA

La primera traducción al catalán y al inglés de las descripciones y notas de
las convocatorias (`data/traducciones_convocatorias.csv`) se hizo con una
herramienta de IA y está pendiente de revisión humana; la interfaz lo indica
en «Sobre los datos».

## Aviso

Las fechas son orientativas y algunas son estimaciones. Consulta siempre la
convocatoria oficial antes de planificar una solicitud.

## Origen

noMissedCallEndar se originó en el Instituto de Microelectrónica de Barcelona
(IMB-CNM, CSIC) debido al creciente número de proyectos y de concurrencia a
oportunidades de financiación del centro. Reunir en un solo lugar las
convocatorias y los plazos de muchos financiadores ha permitido automatizar
tareas y ha mejorado la planificación, la concurrencia a convocatorias y la
eficiencia general del centro. El proyecto se engloba dentro de las mejoras
estructurales realizadas en el marco de la Unidad de Excelencia María de Maeztu
(CEX2023-001397-M), financiada por MICIU/AEI/10.13039/501100011033.

La versión pública no lleva la marca de ningún centro: cualquier centro o
empresa puede adoptarla con su propio nombre y logo (ver
[Adaptarla a otro centro](#adaptarla-a-otro-centro)).

## Créditos y financiación

Diseño, desarrollo y datos: Gonzalo Espino Gómez
([ORCID 0009-0003-2393-1764](https://orcid.org/0009-0003-2393-1764)),
Instituto de Microelectrónica de Barcelona (IMB-CNM, CSIC), donde se
originó y usó por primera vez.
Este trabajo forma parte de las mejoras estructurales de la Unidad de
Excelencia María de Maeztu CEX2023-001397-M, financiada por
MICIU/AEI/10.13039/501100011033.
