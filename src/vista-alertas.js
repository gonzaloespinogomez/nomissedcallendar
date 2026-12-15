/* =============================================================================
   vista-alertas.js — Vista: alertas de calendario
   -----------------------------------------------------------------------------
   Listado muy compacto (varias columnas, una línea por convocatoria) de todas
   las convocatorias con un plazo futuro, agrupadas por objeto de la ayuda.
   Se marcan las que interesan y se descargan juntas en un único archivo .ics.
   Las marcas se recuerdan en este navegador para la próxima visita.
   Es el único sitio con descarga masiva de alertas; en la ficha de cada
   convocatoria se puede descargar la suya.
   ========================================================================== */
window.Catalogo = window.Catalogo || {};

Catalogo.vistaAlertas = (function () {
  const U = Catalogo.util, C = Catalogo.comp, esc = U.esc, T = function (k, p) { return Catalogo.t(k, p); };

  // Convocatorias marcadas (id → true). Se guardan en el navegador (si se puede).
  const marcadas = U.leerPreferencia('alertas.marcadas', {});
  function guardar() { U.guardarPreferencia('alertas.marcadas', marcadas); }

  function item(x) {
    const c = x.c, v = x.v;
    const abierta = c.abierta && c.abierta.cierre === v.cierre;
    const tipo = abierta ? T('estado.abierta') : Catalogo.TIPOS[v.tipo].nombre;
    return '<label class="al-item" title="' + esc(c.nombre + ' · ' + c.organismo + ' · ' + T('alertas.cierreEl', { f: U.fmtFecha(v.cierre) }) + ' · ' + tipo) + '">' +
      '<input type="checkbox" class="al-check" data-id="' + esc(c.id) + '"' + (marcadas[c.id] ? ' checked' : '') + '>' +
      '<span class="al-nombre">' + esc(c.nombre) + '</span>' +
      '<span class="al-fecha">' + (abierta ? '<span class="abierta-txt">' + U.fmtFecha(v.cierre, false) + '</span>' : C.marca(v.tipo) + U.fmtFecha(v.cierre, false)) + '</span>' +
    '</label>';
  }

  function pintar(cont, lista) {
    // Todas las convocatorias con plazo futuro (sin límite de tiempo)
    const items = Catalogo.vistaProximos.candidatas(lista, 0);
    const sinFecha = lista.length - items.length;
    const seleccion = items.filter(function (x) { return marcadas[x.c.id]; });
    const estimadas = seleccion.filter(function (x) { return x.v.tipo !== 'confirmada'; }).length;

    let listado;
    if (!items.length) {
      listado = Catalogo.app.vacio(T('vacio.alertas'));
    } else {
      listado = Catalogo.app.agrupar(items.map(function (x) { return Object.assign({ categoria: x.c.categoria, organismo: x.c.organismo }, x); }), 'categoria')
        .map(function (g) {
          g.items.sort(function (a, b) { return a.c.nombre.localeCompare(b.c.nombre, 'es'); });
          return '<section class="al-grupo" style="--c:' + g.color + '"><h3 class="al-grupo-titulo"><span class="grupo-marca"></span>' + esc(g.titulo) + '<span class="grupo-num">' + g.items.length + '</span></h3>' +
            '<div class="al-items">' + g.items.map(item).join('') + '</div></section>';
        }).join('');
    }

    cont.innerHTML =
      '<div class="px-rejilla">' +
        '<div class="al-columna">' +
          '<div class="px-cabecera"><span>' + T('alertas.marcadasDe', { n: '<strong>' + seleccion.length + '</strong>', total: items.length }) +
            (sinFecha > 0 ? ' <span class="tenue">(' + esc(T('alertas.sinFechaNoAparecen', { n: sinFecha })) + ')</span>' : '') + '</span>' +
            '<span><button type="button" class="boton-texto" data-al="todas">' + esc(T('alertas.marcarTodas')) + '</button> · <button type="button" class="boton-texto" data-al="ninguna">' + esc(T('alertas.ninguna')) + '</button></span></div>' +
          listado +
        '</div>' +
        '<aside class="px-alertas" aria-labelledby="al-titulo">' +
          '<h2 id="al-titulo">' + esc(T('alertas.titulo')) + '</h2>' +
          '<p>' + T('alertas.intro') + '</p>' +
          '<p class="al-leyenda">' + C.leyendaTipos() + '</p>' +
          C.opcionesAvisos(Catalogo.app.prefsAvisos()) +
          (estimadas ? '<p class="nota-aviso">' + esc(T('alertas.avisoEstimadas', { n: estimadas, marca: T('ics.estimada') })) + '</p>' : '') +
          '<button type="button" class="boton boton-primario" id="al-descargar"' + (seleccion.length ? '' : ' disabled') + '>' +
            esc(seleccion.length ? Catalogo.tn('alertas.descargar', seleccion.length) : T('alertas.marcaUna')) + '</button>' +
        '</aside>' +
      '</div>';

    // Eventos de la vista
    cont.querySelectorAll('.al-check').forEach(function (ch) {
      ch.addEventListener('change', function () {
        if (ch.checked) marcadas[ch.dataset.id] = true; else delete marcadas[ch.dataset.id];
        guardar(); Catalogo.app.refrescar();
      });
    });
    cont.querySelectorAll('[data-al]').forEach(function (b) {
      b.addEventListener('click', function () {
        items.forEach(function (x) { if (b.dataset.al === 'todas') marcadas[x.c.id] = true; else delete marcadas[x.c.id]; });
        guardar(); Catalogo.app.refrescar();
      });
    });
    const panel = cont.querySelector('.px-alertas');
    panel.addEventListener('change', function () { Catalogo.app.guardarPrefsAvisos(C.leerOpcionesAvisos(panel)); });
    cont.querySelector('#al-descargar').addEventListener('click', function () {
      const opc = C.leerOpcionesAvisos(panel);
      Catalogo.app.guardarPrefsAvisos(opc);
      opc.incluirEstimadas = true;
      const r = Catalogo.ics.generar(seleccion.map(function (x) { return x.c; }), opc, Catalogo.app.modelo.hoy);
      U.descargar('alertas-convocatorias-' + U.slug(Catalogo.CONFIG.centro) + '.ics', r.texto, 'text/calendar;charset=utf-8');
      Catalogo.app.aviso(T('alertas.descargado', { n: seleccion.length, e: r.eventos }));
    });
  }

  return { pintar: pintar };
})();
