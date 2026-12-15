/* =============================================================================
   componentes.js — Piezas de HTML reutilizadas por varias vistas
   -----------------------------------------------------------------------------
   Marcadores de tipo de fecha, línea de fechas de las tarjetas, etiquetas de
   perfil, mini gráfico de plazos por año, opciones de alertas (.ics), ficha de detalle
   (panel lateral) y tooltip del calendario. Todos los textos pasan por
   Catalogo.t() (ver src/i18n/).
   ========================================================================== */
window.Catalogo = window.Catalogo || {};

Catalogo.comp = (function () {
  const U = Catalogo.util;
  const esc = U.esc;
  const T = function (k, p) { return Catalogo.t(k, p); };

  /* --- Marcador pequeño del tipo de fecha ----------------------------------
     Misma codificación que las barras del calendario: sólido = confirmada,
     rayado = prevista por el organismo, contorno = aproximado año anterior.  */
  function marca(tipo, color) {
    const t = Catalogo.TIPOS[tipo];
    return '<span class="marca tipo-' + tipo + '" style="--c:' + (color || 'var(--tinta-2)') + '" title="' + esc(t ? t.nombre : '') + '" aria-label="' + esc(t ? t.nombre : '') + '"></span>';
  }

  /* --- Leyenda de los tipos de fecha con sus iconos ------------------------ */
  // Cada tipo de fecha lleva su explicación, que aparece al pasar el ratón o
  // con el teclado (tabulador). Textos en src/i18n/ (claves tipo.<tipo>Ayuda).
  function leyendaTipos(color, incluirPasada) {
    const tipos = (incluirPasada ? ['pasada'] : []).concat(['confirmada', 'organismo', 'naive']);
    return '<span class="leyenda-marcas">' + tipos.map(function (t) {
      return '<span class="ley-tipo" tabindex="0">' + marca(t, color) +
        '<span class="ley-nombre">' + esc(Catalogo.TIPOS[t].nombre) + '</span>' +
        '<span class="ayuda-tipo" role="tooltip"><strong>' + esc(Catalogo.TIPOS[t].nombre) + '</strong>' + esc(T('tipo.' + t + 'Ayuda')) + '</span></span>';
    }).join('') + '</span>';
  }
  // Texto de ayuda de un tipo de fecha (para atributos title)
  function ayudaTipo(t) { return Catalogo.TIPOS[t].nombre + ': ' + T('tipo.' + t + 'Ayuda'); }

  /* --- «cierra hoy / mañana / en N días» ----------------------------------- */
  function cierraEn(d) { return d === 0 ? T('fecha.cierraHoy') : d === 1 ? T('fecha.cierraManana') : T('fecha.cierraEn', { n: d }); }

  /* --- Texto del próximo plazo (con su marcador) --------------------------- */
  function fechaPrevista(c, conMarca) {
    const hoy = Catalogo.app.modelo.hoy;
    if (c.abierta) return '<span class="abierta-txt">' + esc(T('estado.abiertaCierra', { cuando: cierraEn(U.diasEntre(hoy, c.abierta.cierre)) })) + '</span>';
    if (c.proxima) return (conMarca !== false ? marca(c.proxima.tipo) : '') + esc(U.fmtRango(c.proxima.apertura, c.proxima.cierre));
    if (c.estado === 'compleja') return '<span class="tenue">' + esc(T('estado.variasAlAnyo')) + '</span>';
    if (c.estado === 'no-activa' || c.estado === 'descontinuada') return '<span class="tenue">' + esc(Catalogo.ESTADOS[c.estado].nombre) + '</span>';
    return '<span class="tenue">' + esc(Catalogo.ESTADOS['sin-fecha'].nombre) + '</span>';
  }
  function fechaUltima(c) { return c.ultima ? U.fmtRango(c.ultima.apertura, c.ultima.cierre) : T('comun.sinDatos'); }

  /* --- Etiquetas de perfil (Predoc, Postdoc) -------------------------------- */
  function etiquetasPerfil(c) {
    return (c.perfiles || []).map(function (p) { return '<span class="etq-perfil perfil-' + p + '">' + esc(T('perfil.' + p)) + '</span>'; }).join('');
  }

  /* --- Segmentos de una ventana en «día del año» (0–1), partidos en fin de año.
         Sirve para superponer plazos de distintos años en un mismo eje ene–dic. */
  function segmentosAnuales(v) {
    const a = v.apertura || v.cierre, b = v.cierre || v.apertura;
    const res = [];
    let ini = a;
    while (ini <= b) {
      const Y = ini.getFullYear();
      const finAnyo = new Date(Y, 11, 31);
      const fin = b < finAnyo ? b : finAnyo;
      const d0 = new Date(Y, 0, 1), dias = U.diasEntre(d0, new Date(Y + 1, 0, 1));
      res.push({ x0: U.diasEntre(d0, ini) / dias, x1: (U.diasEntre(d0, fin) + 1) / dias });
      ini = new Date(Y + 1, 0, 1);
    }
    return res;
  }

  /* --- Mini gráfico: una fila por año con sus plazos sobre un eje de meses 1–12 */
  function graficoPlazos(c) {
    const hoy = Catalogo.app.modelo.hoy;
    const anyos = Catalogo.app.modelo.anyosDatos;
    const hasta = Math.max(anyos[anyos.length - 1] || hoy.getFullYear(), hoy.getFullYear()) + 1;
    const ventanas = Catalogo.todasLasVentanas(c, hasta);
    const porAnyo = {};
    ventanas.forEach(function (v) { (porAnyo[v.anyo] = porAnyo[v.anyo] || []).push(v); });
    const color = Catalogo.colorCategoria(c.categoria);
    let filas = '';
    for (let a = anyos[0]; a <= hasta; a++) {
      const est = c.estadoAnyo[a];
      let contenido = '';
      (porAnyo[a] || []).forEach(function (v) {
        const tipo = Catalogo.tipoVisible(v, hoy);
        segmentosAnuales(v).forEach(function (s) {
          contenido += '<span class="mini-barra tipo-' + tipo + '" style="--c:' + color + ';left:' + (s.x0 * 100).toFixed(2) + '%;width:' + Math.max(0.8, (s.x1 - s.x0) * 100).toFixed(2) + '%"></span>';
        });
      });
      let nota = '';
      if (!porAnyo[a]) nota = est === 'no-activa' ? T('ficha.noActiva') : est === 'descontinuada' ? Catalogo.ESTADOS.descontinuada.nombre : est === 'compleja' ? Catalogo.ESTADOS.compleja.nombre : est === 'sin-datos' ? T('comun.sinDatos') : '';
      // Varios plazos en el año (p. ej. PCI): se escriben todos, separados por «·»
      const rangos = (porAnyo[a] || []).map(function (v) { return U.fmtRango(v.apertura, v.cierre); }).join(' · ');
      filas += '<div class="mini-fila"><span class="mini-anyo">' + a + '</span><span class="mini-pista">' + contenido +
        (nota ? '<span class="mini-nota">' + esc(nota) + '</span>' : '') + '</span><span class="mini-rango">' + esc(rangos) + '</span></div>';
    }
    let meses = '';
    for (let i = 1; i <= 12; i++) meses += '<span>' + i + '</span>';
    return '<div class="mini-grafico"><div class="mini-fila mini-cab"><span></span><span class="mini-meses">' + meses + '</span><span></span></div>' + filas + '</div>' +
      '<p class="mini-leyenda">' + leyendaTipos(color, true) + '</p>';
  }

  /* --- Notas sobre las fechas de cada año (columnas «AAAA Notes» y «AAAA Source URL») */
  function notasFechas(c) {
    const notas = c.notasAnyoVis || c.notasAnyo || {};
    const anyos = Object.keys(notas).concat(Object.keys(c.fuenteAnyo || {}))
      .filter(function (a, i, arr) { return arr.indexOf(a) === i; }).sort().reverse();
    if (!anyos.length) return '';
    const hoy = Catalogo.app.modelo.hoy;
    const ventanas = Catalogo.todasLasVentanas(c, +anyos[0]);
    return '<h4>' + esc(T('ficha.notasFechas')) + '</h4><ul class="notas-fechas">' + anyos.map(function (a) {
      const v = ventanas.find(function (x) { return x.anyo === +a; });
      const tipo = v ? Catalogo.tipoVisible(v, hoy) : null;
      const est = c.estadoAnyo[a];
      const etq = tipo ? marca(tipo) + esc(Catalogo.TIPOS[tipo].nombre)
        : est === 'no-activa' ? esc(T('ficha.noActiva'))
        : (est === 'descontinuada' || est === 'compleja') ? esc(Catalogo.ESTADOS[est].nombre) : '';
      const fuente = c.fuenteAnyo && c.fuenteAnyo[a] ? ' <a href="' + esc(c.fuenteAnyo[a]) + '" target="_blank" rel="noopener">' + esc(T('ficha.fuente')) + '</a>' : '';
      return '<li><span class="nf-cab"><strong>' + a + '</strong>' + (etq ? ' · ' + etq : '') + '</span>' + (notas[a] ? esc(notas[a]) : '') + fuente + '</li>';
    }).join('') + '</ul>';
  }

  /* --- Opciones de las alertas (.ics), compartidas por la ficha y la pestaña
         «Alertas». Devuelve el HTML; leerOpcionesAvisos() recoge lo marcado. */
  function opcionesAvisos(prefs) {
    const chip = function (valor, texto, marcado, deshabilitado) {
      return '<label class="chip"><input type="checkbox" name="aviso" value="' + valor + '"' + (marcado ? ' checked' : '') + (deshabilitado ? ' disabled' : '') + '><span>' + esc(texto) + '</span></label>';
    };
    return '<div class="opciones-avisos">' +
      '<div class="opcion-fila"><span class="opcion-etq">' + esc(T('alertas.queAnadir')) + '</span><span class="chips">' +
        chip('apertura', T('alertas.apertura'), prefs.apertura) +
        chip('cierre', T('alertas.cierre'), true, true) +
        Catalogo.CONFIG.avisosPorDefecto.map(function (n) { return chip(n, T('alertas.dias', { n: n }), prefs.avisos.indexOf(n) >= 0); }).join('') +
      '</span></div>' +
      '<div class="opcion-fila"><span class="opcion-etq">' + esc(T('alertas.calendario')) + '</span><span class="chips">' +
        '<label class="chip"><input type="radio" name="modo" value="alarmas"' + (prefs.modo !== 'eventos' ? ' checked' : '') + '><span>Thunderbird, Outlook, Apple</span></label>' +
        '<label class="chip"><input type="radio" name="modo" value="eventos"' + (prefs.modo === 'eventos' ? ' checked' : '') + '><span>Google Calendar</span></label>' +
      '</span></div>' +
      '<p class="nota-pie">' + esc(T('alertas.explicacionFormato')) + '</p>' +
    '</div>';
  }
  function leerOpcionesAvisos(raiz) {
    const marcados = Array.prototype.map.call(raiz.querySelectorAll('input[name=aviso]:checked:not([disabled])'), function (i) { return i.value; });
    return {
      avisos: marcados.filter(function (v) { return v !== 'apertura'; }).map(Number),
      apertura: marcados.indexOf('apertura') >= 0,
      modo: (raiz.querySelector('input[name=modo]:checked') || {}).value || 'alarmas'
    };
  }

  /* --- Contenido del tooltip del calendario ------------------------------- */
  function tooltip(c, v) {
    const hoy = Catalogo.app.modelo.hoy;
    const tipo = v ? Catalogo.tipoVisible(v, hoy) : null;
    return '<p class="tt-cat"><span class="punto" style="background:' + Catalogo.colorCategoria(c.categoria) + '"></span>' + esc(Catalogo.cortoCategoria(c.categoria)) + ' · ' + esc(c.organismo) + '</p>' +
      '<p class="tt-titulo">' + esc(c.nombre) + '</p>' +
      '<p class="tt-obj">' + esc(c.objetivo) + '</p>' +
      (v ? '<p class="tt-plazo">' + marca(tipo, Catalogo.colorCategoria(c.categoria)) + '<strong>' + esc(U.fmtRango(v.apertura, v.cierre)) + '</strong> · ' + esc(Catalogo.TIPOS[tipo].nombre) + '</p>' : '') +
      '<p class="tt-linea">' + esc(T('ficha.ultima')) + ': ' + esc(fechaUltima(c)) + '</p>' +
      '<p class="tt-ayuda">' + esc(T('calendario.clicFicha')) + '</p>';
  }

  /* ===========================================================================
     FICHA DE DETALLE (panel lateral)
  =========================================================================== */
  let ultimoFoco = null;

  function abrirFicha(id) {
    const m = Catalogo.app.modelo;
    const c = m.convocatorias.find(function (x) { return x.id === id; });
    if (!c) return;
    const panel = document.getElementById('ficha');
    const yaAbierta = !panel.hidden;
    const color = Catalogo.colorCategoria(c.categoria);
    const v = Catalogo.ics.ventanaAlertable(c);

    let bloqueAlertas;
    if (!v) {
      bloqueAlertas = '<p class="tenue">' + esc(T('ficha.sinPlazoFuturo')) + '</p>';
    } else {
      bloqueAlertas =
        '<p class="alerta-plazo">' + marca(v.tipo, color) + '<strong>' + esc(U.fmtRango(v.apertura, v.cierre)) + '</strong> · ' + esc(Catalogo.TIPOS[v.tipo].nombre) + '</p>' +
        (v.tipo !== 'confirmada' ? '<p class="nota-aviso">' + esc(T('ficha.avisoEstimada', { tipo: Catalogo.TIPOS[v.tipo].nombre, marca: T('ics.estimada') })) + '</p>' : '') +
        opcionesAvisos(Catalogo.app.prefsAvisos()) +
        '<button type="button" class="boton boton-primario" id="ficha-ics">' + esc(T('ficha.descargarAlerta')) + '</button>';
    }

    panel.innerHTML =
      '<div class="ficha-cab">' +
        '<button type="button" class="ficha-cerrar" aria-label="' + esc(T('ficha.cerrar')) + '">×</button>' +
        '<p class="ficha-clasif"><span class="punto" style="background:' + color + '"></span>' + esc(Catalogo.nombreCategoria(c.categoria)) + '<span class="sep">·</span>' + esc(c.organismo) + '</p>' +
        '<h2 id="ficha-titulo">' + esc(c.nombre) + '</h2>' +
        (c.nombreCompleto !== c.nombre ? '<p class="ficha-completo">' + esc(c.nombreCompleto) + '</p>' : '') +
        (c.perfiles.length ? '<p class="ficha-perfil"><span class="sr">' + esc(T('ficha.perfil')) + ': </span>' + etiquetasPerfil(c) + '</p>' : '') +
      '</div>' +
      '<div class="ficha-cuerpo">' +
        '<section class="ficha-seccion primera"><h3>' + esc(T('ficha.descripcion')) + '</h3><p class="ficha-objetivo">' + esc(c.objetivo) + '</p>' +
          (c.notas ? '<p class="ficha-notas">' + esc(c.notas) + '</p>' : '') +
          (c.enlace ? '<p><a href="' + esc(c.enlace) + '" target="_blank" rel="noopener">' + esc(T('ficha.enlaceOficial')) + '</a></p>' : '') +
        '</section>' +
        '<section class="ficha-seccion"><h3>' + esc(T('ficha.plazos')) + '</h3>' +
          '<dl class="ficha-datos">' +
            '<div><dt>' + esc(T('ficha.proximoPlazo')) + '</dt><dd>' + fechaPrevista(c) + (c.proxima && !c.abierta ? ' <span class="tenue">· ' + esc(Catalogo.TIPOS[c.proxima.tipo].nombre) + '</span>' : '') + '</dd></div>' +
            '<div><dt>' + esc(T('ficha.ultima')) + '</dt><dd>' + esc(fechaUltima(c)) + '</dd></div>' +
          '</dl>' +
          '<h4>' + esc(T('ficha.plazosPorAnyo')) + '</h4>' + graficoPlazos(c) + notasFechas(c) +
        '</section>' +
        '<section class="ficha-seccion"><h3>' + esc(T('ficha.alerta')) + '</h3>' + bloqueAlertas + '</section>' +
      '</div>';

    if (!yaAbierta) ultimoFoco = document.activeElement;
    panel.hidden = false;
    document.getElementById('velo').hidden = false;
    document.body.classList.add('ficha-abierta');
    if (!yaAbierta) { panel.scrollTop = 0; panel.querySelector('.ficha-cerrar').focus(); }
    panel.querySelector('.ficha-cerrar').addEventListener('click', cerrarFicha);
    const boton = panel.querySelector('#ficha-ics');
    if (boton) boton.addEventListener('click', function () {
      const opc = leerOpcionesAvisos(panel);
      Catalogo.app.guardarPrefsAvisos(opc);
      opc.incluirEstimadas = true;
      const r = Catalogo.ics.generar([c], opc, m.hoy);
      U.descargar(c.id + '.ics', r.texto, 'text/calendar;charset=utf-8');
      Catalogo.app.aviso(Catalogo.tn('ficha.alertaDescargada', r.eventos));
    });
    Catalogo.app.recordarFicha(id);
  }

  function cerrarFicha() {
    const panel = document.getElementById('ficha');
    if (panel.hidden) return;
    panel.hidden = true;
    document.getElementById('velo').hidden = true;
    document.body.classList.remove('ficha-abierta');
    Catalogo.app.recordarFicha(null);
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }

  return {
    marca: marca, leyendaTipos: leyendaTipos, ayudaTipo: ayudaTipo, cierraEn: cierraEn, fechaPrevista: fechaPrevista, fechaUltima: fechaUltima,
    etiquetasPerfil: etiquetasPerfil, segmentosAnuales: segmentosAnuales,
    graficoPlazos: graficoPlazos, opcionesAvisos: opcionesAvisos, leerOpcionesAvisos: leerOpcionesAvisos,
    tooltip: tooltip, abrirFicha: abrirFicha, cerrarFicha: cerrarFicha
  };
})();
