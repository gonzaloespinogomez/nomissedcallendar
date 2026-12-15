/* =============================================================================
   vista-datos.js — Vista «Sobre los datos»
   -----------------------------------------------------------------------------
   Transparencia: de dónde salen los datos, cuándo se actualizaron, cómo se
   estiman las fechas, cómo se asigna el perfil y qué problemas de calidad se
   han detectado al cargarlos.
   Nota: las claves terminadas en «Html» de los diccionarios contienen etiquetas
   HTML (<code>, <strong>…) y se insertan sin escapar.
   ========================================================================== */
window.Catalogo = window.Catalogo || {};

Catalogo.vistaDatos = (function () {
  const esc = Catalogo.util.esc, C = Catalogo.comp;
  const T = function (k, p) { return Catalogo.t(k, p); };

  function pintar(cont) {
    const m = Catalogo.app.modelo, CFG = Catalogo.CONFIG, app = Catalogo.app;
    const n = { error: 0, aviso: 0, info: 0 };
    m.avisos.forEach(function (a) { n[a.nivel]++; });
    const conPerfil = function (p) { return m.convocatorias.filter(function (c) { return c.perfiles.indexOf(p) >= 0; }).length; };
    const soloGeneral = m.convocatorias.filter(function (c) { return !c.perfiles.length; }).length;
    const anyos = m.anyosDatos;
    const nivel = { error: T('datos.nivelError'), aviso: T('datos.nivelAviso'), info: T('datos.nivelNota') };

    const listaAvisos = m.avisos.length
      ? '<ul class="lista-avisos">' + m.avisos.map(function (a) {
          return '<li class="av-' + a.nivel + '"><span class="av-nivel">' + esc(nivel[a.nivel]) + '</span><span class="av-fuente">' + esc(a.fuente) + '</span> ' + esc(Catalogo.textoAviso(a)) + '</li>';
        }).join('') + '</ul>'
      : '<p>' + esc(T('datos.sinIncidencias')) + '</p>';

    cont.innerHTML =
      '<div class="datos-rejilla">' +
      '<section class="datos-bloque">' +
        '<h2>' + esc(T('datos.fuentes')) + '</h2>' +
        '<dl class="datos-fuentes">' +
          '<div><dt>' + esc(T('datos.ultimaActualizacion')) + '</dt><dd><strong>' + esc(app.fechaDatos || T('comun.sinFecha')) + '</strong> · ' + esc(T(app.origenDatos.clave, app.origenDatos.p)) + '</dd></div>' +
          '<div><dt>' + esc(T('datos.convocatoriasYPlazos')) + '</dt><dd>' + T('datos.convocatoriasHtml', { n: m.convocatorias.length, a0: anyos[0], a1: anyos[anyos.length - 1] }) + '</dd></div>' +
          '<div><dt>' + esc(T('datos.traducciones')) + '</dt><dd>' + T('datos.traduccionesHtml') + '</dd></div>' +
        '</dl>' +
      '</section>' +
      '<section class="datos-bloque">' +
        '<h2>' + esc(T('datos.comoFecha')) + '</h2>' +
        '<ol class="datos-pasos">' +
          '<li><strong>' + esc(T('estado.abierta')) + '</strong>: ' + esc(T('datos.pasoAbierta')) + '</li>' +
          '<li>' + C.marca('confirmada') + '<strong>' + esc(Catalogo.TIPOS.confirmada.nombre) + '</strong>: ' + esc(T('datos.pasoConfirmada')) + '</li>' +
          '<li>' + C.marca('organismo') + '<strong>' + esc(Catalogo.TIPOS.organismo.nombre) + '</strong>: ' + esc(T('datos.pasoOrganismo')) + '</li>' +
          '<li>' + C.marca('naive') + '<strong>' + esc(Catalogo.TIPOS.naive.nombre) + '</strong>: ' + esc(T('datos.pasoNaive')) + '</li>' +
        '</ol>' +
        '<p>' + esc(T('datos.nuncaAmbas')) + '</p>' +
        '<h2>' + esc(T('datos.perfiles')) + '</h2>' +
        '<p>' + T('datos.perfilesHtml') + '</p>' +
        '<p>' + esc(T('datos.perfilesCriterio')) + '</p>' +
        '<p class="tenue">' + esc(T('datos.perfilesCuenta', { p: conPerfil('predoc'), d: conPerfil('postdoc'), n: soloGeneral })) + '</p>' +
      '</section>' +
      '<section class="datos-bloque datos-ancho">' +
        '<h2>' + esc(T('datos.calidad')) + ' <span class="cuenta-avisos">' + esc(T('datos.cuentaAvisos', { e: n.error, a: n.aviso, i: n.info })) + '</span></h2>' +
        '<p>' + esc(T('datos.calidadIntro')) + '</p>' +
        listaAvisos +
      '</section>' +
      '<section class="datos-bloque datos-ancho">' +
        '<h2>' + esc(T('datos.actualizar')) + '</h2>' +
        '<p>' + T('datos.actualizarHtml') + '</p>' +
      '</section>' +
      '<section class="datos-bloque datos-ancho">' +
        '<h2>' + esc(T('datos.origen')) + '</h2>' +
        '<p>' + esc(T('datos.origenTexto')) + '</p>' +
      '</section>' +
      '</div>';
  }

  return { pintar: pintar };
})();
