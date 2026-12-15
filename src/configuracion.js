/*
                                 __  __ _               _
    .--o-------o--.    _  _ _ _ |  \/  (_)______ ___ __| |
    |=============|   | || | ' \| |\/| | (_-<_-</ -_) _` |
    | . . . . . . |    \_,_|_||_|_|  |_|_/__/__/\___\__,_|
    | . . . . . . |     ___      _ _ ___         _
    | . . .(*). . |    / __|__ _| | | __|_ _  __| |__ _ _ _
    | . . . . . . |   | (__/ _` | | | _|| ' \/ _` / _` | '_|
    '-------------'    \___\__,_|_|_|___|_||_\__,_\__,_|_|
      a user-centred calendar of fragmented public research funding
*/
/* =============================================================================
   configuracion.js — Parámetros editables del catálogo
   -----------------------------------------------------------------------------
   Este es el ÚNICO archivo de código que debería tocarse para adaptar el
   catálogo a otro centro: textos, colores por categoría, avisos por defecto y
   rutas de los archivos de datos. No contiene lógica.
   ========================================================================== */
window.Catalogo = window.Catalogo || {};

Catalogo.CONFIG = {

  // --- Identidad del centro u organización -----------------------------------
  // El catálogo no está ligado a ningún centro. Sustituye estos valores por los
  // de tu organización (centro de investigación, universidad, empresa…). Se
  // usan en la cabecera, el título de la pestaña, el pie y los avisos .ics
  // (marcadores {centro}, {centroNombre} y {unidad} de src/i18n/).
  // El resto de textos de la interfaz, en los tres idiomas, está en src/i18n/.
  centro: '[Nombre del centro]',                     // nombre corto o siglas
  centroNombre: '[Nombre completo del centro o empresa]',
  unidad: '[Unidad o servicio]',                     // p. ej. «Oficina de Proyectos»; '' para omitirla
  centroWeb: '',                                     // web a la que enlaza el logo; '' = sin enlace
  logo: 'assets/img/logo-centro.svg',                // logo principal (sustituye el archivo o cambia la ruta)
  logoSecundario: '',                                // segundo logo opcional (p. ej. organismo matriz); '' = ninguno

  // --- Rutas de los datos (relativas a index.html) ---------------------------
  // Si el catálogo se sirve desde un servidor web (GitHub Pages, SACO, etc.) se
  // leen directamente estos CSV. Si se abre con doble clic (file://) el
  // navegador no permite leerlos y se usa data/datos-embebidos.js.
  archivos: {
    convocatorias: 'data/convocatorias.csv',
    traducciones: 'data/traducciones_convocatorias.csv'
  },

  // --- Avisos de calendario (.ics) por defecto: días antes del cierre --------
  avisosPorDefecto: [90, 60, 30, 15, 7, 3, 1],
  horaAviso: 9,            // hora local a la que suenan los avisos
  anyosHistorico: 5,       // años previos que se dibujan en el calendario

  // --- Familias de color ----------------------------------------------------
  // El color identifica la FAMILIA (7 tonos validados para daltonismo en este
  // orden). Las categorías de una misma familia usan matices del mismo tono y
  // siempre llevan su nombre escrito: el color nunca es la única pista.
  // Cada nombre lleva su traducción: ca (catalán) y en (inglés).
  familias: [
    { id: 'talento',        nombre: 'Talento y contratación',                  ca: 'Talent i contractació',                 en: 'Talent and recruitment' },
    { id: 'nacional',       nombre: 'Proyectos de I+D+i',                      ca: "Projectes d'R+D+I",                     en: 'R&D&I projects' },
    { id: 'europa',         nombre: 'Programas europeos',                      ca: 'Programes europeus',                    en: 'European programmes' },
    { id: 'transferencia',  nombre: 'Transferencia y emprendimiento',          ca: 'Transferència i emprenedoria',          en: 'Knowledge transfer and entrepreneurship' },
    { id: 'internacional',  nombre: 'Internacionalización',                    ca: 'Internacionalització',                  en: 'Internationalisation' },
    { id: 'capacidades',    nombre: 'Infraestructuras y ayudas estructurales', ca: 'Infraestructures i ajuts estructurals', en: 'Infrastructure and institutional support' },
    { id: 'sociedad',       nombre: 'Ciencia y sociedad',                      ca: 'Ciència i societat',                    en: 'Science and society' }
  ],

  // --- Categorías (Nivel 1: objeto de la ayuda) -----------------------------
  // "nombre" debe coincidir con la columna Category del CSV de convocatorias
  // (se compara sin tildes ni mayúsculas) y es la clave interna; «ca» y «en»
  // son [nombre, nombre corto] traducidos. El orden de esta lista es el orden
  // en que aparecen las secciones. Una categoría nueva que no esté aquí se
  // mostrará en gris y aparecerá un aviso en la pestaña «Datos».
  categorias: [
    { nombre: 'Becas Predoctorales',                                   corto: 'Predoctorales',      familia: 'talento',       color: '#2a78d6',
      ca: ['Beques predoctorals', 'Predoctorals'], en: ['Predoctoral fellowships', 'Predoctoral'] },
    { nombre: 'Becas Postdoctorales',                                  corto: 'Postdoctorales',     familia: 'talento',       color: '#1c5cab',
      ca: ['Beques postdoctorals', 'Postdoctorals'], en: ['Postdoctoral fellowships', 'Postdoctoral'] },
    { nombre: 'Personal técnico de apoyo',                             corto: 'Personal técnico',   familia: 'talento',       color: '#5598e7',
      ca: ['Personal tècnic de suport', 'Personal tècnic'], en: ['Technical support staff', 'Technical staff'] },
    { nombre: 'Proyectos I+D+i',                                       corto: 'Proyectos I+D+i',    familia: 'nacional',      color: '#008300',
      ca: ["Projectes d'R+D+I", "Projectes d'R+D+I"], en: ['R&D&I projects', 'R&D&I projects'] },
    { nombre: 'Proyectos I+D+i Bilaterales',                           corto: 'Bilaterales',        familia: 'nacional',      color: '#3f9a33',
      ca: ["Projectes d'R+D+I bilaterals", 'Bilaterals'], en: ['Bilateral R&D&I projects', 'Bilateral'] },
    { nombre: 'Proyectos I+D+i en Partenariado Europeo',               corto: 'Partenariados',      familia: 'nacional',      color: '#78bd5a',
      ca: ["Projectes d'R+D+I en partenariat europeu", 'Partenariats'], en: ['European partnership R&D&I projects', 'Partnerships'] },
    { nombre: 'Proyectos Europeos (Pilar I - Ciencia Excelente)',      corto: 'HE Pilar I',         familia: 'europa',        color: '#4a3aa7',
      ca: ['Projectes europeus (Pilar I - Ciència Excel·lent)', 'HE Pilar I'], en: ['European projects (Pillar I - Excellent Science)', 'HE Pillar I'] },
    { nombre: 'Proyectos Europeos (Pilar II - Desafíos y competitividad industrial)', corto: 'HE Pilar II', familia: 'europa', color: '#6250d6',
      ca: ['Projectes europeus (Pilar II - Reptes mundials i competitivitat industrial)', 'HE Pilar II'], en: ['European projects (Pillar II - Global Challenges and European Industrial Competitiveness)', 'HE Pillar II'] },
    { nombre: 'Proyectos Europeos (Pilar III - Europa Innovadora)',    corto: 'HE Pilar III',       familia: 'europa',        color: '#8a7fe6',
      ca: ['Projectes europeus (Pilar III - Europa Innovadora)', 'HE Pilar III'], en: ['European projects (Pillar III - Innovative Europe)', 'HE Pillar III'] },
    { nombre: 'Otros programas europeos e internacionales',            corto: 'Otros europeos',     familia: 'europa',        color: '#a9a2ee',
      ca: ['Altres programes europeus i internacionals', 'Altres europeus'], en: ['Other European and international programmes', 'Other European'] },
    { nombre: 'Emprendimiento y empresas basadas en el conocimiento',  corto: 'Emprendimiento',     familia: 'transferencia', color: '#eb6834',
      ca: ['Emprenedoria i empreses basades en el coneixement', 'Emprenedoria'], en: ['Entrepreneurship and knowledge-based companies', 'Entrepreneurship'] },
    { nombre: 'Internacionalización (Movilidad)',                      corto: 'Movilidad',          familia: 'internacional', color: '#1baf7a',
      ca: ['Internacionalització (Mobilitat)', 'Mobilitat'], en: ['Internationalisation (Mobility)', 'Mobility'] },
    { nombre: 'Internacionalización (Redes de colaboración)',          corto: 'Redes',              familia: 'internacional', color: '#138a60',
      ca: ['Internacionalització (Xarxes de col·laboració)', 'Xarxes'], en: ['Internationalisation (Collaboration networks)', 'Networks'] },
    { nombre: 'Infraestructura y Equipamientos',                       corto: 'Infraestructura',    familia: 'capacidades',   color: '#eda100',
      ca: ['Infraestructura i equipaments', 'Infraestructura'], en: ['Infrastructure and equipment', 'Infrastructure'] },
    { nombre: 'Ayudas estructurales',                                  corto: 'Estructurales',      familia: 'capacidades',   color: '#c98500',
      ca: ['Ajuts estructurals', 'Estructurals'], en: ['Institutional support', 'Institutional'] },
    { nombre: 'Comunicación y divulgación',                            corto: 'Divulgación',        familia: 'sociedad',      color: '#e87ba4',
      ca: ['Comunicació i divulgació', 'Divulgació'], en: ['Science communication and outreach', 'Outreach'] },
    { nombre: 'Ciencia y asesoramiento político',                      corto: 'Ciencia y política', familia: 'sociedad',      color: '#d55181',
      ca: ['Ciència i assessorament polític', 'Ciència i política'], en: ['Science for policy', 'Science for policy'] }
  ],
  colorSinCategoria: '#8a8d96',

  // --- Perfiles (tercer nivel de clasificación, v2.5) ------------------------
  // Selector destacado en la barra de filtros. «valor» es el texto de la columna
  // Profile del CSV de convocatorias (varios separados por «|»). «General» no
  // filtra: muestra todas las ayudas. Los nombres y descripciones están en
  // src/i18n/ (claves perfil.<id> y perfil.<id>Desc).
  perfiles: [
    { id: 'general', valor: null },
    { id: 'predoc',  valor: 'Predoc' },
    { id: 'postdoc', valor: 'Postdoc' }
  ]
};
