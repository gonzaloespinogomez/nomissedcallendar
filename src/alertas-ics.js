/* =============================================================================
   alertas-ics.js — Generación de archivos de calendario (.ics, iCalendar)
   -----------------------------------------------------------------------------
   El archivo se crea en el propio navegador y se descarga: no se envía ningún
   correo ni se guarda ningún dato personal (requisito de protección de datos).
   Compatible con Thunderbird, Outlook (Windows/Mac), Calendario de Apple,
   iPhone, Android y Google Calendar (importar archivo).

   Dos modos:
     · «alarmas»  → un evento el día de cierre con un aviso (VALARM) por cada
                    antelación elegida. Ideal para Thunderbird, Outlook y Apple.
     · «eventos»  → además del cierre, un evento de día completo en cada fecha
                    de aviso («Faltan 30 días…»). Útil en Google Calendar, que
                    ignora las alarmas de los archivos importados.
   ========================================================================== */
window.Catalogo = window.Catalogo || {};

Catalogo.ics = (function () {
  const U = Catalogo.util;
  const CFG = Catalogo.CONFIG;

  // Escapa texto según RFC 5545 (comas, punto y coma, barras y saltos de línea)
  function txt(s) { return String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }

  // Las líneas de un .ics no deben superar 75 octetos: se pliegan con «CRLF + espacio»
  function plegar(linea) {
    const bytes = new TextEncoder().encode(linea);
    if (bytes.length <= 75) return linea;
    const partes = []; let actual = '', tam = 0;
    for (const ch of linea) {
      const t = new TextEncoder().encode(ch).length;
      if (tam + t > (partes.length ? 74 : 75)) { partes.push(actual); actual = ''; tam = 0; }
      actual += ch; tam += t;
    }
    partes.push(actual);
    return partes.join('\r\n ');
  }

  function sello() { return new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''); }

  // Disparador de un aviso n días antes de un evento de día completo, a la hora configurada
  function disparador(n) {
    const horas = 24 - CFG.horaAviso;        // p. ej. 15 h antes de la medianoche del día n-1
    const dias = n - 1;
    return dias > 0 ? '-P' + dias + 'DT' + horas + 'H' : '-PT' + horas + 'H';
  }

  function eventoDiaCompleto(o) {
    const l = [
      'BEGIN:VEVENT',
      'UID:' + o.uid,
      'DTSTAMP:' + sello(),
      'DTSTART;VALUE=DATE:' + U.fmtISO(o.fecha),
      'DTEND;VALUE=DATE:' + U.fmtISO(U.sumarDias(o.fecha, 1)),
      'SUMMARY:' + txt(o.titulo),
      'DESCRIPTION:' + txt(o.descripcion),
      'CATEGORIES:' + txt(o.categoria),
      'TRANSP:TRANSPARENT'
    ];
    if (o.url) l.push('URL:' + o.url);
    (o.alarmas || []).forEach(function (a) {
      l.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + txt(a.texto), 'TRIGGER:' + a.trigger, 'END:VALARM');
    });
    l.push('END:VEVENT');
    return l;
  }

  /* Construye los eventos de una convocatoria.
     ventana: { apertura, cierre, anyo, tipo }
     opciones: { avisos:[90,60,…], modo:'alarmas'|'eventos', apertura:true|false } */
  function eventosConvocatoria(c, v, opciones, hoy) {
    const res = [];
    const tipoTxt = Catalogo.TIPOS[v.tipo] ? Catalogo.TIPOS[v.tipo].nombre : '';
    // Todos los textos en el idioma activo (los nombres de convocatoria no se traducen)
    const T = Catalogo.t;
    const aviso = v.tipo === 'confirmada' ? '' : ' [' + T('ics.estimada') + ']';
    const faltan = function (n) { return Catalogo.tn('ics.faltan', n); };
    const descripcion = c.nombreCompleto + '\n' + c.objetivo + '\n\n' + T('comun.organismo') + ': ' + c.organismo +
      '\n' + T('comun.objeto') + ': ' + Catalogo.nombreCategoria(c.categoria) + '\n' + T('ics.plazo') + ': ' + U.fmtRango(v.apertura, v.cierre) + ' (' + tipoTxt + ')' +
      (v.tipo !== 'confirmada' ? '\n' + T('ics.atencion') : '') +
      '\n\n' + T('ics.generado', { centro: CFG.centro });
    const base = c.id + '-' + v.anyo;
    const futuros = (opciones.avisos || []).filter(function (n) { return v.cierre && U.sumarDias(v.cierre, -n) >= hoy; });

    if (v.cierre) {
      res.push(eventoDiaCompleto({
        uid: base + '-cierre@catalogo-financiacion',
        fecha: v.cierre, titulo: T('ics.cierre') + ': ' + c.nombre + aviso, descripcion: descripcion,
        categoria: c.categoria, url: c.enlace,
        alarmas: opciones.modo === 'alarmas'
          ? futuros.map(function (n) { return { trigger: disparador(n), texto: T('ics.alarma', { faltan: faltan(n), c: c.nombre }) }; })
          : [{ trigger: disparador(1), texto: T('ics.manana', { c: c.nombre }) }]
      }));
    }
    if (opciones.modo === 'eventos') {
      futuros.forEach(function (n) {
        res.push(eventoDiaCompleto({
          uid: base + '-aviso' + n + '@catalogo-financiacion',
          fecha: U.sumarDias(v.cierre, -n),
          titulo: faltan(n) + ': ' + c.nombre + aviso,
          descripcion: T('ics.cierraEl', { f: U.fmtFecha(v.cierre) }) + '\n\n' + descripcion,
          categoria: c.categoria, url: c.enlace,
          alarmas: [{ trigger: 'PT' + CFG.horaAviso + 'H', texto: T('ics.alarma', { faltan: faltan(n), c: c.nombre }) }]
        }));
      });
    }
    if (opciones.apertura && v.apertura && v.apertura >= hoy) {
      res.push(eventoDiaCompleto({
        uid: base + '-apertura@catalogo-financiacion',
        fecha: v.apertura, titulo: T('ics.abre') + ': ' + c.nombre + aviso, descripcion: descripcion,
        categoria: c.categoria, url: c.enlace, alarmas: []
      }));
    }
    return res;
  }

  // Ventana para la que tiene sentido crear alertas: abierta ahora o próxima
  function ventanaAlertable(c) {
    if (c.abierta) return Object.assign({}, c.abierta, { tipo: 'confirmada' });
    return c.proxima && c.proxima.cierre ? c.proxima : null;
  }

  // Genera el texto completo del .ics para una lista de convocatorias
  function generar(lista, opciones, hoy) {
    const lineas = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//' + CFG.centro + '//unMissedCallEndar//ES',
      'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:' + txt(Catalogo.t('ics.calendario', { centro: CFG.centro })), 'X-WR-TIMEZONE:Europe/Madrid'];
    let n = 0;
    lista.forEach(function (c) {
      const v = ventanaAlertable(c);
      if (!v) return;
      if (v.tipo !== 'confirmada' && !opciones.incluirEstimadas) return;
      eventosConvocatoria(c, v, opciones, hoy).forEach(function (ev) { lineas.push.apply(lineas, ev); n++; });
    });
    lineas.push('END:VCALENDAR');
    return { texto: lineas.map(plegar).join('\r\n') + '\r\n', eventos: n };
  }

  return { generar: generar, ventanaAlertable: ventanaAlertable };
})();
