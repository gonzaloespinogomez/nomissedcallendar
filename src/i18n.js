/* =============================================================================
   i18n.js — Idiomas del catálogo (castellano, catalán e inglés)
   -----------------------------------------------------------------------------
   · Los textos de la interfaz están en src/i18n/es.js, ca.js y en.js, con
     las MISMAS claves en los tres. El castellano es el idioma de referencia: si
     falta una clave en otro idioma, se muestra en castellano.
   · Los nombres propios (convocatorias y organismos) NO
     se traducen. Las descripciones de las convocatorias se traducen en
     data/traducciones_convocatorias.csv. Los objetos de la ayuda, en
     src/configuracion.js.
   · Idioma activo: el de la dirección (#…?lang=ca), si no el elegido la última
     vez en este navegador, si no el del navegador; por defecto, castellano.
   ========================================================================== */
window.Catalogo = window.Catalogo || {};

Catalogo.IDIOMAS = Catalogo.IDIOMAS || {};
Catalogo.LISTA_IDIOMAS = [
  { codigo: 'es', etiqueta: 'ES', nombre: 'Castellano', locale: 'es-ES' },
  { codigo: 'ca', etiqueta: 'CA', nombre: 'Català',     locale: 'ca-ES' },
  { codigo: 'en', etiqueta: 'EN', nombre: 'English',    locale: 'en-GB' }
];
Catalogo.idioma = 'es';

/* Texto traducido para una clave. Los {marcadores} se sustituyen por p.
   Ej.: Catalogo.t('filtros.cuenta', { n: 5, total: 80 }) */
Catalogo.t = function (clave, p) {
  const d = Catalogo.IDIOMAS[Catalogo.idioma] || {};
  let s = d[clave];
  if (s == null) s = (Catalogo.IDIOMAS.es || {})[clave];
  if (s == null) return clave;                 // clave inexistente: se ve para poder corregirla
  if (typeof s !== 'string') return s;
  // Marcadores disponibles en todos los textos: {centro}, {centroNombre}, {unidad}
  const CFG = Catalogo.CONFIG || {};
  const q = Object.assign({ centro: CFG.centro, centroNombre: CFG.centroNombre, unidad: CFG.unidad }, p || {});
  return s.replace(/\{(\w+)\}/g, function (m, k) { return q[k] != null ? q[k] : m; })
    .replace(/^\s*·\s*/, '').replace(/·\s*·/g, '·');   // por si {unidad} o {centro} están vacíos
};

// Singular o plural según n: busca «clave.uno» y «clave.varios»
Catalogo.tn = function (clave, n, p) {
  return Catalogo.t(clave + (n === 1 ? '.uno' : '.varios'), Object.assign({ n: n }, p || {}));
};

// Locale del idioma activo (para ordenar textos y formatear números)
Catalogo.locale = function () {
  const l = Catalogo.LISTA_IDIOMAS.find(function (x) { return x.codigo === Catalogo.idioma; });
  return l ? l.locale : 'es-ES';
};

// Decide el idioma inicial
Catalogo.idiomaInicial = function (desdeEnlace) {
  const validos = Catalogo.LISTA_IDIOMAS.map(function (x) { return x.codigo; });
  if (desdeEnlace && validos.indexOf(desdeEnlace) >= 0) return desdeEnlace;
  const guardado = Catalogo.util.leerPreferencia('idioma', null);
  if (guardado && validos.indexOf(guardado) >= 0) return guardado;
  const nav = String((navigator.languages && navigator.languages[0]) || navigator.language || 'es').slice(0, 2).toLowerCase();
  return validos.indexOf(nav) >= 0 ? nav : 'es';
};

// Cambia el idioma activo y aplica los textos fijos del HTML (atributos data-t)
Catalogo.fijarIdioma = function (codigo) {
  Catalogo.idioma = codigo;
  Catalogo.util.guardarPreferencia('idioma', codigo);
  document.documentElement.lang = codigo;
  document.title = Catalogo.t('app.tituloPagina');
  document.querySelectorAll('[data-t]').forEach(function (el) { el.textContent = Catalogo.t(el.dataset.t); });
  document.querySelectorAll('[data-t-title]').forEach(function (el) { el.title = Catalogo.t(el.dataset.tTitle); });
  document.querySelectorAll('[data-t-aria]').forEach(function (el) { el.setAttribute('aria-label', Catalogo.t(el.dataset.tAria)); });
  Catalogo.aplicarIdentidad();
};

// Logo(s), enlace y nombre del centro según CONFIG (el catálogo no lleva ninguno fijo)
Catalogo.aplicarIdentidad = function () {
  const CFG = Catalogo.CONFIG || {};
  const enlace = document.getElementById('logo-centro');
  const img = document.getElementById('logo-centro-img');
  if (img) {
    if (CFG.logo) img.src = CFG.logo;
    img.alt = CFG.centroNombre || CFG.centro || '';
  }
  if (enlace) {
    if (CFG.centroWeb) { enlace.href = CFG.centroWeb; enlace.target = '_blank'; enlace.rel = 'noopener'; }
    else { enlace.removeAttribute('href'); enlace.removeAttribute('title'); enlace.removeAttribute('aria-label'); }
  }
  const sec = document.getElementById('logo-secundario');
  if (sec) {
    if (CFG.logoSecundario) { sec.src = CFG.logoSecundario; sec.hidden = false; }
    else sec.hidden = true;
  }
};
