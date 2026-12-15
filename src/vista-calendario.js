/* =============================================================================
   vista-calendario.js — Vista 2: timeline de plazos de solicitud (F2)
   -----------------------------------------------------------------------------
   Una fila por convocatoria sobre el año natural. Para el año elegido se dibuja
   el plazo publicado o, si aún no existe, la estimación (del organismo o naive).
   Las filas se agrupan por objeto de la ayuda o por organismo.
   Opcionalmente se superponen en tono claro los plazos de los 5 años previos
   para ver la tendencia. Zoom con botones o con Ctrl + rueda del ratón.
   ========================================================================== */
window.Catalogo = window.Catalogo || {};

Catalogo.vistaCalendario = (function () {
  const U = Catalogo.util, C = Catalogo.comp, esc = U.esc, T = function (k, p) { return Catalogo.t(k, p); };
  const ZOOMS = [1, 1.5, 2, 3, 4, 6];
  const ANCHO_ETIQUETA = { escritorio: 250, movil: 120 };

  let estado = null;       // { anyo, zoom, historico, soloConPlazo }
  let cont = null, lista = [];

  function anchoEtiqueta() { return window.innerWidth < 720 ? ANCHO_ETIQUETA.movil : ANCHO_ETIQUETA.escritorio; }

  // Posición (0–1) de una fecha dentro del año Y
  function pos(f, Y) {
    const d0 = new Date(Y, 0, 1), dias = U.diasEntre(d0, new Date(Y + 1, 0, 1));
    return U.diasEntre(d0, f) / dias;
  }

  /* --- Cabecera de meses (y semanas cuando hay zoom) ---------------------- */
  function cabecera(Y) {
    let html = '';
    for (let mes = 0; mes < 12; mes++) {
      const x0 = pos(new Date(Y, mes, 1), Y), x1 = pos(new Date(Y, mes + 1, 1), Y);
      html += '<span class="cal-mes" style="left:' + (x0 * 100) + '%;width:' + ((x1 - x0) * 100) + '%">' +
        '<span class="cal-mes-nombre">' + U.meses()[mes].toUpperCase() + (estado.zoom >= 3 ? ' ' + Y : '') + '</span>';
      if (estado.zoom >= 2) {
        [8, 15, 22].forEach(function (d) {
          const xd = (pos(new Date(Y, mes, d), Y) - x0) / (x1 - x0);
          html += '<span class="cal-dia" style="left:' + (xd * 100) + '%">' + d + '</span>';
        });
      }
      html += '</span>';
    }
    const hoy = Catalogo.app.modelo.hoy;
    if (hoy.getFullYear() === Y) html += '<span class="cal-hoy-etq" style="left:' + (pos(hoy, Y) * 100) + '%">' + esc(T('calendario.hoy')) + '</span>';
    return html;
  }

  /* --- Fondo: bandas de meses alternas y línea de hoy --------------------- */
  function fondo(Y) {
    let html = '';
    for (let mes = 0; mes < 12; mes++) {
      const x0 = pos(new Date(Y, mes, 1), Y), x1 = pos(new Date(Y, mes + 1, 1), Y);
      html += '<span class="cal-banda' + (mes % 2 ? ' impar' : '') + '" style="left:' + (x0 * 100) + '%;width:' + ((x1 - x0) * 100) + '%"></span>';
    }
    const hoy = Catalogo.app.modelo.hoy;
    if (hoy.getFullYear() === Y) {
      html += '<span class="cal-hoy" style="left:' + (pos(hoy, Y) * 100) + '%"></span>';
    }
    return html;
  }

  /* --- Barras de una convocatoria ----------------------------------------- */
  function barras(c, Y, anchoPista) {
    const hoy = Catalogo.app.modelo.hoy;
    const color = Catalogo.colorCategoria(c.categoria);
    let html = '';

    // Histórico: plazos reales de los años previos, superpuestos en el eje ene–dic
    if (estado.historico) {
      const K = Catalogo.CONFIG.anyosHistorico;
      c.ventanas.filter(function (v) { return v.anyo >= Y - K && v.anyo < Y && v.apertura && v.cierre; }).forEach(function (v) {
        const nivel = Y - v.anyo; // 1 = año anterior
        C.segmentosAnuales(v).forEach(function (s) {
          html += '<span class="cal-hist" style="--c:' + color + ';--o:' + (0.75 - nivel * 0.1).toFixed(2) + ';top:calc(var(--alto-barra) + ' + (6 + (nivel - 1) * 4) + 'px);left:' + (s.x0 * 100).toFixed(3) + '%;width:' + Math.max(0.3, (s.x1 - s.x0) * 100).toFixed(3) + '%" title="' + v.anyo + ': ' + esc(U.fmtRango(v.apertura, v.cierre)) + '"></span>';
        });
      });
    }

    const vs = Catalogo.ventanasDelAnyo(c, Y);
    vs.forEach(function (v, i) {
      const tipo = Catalogo.tipoVisible(v, hoy);
      if (!v.apertura || !v.cierre) {
        // Plazo incompleto: sólo un rombo en la fecha conocida
        const f = v.apertura || v.cierre;
        html += '<span class="cal-rombo tipo-' + tipo + '" data-v="' + i + '" style="--c:' + color + ';left:' + (pos(f, Y) * 100) + '%" title="' + esc(T(v.apertura ? 'calendario.soloApertura' : 'calendario.soloCierre', { f: U.fmtFecha(f) })) + '"></span>';
        return;
      }
      let x0 = pos(v.apertura, Y), x1 = pos(U.sumarDias(v.cierre, 1), Y);
      const cortaIzq = x0 < 0, cortaDer = x1 > 1;
      x0 = Math.max(0, x0); x1 = Math.min(1, x1);
      const ancho = (x1 - x0) * anchoPista;
      const texto = ancho > 96 ? U.fmtFecha(v.apertura, false) + ' – ' + U.fmtFecha(v.cierre, false)
        : ancho > 46 ? U.fmtFecha(v.cierre, false) : '';
      const abierta = v.origen === 'real' && v.apertura <= hoy && v.cierre >= hoy;
      html += '<span class="cal-barra tipo-' + tipo + (cortaIzq ? ' corta-izq' : '') + (cortaDer ? ' corta-der' : '') + (abierta ? ' abierta' : '') +
        '" data-v="' + i + '" style="--c:' + color + ';left:' + (x0 * 100).toFixed(3) + '%;width:' + Math.max(0.35, (x1 - x0) * 100).toFixed(3) + '%">' +
        (texto ? '<span class="cal-barra-txt">' + texto + '</span>' : '') + '</span>';
    });
    if (!vs.length) {
      const motivo = c.estado === 'compleja' ? T('calendario.multiple')
        : (c.estadoAnyo[Y] === 'descontinuada' || (c.descontinuada && !c.estadoAnyo[Y])) ? Catalogo.ESTADOS.descontinuada.nombre
        : c.estadoAnyo[Y] === 'no-activa' ? T('calendario.noActivaEn', { a: Y })
        : c.noActivaUltimo ? T('calendario.noActivaEn', { a: c.ultimoAnyoInformativo }) : T('calendario.sinPlazoEn', { a: Y });
      html += '<span class="cal-sin">' + esc(motivo) + '</span>';
    }
    return { html: html, n: vs.length, ventanas: vs };
  }

  /* --- Pintado completo ---------------------------------------------------- */
  function pintar(contenedor, convocatorias, est) {
    cont = contenedor; estado = est;
    const m = Catalogo.app.modelo, Y = estado.anyo;
    const etq = anchoEtiqueta();
    const disponible = Math.max(480, contenedor.clientWidth - etq - 2);
    const anchoPista = Math.round(disponible * estado.zoom);

    lista = convocatorias.slice();
    const filas = [];
    // Agrupación por objeto de la ayuda o por organismo (igual que en el catálogo)
    Catalogo.app.agrupar(lista, estado.agrupar).forEach(function (g) {
      const items = g.items;
      const pintadas = [];
      items.forEach(function (c) {
        const b = barras(c, Y, anchoPista);
        if (estado.soloConPlazo && !b.n) return;
        pintadas.push({ c: c, b: b });
      });
      if (!pintadas.length) return;
      // Orden dentro del grupo: por fecha de apertura del primer plazo del año
      pintadas.sort(function (p, q) {
        const a = p.b.ventanas[0], b = q.b.ventanas[0];
        return (a ? (a.apertura || a.cierre) : Infinity) - (b ? (b.apertura || b.cierre) : Infinity) || p.c.nombre.localeCompare(q.c.nombre, 'es');
      });
      filas.push('<div class="cal-fila cal-fila-grupo" style="--c:' + g.color + '"><div class="cal-etq" title="' + esc(g.titulo) + '"><span class="grupo-marca" aria-hidden="true"></span><span class="cal-grupo-txt">' + esc(g.corto || g.titulo) + '</span><span class="grupo-num">' + pintadas.length + '</span></div><div class="cal-pista"></div></div>');
      pintadas.forEach(function (p) {
        filas.push('<div class="cal-fila' + (estado.historico ? ' con-historico' : '') + '" data-id="' + esc(p.c.id) + '">' +
          '<div class="cal-etq" tabindex="0" role="button" aria-label="' + esc(p.c.nombre + ', ' + p.c.organismo + '. ' + T('comun.abrirFicha')) + '">' +
            // Una sola línea: recuadro de color del objeto, nombre y organismo (en gris)
            '<span class="marca-cat" style="background:' + Catalogo.colorCategoria(p.c.categoria) + '"></span>' +
            '<span class="cal-nombre">' + esc(p.c.nombre) + '</span><span class="cal-org">' + esc(p.c.organismo) + '</span></div>' +
          '<div class="cal-pista">' + p.b.html + '</div></div>');
      });
    });

    const scrollPrevio = cont.querySelector('.cal-scroll');
    const proporcion = scrollPrevio && scrollPrevio.scrollWidth > scrollPrevio.clientWidth
      ? (scrollPrevio.scrollLeft + scrollPrevio.clientWidth / 2 - etq) / (scrollPrevio.scrollWidth - etq) : null;

    cont.innerHTML = filas.length
      ? '<div class="cal-scroll" style="--etq:' + etq + 'px;--pista:' + anchoPista + 'px">' +
          '<div class="cal-lienzo">' +
            '<div class="cal-fondo">' + fondo(Y) + '</div>' +
            '<div class="cal-fila cal-cabecera"><div class="cal-etq">' + Y + '</div><div class="cal-pista">' + cabecera(Y) + '</div></div>' +
            filas.join('') +
          '</div></div>'
      : Catalogo.app.vacio(estado.soloConPlazo ? T('vacio.calendarioAnyo', { a: Y }) : T('vacio.convocatorias'));

    const sc = cont.querySelector('.cal-scroll');
    if (!sc) return;
    // Mantener el centro de la vista al cambiar el zoom; si no, centrar en hoy
    if (proporcion != null && estado.mantenerCentro) {
      sc.scrollLeft = proporcion * (sc.scrollWidth - etq) + etq - sc.clientWidth / 2;
    } else if (estado.zoom > 1 && m.hoy.getFullYear() === Y) {
      sc.scrollLeft = pos(m.hoy, Y) * anchoPista - (sc.clientWidth - etq) / 3;
    }
    estado.mantenerCentro = false;
    enlazarEventos(sc, Y);
  }

  /* --- Interacción: tooltip, clic, zoom con rueda -------------------------- */
  function enlazarEventos(sc, Y) {
    const tt = document.getElementById('tooltip');
    const porId = {};
    Catalogo.app.modelo.convocatorias.forEach(function (c) { porId[c.id] = c; });

    sc.addEventListener('mousemove', function (e) {
      const fila = e.target.closest('.cal-fila[data-id]');
      if (!fila) { tt.hidden = true; return; }
      const c = porId[fila.dataset.id];
      const barra = e.target.closest('[data-v]');
      const vs = Catalogo.ventanasDelAnyo(c, Y);
      const v = barra ? vs[+barra.dataset.v] : vs[0];
      tt.innerHTML = C.tooltip(c, v);
      tt.hidden = false;
      const r = tt.getBoundingClientRect();
      let x = e.clientX + 16, y = e.clientY + 16;
      if (x + r.width > window.innerWidth - 8) x = e.clientX - r.width - 16;
      if (y + r.height > window.innerHeight - 8) y = e.clientY - r.height - 12;
      tt.style.transform = 'translate(' + Math.max(8, x) + 'px,' + Math.max(8, y) + 'px)';
    });
    sc.addEventListener('mouseleave', function () { tt.hidden = true; });
    sc.addEventListener('click', function (e) {
      const fila = e.target.closest('.cal-fila[data-id]');
      if (fila) { tt.hidden = true; C.abrirFicha(fila.dataset.id); }
    });
    sc.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.cal-etq[role=button]')) {
        e.preventDefault(); C.abrirFicha(e.target.closest('.cal-fila').dataset.id);
      }
    });
    sc.addEventListener('wheel', function (e) {
      if (!(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      Catalogo.app.cambiarZoom(e.deltaY < 0 ? 1 : -1);
    }, { passive: false });
  }

  return { pintar: pintar, ZOOMS: ZOOMS };
})();
