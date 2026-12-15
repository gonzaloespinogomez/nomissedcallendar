/* =============================================================================
   vista-catalogo.js — Vista 1: catálogo por objeto de la ayuda (o por organismo)
   -----------------------------------------------------------------------------
   v2.5 (feedback V2R5):
     · Vista COMPACTA (por defecto): sólo se ven los objetos de la ayuda, cada
       uno con su número de convocatorias justo detrás del nombre.
     · Vista EXPANDIDA: cada objeto muestra todas sus convocatorias.
     · En cualquiera de las dos, el botón «+ / −» de cada objeto lo abre o lo
       cierra por separado (app.gruposCambiados guarda esa decisión).
     · Con una búsqueda escrita se despliegan todos los grupos con resultados.
   Tarjetas: nombre, organismo y descripción. Las fechas (prevista y última)
   aparecen al pasar el ratón o al llegar con el teclado, en el sitio de la
   descripción; ya no hay selector de tamaño de tarjeta. En pantallas táctiles
   (sin ratón) se ven siempre.
   ========================================================================== */
window.Catalogo = window.Catalogo || {};

Catalogo.vistaCatalogo = (function () {
  const U = Catalogo.util, C = Catalogo.comp, esc = U.esc, T = function (k, p) { return Catalogo.t(k, p); };
  let abiertos = 0;   // grupos abiertos en el último pintado (para la leyenda de la barra)

  function tarjeta(c) {
    const color = Catalogo.colorCategoria(c.categoria);
    return '<article class="tarjeta" style="--c:' + color + '" data-id="' + esc(c.id) + '" tabindex="0" role="button" aria-label="' + esc(c.nombre + '. ' + T('comun.abrirFicha')) + '">' +
      '<h3 class="tarjeta-titulo">' + esc(c.nombre) + '</h3>' +
      '<p class="tarjeta-org">' + esc(c.organismo) +
        (c.abierta ? '<span class="tarjeta-abierta">' + esc(T('estado.abierta')) + '</span>' : '') + '</p>' +
      '<div class="tarjeta-cuerpo">' +
        '<p class="tarjeta-obj">' + esc(c.objetivo) + '</p>' +
        '<dl class="tarjeta-fechas">' +
          '<div><dt>' + esc(T('catalogo.prevista')) + '</dt><dd>' + C.fechaPrevista(c) +
            // Nombre completo del tipo de fecha, con los mismos términos que la leyenda
            (c.proxima && !c.abierta ? '<span class="tarjeta-tipo" title="' + esc(C.ayudaTipo(c.proxima.tipo)) + '">' + esc(Catalogo.TIPOS[c.proxima.tipo].nombre) + '</span>' : '') + '</dd></div>' +
          '<div><dt>' + esc(T('catalogo.ultima')) + '</dt><dd>' + esc(C.fechaUltima(c)) + '</dd></div>' +
        '</dl>' +
      '</div>' +
    '</article>';
  }

  // ¿Está abierto el grupo? Lo que la persona haya decidido con «+ / −»; si no ha
  // tocado ese grupo, abierto en la vista expandida o mientras hay una búsqueda escrita.
  function estaAbierto(clave, opciones) {
    const app = Catalogo.app;
    if (clave in app.gruposCambiados) return app.gruposCambiados[clave];
    return opciones.vista === 'expandida' || !!U.normalizar(app.filtros.q);
  }

  function pintar(cont, lista, opciones) {
    abiertos = 0;
    if (!lista.length) {
      cont.innerHTML = Catalogo.app.vacio(T('vacio.convocatorias'));
      return;
    }
    const grupos = Catalogo.app.agrupar(lista, opciones.agrupar);
    const orden = opciones.orden === 'nombre'
      ? function (a, b) { return a.nombre.localeCompare(b.nombre, Catalogo.locale()); }
      : function (a, b) { return (b.estado === 'abierta') - (a.estado === 'abierta') || a.ordenFecha - b.ordenFecha || a.nombre.localeCompare(b.nombre, 'es'); };

    const html = grupos.map(function (g, i) {
      const clave = g.clave || g.titulo;
      const abierto = estaAbierto(clave, opciones);
      if (abierto) abiertos++;
      const idRejilla = 'grupo-' + i;
      g.items.sort(orden);
      return '<section class="grupo' + (abierto ? ' abierto' : '') + '" style="--c:' + g.color + '">' +
        '<h2 class="grupo-titulo">' +
          // Todo el separador es el botón; el «+ / −» va delante y el número justo detrás del nombre
          '<button type="button" class="grupo-boton" data-grupo="' + esc(clave) + '" aria-expanded="' + abierto + '" aria-controls="' + idRejilla + '"' +
            ' title="' + esc(T(abierto ? 'catalogo.ocultar' : 'catalogo.mostrar', { g: g.titulo })) + '">' +
            '<span class="grupo-signo" aria-hidden="true"></span>' +
            '<span class="grupo-marca" aria-hidden="true"></span>' +
            '<span class="grupo-nombre">' + esc(g.titulo) + '</span>' +
            '<span class="grupo-num">' + g.items.length + '</span>' +
          '</button></h2>' +
        '<div class="rejilla" id="' + idRejilla + '"' + (abierto ? '' : ' hidden') + '>' + (abierto ? g.items.map(tarjeta).join('') : '') + '</div></section>';
    }).join('');

    const pista = abiertos < grupos.length
      ? '<p class="catalogo-pista">' + esc(T('catalogo.pista')) + (U.normalizar(Catalogo.app.filtros.q) ? '' : ' ' + esc(T('catalogo.pistaBusqueda'))) + '</p>'
      : '';
    cont.innerHTML = pista + '<div class="grupos' + (abiertos ? '' : ' todos-plegados') + '">' + html + '</div>';
  }

  return { pintar: pintar, estaAbierto: estaAbierto, hayGruposAbiertos: function () { return abiertos > 0; } };
})();
