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
   aplicacion.js — Arranque, carga de datos, filtros compartidos y navegación
   -----------------------------------------------------------------------------
   Flujo:
     1. cargarTextos(): lee los CSV (servidor) o datos-embebidos.js (doble clic)
     2. Catalogo.construirModelo(): crea el modelo y las comprobaciones
     3. Se pintan la fecha de actualización, el perfil, los filtros y la vista activa
   El estado (vista, perfil y filtros) se guarda en la dirección
   (#catalogo?perfil=postdoc&q=erc…) para poder compartir un enlace con una
   búsqueda concreta. El perfil elegido también se recuerda en el navegador.
   ========================================================================== */
window.Catalogo = window.Catalogo || {};

Catalogo.app = (function () {
  const U = Catalogo.util, C = Catalogo.comp, esc = U.esc, CFG = Catalogo.CONFIG;
  const T = function (k, p) { return Catalogo.t(k, p); };
  const VISTAS = ['catalogo', 'calendario', 'proximos', 'alertas', 'datos'];
  const PERFILES = CFG.perfiles.map(function (p) { return p.id; });

  // Opciones de cada vista (se recuerdan en el navegador entre visitas).
  // v2.5: prefijo «opc3.» para que todo el mundo empiece con la vista compacta.
  function opcionesGuardadas(clave, porDefecto) {
    return Object.assign({}, porDefecto, U.leerPreferencia('opc3.' + clave, {}));
  }

  const app = {
    modelo: null,
    origenDatos: { clave: 'datos.origenEmbebidos', p: {} },   // de dónde se han leído los datos (texto traducible)
    fechaDatos: null,          // fecha de la última actualización de los datos (texto dd/mm/aaaa)
    vista: 'catalogo',
    filtros: { perfil: 'general', q: '', cat: [], org: [], est: [] },
    opciones: {
      // vista compacta = sólo los objetos de la ayuda (plegados); expandida = todas las convocatorias
      catalogo: opcionesGuardadas('catalogo', { vista: 'compacta', agrupar: 'categoria', orden: 'fecha' }),
      calendario: opcionesGuardadas('calendario', { anyo: null, zoom: 1, historico: false, soloConPlazo: false, agrupar: 'categoria' }),
      proximos: opcionesGuardadas('plazos', { horizonte: 90 }),   // por defecto, próximos 3 meses
      alertas: {}
    },
    // Grupos del catálogo abiertos (true) o cerrados (false) a mano con su botón «+ / −».
    // Mandan sobre la vista elegida y se olvidan al cambiar de vista o de agrupación.
    gruposCambiados: {}
  };
  if (['compacta', 'expandida'].indexOf(app.opciones.catalogo.vista) < 0) app.opciones.catalogo.vista = 'compacta';

  /* ===========================================================================
     CARGA DE DATOS
  =========================================================================== */
  function cargarTextos() {
    const emb = window.DATOS_EMBEBIDOS;
    const usarEmbebidos = function () {
      if (!emb) throw new Error(T('error.sinDatos'));
      app.origenDatos = { clave: 'datos.origenEmbebidos', p: { f: emb.generado } };
      app.fechaDatos = String(emb.generado).split(' ')[0];
      return emb.archivos;
    };
    if (location.protocol === 'file:') return Promise.resolve().then(usarEmbebidos);
    const A = CFG.archivos;
    let fechaServidor = null;
    const leer = function (ruta, principal) {
      return fetch(ruta, { cache: 'no-store' }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        // La fecha de modificación del CSV de convocatorias es la «fecha de actualización»
        if (principal && r.headers.get('last-modified')) fechaServidor = new Date(r.headers.get('last-modified'));
        return r.text();
      });
    };
    const opcional = function (ruta) { return leer(ruta).catch(function () { return ''; }); };
    return Promise.all([leer(A.convocatorias, true), opcional(A.traducciones)])
      .then(function (t) {
        app.origenDatos = { clave: 'datos.origenServidor', p: {} };
        app.fechaDatos = fechaServidor ? U.fmtFecha(fechaServidor) : (emb ? String(emb.generado).split(' ')[0] : null);
        return { convocatorias: t[0], traducciones: t[1] };
      })
      .catch(usarEmbebidos);
  }

  /* ===========================================================================
     ESTADO EN LA DIRECCIÓN (hash)
  =========================================================================== */
  function leerHash() {
    let hash = '';
    try { hash = location.hash; } catch (e) { /* vista previa aislada */ }
    const partes = hash.replace(/^#/, '').split('?');
    if (VISTAS.indexOf(partes[0]) >= 0) app.vista = partes[0];
    const p = new URLSearchParams(partes[1] || '');
    // Perfil: el del enlace; si no, el elegido la última vez en este navegador; si no, «General»
    const perfil = p.get('perfil') || U.leerPreferencia('perfil', 'general');
    app.filtros.perfil = PERFILES.indexOf(perfil) >= 0 ? perfil : 'general';
    app.filtros.q = p.get('q') || '';
    ['cat', 'org', 'est'].forEach(function (k) { app.filtros[k] = p.get(k) ? p.get(k).split('|') : []; });
    app.fichaInicial = p.get('ficha');
    app.idiomaEnlace = p.get('lang');
  }
  function escribirHash() {
    const p = new URLSearchParams();
    if (app.filtros.perfil !== 'general') p.set('perfil', app.filtros.perfil);
    if (app.filtros.q) p.set('q', app.filtros.q);
    ['cat', 'org', 'est'].forEach(function (k) { if (app.filtros[k].length) p.set(k, app.filtros[k].join('|')); });
    if (app.fichaActual) p.set('ficha', app.fichaActual);
    if (Catalogo.idioma !== 'es') p.set('lang', Catalogo.idioma);
    const s = p.toString();
    // En algunas vistas previas (iframes aislados, p. ej. al abrir el archivo desde
    // una aplicación de chat o de correo) el navegador prohíbe cambiar la dirección.
    // En ese caso se sigue funcionando igual, sólo que sin guardar el estado en el enlace.
    try { history.replaceState(null, '', '#' + app.vista + (s ? '?' + s : '')); } catch (e) { /* sin enlace compartible */ }
  }
  app.recordarFicha = function (id) { app.fichaActual = id; escribirHash(); };

  /* ===========================================================================
     AGRUPACIÓN (común a catálogo, calendario y éxito)
     Devuelve [{ clave, titulo, corto, color, items }] por objeto de la ayuda (en el
     orden de configuracion.js) o por organismo (de más a menos elementos).
  =========================================================================== */
  app.agrupar = function (lista, modo) {
    if (modo === 'organismo') {
      const porOrg = {};
      lista.forEach(function (x) { (porOrg[x.organismo] = porOrg[x.organismo] || []).push(x); });
      return Object.keys(porOrg)
        .sort(function (a, b) { return porOrg[b].length - porOrg[a].length || a.localeCompare(b, Catalogo.locale()); })
        .map(function (o) { return { clave: o, titulo: o, corto: o, color: '#b8bbc2', items: porOrg[o] }; });
    }
    return app.modelo.categorias.map(function (cat) {
      return { clave: cat.nombre, titulo: Catalogo.nombreCategoria(cat.nombre), corto: Catalogo.cortoCategoria(cat.nombre), color: cat.color, items: lista.filter(function (x) { return x.categoria === cat.nombre; }) };
    }).filter(function (g) { return g.items.length; });
  };

  /* ===========================================================================
     FILTROS (compartidos por todas las vistas)
     Perfil (General / Predoc / Postdoc): tercer nivel de clasificación, con su
     propia barra destacada. «General» no filtra.
     Búsqueda: se buscan TODAS las palabras escritas (en cualquier orden) en el
     nombre corto y completo, la descripción, el objeto, el organismo y el
     perfil. No distingue mayúsculas ni tildes.
  =========================================================================== */
  function coincideTexto(campos) {
    const q = U.normalizar(app.filtros.q);
    if (!q) return true;
    const texto = U.normalizar(campos.join(' '));
    return q.split(' ').every(function (t) { return texto.indexOf(t) >= 0; });
  }
  function coincidePerfil(c, perfil) { return perfil === 'general' || c.perfiles.indexOf(perfil) >= 0; }
  app.convocatoriasFiltradas = function (ignorar) {
    const f = app.filtros;
    return app.modelo.convocatorias.filter(function (c) {
      return (ignorar === 'perfil' || coincidePerfil(c, f.perfil)) &&
        (ignorar === 'cat' || !f.cat.length || f.cat.indexOf(c.categoria) >= 0) &&
        (ignorar === 'org' || !f.org.length || f.org.indexOf(c.organismo) >= 0) &&
        (ignorar === 'est' || !f.est.length || f.est.indexOf(c.estado) >= 0) &&
        coincideTexto([c.textoBusqueda || (c.nombre + ' ' + c.objetivo)]);
    });
  };

  // Desplegable de casillas (Objeto, Organismo, Plazo)
  function desplegable(clave, titulo, opciones) {
    const sel = app.filtros[clave];
    const etiqueta = sel.length ? titulo + ' (' + sel.length + ')' : titulo;
    return '<div class="desplegable" data-clave="' + clave + '">' +
      '<button type="button" class="boton boton-filtro' + (sel.length ? ' activo' : '') + '" aria-expanded="false">' + esc(etiqueta) + '<span class="flecha" aria-hidden="true"></span></button>' +
      '<div class="desplegable-panel" hidden role="group" aria-label="' + esc(titulo) + '">' +
        opciones.map(function (o) {
          if (o.separador) return '<p class="desplegable-sep">' + esc(o.separador) + '</p>';
          return '<label class="casilla' + (o.n ? '' : ' sin-resultados') + '"><input type="checkbox" value="' + esc(o.valor) + '"' + (sel.indexOf(o.valor) >= 0 ? ' checked' : '') + '>' +
            (o.color ? '<span class="punto" style="background:' + o.color + '"></span>' : '') + (o.marca ? o.marca : '') +
            '<span class="casilla-txt">' + esc(o.texto) + '</span><span class="casilla-n">' + o.n + '</span></label>';
        }).join('') +
      '</div></div>';
  }

  /* --- Barra de PERFIL: destacada, por encima del resto de filtros --------
         Cada botón muestra cuántas convocatorias tendría con los demás filtros. */
  function pintarPerfil() {
    const base = app.convocatoriasFiltradas('perfil');
    document.getElementById('perfil').innerHTML =
      '<span class="perfil-etq" id="perfil-etq">' + esc(T('perfil.titulo')) + '</span>' +
      '<div class="perfil-opciones" role="radiogroup" aria-labelledby="perfil-etq" title="' + esc(T('perfil.aria')) + '">' +
      CFG.perfiles.map(function (p) {
        const n = base.filter(function (c) { return coincidePerfil(c, p.id); }).length;
        const sel = app.filtros.perfil === p.id;
        return '<button type="button" role="radio" class="perfil-boton perfil-' + p.id + '" data-perfil="' + p.id + '" aria-checked="' + sel + '" tabindex="' + (sel ? 0 : -1) + '">' +
          '<span class="perfil-nombre">' + esc(T('perfil.' + p.id)) + '<span class="perfil-n">' + n + '</span></span>' +
          '<span class="perfil-desc">' + esc(T('perfil.' + p.id + 'Desc')) + '</span></button>';
      }).join('') + '</div>';
  }
  /* --- Desplegable de PERFIL junto al buscador (v2.5.1) --------------------
         Es el mismo filtro que la franja de arriba (se mueven a la vez), pero a
         mano de quien ya está buscando. Sólo admite una opción a la vez. */
  function desplegablePerfil() {
    const base = app.convocatoriasFiltradas('perfil');
    const activo = app.filtros.perfil !== 'general';
    const etiqueta = T('perfil.titulo') + ': ' + T('perfil.' + app.filtros.perfil);
    return '<div class="desplegable desplegable-perfil" data-clave="perfil">' +
      '<button type="button" class="boton boton-filtro boton-perfil' + (activo ? ' activo' : '') + '" aria-expanded="false">' + esc(etiqueta) + '<span class="flecha" aria-hidden="true"></span></button>' +
      '<div class="desplegable-panel" hidden role="radiogroup" aria-label="' + esc(T('perfil.titulo')) + '">' +
        CFG.perfiles.map(function (p) {
          const n = base.filter(function (c) { return coincidePerfil(c, p.id); }).length;
          return '<label class="casilla"><input type="radio" name="filtro-perfil" value="' + p.id + '"' + (app.filtros.perfil === p.id ? ' checked' : '') + '>' +
            '<span class="casilla-txt"><strong>' + esc(T('perfil.' + p.id)) + '</strong> · ' + esc(T('perfil.' + p.id + 'Desc')) + '</span><span class="casilla-n">' + n + '</span></label>';
        }).join('') +
      '</div></div>';
  }

  function cambiarPerfil(id, enfocar) {
    if (PERFILES.indexOf(id) < 0 || id === app.filtros.perfil) return;
    app.filtros.perfil = id;
    U.guardarPreferencia('perfil', id);
    refrescar();
    const b = enfocar || document.querySelector('.perfil-boton[data-perfil="' + id + '"]');
    const el = typeof b === 'string' ? document.querySelector(b) : b;
    if (el) el.focus();
  }

  function pintarFiltros() {
    const m = app.modelo;
    // Recuentos «facetados»: cada desplegable cuenta respetando los demás filtros
    const contar = function (lista, campo) { const r = {}; lista.forEach(function (x) { r[x[campo]] = (r[x[campo]] || 0) + 1; }); return r; };
    const nCat = contar(app.convocatoriasFiltradas('cat'), 'categoria');
    const nOrg = contar(app.convocatoriasFiltradas('org'), 'organismo');
    const nEst = contar(app.convocatoriasFiltradas('est'), 'estado');

    const opcCat = [];
    CFG.familias.forEach(function (fam) {
      const cats = m.categorias.filter(function (c) { return c.familia === fam.id; });
      if (!cats.length) return;
      opcCat.push({ separador: Catalogo.nombreFamilia(fam) });
      cats.forEach(function (c) { opcCat.push({ valor: c.nombre, texto: Catalogo.nombreCategoria(c.nombre), color: c.color, n: nCat[c.nombre] || 0 }); });
    });
    const sinFam = m.categorias.filter(function (c) { return !c.familia; });
    if (sinFam.length) { opcCat.push({ separador: T('filtros.otras') }); sinFam.forEach(function (c) { opcCat.push({ valor: c.nombre, texto: Catalogo.nombreCategoria(c.nombre), color: c.color, n: nCat[c.nombre] || 0 }); }); }

    const orgs = m.organismos;
    const opcOrg = orgs.map(function (o) { return { valor: o, texto: o, n: nOrg[o] || 0 }; });
    const opcEst = Object.keys(Catalogo.ESTADOS).map(function (k) {
      return { valor: k, texto: Catalogo.ESTADOS[k].nombre, n: nEst[k] || 0, marca: Catalogo.TIPOS[k] ? C.marca(k) : '' };
    });

    // «Quitar filtros» no cambia el perfil: es una elección de la persona, no un filtro puntual
    const hayFiltros = app.filtros.q || app.filtros.cat.length || app.filtros.org.length || app.filtros.est.length;
    const n = app.convocatoriasFiltradas().length;
    const total = m.convocatorias.length;

    document.getElementById('filtros').innerHTML =
      '<span class="buscador-grupo"><label class="buscador"><span class="sr">' + esc(T('filtros.buscar')) + '</span><input type="search" id="buscar" placeholder="' + esc(T('filtros.buscarPlaceholder')) + '" value="' + esc(app.filtros.q) + '" autocomplete="off" aria-describedby="ayuda-busqueda"></label>' +
      // Ayuda: se muestra al pasar el ratón por el buscador o al entrar en él mientras está vacío
      '<div class="ayuda-panel" id="ayuda-busqueda" role="tooltip">' +
        '<p><strong>' + esc(T('ayuda.titulo')) + '</strong></p>' +
        '<p>' + esc(T('ayuda.donde')) + '</p>' +
        '<p>' + T('ayuda.variasPalabrasHtml') + '</p>' +
        '<p>' + esc(T('ayuda.mayusculas')) + '</p>' +
        '<p>' + esc(T('ayuda.combina')) + '</p></div></span>' +
      desplegablePerfil() +
      desplegable('cat', T('comun.objeto'), opcCat) +
      desplegable('org', T('comun.organismo'), opcOrg) +
      desplegable('est', T('filtros.plazo'), opcEst) +
      '<span class="filtros-cuenta" aria-live="polite">' + esc(T('filtros.cuenta', { n: n, total: total })) + '</span>' +
      (hayFiltros ? '<button type="button" class="boton boton-texto" data-accion="limpiar">' + esc(T('filtros.quitar')) + '</button>' : '');

    const input = document.getElementById('buscar');
    input.addEventListener('input', function () {
      app.filtros.q = input.value;
      clearTimeout(app._t); app._t = setTimeout(function () { refrescar({ mantenerBuscador: true }); }, 160);
    });
  }

  /* ===========================================================================
     BARRA DE OPCIONES DE CADA VISTA
  =========================================================================== */
  // opciones: [[valor, texto, título opcional], …]
  function segmentado(nombre, valor, opciones, etiqueta) {
    return '<div class="segmentado" role="radiogroup" aria-label="' + esc(etiqueta) + '" data-opcion="' + nombre + '">' +
      '<span class="segmentado-etq">' + esc(etiqueta) + '</span>' +
      opciones.map(function (o) {
        return '<button type="button" role="radio" aria-checked="' + (o[0] === valor) + '" data-valor="' + o[0] + '"' + (o[2] ? ' title="' + esc(o[2]) + '"' : '') + '>' + esc(o[1]) + '</button>';
      }).join('') + '</div>';
  }
  function casillaOpcion(nombre, valor, texto) {
    return '<label class="casilla casilla-barra"><input type="checkbox" data-opcion="' + nombre + '"' + (valor ? ' checked' : '') + '> ' + esc(texto) + '</label>';
  }
  function agruparPor(valor) { return segmentado('agrupar', valor, [['categoria', T('opciones.objeto')], ['organismo', T('comun.organismo')]], T('opciones.agruparPor')); }

  function barraVista() {
    const o = app.opciones[app.vista];
    const barra = document.getElementById('barra-vista');
    if (app.vista === 'catalogo') {
      barra.innerHTML = segmentado('vista', o.vista, [['compacta', T('opciones.compacta'), T('opciones.compactaTitulo')], ['expandida', T('opciones.expandida'), T('opciones.expandidaTitulo')]], T('opciones.vista')) +
        agruparPor(o.agrupar) +
        segmentado('orden', o.orden, [['fecha', T('opciones.proximoPlazo')], ['nombre', T('opciones.nombre')]], T('opciones.ordenar')) +
        // La leyenda de los marcadores de fecha sólo hace falta si hay tarjetas a la vista
        (Catalogo.vistaCatalogo.hayGruposAbiertos() ? '<span class="barra-leyenda">' + C.leyendaTipos() + '</span>' : '');
    } else if (app.vista === 'calendario') {
      const iz = Catalogo.vistaCalendario.ZOOMS.indexOf(o.zoom);
      barra.innerHTML =
        '<div class="grupo-botones" aria-label="' + esc(T('comun.anyo')) + '"><button type="button" class="boton boton-icono" data-accion="anyo-menos" aria-label="' + esc(T('calendario.anyoAnterior')) + '">‹</button>' +
          '<span class="anyo-actual">' + o.anyo + '</span><button type="button" class="boton boton-icono" data-accion="anyo-mas" aria-label="' + esc(T('calendario.anyoSiguiente')) + '">›</button>' +
          '<button type="button" class="boton" data-accion="anyo-hoy">' + esc(T('calendario.hoy')) + '</button></div>' +
        '<div class="grupo-botones" aria-label="Zoom"><button type="button" class="boton boton-icono" data-accion="zoom-menos" aria-label="' + esc(T('calendario.alejar')) + '"' + (iz <= 0 ? ' disabled' : '') + '>−</button>' +
          '<span class="zoom-actual">' + (o.zoom === 1 ? esc(T('calendario.anyoCompleto')) : '×' + o.zoom.toLocaleString(Catalogo.locale())) + '</span>' +
          '<button type="button" class="boton boton-icono" data-accion="zoom-mas" aria-label="' + esc(T('calendario.acercar')) + '"' + (iz >= Catalogo.vistaCalendario.ZOOMS.length - 1 ? ' disabled' : '') + '>+</button></div>' +
        agruparPor(o.agrupar) +
        casillaOpcion('historico', o.historico, T('calendario.verAnteriores', { n: CFG.anyosHistorico })) +
        casillaOpcion('soloConPlazo', o.soloConPlazo, T('calendario.soloConPlazo', { a: o.anyo })) +
        '<div class="leyenda-tipos" aria-label="' + esc(T('calendario.leyenda')) + '">' + C.leyendaTipos(null, true) +
          (o.historico ? '<span class="leyenda-marcas"><span><i class="ley-hist"></i>' + esc(T('calendario.anyosAnteriores')) + '</span></span>' : '') +
          '<span class="ley-nota">' + esc(T('calendario.colorObjeto')) + '</span></div>';
    } else if (app.vista === 'proximos') {
      barra.innerHTML = segmentado('horizonte', String(o.horizonte), [['30', T('proximos.30dias')], ['90', T('proximos.3meses')], ['180', T('proximos.6meses')], ['365', T('proximos.12meses')], ['0', T('proximos.todos')]], T('proximos.cierranEn'));
    } else {
      barra.innerHTML = '';
    }
  }

  // Mensaje de «sin resultados» con botón para quitar los filtros (común a las vistas)
  app.vacio = function (texto) {
    return '<div class="vacio"><p>' + esc(texto) + '</p><button type="button" class="boton" data-accion="limpiar">' + esc(T('filtros.quitar')) + '</button></div>';
  };

  /* ===========================================================================
     PINTADO GENERAL
  =========================================================================== */
  function refrescar(o) {
    o = o || {};
    escribirHash();
    VISTAS.forEach(function (v) {
      document.getElementById('vista-' + v).hidden = v !== app.vista;
      const t = document.getElementById('pestana-' + v);
      t.setAttribute('aria-selected', v === app.vista);
      t.tabIndex = v === app.vista ? 0 : -1;
    });
    // En pantallas estrechas la barra de pestañas se desplaza en horizontal:
    // centra la pestaña activa para que siempre se vea.
    const activa = document.getElementById('pestana-' + app.vista), barra = activa.parentNode;
    if (barra.scrollWidth > barra.clientWidth) {
      const ra = activa.getBoundingClientRect(), rb = barra.getBoundingClientRect();
      barra.scrollLeft += (ra.left + ra.width / 2) - (rb.left + rb.width / 2);
    }
    document.getElementById('filtros').hidden = app.vista === 'datos';
    document.getElementById('perfil').hidden = app.vista === 'datos';
    pintarPerfil();
    if (o.mantenerBuscador) {
      // Se repinta sin perder el cursor mientras se escribe
      const input = document.getElementById('buscar');
      const pos = input.selectionStart;
      pintarFiltros();
      const nuevo = document.getElementById('buscar'); nuevo.focus(); nuevo.setSelectionRange(pos, pos);
    } else { pintarFiltros(); }
    const cont = document.getElementById('contenido-' + app.vista);
    // El catálogo se pinta antes que su barra: la leyenda depende de si hay grupos abiertos
    if (app.vista === 'catalogo') Catalogo.vistaCatalogo.pintar(cont, app.convocatoriasFiltradas(), app.opciones.catalogo);
    barraVista();
    if (app.vista === 'calendario') Catalogo.vistaCalendario.pintar(cont, app.convocatoriasFiltradas(), app.opciones.calendario);
    if (app.vista === 'proximos') Catalogo.vistaProximos.pintar(cont, app.convocatoriasFiltradas(), app.opciones.proximos);
    if (app.vista === 'alertas') Catalogo.vistaAlertas.pintar(cont, app.convocatoriasFiltradas());
    if (app.vista === 'datos') Catalogo.vistaDatos.pintar(cont);
  }
  app.refrescar = refrescar;

  app.cambiarZoom = function (paso) {
    const Z = Catalogo.vistaCalendario.ZOOMS, o = app.opciones.calendario;
    const i = Math.max(0, Math.min(Z.length - 1, Z.indexOf(o.zoom) + paso));
    if (Z[i] === o.zoom) return;
    o.zoom = Z[i]; o.mantenerCentro = true;
    guardarOpciones(); refrescar();
  };
  function guardarOpciones() {
    Object.keys(app.opciones).forEach(function (k) {
      const copia = Object.assign({}, app.opciones[k]);
      delete copia.anyo; delete copia.mantenerCentro;   // el año siempre arranca en el actual
      U.guardarPreferencia('opc3.' + (k === 'proximos' ? 'plazos' : k), copia);
    });
  }

  /* --- Preferencias de avisos (.ics) ------------------------------------- */
  app.prefsAvisos = function () {
    return U.leerPreferencia('avisos', { avisos: CFG.avisosPorDefecto.slice(), modo: 'alarmas', apertura: false });
  };
  app.guardarPrefsAvisos = function (p) { U.guardarPreferencia('avisos', Object.assign(app.prefsAvisos(), p)); };

  /* --- Mensaje breve en pantalla ------------------------------------------ */
  app.aviso = function (texto) {
    const t = document.getElementById('mensaje');
    t.textContent = texto; t.hidden = false;
    clearTimeout(app._tm); app._tm = setTimeout(function () { t.hidden = true; }, 5000);
  };

  /* ===========================================================================
     EVENTOS GLOBALES (delegados)
  =========================================================================== */
  function irA(vista) { app.vista = vista; refrescar(); }

  function enlazar() {
    // Pestañas (también con flechas de teclado)
    document.querySelector('.pestanas').addEventListener('click', function (e) {
      const b = e.target.closest('[role=tab]'); if (b) irA(b.id.replace('pestana-', ''));
    });
    document.querySelector('.pestanas').addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const i = VISTAS.indexOf(app.vista) + (e.key === 'ArrowRight' ? 1 : -1);
      irA(VISTAS[(i + VISTAS.length) % VISTAS.length]);
      document.getElementById('pestana-' + app.vista).focus();
    });
    document.getElementById('actualizado').addEventListener('click', function () { irA('datos'); });
    // Perfil: clic y flechas de teclado (grupo de opciones)
    const barraPerfil = document.getElementById('perfil');
    barraPerfil.addEventListener('click', function (e) {
      const b = e.target.closest('[data-perfil]'); if (b) cambiarPerfil(b.dataset.perfil);
    });
    barraPerfil.addEventListener('keydown', function (e) {
      if (['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].indexOf(e.key) < 0 || !e.target.closest('[data-perfil]')) return;
      e.preventDefault();
      const i = PERFILES.indexOf(app.filtros.perfil) + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1);
      cambiarPerfil(PERFILES[(i + PERFILES.length) % PERFILES.length]);
    });
    // Selector de idioma ES · CA · EN
    document.querySelector('.selector-idioma').addEventListener('click', function (e) {
      const b = e.target.closest('[data-lang]');
      if (b && b.dataset.lang !== Catalogo.idioma) aplicarIdioma(b.dataset.lang);
    });

    document.addEventListener('click', function (e) {
      // Desplegables de filtro: abrir uno cierra los demás; clic fuera los cierra
      const boton = e.target.closest('.desplegable > .boton');
      document.querySelectorAll('.desplegable-panel').forEach(function (p) {
        if ((!boton || p.parentNode !== boton.parentNode) && !p.contains(e.target)) { p.hidden = true; p.previousSibling.setAttribute('aria-expanded', 'false'); }
      });
      if (boton) {
        const panel = boton.nextSibling; panel.hidden = !panel.hidden;
        boton.setAttribute('aria-expanded', String(!panel.hidden));
        return;
      }
      const acc = e.target.closest('[data-accion]');
      if (acc) {
        const a = acc.dataset.accion, oc = app.opciones.calendario;
        if (a === 'limpiar') { app.filtros = { perfil: app.filtros.perfil, q: '', cat: [], org: [], est: [] }; refrescar(); }
        if (a === 'anyo-menos') { oc.anyo--; refrescar(); }
        if (a === 'anyo-mas') { oc.anyo++; refrescar(); }
        if (a === 'anyo-hoy') { oc.anyo = app.modelo.hoy.getFullYear(); refrescar(); }
        if (a === 'zoom-mas') app.cambiarZoom(1);
        if (a === 'zoom-menos') app.cambiarZoom(-1);
        return;
      }
      const seg = e.target.closest('.segmentado [data-valor]');
      if (seg) {
        const nombre = seg.parentNode.dataset.opcion;
        app.opciones[app.vista][nombre] = nombre === 'horizonte' ? +seg.dataset.valor : seg.dataset.valor;
        // Cambiar de vista o de agrupación olvida los grupos abiertos o cerrados a mano
        if (app.vista === 'catalogo' && (nombre === 'vista' || nombre === 'agrupar')) app.gruposCambiados = {};
        guardarOpciones(); refrescar(); return;
      }
      // Botón «+ / −» de cada objeto de la ayuda en el catálogo
      const g = e.target.closest('[data-grupo]');
      if (g) {
        const k = g.dataset.grupo;
        app.gruposCambiados[k] = !Catalogo.vistaCatalogo.estaAbierto(k, app.opciones.catalogo);
        refrescar();
        const nuevo = document.querySelector('[data-grupo="' + CSS.escape(k) + '"]'); if (nuevo) nuevo.focus();
        return;
      }
      const t = e.target.closest('.tarjeta');
      if (t) { C.abrirFicha(t.dataset.id); return; }
      if (e.target.id === 'velo') C.cerrarFicha();
    });

    document.addEventListener('change', function (e) {
      const casilla = e.target.closest('.desplegable-panel input');
      if (casilla && casilla.name === 'filtro-perfil') {
        cambiarPerfil(casilla.value, '.boton-perfil');
        return;
      }
      if (casilla) {
        const clave = casilla.closest('.desplegable').dataset.clave;
        const sel = app.filtros[clave], i = sel.indexOf(casilla.value);
        if (casilla.checked && i < 0) sel.push(casilla.value);
        if (!casilla.checked && i >= 0) sel.splice(i, 1);
        refrescar();
        // Se reabre el desplegable para seguir marcando opciones
        const p = document.querySelector('.desplegable[data-clave="' + clave + '"] .desplegable-panel');
        p.hidden = false; p.previousSibling.setAttribute('aria-expanded', 'true');
        const inp = p.querySelector('input[value="' + CSS.escape(casilla.value) + '"]'); if (inp) inp.focus();
        return;
      }
      if (e.target.dataset && e.target.dataset.opcion && e.target.closest('#barra-vista')) {
        app.opciones[app.vista][e.target.dataset.opcion] = e.target.checked; guardarOpciones(); refrescar();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        let cerrado = false;
        document.querySelectorAll('.desplegable-panel:not([hidden])').forEach(function (p) { p.hidden = true; p.previousSibling.setAttribute('aria-expanded', 'false'); p.previousSibling.focus(); cerrado = true; });
        if (!cerrado) C.cerrarFicha();
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('tarjeta')) {
        e.preventDefault(); C.abrirFicha(e.target.dataset.id);
      }
    });

    let tr;
    window.addEventListener('resize', function () {
      clearTimeout(tr); tr = setTimeout(function () { if (app.vista === 'calendario') refrescar(); }, 200);
    });
  }

  /* ===========================================================================
     ARRANQUE
  =========================================================================== */
  // Aplica un idioma a todo: textos fijos del HTML, descripciones, cabecera y vista
  function aplicarIdioma(codigo) {
    Catalogo.fijarIdioma(codigo);
    if (app.modelo) Catalogo.aplicarIdiomaDatos(app.modelo);
    document.querySelectorAll('.selector-idioma [data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === codigo));
    });
    if (!app.modelo) return;
    const errores = app.modelo.avisos.filter(function (a) { return a.nivel === 'error'; }).length;
    document.getElementById('pestana-datos').innerHTML = esc(T('pestanas.datos')) + (errores ? ' <span class="insignia" title="' + esc(T('datos.erroresDatos')) + '">' + errores + '</span>' : '');
    // Fecha de actualización, bien visible en la cabecera
    document.getElementById('actualizado').innerHTML = esc(T('cabecera.actualizados')) + ' <strong>' + esc(app.fechaDatos || T('comun.sinFecha')) + '</strong>';
    refrescar();
    if (app.fichaActual) C.abrirFicha(app.fichaActual);   // la ficha abierta se vuelve a pintar en el nuevo idioma
  }
  app.aplicarIdioma = aplicarIdioma;

  app.iniciar = function () {
    leerHash();
    Catalogo.fijarIdioma(Catalogo.idiomaInicial(app.idiomaEnlace));
    enlazar();
    cargarTextos().then(function (textos) {
      app.modelo = Catalogo.construirModelo(textos, window.FECHA_HOY_PRUEBAS ? U.leerFecha(window.FECHA_HOY_PRUEBAS) : U.hoy());
      app.opciones.calendario.anyo = app.modelo.hoy.getFullYear();
      if (Catalogo.vistaCalendario.ZOOMS.indexOf(app.opciones.calendario.zoom) < 0) app.opciones.calendario.zoom = 1;
      aplicarIdioma(Catalogo.idioma);
      document.body.classList.remove('cargando');
      if (app.fichaInicial) C.abrirFicha(app.fichaInicial);
    }).catch(function (err) {
      document.body.classList.remove('cargando');
      document.getElementById('vistas').innerHTML = '<div class="vacio error"><p><strong>' + esc(T(app.modelo ? 'error.mostrar' : 'error.cargar')) + '</strong></p><p>' + esc(err.message) + '</p>' +
        '<p>' + T('error.ayudaHtml') + '</p></div>';
      console.error(err);
    });
  };

  return app;
})();

document.addEventListener('DOMContentLoaded', Catalogo.app.iniciar);
