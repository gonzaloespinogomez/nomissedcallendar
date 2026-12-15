/* =============================================================================
   vista-proximos.js — Vista: próximos plazos
   -----------------------------------------------------------------------------
   Lista cronológica (agrupada por mes) de los cierres que vienen, con los mismos
   filtros que el resto del catálogo y un horizonte temporal (por defecto, 3
   meses). Sólo consulta: las alertas se preparan en la pestaña «Alertas».
   ========================================================================== */
window.Catalogo = window.Catalogo || {};

Catalogo.vistaProximos = (function () {
  const U = Catalogo.util, C = Catalogo.comp, esc = U.esc, T = function (k, p) { return Catalogo.t(k, p); };
  // Nombre del mes con mayúscula inicial, en el idioma activo
  function mesLargo(i) { const m = U.mesesLargos()[i]; return m.charAt(0).toUpperCase() + m.slice(1); }

  // Convocatorias con un cierre futuro dentro del horizonte elegido (0 = sin límite)
  function candidatas(lista, horizonte) {
    const hoy = Catalogo.app.modelo.hoy;
    const limite = horizonte ? U.sumarDias(hoy, horizonte) : null;
    return lista.map(function (c) { return { c: c, v: Catalogo.ics.ventanaAlertable(c) }; })
      .filter(function (x) { return x.v && x.v.cierre && (!limite || x.v.cierre <= limite); })
      .sort(function (a, b) { return a.v.cierre - b.v.cierre || a.c.nombre.localeCompare(b.c.nombre, 'es'); });
  }

  function fila(x) {
    const hoy = Catalogo.app.modelo.hoy, c = x.c, v = x.v;
    const d = U.diasEntre(hoy, v.cierre);
    const abierta = c.abierta && c.abierta.cierre === v.cierre;
    const cuando = d === 0 ? T('fecha.hoy') : d === 1 ? T('fecha.manana') : T('fecha.enDias', { n: d });
    return '<li class="px-fila' + (abierta ? ' px-abierta' : '') + '">' +
      '<span class="px-cierre"><strong>' + U.fmtFecha(v.cierre, false) + '</strong><span>' + cuando + '</span></span>' +
      '<span class="px-info">' +
        '<button type="button" class="px-nombre" data-ficha="' + esc(c.id) + '">' + esc(c.nombre) + '</button>' +
        '<span class="px-meta"><span class="marca-cat" style="background:' + Catalogo.colorCategoria(c.categoria) + '"></span>' + esc(Catalogo.cortoCategoria(c.categoria)) + ' · ' + esc(c.organismo) + '</span>' +
      '</span>' +
      '<span class="px-plazo">' + (abierta ? '<span class="abierta-txt">' + esc(T('estado.abierta')) + '</span>' : C.marca(v.tipo) + '<span class="tenue">' + esc(Catalogo.TIPOS[v.tipo].nombre) + '</span>') +
        '<span class="px-rango">' + esc(U.fmtRango(v.apertura, v.cierre)) + '</span></span>' +
    '</li>';
  }

  function pintar(cont, lista, opciones) {
    const items = candidatas(lista, opciones.horizonte);
    if (!items.length) {
      cont.innerHTML = Catalogo.app.vacio(T('vacio.proximos'));
      return;
    }
    let html = '<div class="px-columna"><div class="px-cabecera"><span>' + esc(Catalogo.tn('proximos.cierres', items.length)) + '</span>' +
      '<span class="tenue">' + esc(T('proximos.pulsaNombre')) + '</span></div><ul class="px-lista">';
    let mesActual = '';
    items.forEach(function (x) {
      const clave = x.v.cierre.getFullYear() + '-' + x.v.cierre.getMonth();
      if (clave !== mesActual) {
        mesActual = clave;
        html += '<li class="px-mes">' + esc(mesLargo(x.v.cierre.getMonth())) + ' ' + x.v.cierre.getFullYear() + '</li>';
      }
      html += fila(x);
    });
    cont.innerHTML = html + '</ul></div>';
    cont.querySelectorAll('[data-ficha]').forEach(function (b) {
      b.addEventListener('click', function () { C.abrirFicha(b.dataset.ficha); });
    });
  }

  return { pintar: pintar, candidatas: candidatas };
})();
