/* =============================================================================
   idiomas/ca.js — Textos de la interfaz en catalán
   -----------------------------------------------------------------------------
   Mismas claves en es.js, ca.js y en.js. {marcadores} = datos que se insertan.
   Las claves terminadas en «Html» pueden llevar etiquetas <code>, <em>, <strong>.
   Los nombres de convocatorias y organismos NO se traducen (no están aquí).
   ========================================================================== */
Catalogo.IDIOMAS = Catalogo.IDIOMAS || {};
Catalogo.IDIOMAS.ca = {

  // --- app ---
  "app.tituloPagina": "noMissedCallEndar · {centro}",
  "app.nombre": "noMissedCallEndar",
  "app.saltar": "Salta al contingut",

  // --- cabecera ---
  "cabecera.logo": "Web de {centroNombre} (s'obre en una altra pestanya)",
  "cabecera.actualizados": "Dades actualitzades:",
  "cabecera.verFuentes": "Mostra d'on surten les dades",
  "cabecera.idioma": "Idioma",

  // --- pestanas ---
  "pestanas.aria": "Vistes del catàleg",
  "pestanas.catalogo": "Catàleg",
  "pestanas.calendario": "Calendari de terminis",
  "pestanas.proximos": "Propers terminis",
  "pestanas.alertas": "Alertes",
  "pestanas.datos": "Sobre les dades",

  // --- pie ---
  "pie.texto": "{unidad} · {centro} · Versió 2.6.0. Dates orientatives: consulta sempre la convocatòria oficial abans de planificar una sol·licitud.",
  "pie.datos": "Dades de convocatòries: G. Espino Gómez, conjunt de dades obert a Zenodo (doi:10.5281/zenodo.24747642, CC BY 4.0). Codi obert, vegeu el README. Eina originada a l'IMB-CNM (CSIC), María de Maeztu CEX2023-001397-M (MICIU/AEI/10.13039/501100011033).",

  // --- comun ---
  "comun.objeto": "Objecte de l'ajut",
  "comun.organismo": "Organisme",
  "comun.anyo": "Any",
  "comun.sinDatos": "Sense dades",
  "comun.sinFecha": "sense data",
  "comun.sinClasificar": "Sense classificar",
  "comun.abrirFicha": "Obre la fitxa",

  // --- fecha ---
  "fecha.meses": ["gen", "febr", "març", "abr", "maig", "juny", "jul", "ag", "set", "oct", "nov", "des"],
  "fecha.mesesLargos": ["gener", "febrer", "març", "abril", "maig", "juny", "juliol", "agost", "setembre", "octubre", "novembre", "desembre"],
  "fecha.larga": "{d} de {m} de {a}",
  "fecha.desde": "des del {f}",
  "fecha.hasta": "fins al {f}",
  "fecha.hoy": "Avui",
  "fecha.manana": "Demà",
  "fecha.enDias": "D'aquí a {n} dies",
  "fecha.cierraHoy": "tanca avui",
  "fecha.cierraManana": "tanca demà",
  "fecha.cierraEn": "tanca d'aquí a {n} dies",

  // --- tipo ---
  "tipo.pasada": "Termini passat",
  "tipo.confirmada": "Confirmada",
  "tipo.organismo": "Estimada (prevista per l'organisme)",
  "tipo.naive": "Estimada (aproximació any anterior)",
  "tipo.pasadaAyuda": "Data confirmada d'un termini que ja ha acabat.",
  "tipo.confirmadaAyuda": "Data confirmada als textos de la convocatòria publicada de l'ajut.",
  "tipo.organismoAyuda": "L'organisme ha compartit notícies o calendaris amb una previsió de dates, però encara no hi ha text de convocatòria.",
  "tipo.naiveAyuda": "Predicció: com que les convocatòries solen ser estables, se suposa que s'obriran més o menys en les mateixes dates (dia i mes) que l'any anterior.",

  // --- estado ---
  "estado.abierta": "Oberta",
  "estado.confirmada": "Confirmada",
  "estado.organismo": "Estimada (prevista per l'organisme)",
  "estado.naive": "Estimada (aproximació any anterior)",
  "estado.no-activa": "No activa l'últim any",
  "estado.descontinuada": "Descontinuada",
  "estado.compleja": "Calendari múltiple",
  "estado.sin-fecha": "Sense data",
  "estado.abiertaCierra": "Oberta · {cuando}",
  "estado.variasAlAnyo": "Diverses convocatòries a l'any",

  // --- filtros ---
  "filtros.buscar": "Cerca",
  "filtros.buscarPlaceholder": "Cerca convocatòries",
  "filtros.plazo": "Termini",
  "filtros.otras": "Altres",
  "filtros.cuenta": "{n} de {total} convocatòries",
  "filtros.quitar": "Treu els filtres",
  "perfil.titulo": "Perfil",
  "perfil.aria": "Perfil: mostra només els ajuts pensats per a la teva etapa",
  "perfil.general": "General",
  "perfil.predoc": "Predoc",
  "perfil.postdoc": "Postdoc",
  "perfil.generalDesc": "Tots els ajuts",
  "perfil.predocDesc": "Doctorat i mobilitat predoctoral",
  "perfil.postdocDesc": "Contractes, beques i mobilitat postdoctoral",

  // --- ayuda ---
  "ayuda.titulo": "Com funciona la cerca",
  "ayuda.donde": "Cerca en el nom (curt i complet), la descripció, l'objecte de l'ajut, l'organisme i el perfil (predoc, postdoc), en qualsevol dels tres idiomes.",
  "ayuda.variasPalabrasHtml": "Si escrius diverses paraules, han d'aparèixer <em>totes</em>, en qualsevol ordre: «postdoc aei» troba els ajuts postdoctorals de l'AEI.",
  "ayuda.mayusculas": "No distingeix majúscules ni accents, i troba parts de paraula: «predoc» troba «predoctorals».",
  "ayuda.combina": "Es combina amb el perfil triat i amb els filtres de la dreta.",

  // --- opciones ---
  "opciones.compacta": "Compacta",
  "opciones.vista": "Vista",
  "opciones.compactaTitulo": "Només els objectes de l'ajut, sense desplegar",
  "opciones.expandida": "Expandida",
  "opciones.expandidaTitulo": "Tots els ajuts de cada objecte",
  "opciones.agruparPor": "Agrupa per",
  "opciones.objeto": "Objecte",
  "opciones.ordenar": "Ordena",
  "opciones.proximoPlazo": "Proper termini",
  "opciones.nombre": "Nom",

  // --- catalogo ---
  "catalogo.prevista": "Prevista",
  "catalogo.ultima": "Última",
  "catalogo.mostrar": "Mostra els ajuts de {g}",
  "catalogo.ocultar": "Amaga els ajuts de {g}",
  "catalogo.pista": "Prem un objecte de l'ajut per veure'n les convocatòries. A cada targeta, passa-hi el ratolí per veure les dates.",
  "catalogo.pistaBusqueda": "Amb una cerca escrita es despleguen tots els resultats.",

  // --- vacio ---
  "vacio.convocatorias": "Cap convocatòria no coincideix amb els filtres.",
  "vacio.calendarioAnyo": "Cap convocatòria no coincideix amb els filtres o té termini el {a}.",
  "vacio.proximos": "No hi ha tancaments en aquest període amb els filtres actuals.",
  "vacio.alertas": "Cap convocatòria amb termini futur no coincideix amb els filtres.",

  // --- calendario ---
  "calendario.hoy": "Avui",
  "calendario.anyoAnterior": "Any anterior",
  "calendario.anyoSiguiente": "Any següent",
  "calendario.alejar": "Allunya",
  "calendario.acercar": "Apropa",
  "calendario.anyoCompleto": "Any complet",
  "calendario.verAnteriores": "Mostra els {n} anys anteriors",
  "calendario.soloConPlazo": "Només amb termini el {a}",
  "calendario.leyenda": "Llegenda de terminis",
  "calendario.anyosAnteriores": "Anys anteriors",
  "calendario.colorObjeto": "Color = objecte de l'ajut",
  "calendario.clicFicha": "Fes clic per veure la fitxa completa",
  "calendario.multiple": "Calendari múltiple: consulta les convocatòries específiques",
  "calendario.noActivaEn": "No activa el {a}",
  "calendario.sinPlazoEn": "Sense termini conegut el {a}",
  "calendario.soloApertura": "Obertura {f} (sense data de tancament)",
  "calendario.soloCierre": "Tancament {f} (sense data d'obertura)",

  // --- proximos ---
  "proximos.cierranEn": "Tanquen en",
  "proximos.30dias": "30 dies",
  "proximos.3meses": "3 mesos",
  "proximos.6meses": "6 mesos",
  "proximos.12meses": "12 mesos",
  "proximos.todos": "Tots",
  "proximos.cierres.uno": "{n} tancament en el període",
  "proximos.cierres.varios": "{n} tancaments en el període",
  "proximos.pulsaNombre": "Prem un nom per veure la fitxa",

  // --- alertas ---
  "alertas.titulo": "Descarrega alertes",
  "alertas.intro": "Marca les convocatòries i descarrega un fitxer de calendari <code>.ics</code>. Es genera al teu ordinador: no s'envia ni es desa cap dada.",
  "alertas.marcadasDe": "{n} marcades de {total} convocatòries amb termini futur",
  "alertas.sinFechaNoAparecen": "{n} sense data futura no hi apareixen",
  "alertas.marcarTodas": "Marca-les totes",
  "alertas.ninguna": "Cap",
  "alertas.cierreEl": "tancament {f}",
  "alertas.avisoEstimadas": "{n} de les marcades tenen data estimada: els seus esdeveniments portaran [{marca}] al títol.",
  "alertas.descargar.uno": "Descarrega {n} alerta (.ics)",
  "alertas.descargar.varios": "Descarrega {n} alertes (.ics)",
  "alertas.marcaUna": "Marca almenys una convocatòria",
  "alertas.descargado": "Fitxer descarregat: {n} convocatòries, {e} esdeveniments. Obre'l per afegir-los al teu calendari.",
  "alertas.queAnadir": "Què cal afegir al calendari · avisos en dies abans del tancament",
  "alertas.apertura": "Obertura",
  "alertas.cierre": "Tancament",
  "alertas.dias": "{n} d",
  "alertas.calendario": "Calendari que fas servir",
  "alertas.explicacionFormato": "Thunderbird, Outlook i Apple desen els avisos com a alarmes de l'esdeveniment de tancament. Google Calendar no importa alarmes, així que per a aquest calendari cada avís es crea com un esdeveniment propi.",

  // --- ficha ---
  "ficha.cerrar": "Tanca la fitxa",
  "ficha.descripcion": "Descripció",
  "ficha.enlaceOficial": "Convocatòria oficial al web de l'organisme",
  "ficha.plazos": "Terminis",
  "ficha.proximoPlazo": "Proper termini",
  "ficha.ultima": "Última convocatòria",
  "ficha.plazosPorAnyo": "Terminis de sol·licitud per any",
  "ficha.noActiva": "No activa",
  "ficha.notasFechas": "Notes sobre les dates",
  "ficha.perfil": "Perfil",
  "ficha.fuente": "Font",
  "ficha.alerta": "Alerta de calendari",
  "ficha.sinPlazoFuturo": "No hi ha cap termini futur amb data per a aquesta convocatòria, així que no es pot generar una alerta.",
  "ficha.avisoEstimada": "Data {tipo}: els esdeveniments portaran [{marca}] al títol. Torna-los a descarregar quan es confirmi.",
  "ficha.descargarAlerta": "Descarrega l'alerta (.ics)",
  "ficha.alertaDescargada.uno": "Alerta descarregada ({n} esdeveniment). Obre-la per afegir-la al teu calendari.",
  "ficha.alertaDescargada.varios": "Alerta descarregada ({n} esdeveniments). Obre-la per afegir-la al teu calendari.",


  // --- ics ---
  "ics.estimada": "ESTIMADA",
  "ics.plazo": "Termini",
  "ics.atencion": "ATENCIÓ: data estimada; confirma-la a la convocatòria oficial.",
  "ics.generado": "Generat per noMissedCallEndar ({centro}).",
  "ics.cierre": "Tancament",
  "ics.abre": "Obre",
  "ics.faltan.uno": "Falta 1 dia",
  "ics.faltan.varios": "Falten {n} dies",
  "ics.alarma": "{faltan} per al tancament de {c}",
  "ics.manana": "Demà tanca {c}",
  "ics.cierraEl": "Tanca el {f}.",
  "ics.calendario": "Convocatòries · {centro}",

  // --- datos ---
  "datos.fuentes": "Fonts",
  "datos.ultimaActualizacion": "Última actualització",
  "datos.origenEmbebidos": "Dades incrustades (data/datos-embebidos.js) generades el {f}.",
  "datos.origenServidor": "CSV llegits directament de la carpeta data/ del servidor.",
  "datos.convocatoriasYPlazos": "Convocatòries i terminis",
  "datos.convocatoriasHtml": "<code>data/convocatorias.csv</code> · {n} convocatòries, terminis {a0}–{a1}. Basat en el conjunt de dades obert <em>Spanish National Research Council. General funding opportunities. Historical data of submission deadlines (2019–2026) and expected 2027 submission deadlines</em> (G. Espino Gómez, Zenodo, <a href=\"https://doi.org/10.5281/zenodo.24747642\" target=\"_blank\" rel=\"noopener\">doi:10.5281/zenodo.24747642</a>, CC BY 4.0).",
  "datos.traducciones": "Traduccions",
  "datos.traduccionesHtml": "Els noms de convocatòries i organismes no es tradueixen. Les descripcions en català i anglès són a <code>data/traducciones_convocatorias.csv</code>; la interfície, a <code>src/i18n/</code>. Primera traducció feta amb IA, pendent de revisió.",
  "datos.comoFecha": "Com es calcula la propera data",
  "datos.pasoAbierta": "avui és dins d'un termini publicat.",
  "datos.pasoConfirmada": "termini publicat que encara no s'ha tancat (columnes de l'any; a «AAAA Status», «Confirmed by the funding body» o buit).",
  "datos.pasoOrganismo": "data anunciada pel finançador en un calendari o programa de treball, sense convocatòria oberta («AAAA Status» = «Estimate by the funding body»).",
  "datos.pasoNaive": "mateixes dates que l'edició anterior, un any després: escrites al CSV («AAAA Status» = «Estimate based on previous year») o calculades pel catàleg si no hi ha res. No s'estima si l'últim any va ser «NOT ACTIVE» o la convocatòria està descontinuada.",
  "datos.nuncaAmbas": "Mai no hi ha alhora data estimada i confirmada per al mateix any: la confirmada substitueix l'estimació.",
  "datos.perfiles": "Com s'assigna el perfil",
  "datos.perfilesHtml": "La columna <code>Profile</code> de <code>data/convocatorias.csv</code> indica per a quina etapa està pensat cada ajut: <code>Predoc</code>, <code>Postdoc</code> o totes dues (<code>Predoc|Postdoc</code>). Si és buida, l'ajut només apareix a «General», que els mostra tots.",
  "datos.perfilesCriterio": "Criteri: totes les beques predoctorals i postdoctorals, més els ajuts d'altres objectes adreçats a aquesta etapa (MSCA Doctoral Networks i Postdoctoral Fellowships, ERC, mobilitat del CSIC…). S'assigna a mà i es corregeix editant el CSV.",
  "datos.perfilesCuenta": "{p} ajuts amb perfil Predoc · {d} amb perfil Postdoc · {n} només a General.",
  "datos.calidad": "Qualitat de les dades",
  "datos.cuentaAvisos": "{e} errors · {a} avisos · {i} notes",
  "datos.calidadIntro": "Comprovacions automàtiques en carregar. Els errors impedeixen fer servir una dada; convé revisar els avisos i les notes al CSV corresponent.",
  "datos.nivelError": "Error",
  "datos.nivelAviso": "Avís",
  "datos.nivelNota": "Nota",
  "datos.sinIncidencias": "Sense incidències: totes les dades s'han llegit correctament.",
  "datos.erroresDatos": "Errors a les dades",
  "datos.actualizar": "Actualitzar les dades",
  "datos.actualizarHtml": "Edita els CSV de la carpeta <code>data/</code> (UTF-8, separador «;»). Després executa <code>python3 tools/build_embedded_data.py</code> per regenerar <code>data/datos-embebidos.js</code> (necessari si el catàleg s'obre amb doble clic) i <code>python3 tools/build_open_data.py</code> per actualitzar les dades normalitzades de <code>data/open/</code>. Instruccions a <code>docs/updating-data.md</code>.",
  "datos.origen": "Origen de l'eina",
  "datos.origenTexto": "noMissedCallEndar es va originar a l'Institut de Microelectrònica de Barcelona (IMB-CNM, CSIC) a causa del creixent nombre de projectes i de concurrència a oportunitats de finançament. Ha permès automatitzar tasques i millorar la planificació, la concurrència i l'eficiència general del centre. El projecte s'emmarca dins de les millores estructurals de la Unitat d'Excel·lència María de Maeztu CEX2023-001397-M, finançada per MICIU/AEI/10.13039/501100011033.",

  // --- aviso ---
  "aviso.vacio": "El fitxer és buit o no s'ha pogut llegir.",
  "aviso.sinNombre": "Fila {linea}: falta el nom (columna Call). Es descarta la fila.",
  "aviso.sinId": "{c}: sense ID; es fa servir «{id}». Convé fixar-lo al CSV perquè no canviï.",
  "aviso.idRepetido": "{c}: l'ID «{id}» està repetit. S'hi afegeix un sufix.",
  "aviso.categoriaDesconocida": "{c}: la categoria «{cat}» no és a src/configuracion.js; es mostrarà en gris.",
  "aviso.fechaNoValida": "{c}, {a}: data no vàlida («{v}»). Format esperat dd/mm/aaaa.",
  "aviso.cierreAntes": "{c}, {a}: el tancament ({ci}) és anterior a l'obertura ({ap}). Es descarta aquest any.",
  "aviso.plazoLargo": "{c}, {a}: termini de més de 13 mesos ({ap} – {ci}). Revisa si és correcte.",
  "aviso.anyoRaro": "{c}: l'obertura de la columna {a} cau el {b}. Revisa l'any.",
  "aviso.soloApertura": "{c}, {a}: només hi ha obertura; es dibuixa com a termini incomplet.",
  "aviso.soloCierre": "{c}, {a}: només hi ha tancament; es dibuixa com a termini incomplet.",
  "aviso.proximaNoValida": "{c}: data de propera convocatòria no vàlida. Format dd/mm/aaaa.",
  "aviso.proximaSinEstado": "{c}: hi ha data propera sense «Next window status»; es tracta com a «Estimada (prevista per l'organisme)».",
  "aviso.proximaDuplicada": "{c}: la propera convocatòria ({a}) ja té dates a la columna de l'any; es descarten les columnes «Next window».",
  "aviso.estadoDesconocido": "{c}, {a}: estat «{v}» no reconegut; les dates es tracten com a publicades.",
  "aviso.estadoContradice": "{c}, {a}: l'estat «{v}» indica que no hi ha termini, però hi ha dates; s'ignoren les dates.",
  "aviso.estadoSinFechas": "{c}, {a}: estat «{v}» però sense dates.",
  "aviso.estimadaPasada": "{c}: la data estimada del {a} ({f}) ja ha passat. Comprova si es va convocar, anota'n les dates reals i canvia «{a} Status».",
  "aviso.pendienteActualizar": "{c}: segons l'any anterior havia d'haver tancat el {f} i no hi ha dates del {a}. Comprova si es va convocar i anota'n les dates (o NOT ACTIVE).",
  "aviso.sinTraduccion": "{c}: falta la descripció en {l}; es mostra en castellà.",
  "aviso.traduccionIdInexistente": "L'ID «{id}» no existeix a convocatorias.csv.",
  "aviso.perfilDesconocido": "{c}: perfil «{v}» no reconegut. Valors admesos: Predoc i Postdoc, separats per «|».",
  "aviso.plazosDesparejados": "{c}: el {a} el nombre de dates separades per «|» no coincideix entre obertura, tancament i estat.",

  // --- error ---
  "error.sinDatos": "No es troben les dades. Falta data/datos-embebidos.js o el catàleg no pot llegir la carpeta data/.",
  "error.cargar": "No s'han pogut carregar les dades.",
  "error.mostrar": "El catàleg ha trobat un error en mostrar-se.",
  "error.ayudaHtml": "Si has obert el catàleg amb doble clic, comprova que existeix <code>data/datos-embebidos.js</code> (es genera amb <code>python3 tools/build_embedded_data.py</code>)."
};
