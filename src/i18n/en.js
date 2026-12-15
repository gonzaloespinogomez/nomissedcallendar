/* =============================================================================
   idiomas/en.js — Textos de la interfaz en inglés
   -----------------------------------------------------------------------------
   Mismas claves en es.js, ca.js y en.js. {marcadores} = datos que se insertan.
   Las claves terminadas en «Html» pueden llevar etiquetas <code>, <em>, <strong>.
   Los nombres de convocatorias y organismos NO se traducen (no están aquí).
   ========================================================================== */
Catalogo.IDIOMAS = Catalogo.IDIOMAS || {};
Catalogo.IDIOMAS.en = {

  // --- app ---
  "app.tituloPagina": "unMissedCallEndar · {centro}",
  "app.nombre": "unMissedCallEndar",
  "app.saltar": "Skip to content",

  // --- cabecera ---
  "cabecera.logo": "{centroNombre} website (opens in a new tab)",
  "cabecera.actualizados": "Data updated:",
  "cabecera.verFuentes": "See where the data comes from",
  "cabecera.idioma": "Language",

  // --- pestanas ---
  "pestanas.aria": "Catalogue views",
  "pestanas.catalogo": "Catalogue",
  "pestanas.calendario": "Deadline calendar",
  "pestanas.proximos": "Upcoming deadlines",
  "pestanas.alertas": "Alerts",
  "pestanas.datos": "About the data",

  // --- pie ---
  "pie.texto": "{unidad} · {centro} · Version 2.6.0. Dates are indicative: always check the official call before planning an application.",
  "pie.datos": "Call data: G. Espino Gómez, open dataset on Zenodo (doi:10.5281/zenodo.24747642, CC BY 4.0). Open source, see README. Tool originated at IMB-CNM (CSIC), María de Maeztu CEX2023-001397-M (MICIU/AEI/10.13039/501100011033).",

  // --- comun ---
  "comun.objeto": "Funding purpose",
  "comun.organismo": "Funding body",
  "comun.anyo": "Year",
  "comun.sinDatos": "No data",
  "comun.sinFecha": "no date",
  "comun.sinClasificar": "Unclassified",
  "comun.abrirFicha": "Open details",

  // --- fecha ---
  "fecha.meses": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  "fecha.mesesLargos": ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  "fecha.larga": "{d} {m} {a}",
  "fecha.desde": "from {f}",
  "fecha.hasta": "until {f}",
  "fecha.hoy": "Today",
  "fecha.manana": "Tomorrow",
  "fecha.enDias": "In {n} days",
  "fecha.cierraHoy": "closes today",
  "fecha.cierraManana": "closes tomorrow",
  "fecha.cierraEn": "closes in {n} days",

  // --- tipo ---
  "tipo.pasada": "Past deadline",
  "tipo.confirmada": "Confirmed",
  "tipo.organismo": "Estimated (funder forecast)",
  "tipo.naive": "Estimated (based on previous year)",
  "tipo.pasadaAyuda": "Confirmed date of a deadline that has already passed.",
  "tipo.confirmadaAyuda": "Date confirmed in the published text of the funding call.",
  "tipo.organismoAyuda": "The funding body has shared news or calendars with expected dates, but there is no call text yet.",
  "tipo.naiveAyuda": "Prediction: calls tend to be stable, so they are assumed to open around the same dates (day and month) as the previous year.",

  // --- estado ---
  "estado.abierta": "Open",
  "estado.confirmada": "Confirmed",
  "estado.organismo": "Estimated (funder forecast)",
  "estado.naive": "Estimated (based on previous year)",
  "estado.no-activa": "Not active last year",
  "estado.descontinuada": "Discontinued",
  "estado.compleja": "Multiple calls",
  "estado.sin-fecha": "No date",
  "estado.abiertaCierra": "Open · {cuando}",
  "estado.variasAlAnyo": "Several calls per year",

  // --- filtros ---
  "filtros.buscar": "Search",
  "filtros.buscarPlaceholder": "Search calls",
  "filtros.plazo": "Deadline",
  "filtros.otras": "Other",
  "filtros.cuenta": "{n} of {total} calls",
  "filtros.quitar": "Clear filters",
  "perfil.titulo": "Profile",
  "perfil.aria": "Profile: show only the funding meant for your career stage",
  "perfil.general": "General",
  "perfil.predoc": "Predoc",
  "perfil.postdoc": "Postdoc",
  "perfil.generalDesc": "All funding",
  "perfil.predocDesc": "PhD and predoctoral mobility",
  "perfil.postdocDesc": "Postdoctoral contracts, fellowships and mobility",

  // --- ayuda ---
  "ayuda.titulo": "How search works",
  "ayuda.donde": "Searches the name (short and full), description, funding purpose, funding body and profile (predoc, postdoc), in any of the three languages.",
  "ayuda.variasPalabrasHtml": "If you type several words, <em>all</em> of them must appear, in any order: \"postdoc aei\" finds the AEI postdoctoral grants.",
  "ayuda.mayusculas": "It ignores capitals and accents, and matches parts of words: \"predoc\" finds \"predoctoral\".",
  "ayuda.combina": "It combines with the chosen profile and with the filters on the right.",

  // --- opciones ---
  "opciones.compacta": "Compact",
  "opciones.vista": "View",
  "opciones.compactaTitulo": "Funding purposes only, collapsed",
  "opciones.expandida": "Expanded",
  "opciones.expandidaTitulo": "Every call in each funding purpose",
  "opciones.agruparPor": "Group by",
  "opciones.objeto": "Purpose",
  "opciones.ordenar": "Sort",
  "opciones.proximoPlazo": "Next deadline",
  "opciones.nombre": "Name",

  // --- catalogo ---
  "catalogo.prevista": "Expected",
  "catalogo.ultima": "Last",
  "catalogo.mostrar": "Show the calls in {g}",
  "catalogo.ocultar": "Hide the calls in {g}",
  "catalogo.pista": "Click a funding purpose to see its calls. Hover over a card to see its dates.",
  "catalogo.pistaBusqueda": "When you type a search, all results are expanded.",

  // --- vacio ---
  "vacio.convocatorias": "No calls match the filters.",
  "vacio.calendarioAnyo": "No calls match the filters or have a deadline in {a}.",
  "vacio.proximos": "No deadlines in this period with the current filters.",
  "vacio.alertas": "No calls with an upcoming deadline match the filters.",

  // --- calendario ---
  "calendario.hoy": "Today",
  "calendario.anyoAnterior": "Previous year",
  "calendario.anyoSiguiente": "Next year",
  "calendario.alejar": "Zoom out",
  "calendario.acercar": "Zoom in",
  "calendario.anyoCompleto": "Full year",
  "calendario.verAnteriores": "Show previous {n} years",
  "calendario.soloConPlazo": "Only with a deadline in {a}",
  "calendario.leyenda": "Deadline legend",
  "calendario.anyosAnteriores": "Previous years",
  "calendario.colorObjeto": "Colour = funding purpose",
  "calendario.clicFicha": "Click to see the full details",
  "calendario.multiple": "Multiple calls: check the specific calls",
  "calendario.noActivaEn": "Not active in {a}",
  "calendario.sinPlazoEn": "No known deadline in {a}",
  "calendario.soloApertura": "Opens {f} (no closing date)",
  "calendario.soloCierre": "Closes {f} (no opening date)",

  // --- proximos ---
  "proximos.cierranEn": "Closing within",
  "proximos.30dias": "30 days",
  "proximos.3meses": "3 months",
  "proximos.6meses": "6 months",
  "proximos.12meses": "12 months",
  "proximos.todos": "All",
  "proximos.cierres.uno": "{n} deadline in the period",
  "proximos.cierres.varios": "{n} deadlines in the period",
  "proximos.pulsaNombre": "Click a name to see its details",

  // --- alertas ---
  "alertas.titulo": "Download alerts",
  "alertas.intro": "Tick the calls and download a <code>.ics</code> calendar file. It is created on your computer: no data is sent or stored.",
  "alertas.marcadasDe": "{n} selected out of {total} calls with an upcoming deadline",
  "alertas.sinFechaNoAparecen": "{n} without an upcoming date are not shown",
  "alertas.marcarTodas": "Select all",
  "alertas.ninguna": "None",
  "alertas.cierreEl": "closes {f}",
  "alertas.avisoEstimadas": "{n} of the selected calls have an estimated date: their events will show [{marca}] in the title.",
  "alertas.descargar.uno": "Download {n} alert (.ics)",
  "alertas.descargar.varios": "Download {n} alerts (.ics)",
  "alertas.marcaUna": "Select at least one call",
  "alertas.descargado": "File downloaded: {n} calls, {e} events. Open it to add them to your calendar.",
  "alertas.queAnadir": "What to add to the calendar · reminders in days before the deadline",
  "alertas.apertura": "Opening",
  "alertas.cierre": "Deadline",
  "alertas.dias": "{n} d",
  "alertas.calendario": "Calendar you use",
  "alertas.explicacionFormato": "Thunderbird, Outlook and Apple store the reminders as alarms on the deadline event. Google Calendar does not import alarms, so for it each reminder is created as a separate event.",

  // --- ficha ---
  "ficha.cerrar": "Close details",
  "ficha.descripcion": "Description",
  "ficha.enlaceOficial": "Official call on the funder's website",
  "ficha.plazos": "Deadlines",
  "ficha.proximoPlazo": "Next deadline",
  "ficha.ultima": "Last call",
  "ficha.plazosPorAnyo": "Application deadlines by year",
  "ficha.noActiva": "Not active",
  "ficha.notasFechas": "Notes on the dates",
  "ficha.perfil": "Profile",
  "ficha.fuente": "Source",
  "ficha.alerta": "Calendar alert",
  "ficha.sinPlazoFuturo": "There is no upcoming dated deadline for this call, so no alert can be created.",
  "ficha.avisoEstimada": "Date {tipo}: the events will show [{marca}] in the title. Download them again once it is confirmed.",
  "ficha.descargarAlerta": "Download alert (.ics)",
  "ficha.alertaDescargada.uno": "Alert downloaded ({n} event). Open it to add it to your calendar.",
  "ficha.alertaDescargada.varios": "Alert downloaded ({n} events). Open it to add it to your calendar.",


  // --- ics ---
  "ics.estimada": "ESTIMATED",
  "ics.plazo": "Application window",
  "ics.atencion": "NOTE: estimated date; check it in the official call.",
  "ics.generado": "Generated by unMissedCallEndar ({centro}).",
  "ics.cierre": "Deadline",
  "ics.abre": "Opens",
  "ics.faltan.uno": "1 day left",
  "ics.faltan.varios": "{n} days left",
  "ics.alarma": "{faltan} until the {c} deadline",
  "ics.manana": "{c} closes tomorrow",
  "ics.cierraEl": "Closes on {f}.",
  "ics.calendario": "Funding calls · {centro}",

  // --- datos ---
  "datos.fuentes": "Sources",
  "datos.ultimaActualizacion": "Last update",
  "datos.origenEmbebidos": "Embedded data (data/datos-embebidos.js) generated on {f}.",
  "datos.origenServidor": "CSV files read directly from the data/ folder on the server.",
  "datos.convocatoriasYPlazos": "Calls and deadlines",
  "datos.convocatoriasHtml": "<code>data/convocatorias.csv</code> · {n} calls, deadlines {a0}–{a1}. Based on the open dataset <em>Spanish National Research Council. General funding opportunities. Historical data of submission deadlines (2019–2026) and expected 2027 submission deadlines</em> (G. Espino Gómez, Zenodo, <a href=\"https://doi.org/10.5281/zenodo.24747642\" target=\"_blank\" rel=\"noopener\">doi:10.5281/zenodo.24747642</a>, CC BY 4.0).",
  "datos.traducciones": "Translations",
  "datos.traduccionesHtml": "Call and funder names are not translated. Catalan and English descriptions are in <code>data/traducciones_convocatorias.csv</code>; the interface texts are in <code>src/i18n/</code>. First translation made with AI, pending review.",
  "datos.comoFecha": "How the next date is worked out",
  "datos.pasoAbierta": "today falls within a published application window.",
  "datos.pasoConfirmada": "a published window that has not closed yet (year columns; in \"YYYY Status\", \"Confirmed by the funding body\" or blank).",
  "datos.pasoOrganismo": "a date announced by the funder in a schedule or work programme, with no open call yet (\"YYYY Status\" = \"Estimate by the funding body\").",
  "datos.pasoNaive": "same dates as the previous edition, one year later: written in the CSV (\"YYYY Status\" = \"Estimate based on previous year\") or computed by the catalogue if there is nothing. No estimate is made if the last year was \"NOT ACTIVE\" or the call is discontinued.",
  "datos.nuncaAmbas": "There is never an estimated and a confirmed date for the same year: the confirmed one replaces the estimate.",
  "datos.perfiles": "How the profile is assigned",
  "datos.perfilesHtml": "The <code>Profile</code> column in <code>data/convocatorias.csv</code> states which career stage each call is meant for: <code>Predoc</code>, <code>Postdoc</code> or both (<code>Predoc|Postdoc</code>). If it is empty, the call only appears under \"General\", which shows everything.",
  "datos.perfilesCriterio": "Criterion: every predoctoral and postdoctoral fellowship, plus calls in other funding purposes aimed at that stage (MSCA Doctoral Networks and Postdoctoral Fellowships, ERC, CSIC mobility…). Assigned by hand; correct it by editing the CSV.",
  "datos.perfilesCuenta": "{p} calls with the Predoc profile · {d} with the Postdoc profile · {n} only under General.",
  "datos.calidad": "Data quality",
  "datos.cuentaAvisos": "{e} errors · {a} warnings · {i} notes",
  "datos.calidadIntro": "Automatic checks on loading. Errors prevent a value from being used; warnings and notes should be reviewed in the corresponding CSV.",
  "datos.nivelError": "Error",
  "datos.nivelAviso": "Warning",
  "datos.nivelNota": "Note",
  "datos.sinIncidencias": "No issues: all data was read correctly.",
  "datos.erroresDatos": "Errors in the data",
  "datos.actualizar": "Updating the data",
  "datos.actualizarHtml": "Edit the CSV files in the <code>data/</code> folder (UTF-8, «;» separator). Then run <code>python3 tools/build_embedded_data.py</code> to regenerate <code>data/datos-embebidos.js</code> (needed when the catalogue is opened by double-clicking) and <code>python3 tools/build_open_data.py</code> to refresh the normalised data in <code>data/open/</code>. Instructions in <code>docs/updating-data.md</code>.",
  "datos.origen": "Origin of the tool",
  "datos.origenTexto": "unMissedCallEndar originated at the Institute of Microelectronics of Barcelona (IMB-CNM, CSIC) in response to the growing number of projects and applications to funding opportunities. It has made it possible to automate tasks and has improved planning, participation in calls and the overall efficiency of the centre. The project is part of the structural improvements of the María de Maeztu Unit of Excellence CEX2023-001397-M, funded by MICIU/AEI/10.13039/501100011033.",

  // --- aviso ---
  "aviso.vacio": "The file is empty or could not be read.",
  "aviso.sinNombre": "Row {linea}: the name is missing (Call column). The row is ignored.",
  "aviso.sinId": "{c}: no ID; \"{id}\" is used. It should be set in the CSV so it does not change.",
  "aviso.idRepetido": "{c}: the ID \"{id}\" is duplicated. A suffix is added.",
  "aviso.categoriaDesconocida": "{c}: the category \"{cat}\" is not in src/configuracion.js; it will be shown in grey.",
  "aviso.fechaNoValida": "{c}, {a}: invalid date (\"{v}\"). Expected format dd/mm/yyyy.",
  "aviso.cierreAntes": "{c}, {a}: the closing date ({ci}) is before the opening date ({ap}). That year is ignored.",
  "aviso.plazoLargo": "{c}, {a}: application window longer than 13 months ({ap} – {ci}). Check whether it is correct.",
  "aviso.anyoRaro": "{c}: the opening date in the {a} column falls in {b}. Check the year.",
  "aviso.soloApertura": "{c}, {a}: only the opening date is known; shown as an incomplete window.",
  "aviso.soloCierre": "{c}, {a}: only the closing date is known; shown as an incomplete window.",
  "aviso.proximaNoValida": "{c}: invalid next-call date. Format dd/mm/yyyy.",
  "aviso.proximaSinEstado": "{c}: there is a next date without \"Next window status\"; it is treated as \"Estimated (funder forecast)\".",
  "aviso.proximaDuplicada": "{c}: the next call ({a}) already has dates in the year column; the \"Next window\" columns are ignored.",
  "aviso.estadoDesconocido": "{c}, {a}: status \"{v}\" not recognised; the dates are treated as published.",
  "aviso.estadoContradice": "{c}, {a}: the status \"{v}\" means there is no window, but dates are filled in; the dates are ignored.",
  "aviso.estadoSinFechas": "{c}, {a}: status \"{v}\" but no dates.",
  "aviso.estimadaPasada": "{c}: the estimated {a} date ({f}) has passed. Check whether it was called, enter the actual dates and change \"{a} Status\".",
  "aviso.pendienteActualizar": "{c}: based on the previous year it should have closed on {f} and there are no {a} dates. Check whether it was called and enter the dates (or NOT ACTIVE).",
  "aviso.sinTraduccion": "{c}: description missing in {l}; shown in Spanish.",
  "aviso.traduccionIdInexistente": "The ID \"{id}\" does not exist in convocatorias.csv.",
  "aviso.perfilDesconocido": "{c}: profile \"{v}\" not recognised. Allowed values: Predoc and Postdoc, separated by \"|\".",
  "aviso.plazosDesparejados": "{c}: in {a} the number of dates separated by \"|\" differs between opening, closing and status.",

  // --- error ---
  "error.sinDatos": "The data cannot be found. data/datos-embebidos.js is missing or the catalogue cannot read the data/ folder.",
  "error.cargar": "The data could not be loaded.",
  "error.mostrar": "The catalogue hit an error while displaying.",
  "error.ayudaHtml": "If you opened the catalogue by double-clicking, check that <code>data/datos-embebidos.js</code> exists (it is generated with <code>python3 tools/build_embedded_data.py</code>)."
};
