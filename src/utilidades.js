/* =============================================================================
   utilidades.js — Funciones auxiliares sin dependencias
   -----------------------------------------------------------------------------
   Lectura de CSV, manejo de fechas (dd/mm/aaaa), normalización de textos y
   pequeñas ayudas para construir HTML de forma segura.
   ========================================================================== */
window.Catalogo = window.Catalogo || {};

Catalogo.util = (function () {

  /* ---------------------------------------------------------------------------
     CSV
     Admite separador «;» (Excel en español) o «,», comillas dobles, saltos de
     línea dentro de comillas y la marca BOM que añade Excel al guardar en UTF-8.
     Devuelve una lista de objetos { cabecera: valor }.
  --------------------------------------------------------------------------- */
  function leerCSV(texto) {
    if (!texto) return [];
    texto = texto.replace(/^﻿/, '');
    const primeraLinea = texto.split(/\r?\n/, 1)[0];
    const sep = (primeraLinea.split(';').length >= primeraLinea.split(',').length) ? ';' : ',';

    const filas = [];
    let fila = [], campo = '', entreComillas = false;
    for (let i = 0; i < texto.length; i++) {
      const c = texto[i];
      if (entreComillas) {
        if (c === '"') {
          if (texto[i + 1] === '"') { campo += '"'; i++; } else { entreComillas = false; }
        } else { campo += c; }
      } else if (c === '"') { entreComillas = true;
      } else if (c === sep) { fila.push(campo); campo = '';
      } else if (c === '\n' || c === '\r') {
        if (c === '\r' && texto[i + 1] === '\n') i++;
        fila.push(campo); filas.push(fila); fila = []; campo = '';
      } else { campo += c; }
    }
    if (campo !== '' || fila.length) { fila.push(campo); filas.push(fila); }

    const cab = (filas.shift() || []).map(function (h) { return h.trim(); });
    return filas
      .filter(function (f) { return f.some(function (v) { return v.trim() !== ''; }); })
      .map(function (f) {
        const obj = {};
        cab.forEach(function (h, i) { if (h) obj[h] = (f[i] || '').replace(/\s+/g, ' ').trim(); });
        return obj;
      });
  }

  /* ---------------------------------------------------------------------------
     FECHAS
     Internamente cada fecha es un objeto Date a las 00:00 hora local.
  --------------------------------------------------------------------------- */
  // Convierte "dd/mm/aaaa" (o "aaaa-mm-dd") en Date. Devuelve null si no es válida.
  function leerFecha(txt) {
    if (!txt) return null;
    let m = /^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/.exec(txt.trim());
    let d, mes, a;
    if (m) { d = +m[1]; mes = +m[2]; a = +m[3]; }
    else {
      m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(txt.trim());
      if (!m) return null;
      a = +m[1]; mes = +m[2]; d = +m[3];
    }
    const f = new Date(a, mes - 1, d);
    // Rechaza fechas imposibles como 31/02 (Date las "desborda" al mes siguiente)
    if (f.getFullYear() !== a || f.getMonth() !== mes - 1 || f.getDate() !== d) return null;
    return f;
  }

  function hoy() { const h = new Date(); return new Date(h.getFullYear(), h.getMonth(), h.getDate()); }

  // Desplaza una fecha n años manteniendo día y mes (29/02 → 28/02).
  function sumarAnyos(f, n) {
    const r = new Date(f.getFullYear() + n, f.getMonth(), f.getDate());
    if (r.getMonth() !== f.getMonth()) r.setDate(0);
    return r;
  }
  function sumarDias(f, n) { return new Date(f.getFullYear(), f.getMonth(), f.getDate() + n); }
  function diasEntre(a, b) { return Math.round((b - a) / 86400000); }

  // Nombres de los meses en el idioma activo (definidos en src/i18n/*.js)
  function meses() { return Catalogo.t ? Catalogo.t('fecha.meses') : ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']; }
  function mesesLargos() { return Catalogo.t('fecha.mesesLargos'); }

  // 05 mar 2026  |  con anyo=false → 05 mar   (meses según el idioma activo)
  function fmtFecha(f, conAnyo) {
    if (!f) return '—';
    const t = String(f.getDate()).padStart(2, '0') + ' ' + meses()[f.getMonth()];
    return conAnyo === false ? t : t + ' ' + f.getFullYear();
  }
  // Rango compacto: «12 ene – 30 ene 2026» o «09 dic 2025 – 28 ene 2026»
  function fmtRango(a, c) {
    if (!a && !c) return '—';
    if (!c) return Catalogo.t('fecha.desde', { f: fmtFecha(a) });
    if (!a) return Catalogo.t('fecha.hasta', { f: fmtFecha(c) });
    return a.getFullYear() === c.getFullYear()
      ? fmtFecha(a, false) + ' – ' + fmtFecha(c)
      : fmtFecha(a) + ' – ' + fmtFecha(c);
  }
  function fmtFechaLarga(f) { return Catalogo.t('fecha.larga', { d: f.getDate(), m: mesesLargos()[f.getMonth()], a: f.getFullYear() }); }
  function fmtISO(f) { return f.getFullYear() + String(f.getMonth() + 1).padStart(2, '0') + String(f.getDate()).padStart(2, '0'); }

  /* ---------------------------------------------------------------------------
     TEXTOS
  --------------------------------------------------------------------------- */
  // Quita tildes, pasa a minúsculas y compacta espacios: para comparar y buscar.
  function normalizar(t) {
    return String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '')
      .toLowerCase().replace(/\s+/g, ' ').trim();
  }
  // Escapa texto antes de meterlo en HTML (evita que un dato rompa la página).
  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function slug(t) { return normalizar(t).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40); }

  // Patrón con comodín «*» (como en Access o Excel) → expresión regular.
  function patronARegex(p) {
    const partes = normalizar(p).split('*').map(function (s) { return s.replace(/[.+?^${}()|[\]\\]/g, '\\$&'); });
    return new RegExp('^' + partes.join('.*') + '$');
  }

  // Mezcla un color hex con blanco (t=0 → color, t=1 → blanco).
  function aclarar(hex, t) {
    const n = parseInt(hex.slice(1), 16);
    const r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const m = function (v) { return Math.round(v + (255 - v) * t); };
    return '#' + [m(r), m(g), m(b)].map(function (v) { return v.toString(16).padStart(2, '0'); }).join('');
  }
  // Interpola en una lista de colores hex según t∈[0,1].
  function interpolar(colores, t) {
    t = Math.max(0, Math.min(1, t));
    const tramo = t * (colores.length - 1), i = Math.min(Math.floor(tramo), colores.length - 2), f = tramo - i;
    const a = parseInt(colores[i].slice(1), 16), b = parseInt(colores[i + 1].slice(1), 16);
    const c = [16, 8, 0].map(function (s) { const x = (a >> s) & 255, y = (b >> s) & 255; return Math.round(x + (y - x) * f); });
    return '#' + c.map(function (v) { return v.toString(16).padStart(2, '0'); }).join('');
  }

  // Lectura y escritura tolerantes de localStorage (puede estar bloqueado).
  function leerPreferencia(clave, porDefecto) {
    try { const v = localStorage.getItem('catalogo.' + clave); return v == null ? porDefecto : JSON.parse(v); }
    catch (e) { return porDefecto; }
  }
  function guardarPreferencia(clave, valor) {
    try { localStorage.setItem('catalogo.' + clave, JSON.stringify(valor)); } catch (e) { /* sin almacenamiento */ }
  }

  // Descarga un texto como archivo (sin servidor).
  function descargar(nombre, contenido, tipo) {
    const blob = new Blob([contenido], { type: tipo || 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = nombre;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  return {
    leerCSV: leerCSV, leerFecha: leerFecha, hoy: hoy, sumarAnyos: sumarAnyos, sumarDias: sumarDias,
    diasEntre: diasEntre, fmtFecha: fmtFecha, fmtRango: fmtRango, fmtFechaLarga: fmtFechaLarga, fmtISO: fmtISO,
    meses: meses, mesesLargos: mesesLargos, normalizar: normalizar, esc: esc, slug: slug, patronARegex: patronARegex,
    aclarar: aclarar, interpolar: interpolar, leerPreferencia: leerPreferencia,
    guardarPreferencia: guardarPreferencia, descargar: descargar
  };
})();
