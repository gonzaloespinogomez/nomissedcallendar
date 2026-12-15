/* =============================================================================
   modelo-datos.js — De los CSV al modelo que usan las vistas
   -----------------------------------------------------------------------------
   Entrada: el texto de los CSV de la carpeta data/.
     · convocatorias.csv          (catálogo, plazos y perfil; formato Zenodo ampliado)
     · traducciones_convocatorias.csv (descripciones en catalán e inglés)
   Salida: Catalogo.construirModelo() devuelve
     { convocatorias, categorias, organismos, anyosDatos, avisos }
   (v2.5: se retira el histórico de solicitudes propias del centro y su pestaña de éxito)
   Todas las comprobaciones de calidad se acumulan en «avisos», que se muestran
   en la pestaña «Datos» y en la herramienta de actualización. Cada aviso guarda
   una clave y sus datos ({ clave, p }); el texto se compone en el idioma activo
   al mostrarlo (Catalogo.textoAviso), así cambia al cambiar de idioma.
   ========================================================================== */
window.Catalogo = window.Catalogo || {};

(function () {
  const U = Catalogo.util;
  const CFG = Catalogo.CONFIG;

  // Valores especiales admitidos en las celdas de fecha del CSV de convocatorias
  const ESPECIALES = { 'NO DATA': 'sin-datos', 'NOT ACTIVE': 'no-activa', 'COMPLEX': 'compleja', 'DISCONTINUED': 'descontinuada', 'DESCONTINUADA': 'descontinuada' };

  /* ---------------------------------------------------------------------------
     Columna opcional «AAAA Status» (v2.4): qué tipo de fecha hay en las columnas
     de ese año. Se admiten los textos del Excel de revisión (en inglés, también
     con la errata «Stimate») y sus equivalentes en castellano.
       real          → «Confirmed by the funding body» / «Confirmada» (o vacío)
       organismo     → «Estimate by the funding body» / «Estimada organismo»
       naive         → «Estimate based on previous year» / «Estimada año anterior»
       no-activa     → «Not active»
       descontinuada → «Discontinued» (programa suprimido o integrado en otro)
       compleja      → «N/A (multiple calls)»
  --------------------------------------------------------------------------- */
  function estadoDeclarado(texto) {
    const t = U.normalizar(texto);
    if (!t) return null;
    if (/discontinu|descontinu|suprimid/.test(t)) return 'descontinuada';
    if (/not active|no activ|inactiv/.test(t)) return 'no-activa';
    if (/multiple|complex|varias|multiples/.test(t)) return 'compleja';
    if (/s?timat/.test(t) && /previous|anterior/.test(t)) return 'naive';
    if (/s?timat/.test(t)) return 'organismo';
    if (/confirm|not verified|no verificad/.test(t)) return 'real';
    return 'desconocido';
  }

  /* ---------------------------------------------------------------------------
     Tipos de ventana (plazo de solicitud) que maneja el aplicativo
       real        → fecha publicada en una columna «AAAA Application window…»
       confirmada  → próxima convocatoria con fecha confirmada por el organismo
       organismo   → «Estimada (prevista por organismo)»: fecha anunciada por el financiador
       naive       → «Estimada (aproximado año anterior)»: misma fecha que el último año (t+1 = t)
     Una ventana «real» cuyo cierre aún no ha llegado se considera confirmada.
  --------------------------------------------------------------------------- */
  // El nombre se lee del diccionario del idioma activo (claves tipo.pasada, …)
  function conNombreTraducido(prefijo, claves) {
    const obj = {};
    claves.forEach(function (k) {
      obj[k] = {};
      Object.defineProperty(obj[k], 'nombre', { get: function () { return Catalogo.t(prefijo + k); }, enumerable: true });
      Object.defineProperty(obj[k], 'corto', { get: function () { return Catalogo.t(prefijo + k); }, enumerable: true });
    });
    return obj;
  }
  Catalogo.TIPOS = conNombreTraducido('tipo.', ['pasada', 'confirmada', 'organismo', 'naive']);

  /* ---------------------------------------------------------------------------
     Perfil (columna «Profile», v2.5): Predoc, Postdoc o ambos separados por «|».
     Devuelve los id de CONFIG.perfiles (['predoc', 'postdoc']).
  --------------------------------------------------------------------------- */
  function leerPerfiles(texto, donde, avisos) {
    const res = [];
    String(texto || '').split(/[|,;]/).map(function (x) { return x.trim(); }).filter(Boolean).forEach(function (v) {
      const p = CFG.perfiles.find(function (x) { return x.valor && U.normalizar(x.valor) === U.normalizar(v); });
      if (p) { if (res.indexOf(p.id) < 0) res.push(p.id); }
      else avisos.push({ nivel: 'aviso', fuente: 'convocatorias.csv', clave: 'perfilDesconocido', p: { c: donde, v: v } });
    });
    return res;
  }

  // Busca la categoría configurada que corresponde a un texto del CSV.
  function buscarCategoria(texto) {
    const n = U.normalizar(texto);
    return CFG.categorias.find(function (c) { return U.normalizar(c.nombre) === n; }) || null;
  }

  // Tipo de la ventana tal y como debe dibujarse a fecha «hoy»
  function tipoVisible(v, hoy) {
    if (v.origen === 'real') return (v.cierre && v.cierre >= hoy) || (!v.cierre && v.apertura >= hoy) ? 'confirmada' : 'pasada';
    return v.origen; // confirmada | organismo | naive
  }

  /* ===========================================================================
     1. CONVOCATORIAS
  =========================================================================== */
  function procesarConvocatorias(filas, hoy, avisos) {
    if (!filas.length) { avisos.push({ nivel: 'error', fuente: 'convocatorias.csv', clave: 'vacio' }); return []; }

    // Años presentes en la cabecera («2019 Application window open», …)
    const cabecera = Object.keys(filas[0]);
    const anyos = cabecera
      .map(function (k) { const m = /^(\d{4}) Application window open$/i.exec(k); return m ? +m[1] : null; })
      .filter(Boolean).sort();
    // Columnas opcionales por año («2027 Status …», «2027 Notes …», «2027 Source URL»).
    // Se busca por el principio del nombre: el Excel de revisión añade una explicación entre paréntesis.
    const colAnyo = function (a, que) { return cabecera.find(function (k) { return new RegExp('^' + a + ' ' + que, 'i').test(k); }); };
    const colEstado = {}, colNotas = {}, colFuente = {};
    anyos.forEach(function (a) { colEstado[a] = colAnyo(a, 'Status'); colNotas[a] = colAnyo(a, 'Notes'); colFuente[a] = colAnyo(a, 'Source'); });
    const ids = {};
    const lista = [];

    filas.forEach(function (f, i) {
      const linea = i + 2; // +1 cabecera, +1 porque Excel numera desde 1
      const nombreCompleto = f['Call'] || '';
      if (!nombreCompleto) { avisos.push({ nivel: 'error', fuente: 'convocatorias.csv', clave: 'sinNombre', p: { linea: linea } }); return; }
      const donde = '«' + nombreCompleto + '»';

      // Identificador estable: columna ID o, si falta, generado del nombre
      let id = f['ID'] || U.slug(f['Short name'] || nombreCompleto);
      if (!f['ID']) avisos.push({ nivel: 'aviso', fuente: 'convocatorias.csv', clave: 'sinId', p: { c: donde, id: id } });
      if (ids[id]) { avisos.push({ nivel: 'error', fuente: 'convocatorias.csv', clave: 'idRepetido', p: { c: donde, id: id } }); id = id + '-' + linea; }
      ids[id] = true;

      const cat = buscarCategoria(f['Category']);
      if (!cat) avisos.push({ nivel: 'aviso', fuente: 'convocatorias.csv', clave: 'categoriaDesconocida', p: { c: donde, cat: f['Category'] || '—' } });

      const c = {
        id: id,
        nombre: f['Short name'] || nombreCompleto,
        nombreCompleto: nombreCompleto,
        objetivo: f['Objective'] || f['Object'] || '',
        categoria: cat ? cat.nombre : (f['Category'] || 'Sin clasificar'),
        organismo: f['Funding Body'] || 'Sin organismo',
        enlace: f['Link'] || '',
        notas: f['Notes'] || '',
        estadoAnyo: {},     // por año: real | incompleta | estimada | sin-datos | no-activa | descontinuada | compleja | vacio
        ventanas: [],       // ventanas reales (con fecha publicada)
        estimadas: [],      // ventanas estimadas escritas en el CSV («AAAA Status»)
        notasAnyo: {},      // notas por año (columna «AAAA Notes»), en castellano
        fuenteAnyo: {},     // fuente de la fecha por año (columna «AAAA Source URL»)
        perfiles: leerPerfiles(f['Profile'], donde, avisos)   // ['predoc', 'postdoc'] (vacío = sólo «General»)
      };

      // --- Ventanas por año -------------------------------------------------
      // Un plazo por año, salvo que las celdas lleven varias fechas separadas
      // por «|» (v2.5.2): p. ej. los dos procedimientos anuales del PCI,
      // «21/04/2026 | 05/10/2026» en la apertura y «06/05/2026 | 19/10/2026» en
      // el cierre. El estado del año también admite «|» (uno por plazo).
      function procesarPlazo(a, ta, tc, textoEstado) {
        const decl = estadoDeclarado(textoEstado);
        if (decl === 'desconocido') avisos.push({ nivel: 'aviso', fuente: 'convocatorias.csv', clave: 'estadoDesconocido', p: { c: donde, a: a, v: textoEstado } });
        // Un estado sin fechas posibles (no activa, descontinuada, varias) manda sobre las celdas
        if (decl === 'no-activa' || decl === 'descontinuada' || decl === 'compleja') {
          if (U.leerFecha(ta) || U.leerFecha(tc)) avisos.push({ nivel: 'aviso', fuente: 'convocatorias.csv', clave: 'estadoContradice', p: { c: donde, a: a, v: textoEstado } });
          return decl;
        }
        let ea = ESPECIALES[ta.toUpperCase()], ec = ESPECIALES[tc.toUpperCase()];
        // «NO DATA» sólo en un lado y fecha en el otro: plazo con una sola fecha conocida
        if (ea === 'sin-datos' && !ec && U.leerFecha(tc)) { ta = ''; ea = null; }
        if (ec === 'sin-datos' && !ea && U.leerFecha(ta)) { tc = ''; ec = null; }
        if (!ta && !tc) {
          if (decl === 'organismo' || decl === 'naive') avisos.push({ nivel: 'aviso', fuente: 'convocatorias.csv', clave: 'estadoSinFechas', p: { c: donde, a: a, v: textoEstado } });
          return 'vacio';
        }
        if (ea || ec) return ea || ec;
        const fa = U.leerFecha(ta), fc = U.leerFecha(tc);
        if ((ta && !fa) || (tc && !fc)) {
          avisos.push({ nivel: 'error', fuente: 'convocatorias.csv', clave: 'fechaNoValida', p: { c: donde, a: a, v: (ta && !fa ? ta : tc) } });
          return 'sin-datos';
        }
        if (fa && fc && fc < fa) {
          avisos.push({ nivel: 'error', fuente: 'convocatorias.csv', clave: 'cierreAntes', p: { c: donde, a: a, ap: ta, ci: tc } });
          return 'sin-datos';
        }
        if (fa && fc && U.diasEntre(fa, fc) > 400) {
          avisos.push({ nivel: 'info', fuente: 'convocatorias.csv', clave: 'plazoLargo', p: { c: donde, a: a, ap: ta, ci: tc } });
        }
        if (fa && Math.abs(fa.getFullYear() - a) > 1) {
          avisos.push({ nivel: 'info', fuente: 'convocatorias.csv', clave: 'anyoRaro', p: { c: donde, a: a, b: fa.getFullYear() } });
        }
        if (!fa || !fc) avisos.push({ nivel: 'info', fuente: 'convocatorias.csv', clave: fa ? 'soloApertura' : 'soloCierre', p: { c: donde, a: a } });
        if (decl === 'organismo' || decl === 'naive') {
          // Fecha estimada escrita en el CSV: se dibuja como estimada y no sirve de base a otras estimaciones
          c.estimadas.push({ anyo: a, apertura: fa, cierre: fc, origen: decl, declarada: true });
          return 'estimada';
        }
        c.ventanas.push({ anyo: a, apertura: fa, cierre: fc, origen: 'real' });
        return (fa && fc) ? 'real' : 'incompleta';
      }
      // Si un año tiene varios plazos, su estado es el más informativo de ellos
      const PRIORIDAD = ['real', 'incompleta', 'estimada', 'compleja', 'no-activa', 'descontinuada', 'sin-datos', 'vacio'];
      anyos.forEach(function (a) {
        const ta = f[a + ' Application window open'] || '';
        const tc = f[a + ' Application window closed'] || '';
        if (colNotas[a] && f[colNotas[a]]) c.notasAnyo[a] = f[colNotas[a]];
        if (colFuente[a] && /^https?:\/\//i.test(f[colFuente[a]] || '')) c.fuenteAnyo[a] = f[colFuente[a]];
        const textoEstado = colEstado[a] ? (f[colEstado[a]] || '') : '';
        const partes = function (t) { return String(t).split('|').map(function (x) { return x.trim(); }); };
        const pa = partes(ta), pc = partes(tc), pe = partes(textoEstado);
        if (pa.length !== pc.length || (pe.length > 1 && pe.length !== pa.length)) {
          avisos.push({ nivel: 'error', fuente: 'convocatorias.csv', clave: 'plazosDesparejados', p: { c: donde, a: a } });
          c.estadoAnyo[a] = 'sin-datos'; return;
        }
        const estados = pa.map(function (x, i) { return procesarPlazo(a, pa[i], pc[i], pe.length > 1 ? pe[i] : pe[0]); });
        c.estadoAnyo[a] = PRIORIDAD.find(function (e) { return estados.indexOf(e) >= 0; }) || 'vacio';
      });

      // --- Año de referencia para la estimación naive -----------------------
      // Último año con información útil: plazo real o estimado, «NOT ACTIVE» o descontinuada.
      let ultimoInformativo = null;
      anyos.forEach(function (a) { if (['real', 'incompleta', 'estimada', 'no-activa', 'descontinuada', 'compleja'].indexOf(c.estadoAnyo[a]) >= 0) ultimoInformativo = a; });
      c.ultimoAnyoInformativo = ultimoInformativo;
      c.compleja = anyos.some(function (a) { return c.estadoAnyo[a] === 'compleja'; }) && !c.ventanas.length;
      // Base de la estimación: los plazos completos del último año que los tenga (uno o varios)
      const completas = c.ventanas.filter(function (v) { return v.apertura && v.cierre; });
      const anyoBase = completas.length ? completas[completas.length - 1].anyo : null;
      c.baseNaive = anyoBase ? { anyo: anyoBase, ventanas: completas.filter(function (v) { return v.anyo === anyoBase; }) } : null;
      c.descontinuada = ultimoInformativo != null && c.estadoAnyo[ultimoInformativo] === 'descontinuada';
      c.noActivaUltimo = ultimoInformativo != null && (c.estadoAnyo[ultimoInformativo] === 'no-activa' || c.descontinuada);

      // --- Próxima convocatoria declarada a mano ---------------------------
      const pa = U.leerFecha(f['Next window open']), pc = U.leerFecha(f['Next window closed']);
      const pe = U.normalizar(f['Next window status']);
      if (f['Next window open'] || f['Next window closed']) {
        if ((f['Next window open'] && !pa) || (f['Next window closed'] && !pc)) {
          avisos.push({ nivel: 'error', fuente: 'convocatorias.csv', clave: 'proximaNoValida', p: { c: donde } });
        } else {
          let origen = /confirm/.test(pe) ? 'confirmada' : 'organismo';
          if (!pe) avisos.push({ nivel: 'aviso', fuente: 'convocatorias.csv', clave: 'proximaSinEstado', p: { c: donde } });
          const ref = pa || pc;
          let anyo = Math.max((ultimoInformativo || ref.getFullYear() - 1) + 1, ref.getFullYear());
          if (c.estadoAnyo[anyo] === 'real' || c.estadoAnyo[anyo] === 'estimada') {
            avisos.push({ nivel: 'aviso', fuente: 'convocatorias.csv', clave: 'proximaDuplicada', p: { c: donde, a: anyo } });
          } else {
            c.proximaDeclarada = { anyo: anyo, apertura: pa, cierre: pc, origen: origen };
          }
        }
      }
      lista.push(c);
    });
    return { lista: lista, anyos: anyos };
  }

  /* ---------------------------------------------------------------------------
     Ventanas que deben verse en el año natural «Y» (para el calendario) y la
     próxima ventana a partir de hoy. Se calculan bajo demanda porque dependen
     del año que esté mirando la persona.
  --------------------------------------------------------------------------- */
  // Devuelve todas las ventanas (reales y estimadas) con etiqueta de año ≤ hasta.
  function todasLasVentanas(c, hasta) {
    const res = c.ventanas.concat(c.estimadas || []);
    const usados = {};
    res.forEach(function (v) { usados[v.anyo] = true; });
    if (c.proximaDeclarada) { res.push(c.proximaDeclarada); usados[c.proximaDeclarada.anyo] = true; }
    // Estimación naive: t+1 = t, siempre que la última información no sea «no activa»
    if (c.baseNaive && !c.noActivaUltimo && !c.compleja) {
      const desde = Math.max(c.ultimoAnyoInformativo || c.baseNaive.anyo, c.baseNaive.anyo) + 1;
      for (let a = desde; a <= hasta; a++) {
        if (usados[a]) continue;
        const k = a - c.baseNaive.anyo;
        c.baseNaive.ventanas.forEach(function (v) {
          res.push({ anyo: a, apertura: U.sumarAnyos(v.apertura, k), cierre: U.sumarAnyos(v.cierre, k), origen: 'naive' });
        });
      }
    }
    return res.sort(function (x, y) { return x.anyo - y.anyo || (x.apertura || x.cierre) - (y.apertura || y.cierre); });
  }
  Catalogo.todasLasVentanas = todasLasVentanas;

  // Ventanas que tocan el año natural Y
  Catalogo.ventanasDelAnyo = function (c, Y) {
    const ini = new Date(Y, 0, 1), fin = new Date(Y, 11, 31);
    return todasLasVentanas(c, Y + 1).filter(function (v) {
      const a = v.apertura || v.cierre, b = v.cierre || v.apertura;
      return a <= fin && b >= ini;
    });
  };

  // Calcula estado actual: abierta ahora, próxima ventana y última convocatoria
  function calcularEstado(c, hoy) {
    const reales = c.ventanas;
    c.ultima = null;
    // La que cerró (o abrió) más tarde entre las ya empezadas; con varios plazos al año, el último
    reales.forEach(function (v) {
      if ((v.apertura || v.cierre) <= hoy && (!c.ultima || (v.cierre || v.apertura) >= (c.ultima.cierre || c.ultima.apertura))) c.ultima = v;
    });
    c.abierta = reales.find(function (v) { return v.apertura && v.cierre && v.apertura <= hoy && v.cierre >= hoy; }) || null;

    const futuras = todasLasVentanas(c, hoy.getFullYear() + 3).filter(function (v) {
      return (v.cierre || v.apertura) >= hoy && v !== c.abierta;
    });
    c.proxima = futuras.length ? futuras[0] : null;
    if (c.proxima) c.proxima.tipo = tipoVisible(c.proxima, hoy);

    // Estado resumido para filtros y etiquetas
    if (c.abierta) c.estado = 'abierta';
    else if (c.compleja) c.estado = 'compleja';
    else if (c.proxima) c.estado = c.proxima.tipo;              // confirmada | organismo | naive
    else if (c.descontinuada) c.estado = 'descontinuada';
    else if (c.noActivaUltimo) c.estado = 'no-activa';
    else c.estado = 'sin-fecha';
    // Fecha que se usa para ordenar «por próximo plazo»
    const ref = c.abierta || c.proxima;
    c.ordenFecha = ref ? (ref.cierre || ref.apertura).getTime() : Infinity;
  }
  Catalogo.tipoVisible = tipoVisible;

  Catalogo.ESTADOS = conNombreTraducido('estado.', ['abierta', 'confirmada', 'organismo', 'naive', 'no-activa', 'descontinuada', 'compleja', 'sin-fecha']);

  /* ===========================================================================
     2. TRADUCCIONES DE LAS DESCRIPCIONES
     Cada convocatoria guarda sus textos por idioma en c.textos = { es, ca, en }.
     Si falta una traducción se usa el castellano y se avisa en «Sobre los datos».
  =========================================================================== */
  function procesarTraducciones(filas, convocatorias, avisos, hayArchivo) {
    const porId = {};
    filas.forEach(function (f) { if (f['ID']) porId[f['ID']] = f; });
    const ids = {};
    convocatorias.forEach(function (c) {
      ids[c.id] = true;
      const f = porId[c.id] || {};
      // Notas por año: columnas «AAAA Notes_ca» y «AAAA Notes_en»
      const notasAnyo = function (l) {
        const o = {};
        Object.keys(c.notasAnyo).forEach(function (a) { if (f[a + ' Notes_' + l]) o[a] = f[a + ' Notes_' + l]; });
        return o;
      };
      c.textos = {
        es: { objetivo: c.objetivo, notas: c.notas, notasAnyo: c.notasAnyo },
        ca: { objetivo: f['Objective_ca'] || '', notas: f['Notes_ca'] || '', notasAnyo: notasAnyo('ca') },
        en: { objetivo: f['Objective_en'] || '', notas: f['Notes_en'] || '', notasAnyo: notasAnyo('en') }
      };
      const faltan = ['ca', 'en'].filter(function (l) {
        return (c.objetivo && !c.textos[l].objetivo) || Object.keys(c.notasAnyo).some(function (a) { return !c.textos[l].notasAnyo[a]; });
      });
      if (hayArchivo && faltan.length) avisos.push({ nivel: 'info', fuente: 'traducciones_convocatorias.csv', clave: 'sinTraduccion', p: { c: '«' + c.nombre + '»', l: faltan.join(', ').toUpperCase() } });
      // Texto para buscar: todas las versiones a la vez (se encuentra en cualquier idioma)
      // (incluye el perfil: «predoc» o «postdoc» encuentran también las ayudas de otros objetos etiquetadas así)
      // (y las notas: en los partenariados recogen el nombre de cada edición)
      c.textoBusqueda = [c.nombre, c.nombreCompleto, c.organismo, c.textos.es.objetivo, c.textos.ca.objetivo, c.textos.en.objetivo, c.notas]
        .concat(nombresCategoria(c.categoria), c.perfiles.map(function (p) { return p + ' ' + p.replace('doc', 'doctoral'); })).join(' ');
    });
    filas.forEach(function (f) {
      if (f['ID'] && !ids[f['ID']]) avisos.push({ nivel: 'aviso', fuente: 'traducciones_convocatorias.csv', clave: 'traduccionIdInexistente', p: { id: f['ID'] } });
    });
  }

  // Pone en c.objetivo y c.notas el texto del idioma activo (con castellano de respaldo)
  Catalogo.aplicarIdiomaDatos = function (modelo) {
    const l = Catalogo.idioma;
    modelo.convocatorias.forEach(function (c) {
      c.objetivo = (c.textos[l] && c.textos[l].objetivo) || c.textos.es.objetivo;
      c.notas = (c.textos[l] && c.textos[l].notas) || c.textos.es.notas;
      // Notas por año en el idioma activo (con castellano de respaldo, año a año)
      c.notasAnyoVis = {};
      Object.keys(c.textos.es.notasAnyo).forEach(function (a) {
        c.notasAnyoVis[a] = (c.textos[l] && c.textos[l].notasAnyo[a]) || c.textos.es.notasAnyo[a];
      });
    });
  };

  // Texto de un aviso de calidad en el idioma activo
  Catalogo.textoAviso = function (a) {
    const p = Object.assign({}, a.p || {});
    Object.keys(p).forEach(function (k) { if (p[k] instanceof Date) p[k] = U.fmtFecha(p[k]); });
    return Catalogo.t('aviso.' + a.clave, p);
  };

  /* ===========================================================================
     3. ENSAMBLADO
  =========================================================================== */
  Catalogo.construirModelo = function (textos, hoy) {
    hoy = hoy || U.hoy();
    const avisos = [];
    const conv = procesarConvocatorias(U.leerCSV(textos.convocatorias), hoy, avisos);
    const convocatorias = conv.lista || [];
    convocatorias.forEach(function (c) { calcularEstado(c, hoy); });

    // Datos pendientes de actualizar: la estimación de este año ya ha pasado y
    // la columna del año sigue vacía (¿se convocó y falta anotarlo?).
    const Y = hoy.getFullYear();
    convocatorias.forEach(function (c) {
      if (c.estadoAnyo[Y] !== 'vacio' && c.estadoAnyo[Y] !== undefined) return;
      const v = todasLasVentanas(c, Y).find(function (x) { return x.anyo === Y && x.origen === 'naive'; });
      if (v && v.cierre < hoy) {
        avisos.push({ nivel: 'aviso', fuente: 'convocatorias.csv', clave: 'pendienteActualizar', p: { c: '«' + c.nombre + '»', f: v.cierre, a: Y } });
      }
    });
    convocatorias.forEach(function (c) {
      c.estimadas.forEach(function (v) {
        const fin = v.cierre || v.apertura;
        if (fin < hoy) avisos.push({ nivel: 'aviso', fuente: 'convocatorias.csv', clave: 'estimadaPasada', p: { c: '«' + c.nombre + '»', f: fin, a: v.anyo } });
      });
    });

    // Descripciones y notas en catalán e inglés (los nombres no se traducen)
    procesarTraducciones(U.leerCSV(textos.traducciones || ''), convocatorias, avisos, !!textos.traducciones);

    // Categorías en el orden configurado (+ las no configuradas al final)
    const usadas = {};
    convocatorias.forEach(function (c) { usadas[c.categoria] = true; });
    const categorias = CFG.categorias.filter(function (c) { return usadas[c.nombre]; }).map(function (c) { return Object.assign({}, c); });
    Object.keys(usadas).forEach(function (n) {
      if (!CFG.categorias.some(function (c) { return c.nombre === n; })) categorias.push({ nombre: n, corto: n, familia: null, color: CFG.colorSinCategoria });
    });
    const organismos = {};
    convocatorias.forEach(function (c) { organismos[c.organismo] = true; });

    return {
      hoy: hoy,
      convocatorias: convocatorias,
      categorias: categorias,
      organismos: Object.keys(organismos).sort(function (a, b) { return a.localeCompare(b, 'es'); }),
      anyosDatos: conv.anyos || [],
      avisos: avisos
    };
  };

  // Color de una categoría (por nombre)
  Catalogo.colorCategoria = function (nombre) {
    const c = buscarCategoria(nombre);
    return c ? c.color : CFG.colorSinCategoria;
  };
  // Nombre de la categoría (objeto de la ayuda) en el idioma activo.
  // La clave interna sigue siendo el nombre en castellano del CSV.
  Catalogo.nombreCategoria = function (nombre) {
    const c = buscarCategoria(nombre);
    if (!c) return nombre === 'Sin clasificar' ? Catalogo.t('comun.sinClasificar') : nombre;
    return (c[Catalogo.idioma] && c[Catalogo.idioma][0]) || c.nombre;
  };
  Catalogo.cortoCategoria = function (nombre) {
    const c = buscarCategoria(nombre);
    if (!c) return Catalogo.nombreCategoria(nombre);
    return (c[Catalogo.idioma] && c[Catalogo.idioma][1]) || c.corto;
  };
  // Nombre de una familia de color (agrupa categorías en los filtros)
  Catalogo.nombreFamilia = function (f) { return f[Catalogo.idioma] || f.nombre; };
  // Todas las versiones del nombre de una categoría (para la búsqueda)
  function nombresCategoria(nombre) {
    const c = buscarCategoria(nombre);
    return c ? [c.nombre].concat(c.ca || [], c.en || []) : [nombre];
  }
  Catalogo.nombresCategoria = nombresCategoria;
})();
