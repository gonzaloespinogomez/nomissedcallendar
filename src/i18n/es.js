/* =============================================================================
   idiomas/es.js — Textos de la interfaz en castellano (idioma de referencia: todas las claves deben estar aquí)
   -----------------------------------------------------------------------------
   Mismas claves en es.js, ca.js y en.js. {marcadores} = datos que se insertan.
   Las claves terminadas en «Html» pueden llevar etiquetas <code>, <em>, <strong>.
   Los nombres de convocatorias y organismos NO se traducen (no están aquí).
   ========================================================================== */
Catalogo.IDIOMAS = Catalogo.IDIOMAS || {};
Catalogo.IDIOMAS.es = {

  // --- app ---
  "app.tituloPagina": "unMissedCallEndar · {centro}",
  "app.nombre": "unMissedCallEndar",
  "app.saltar": "Saltar al contenido",

  // --- cabecera ---
  "cabecera.logo": "Web de {centroNombre} (se abre en otra pestaña)",
  "cabecera.actualizados": "Datos actualizados:",
  "cabecera.verFuentes": "Ver de dónde salen los datos",
  "cabecera.idioma": "Idioma",

  // --- pestanas ---
  "pestanas.aria": "Vistas del catálogo",
  "pestanas.catalogo": "Catálogo",
  "pestanas.calendario": "Calendario de plazos",
  "pestanas.proximos": "Próximos plazos",
  "pestanas.alertas": "Alertas",
  "pestanas.datos": "Sobre los datos",

  // --- pie ---
  "pie.texto": "{unidad} · {centro} · Versión 2.6.0. Fechas orientativas: consulta siempre la convocatoria oficial antes de planificar una solicitud.",
  "pie.datos": "Datos de convocatorias: G. Espino Gómez, dataset abierto en Zenodo (doi:10.5281/zenodo.24747642, CC BY 4.0). Código abierto, ver README. Herramienta originada en el IMB-CNM (CSIC), María de Maeztu CEX2023-001397-M (MICIU/AEI/10.13039/501100011033).",

  // --- comun ---
  "comun.objeto": "Objeto de la ayuda",
  "comun.organismo": "Organismo",
  "comun.anyo": "Año",
  "comun.sinDatos": "Sin datos",
  "comun.sinFecha": "sin fecha",
  "comun.sinClasificar": "Sin clasificar",
  "comun.abrirFicha": "Abrir ficha",

  // --- fecha ---
  "fecha.meses": ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
  "fecha.mesesLargos": ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
  "fecha.larga": "{d} de {m} de {a}",
  "fecha.desde": "desde {f}",
  "fecha.hasta": "hasta {f}",
  "fecha.hoy": "Hoy",
  "fecha.manana": "Mañana",
  "fecha.enDias": "En {n} días",
  "fecha.cierraHoy": "cierra hoy",
  "fecha.cierraManana": "cierra mañana",
  "fecha.cierraEn": "cierra en {n} días",

  // --- tipo ---
  "tipo.pasada": "Plazo pasado",
  "tipo.confirmada": "Confirmada",
  "tipo.organismo": "Estimada (prevista por organismo)",
  "tipo.naive": "Estimada (aproximado año anterior)",
  "tipo.pasadaAyuda": "Fecha confirmada de un plazo que ya ha terminado.",
  "tipo.confirmadaAyuda": "Fecha confirmada en los textos de la convocatoria publicada de la ayuda.",
  "tipo.organismoAyuda": "El organismo ha compartido noticias o calendarios con una previsión de fechas, pero todavía no hay texto de convocatoria.",
  "tipo.naiveAyuda": "Predicción: como las convocatorias suelen ser estables, se supone que se abrirán más o menos en las mismas fechas (día y mes) que el año anterior.",

  // --- estado ---
  "estado.abierta": "Abierta",
  "estado.confirmada": "Confirmada",
  "estado.organismo": "Estimada (prevista por organismo)",
  "estado.naive": "Estimada (aproximado año anterior)",
  "estado.no-activa": "No activa el último año",
  "estado.descontinuada": "Descontinuada",
  "estado.compleja": "Calendario múltiple",
  "estado.sin-fecha": "Sin fecha",
  "estado.abiertaCierra": "Abierta · {cuando}",
  "estado.variasAlAnyo": "Varias convocatorias al año",

  // --- filtros ---
  "filtros.buscar": "Buscar",
  "filtros.buscarPlaceholder": "Buscar convocatorias",
  "filtros.plazo": "Plazo",
  "filtros.otras": "Otras",
  "filtros.cuenta": "{n} de {total} convocatorias",
  "filtros.quitar": "Quitar filtros",
  "perfil.titulo": "Perfil",
  "perfil.aria": "Perfil: muestra sólo las ayudas pensadas para tu etapa",
  "perfil.general": "General",
  "perfil.predoc": "Predoc",
  "perfil.postdoc": "Postdoc",
  "perfil.generalDesc": "Todas las ayudas",
  "perfil.predocDesc": "Doctorado y movilidad predoctoral",
  "perfil.postdocDesc": "Contratos, becas y movilidad postdoctoral",

  // --- ayuda ---
  "ayuda.titulo": "Cómo funciona la búsqueda",
  "ayuda.donde": "Busca en el nombre (corto y completo), la descripción, el objeto de la ayuda, el organismo y el perfil (predoc, postdoc), en cualquiera de los tres idiomas.",
  "ayuda.variasPalabrasHtml": "Si escribes varias palabras, deben aparecer <em>todas</em>, en cualquier orden: «postdoc aei» encuentra las ayudas postdoctorales de la AEI.",
  "ayuda.mayusculas": "No distingue mayúsculas ni tildes, y encuentra partes de palabra: «predoc» encuentra «predoctorales».",
  "ayuda.combina": "Se combina con el perfil elegido y con los filtros de la derecha.",

  // --- opciones ---
  "opciones.compacta": "Compacta",
  "opciones.vista": "Vista",
  "opciones.compactaTitulo": "Sólo los objetos de la ayuda, sin desplegar",
  "opciones.expandida": "Expandida",
  "opciones.expandidaTitulo": "Todas las ayudas de cada objeto",
  "opciones.agruparPor": "Agrupar por",
  "opciones.objeto": "Objeto",
  "opciones.ordenar": "Ordenar",
  "opciones.proximoPlazo": "Próximo plazo",
  "opciones.nombre": "Nombre",

  // --- catalogo ---
  "catalogo.prevista": "Prevista",
  "catalogo.ultima": "Última",
  "catalogo.mostrar": "Mostrar las ayudas de {g}",
  "catalogo.ocultar": "Ocultar las ayudas de {g}",
  "catalogo.pista": "Pulsa un objeto de la ayuda para ver sus convocatorias. En cada tarjeta, pasa el ratón para ver las fechas.",
  "catalogo.pistaBusqueda": "Con una búsqueda escrita se despliegan todos los resultados.",

  // --- vacio ---
  "vacio.convocatorias": "Ninguna convocatoria coincide con los filtros.",
  "vacio.calendarioAnyo": "Ninguna convocatoria coincide con los filtros o tiene plazo en {a}.",
  "vacio.proximos": "No hay cierres en este periodo con los filtros actuales.",
  "vacio.alertas": "Ninguna convocatoria con plazo futuro coincide con los filtros.",

  // --- calendario ---
  "calendario.hoy": "Hoy",
  "calendario.anyoAnterior": "Año anterior",
  "calendario.anyoSiguiente": "Año siguiente",
  "calendario.alejar": "Alejar",
  "calendario.acercar": "Acercar",
  "calendario.anyoCompleto": "Año completo",
  "calendario.verAnteriores": "Ver {n} años anteriores",
  "calendario.soloConPlazo": "Sólo con plazo en {a}",
  "calendario.leyenda": "Leyenda de plazos",
  "calendario.anyosAnteriores": "Años anteriores",
  "calendario.colorObjeto": "Color = objeto de la ayuda",
  "calendario.clicFicha": "Haz clic para ver la ficha completa",
  "calendario.multiple": "Calendario múltiple: consulta las convocatorias específicas",
  "calendario.noActivaEn": "No activa en {a}",
  "calendario.sinPlazoEn": "Sin plazo conocido en {a}",
  "calendario.soloApertura": "Apertura {f} (sin fecha de cierre)",
  "calendario.soloCierre": "Cierre {f} (sin fecha de apertura)",

  // --- proximos ---
  "proximos.cierranEn": "Cierran en",
  "proximos.30dias": "30 días",
  "proximos.3meses": "3 meses",
  "proximos.6meses": "6 meses",
  "proximos.12meses": "12 meses",
  "proximos.todos": "Todos",
  "proximos.cierres.uno": "{n} cierre en el periodo",
  "proximos.cierres.varios": "{n} cierres en el periodo",
  "proximos.pulsaNombre": "Pulsa un nombre para ver su ficha",

  // --- alertas ---
  "alertas.titulo": "Descargar alertas",
  "alertas.intro": "Marca las convocatorias y descarga un archivo de calendario <code>.ics</code>. Se genera en tu equipo: no se envía ni se guarda ningún dato.",
  "alertas.marcadasDe": "{n} marcadas de {total} convocatorias con plazo futuro",
  "alertas.sinFechaNoAparecen": "{n} sin fecha futura no aparecen",
  "alertas.marcarTodas": "Marcar todas",
  "alertas.ninguna": "Ninguna",
  "alertas.cierreEl": "cierre {f}",
  "alertas.avisoEstimadas": "{n} de las marcadas tienen fecha estimada: sus eventos llevarán [{marca}] en el título.",
  "alertas.descargar.uno": "Descargar {n} alerta (.ics)",
  "alertas.descargar.varios": "Descargar {n} alertas (.ics)",
  "alertas.marcaUna": "Marca al menos una convocatoria",
  "alertas.descargado": "Archivo descargado: {n} convocatorias, {e} eventos. Ábrelo para añadirlos a tu calendario.",
  "alertas.queAnadir": "Qué añadir al calendario · avisos en días antes del cierre",
  "alertas.apertura": "Apertura",
  "alertas.cierre": "Cierre",
  "alertas.dias": "{n} d",
  "alertas.calendario": "Calendario que usas",
  "alertas.explicacionFormato": "Thunderbird, Outlook y Apple guardan los avisos como alarmas del evento de cierre. Google Calendar no importa alarmas, así que para él cada aviso se crea como un evento propio.",

  // --- ficha ---
  "ficha.cerrar": "Cerrar ficha",
  "ficha.descripcion": "Descripción",
  "ficha.enlaceOficial": "Convocatoria oficial en la web del organismo",
  "ficha.plazos": "Plazos",
  "ficha.proximoPlazo": "Próximo plazo",
  "ficha.ultima": "Última convocatoria",
  "ficha.plazosPorAnyo": "Plazos de solicitud por año",
  "ficha.noActiva": "No activa",
  "ficha.notasFechas": "Notas sobre las fechas",
  "ficha.perfil": "Perfil",
  "ficha.fuente": "Fuente",
  "ficha.alerta": "Alerta de calendario",
  "ficha.sinPlazoFuturo": "No hay un plazo futuro con fecha para esta convocatoria, así que no se puede generar una alerta.",
  "ficha.avisoEstimada": "Fecha {tipo}: los eventos llevarán [{marca}] en el título. Vuelve a descargarlos cuando se confirme.",
  "ficha.descargarAlerta": "Descargar alerta (.ics)",
  "ficha.alertaDescargada.uno": "Alerta descargada ({n} evento). Ábrela para añadirla a tu calendario.",
  "ficha.alertaDescargada.varios": "Alerta descargada ({n} eventos). Ábrela para añadirla a tu calendario.",


  // --- ics ---
  "ics.estimada": "ESTIMADA",
  "ics.plazo": "Plazo",
  "ics.atencion": "ATENCIÓN: fecha estimada; confírmala en la convocatoria oficial.",
  "ics.generado": "Generado por unMissedCallEndar ({centro}).",
  "ics.cierre": "Cierre",
  "ics.abre": "Abre",
  "ics.faltan.uno": "Falta 1 día",
  "ics.faltan.varios": "Faltan {n} días",
  "ics.alarma": "{faltan} para el cierre de {c}",
  "ics.manana": "Mañana cierra {c}",
  "ics.cierraEl": "Cierra el {f}.",
  "ics.calendario": "Convocatorias · {centro}",

  // --- datos ---
  "datos.fuentes": "Fuentes",
  "datos.ultimaActualizacion": "Última actualización",
  "datos.origenEmbebidos": "Datos embebidos (data/datos-embebidos.js) generados el {f}.",
  "datos.origenServidor": "CSV leídos directamente de la carpeta data/ del servidor.",
  "datos.convocatoriasYPlazos": "Convocatorias y plazos",
  "datos.convocatoriasHtml": "<code>data/convocatorias.csv</code> · {n} convocatorias, plazos {a0}–{a1}. Basado en el dataset abierto <em>Spanish National Research Council. General funding opportunities. Historical data of submission deadlines (2019–2026) and expected 2027 submission deadlines</em> (G. Espino Gómez, Zenodo, <a href=\"https://doi.org/10.5281/zenodo.24747642\" target=\"_blank\" rel=\"noopener\">doi:10.5281/zenodo.24747642</a>, CC BY 4.0).",
  "datos.traducciones": "Traducciones",
  "datos.traduccionesHtml": "Los nombres de convocatorias y organismos no se traducen. Las descripciones en catalán e inglés están en <code>data/traducciones_convocatorias.csv</code>; la interfaz, en <code>src/i18n/</code>. Primera traducción hecha con IA, pendiente de revisión.",
  "datos.comoFecha": "Cómo se calcula la próxima fecha",
  "datos.pasoAbierta": "hoy está dentro de un plazo publicado.",
  "datos.pasoConfirmada": "plazo publicado que aún no ha cerrado (columnas del año; en «AAAA Status», «Confirmed by the funding body» o vacío).",
  "datos.pasoOrganismo": "fecha anunciada por el financiador en un calendario o programa de trabajo, sin convocatoria abierta («AAAA Status» = «Estimate by the funding body»).",
  "datos.pasoNaive": "mismas fechas que la edición anterior, un año después: escritas en el CSV («AAAA Status» = «Estimate based on previous year») o calculadas por el catálogo si no hay nada. No se estima si el último año fue «NOT ACTIVE» o la convocatoria está descontinuada.",
  "datos.nuncaAmbas": "Nunca hay a la vez fecha estimada y confirmada para el mismo año: la confirmada sustituye a la estimación.",
  "datos.perfiles": "Cómo se asigna el perfil",
  "datos.perfilesHtml": "La columna <code>Profile</code> de <code>data/convocatorias.csv</code> indica para qué etapa está pensada cada ayuda: <code>Predoc</code>, <code>Postdoc</code> o las dos (<code>Predoc|Postdoc</code>). Si está vacía, la ayuda sólo aparece en «General», que muestra todas.",
  "datos.perfilesCriterio": "Criterio: todas las becas predoctorales y postdoctorales, más las ayudas de otros objetos dirigidas a esa etapa (MSCA Doctoral Networks y Postdoctoral Fellowships, ERC, movilidad del CSIC…). Se asigna a mano y se corrige editando el CSV.",
  "datos.perfilesCuenta": "{p} ayudas con perfil Predoc · {d} con perfil Postdoc · {n} sólo en General.",
  "datos.calidad": "Calidad de los datos",
  "datos.cuentaAvisos": "{e} errores · {a} avisos · {i} notas",
  "datos.calidadIntro": "Comprobaciones automáticas al cargar. Los errores impiden usar un dato; los avisos y notas conviene revisarlos en el CSV correspondiente.",
  "datos.nivelError": "Error",
  "datos.nivelAviso": "Aviso",
  "datos.nivelNota": "Nota",
  "datos.sinIncidencias": "Sin incidencias: todos los datos se han leído correctamente.",
  "datos.erroresDatos": "Errores en los datos",
  "datos.actualizar": "Actualizar los datos",
  "datos.actualizarHtml": "Edita los CSV de la carpeta <code>data/</code> (UTF-8, separador «;»). Después ejecuta <code>python3 tools/build_embedded_data.py</code> para regenerar <code>data/datos-embebidos.js</code> (necesario si el catálogo se abre con doble clic) y <code>python3 tools/build_open_data.py</code> para actualizar los datos normalizados de <code>data/open/</code>. Instrucciones en <code>docs/updating-data.md</code>.",
  "datos.origen": "Origen de la herramienta",
  "datos.origenTexto": "unMissedCallEndar se originó en el Instituto de Microelectrónica de Barcelona (IMB-CNM, CSIC) debido al creciente número de proyectos y de concurrencia a oportunidades de financiación. Ha permitido automatizar tareas y mejorar la planificación, la concurrencia y la eficiencia general del centro. El proyecto se engloba dentro de las mejoras estructurales de la Unidad de Excelencia María de Maeztu CEX2023-001397-M, financiada por MICIU/AEI/10.13039/501100011033.",

  // --- aviso ---
  "aviso.vacio": "El archivo está vacío o no se ha podido leer.",
  "aviso.sinNombre": "Fila {linea}: falta el nombre (columna Call). Se ignora la fila.",
  "aviso.sinId": "{c}: sin ID; se usa «{id}». Conviene fijarlo en el CSV para que no cambie.",
  "aviso.idRepetido": "{c}: el ID «{id}» está repetido. Se le añade un sufijo.",
  "aviso.categoriaDesconocida": "{c}: la categoría «{cat}» no está en src/configuracion.js; se mostrará en gris.",
  "aviso.fechaNoValida": "{c}, {a}: fecha no válida («{v}»). Formato esperado dd/mm/aaaa.",
  "aviso.cierreAntes": "{c}, {a}: el cierre ({ci}) es anterior a la apertura ({ap}). Se ignora ese año.",
  "aviso.plazoLargo": "{c}, {a}: plazo de más de 13 meses ({ap} – {ci}). Revisa si es correcto.",
  "aviso.anyoRaro": "{c}: la apertura de la columna {a} cae en {b}. Revisa el año.",
  "aviso.soloApertura": "{c}, {a}: sólo hay apertura; se dibuja como plazo incompleto.",
  "aviso.soloCierre": "{c}, {a}: sólo hay cierre; se dibuja como plazo incompleto.",
  "aviso.proximaNoValida": "{c}: fecha de próxima convocatoria no válida. Formato dd/mm/aaaa.",
  "aviso.proximaSinEstado": "{c}: hay fecha próxima sin «Next window status»; se trata como «Estimada (prevista por organismo)».",
  "aviso.proximaDuplicada": "{c}: la próxima convocatoria ({a}) ya tiene fechas en la columna del año; se ignoran las columnas «Next window».",
  "aviso.estadoDesconocido": "{c}, {a}: estado «{v}» no reconocido; las fechas se tratan como publicadas.",
  "aviso.estadoContradice": "{c}, {a}: el estado «{v}» indica que no hay plazo, pero hay fechas; se ignoran las fechas.",
  "aviso.estadoSinFechas": "{c}, {a}: estado «{v}» pero sin fechas.",
  "aviso.estimadaPasada": "{c}: la fecha estimada de {a} ({f}) ya ha pasado. Comprueba si se convocó, anota las fechas reales y cambia «{a} Status».",
  "aviso.pendienteActualizar": "{c}: según el año anterior debía haber cerrado el {f} y no hay fechas de {a}. Comprueba si se convocó y anota las fechas (o NOT ACTIVE).",
  "aviso.sinTraduccion": "{c}: falta la descripción en {l}; se muestra en castellano.",
  "aviso.traduccionIdInexistente": "El ID «{id}» no existe en convocatorias.csv.",
  "aviso.perfilDesconocido": "{c}: perfil «{v}» no reconocido. Valores admitidos: Predoc y Postdoc, separados por «|».",
  "aviso.plazosDesparejados": "{c}: en {a} el número de fechas separadas por «|» no coincide entre apertura, cierre y estado.",

  // --- error ---
  "error.sinDatos": "No se encuentran los datos. Falta data/datos-embebidos.js o el catálogo no puede leer la carpeta data/.",
  "error.cargar": "No se han podido cargar los datos.",
  "error.mostrar": "El catálogo ha encontrado un error al mostrarse.",
  "error.ayudaHtml": "Si has abierto el catálogo con doble clic, comprueba que existe <code>data/datos-embebidos.js</code> (se genera con <code>python3 tools/build_embedded_data.py</code>)."
};
