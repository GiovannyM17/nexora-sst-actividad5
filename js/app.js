/* Portal SST · Nexora Soft S.A.S. — lógica de la interfaz (HTML + CSS + JS puro) */
(function () {
  "use strict";
  var D = window.NEXORA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var norm = function (s) { return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } }
  };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var mmss = function (ms) { var s = Math.max(0, Math.ceil(ms / 1000)); return pad(Math.floor(s / 60)) + ":" + pad(s % 60); };
  var pluralize = function (n, a, b) { return n + " " + (n === 1 ? a : b); };

  /* ---------- GTC 45 ---------- */
  var CLASES = {
    "Seguridad": { n: "Condiciones de seguridad", c: "#ffd8a8" },
    "Físico": { n: "Físico", c: "#bfe3f5" },
    "Químico": { n: "Químico", c: "#e9d5ff" },
    "Biológico": { n: "Biológico", c: "#c9f0c9" },
    "Psicosocial": { n: "Psicosocial", c: "#ffc9d4" },
    "Biomecánico": { n: "Biomecánico", c: "#fff0a8" },
    "Fenómenos naturales": { n: "Fenómenos naturales", c: "#d8d3c8" }
  };
  var NIVELES = {
    I: { n: "I", t: "No aceptable", d: "Situación crítica. Suspender la actividad hasta controlar el riesgo; intervención urgente.", c: "#c92a2a" },
    II: { n: "II", t: "No aceptable o aceptable con control específico", d: "Corregir y adoptar medidas de control de inmediato; verificar que el riesgo esté controlado.", c: "#e8590c" },
    III: { n: "III", t: "Mejorable", d: "Mejorar si es posible. Justificar la intervención y su conveniencia.", c: "#f2b705" },
    IV: { n: "IV", t: "Aceptable", d: "Mantener los controles actuales; no intervenir salvo que un análisis lo justifique.", c: "#2f9e44" }
  };
  var NPCATS = [["B", "Bajo"], ["M", "Medio"], ["A", "Alto"], ["MA", "Muy alto"]];
  var NCS = [100, 60, 25, 10];
  var npCat = function (np) { return np >= 24 ? "MA" : np >= 10 ? "A" : np >= 6 ? "M" : "B"; };
  var nivel = function (nr) { return nr >= 600 ? "I" : nr >= 150 ? "II" : nr >= 40 ? "III" : "IV"; };
  var NDT = { 10: "Muy alto", 6: "Alto", 2: "Medio", 0: "Bajo" };
  var NET = { 4: "Continua", 3: "Frecuente", 2: "Ocasional", 1: "Esporádica" };
  var NCT = { 10: "Leve", 25: "Grave", 60: "Muy grave", 100: "Mortal o catastrófico" };
  var LVLRANK = { I: 4, II: 3, III: 2, IV: 1 };

  var H = D.peligros.map(function (h) {
    h.np = h.nd * h.ne; h.npc = npCat(h.np); h.nr = h.np * h.nc; h.lv = nivel(h.nr);
    h.clasen = CLASES[h.clase].n;
    var cs = norm(h.controles), set = [];
    if (cs.indexOf("eliminaci") > -1) set.push(["Eliminación", "e"]);
    if (cs.indexOf("sustituci") > -1) set.push(["Sustitución", "s"]);
    if (cs.indexOf("ingenier") > -1) set.push(["Ingeniería", "g"]);
    if (cs.indexOf("administr") > -1) set.push(["Administrativo", "a"]);
    if (cs.indexOf("epp") > -1 || cs.indexOf("proteccion auditiva") > -1) set.push(["EPP", "p"]);
    h.ctl = set;
    h.img = "img/peligros/" + pad(h.n) + ".webp";
    h.hay = norm([h.nombre, h.zona, h.tipo, h.antes, h.atel, h.despues, h.clasen].join(" "));
    return h;
  });
  var cnt = function (f) { return H.filter(f).length; };

  /* ---------- Resumen / KPIs / empresa ---------- */
  function renderHome() {
    var totalQA = D.qa.reduce(function (a, c) { return a + c.items.length; }, 0);
    var k = [[H.length, "peligros valorados"], [D.glosario.length, "términos SST"], [D.rutinas.length, "rutinas de pausa"], [totalQA, "ítems de la lista QA"]];
    $("#kpis").innerHTML = k.map(function (x) { return "<div><dt>" + x[0] + "</dt><dd>" + x[1] + "</dd></div>"; }).join("");

    var stack = ["I", "II", "III", "IV"].map(function (l) {
      var n = cnt(function (h) { return h.lv === l; });
      return n ? '<span style="flex:' + n + ';background:' + NIVELES[l].c + ';' + (l === "III" ? "color:#2b2000" : "") + '" title="Nivel ' + l + ': ' + n + '">' + l + " · " + n + "</span>" : "";
    }).join("");
    var max = 0, rows = Object.keys(CLASES).map(function (c) { var n = cnt(function (h) { return h.clase === c; }); max = Math.max(max, n); return [CLASES[c].n, n]; });
    $("#heroChart").innerHTML = '<div class="stack" role="img" aria-label="Distribución por nivel de riesgo">' + stack + '</div>' +
      '<div class="small muted">Niveles I (crítico) a IV (aceptable)</div>' +
      '<div class="hbars">' + rows.map(function (r) { return '<div class="hbar"><span>' + r[0] + '</span><i style="width:' + (r[1] / max * 100) + '%"></i><b>' + r[1] + "</b></div>"; }).join("") + "</div>";

    $("#team").innerHTML = D.cargos.map(function (c) { return "<span><b>" + c[1] + "</b>" + esc(c[0]) + "</span>"; }).join("");
    var items = [
      ["#matriz", "Matriz de peligros interactiva", "Filtros por tipo y nivel de riesgo, mapa de calor GTC 45."],
      ["#pausas", "Módulo de pausas activas", "Rutinas guiadas para manos, cuello, tronco y vista."],
      ["#fatiga", "Alertas de fatiga", "Regla 20-20-20, pausa activa y bloques de enfoque."],
      ["#galeria", "Galería de 20 peligros", "Con su antes y después (Actividad 4)."],
      ["#glosario", "Buscador del glosario", "30 términos de SST con ejemplos (Actividad 2)."],
      ["#puesto", "Puesto de trabajo ideal", "Medidas, iluminación, periféricos y cables."],
      ["#qa", "Lista de chequeo QA", "Ergonomía cognitiva, fatiga visual y condiciones seguras."],
      ["#emergencias", "Respuesta ante emergencias", "Flujograma, roles y plano de evacuación."]
    ];
    $("#deliver").innerHTML = items.map(function (i) { return '<li><span class="ok" aria-hidden="true">✓</span><div><a href="' + i[0] + '">' + i[1] + "</a><span>" + i[2] + "</span></div></li>"; }).join("");
  }

  /* ---------- Modal ---------- */
  var modal = $("#modal"), mBody = $("#mBody"), lastFocus = null;
  var M = { list: [], i: 0, tab: "antes" };
  function openModal(html) {
    lastFocus = document.activeElement;
    mBody.innerHTML = html; modal.hidden = false; document.body.style.overflow = "hidden";
    $(".modal__box", modal).scrollTop = 0; $(".modal__box", modal).focus();
  }
  function closeModal() { modal.hidden = true; document.body.style.overflow = ""; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  modal.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closeModal(); });
  function detailHTML() {
    var h = M.list[M.i], L = NIVELES[h.lv], a = M.tab === "antes";
    var panel = a
      ? '<h4>Situación identificada</h4><p>' + esc(h.antes) + '</p><h4>Posible ATEL</h4><p>' + esc(h.atel) + "</p>"
      : '<h4>Plan de mejora</h4><p>' + esc(h.despues) + '</p><h4>Jerarquía de controles aplicada</h4><div class="ctl">' + h.ctl.map(function (c) { return "<i class='" + c[1] + "'>" + c[0] + "</i>"; }).join("") + '</div><p class="small muted" style="margin-top:8px">' + esc(h.controles) + "</p>";
    return '<div class="det"><div><div class="det__img"><img src="' + h.img + '" alt="' + esc(h.nombre) + '"></div>' +
      '<p class="small muted" style="margin-top:8px">Imagen ' + h.n + " de " + H.length + " · Actividad 4</p></div><div>" +
      '<p class="eyebrow">Peligro ' + h.n + " · " + esc(h.tipo) + "</p><h2 id='mTitle'>" + esc(h.nombre) + "</h2>" +
      '<p class="small muted">Ubicación: ' + esc(h.zona) + '</p>' +
      '<div class="seg" role="tablist" aria-label="Antes o después"><button role="tab" id="tAntes" aria-selected="' + a + '" data-tab="antes">Antes</button><button role="tab" class="after" id="tDesp" aria-selected="' + !a + '" data-tab="despues">Después</button></div>' +
      '<div class="panel" role="tabpanel">' + panel + "</div>" +
      '<h4 style="margin:18px 0 0;font:700 .78rem Manrope;letter-spacing:.08em;text-transform:uppercase;color:var(--ink2)">Valoración GTC 45</h4>' +
      '<div class="calc"><div><b>' + h.nd + "</b><span>ND " + NDT[h.nd] + "</span></div><div><b>" + h.ne + "</b><span>NE " + NET[h.ne] + "</span></div><div><b>" + h.np + "</b><span>NP " + NPCATS.filter(function (x) { return x[0] === h.npc; })[0][1] + "</span></div><div><b>" + h.nc + "</b><span>NC " + NCT[h.nc] + "</span></div><div><b>" + h.nr + "</b><span>NR</span></div></div>" +
      '<div class="interp" style="--c:' + L.c + '"><span class="badge badge--' + h.lv + '">Nivel ' + h.lv + "</span> <strong>" + L.t + ".</strong> " + L.d + "</div>" +
      "</div></div>" +
      '<div class="mnav"><button class="btn btn--ghost btn--sm" data-nav="-1">← Anterior</button><span class="small muted" style="align-self:center">' + (M.i + 1) + " / " + M.list.length + '</span><button class="btn btn--ghost btn--sm" data-nav="1">Siguiente →</button></div>';
  }
  function showDetail(list, id, tab) {
    M.list = list; M.i = Math.max(0, list.findIndex(function (h) { return h.n === id; })); M.tab = tab || "antes";
    openModal(detailHTML());
  }
  mBody.addEventListener("click", function (e) {
    var t = e.target.closest("[data-tab]"), n = e.target.closest("[data-nav]");
    if (t && M.list.length) { M.tab = t.dataset.tab; mBody.innerHTML = detailHTML(); var b = $("#" + (M.tab === "antes" ? "tAntes" : "tDesp")); if (b) b.focus(); }
    if (n && M.list.length) { M.i = (M.i + parseInt(n.dataset.nav, 10) + M.list.length) % M.list.length; mBody.innerHTML = detailHTML(); $(".modal__box", modal).scrollTop = 0; }
  });
  document.addEventListener("keydown", function (e) {
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    else if (M.list.length && $(".det", mBody)) {
      if (e.key === "ArrowRight") { M.i = (M.i + 1) % M.list.length; mBody.innerHTML = detailHTML(); }
      if (e.key === "ArrowLeft") { M.i = (M.i - 1 + M.list.length) % M.list.length; mBody.innerHTML = detailHTML(); }
    }
  });
  $$("[data-zoom]").forEach(function (b) {
    b.addEventListener("click", function () { M.list = []; openModal('<img class="zoomimg" src="' + b.dataset.zoom + '" alt="' + esc(b.dataset.cap) + '"><p class="zoomcap" id="mTitle">' + esc(b.dataset.cap) + "</p>"); });
  });

  /* ---------- Matriz ---------- */
  var F = { q: "", clase: "", nivel: "", sort: "nr", cell: null };
  function chipSet(el, items, key, all) {
    el.innerHTML = '<button class="chip" aria-pressed="true" data-v="">' + all + "</button>" + items.map(function (i) {
      return '<button class="chip" aria-pressed="false" data-v="' + esc(i[0]) + '">' + esc(i[1]) + (i[2] != null ? "<small>" + i[2] + "</small>" : "") + "</button>";
    }).join("");
    return el;
  }
  function bindChips(el, onPick) {
    el.addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      $$(".chip", el).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      onPick(b.dataset.v);
    });
  }
  function filtered() {
    var q = norm(F.q.trim());
    var r = H.filter(function (h) {
      if (F.clase && h.clase !== F.clase) return false;
      if (F.nivel && h.lv !== F.nivel) return false;
      if (F.cell && !(h.npc === F.cell[0] && h.nc === F.cell[1])) return false;
      if (q && h.hay.indexOf(q) < 0) return false;
      return true;
    });
    r.sort(F.sort === "nr" ? function (a, b) { return b.nr - a.nr || a.n - b.n; } : F.sort === "n" ? function (a, b) { return a.n - b.n; } : function (a, b) { return a.nombre.localeCompare(b.nombre, "es"); });
    return r;
  }
  function renderHeat() {
    var g = $("#heat"), sel = F.cell, out = '<div></div>';
    NPCATS.forEach(function (p) { out += '<div class="heat__h">Prob.<br>' + p[1] + "</div>"; });
    NCS.forEach(function (nc) {
      out += '<div class="heat__h">Cons.<br>' + nc + "</div>";
      NPCATS.forEach(function (p) {
        var inCell = H.filter(function (h) { return h.npc === p[0] && h.nc === nc; });
        var best = inCell.reduce(function (m, h) { return LVLRANK[h.lv] > LVLRANK[m] ? h.lv : m; }, "IV");
        var rep = { B: 3, M: 7, A: 15, MA: 30 }[p[0]] * nc, col;
        if (inCell.length) col = NIVELES[best].c; else col = NIVELES[nivel(rep)].c + "40";
        var on = sel && sel[0] === p[0] && sel[1] === nc;
        var dots = inCell.map(function (h) { return '<span class="dot">' + h.n + "</span>"; }).join("");
        out += inCell.length
          ? '<button class="heat__cell' + (on ? " sel" : "") + '" style="--c:' + col + '" data-np="' + p[0] + '" data-nc="' + nc + '" aria-pressed="' + !!on + '" aria-label="Probabilidad ' + p[1] + ", consecuencia " + nc + ": peligros " + inCell.map(function (h) { return h.n; }).join(", ") + '">' + dots + "</button>"
          : '<div class="heat__cell" style="--c:' + col + '" aria-hidden="true"></div>';
      });
    });
    g.innerHTML = out;
  }
  $("#heat").addEventListener("click", function (e) {
    var b = e.target.closest("button.heat__cell"); if (!b) return;
    var c = [b.dataset.np, parseInt(b.dataset.nc, 10)];
    F.cell = (F.cell && F.cell[0] === c[0] && F.cell[1] === c[1]) ? null : c;
    renderHeat(); renderTable();
  });
  function renderTable() {
    var rows = filtered();
    $("#hCount").innerHTML = "Mostrando " + rows.length + " de " + H.length + " peligros" +
      (F.cell ? ' · celda seleccionada <button class="chip" id="clrCell" style="padding:2px 10px">Quitar ✕</button>' : "");
    var cc = $("#clrCell"); if (cc) cc.onclick = function () { F.cell = null; renderHeat(); renderTable(); };
    $("#mxBody").innerHTML = rows.length ? rows.map(function (h) {
      return '<tr tabindex="0" data-id="' + h.n + '"><td>' + h.n + '</td><td><div class="pname">' + esc(h.nombre) + '</div><div class="pzone">' + esc(h.zona) + "</div></td>" +
        '<td><span class="tag" style="--tc:' + CLASES[h.clase].c + '">' + esc(h.clasen) + "</span></td><td>" + h.np + " <small class='muted'>" + h.npc + "</small></td><td>" + h.nc + "</td><td><b>" + h.nr + "</b></td>" +
        '<td><span class="badge badge--' + h.lv + '" title="' + NIVELES[h.lv].t + '">' + h.lv + '</span></td><td><div class="ctl">' + h.ctl.map(function (c) { return "<i class='" + c[1] + "'>" + c[0] + "</i>"; }).join("") + '</div></td><td><button class="eye" tabindex="-1">Ver detalle</button></td></tr>';
    }).join("") : '<tr><td colspan="9" class="empty">No hay peligros con esos filtros. Prueba quitar alguno.</td></tr>';
  }
  $("#mxBody").addEventListener("click", function (e) { var tr = e.target.closest("tr[data-id]"); if (tr) showDetail(filtered(), +tr.dataset.id); });
  $("#mxBody").addEventListener("keydown", function (e) { var tr = e.target.closest("tr[data-id]"); if (tr && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); showDetail(filtered(), +tr.dataset.id); } });
  function initMatrix() {
    $("#levels").innerHTML = ["I", "II", "III", "IV"].map(function (l) {
      return '<li><span class="badge badge--' + l + '">' + l + "</span><span><strong>" + NIVELES[l].t + "</strong><br>" + NIVELES[l].d + " <em class='muted'>(" + cnt(function (h) { return h.lv === l; }) + " peligros)</em></span></li>";
    }).join("");
    var clases = Object.keys(CLASES).map(function (c) { return [c, CLASES[c].n, cnt(function (h) { return h.clase === c; })]; });
    bindChips(chipSet($("#fClase"), clases, "clase", "Todos los tipos"), function (v) { F.clase = v; renderTable(); });
    bindChips(chipSet($("#fNivel"), ["I", "II", "III", "IV"].map(function (l) { return [l, "Nivel " + l, cnt(function (h) { return h.lv === l; })]; }), "nivel", "Todos los niveles"), function (v) { F.nivel = v; renderTable(); });
    $("#hSearch").addEventListener("input", function (e) { F.q = e.target.value; renderTable(); });
    $("#hSort").addEventListener("change", function (e) { F.sort = e.target.value; renderTable(); });
    renderHeat(); renderTable();
  }

  /* ---------- Galería ---------- */
  var G = { clase: "" };
  function renderGallery() {
    var list = H.filter(function (h) { return !G.clase || h.clase === G.clase; });
    $("#gallery").innerHTML = list.map(function (h) {
      return '<button class="gcard" data-id="' + h.n + '" aria-label="Peligro ' + h.n + ": " + esc(h.nombre) + '"><div class="gcard__img"><img src="' + h.img + '" alt="' + esc(h.nombre) + '" loading="lazy"><span class="gcard__n">' + h.n + '</span><span class="gcard__lvl badge badge--' + h.lv + '">' + h.lv + '</span></div><div class="gcard__b"><b>' + esc(h.nombre) + '</b><span class="tag" style="--tc:' + CLASES[h.clase].c + '">' + esc(h.clasen) + '</span><div class="gcard__hint" style="margin-top:8px">Ver antes y después →</div></div></button>';
    }).join("");
    $("#gallery").onclick = function (e) { var c = e.target.closest(".gcard"); if (c) showDetail(list, +c.dataset.id); };
  }
  function initGallery() {
    var clases = Object.keys(CLASES).map(function (c) { return [c, CLASES[c].n, cnt(function (h) { return h.clase === c; })]; });
    bindChips(chipSet($("#gClase"), clases, "clase", "Todas (20)"), function (v) { G.clase = v; renderGallery(); });
    renderGallery();
  }

  /* ---------- Audio ---------- */
  var actx = null;
  function beep(times) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
      for (var i = 0; i < (times || 2); i++) {
        var o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * 0.32;
        o.type = "sine"; o.frequency.value = i % 2 ? 660 : 880; o.connect(g); g.connect(actx.destination);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
        o.start(t); o.stop(t + 0.3);
      }
    } catch (e) { /* audio no disponible */ }
  }
  var soundOn = function () { return $("#fSound").checked; };

  /* ---------- Descansos del día ---------- */
  function today() { var d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function getBreaks() { var b = store.get("nexora_breaks", null); return b && b.d === today() ? b.n : 0; }
  function addBreak() { var n = getBreaks() + 1; store.set("nexora_breaks", { d: today(), n: n }); $("#stBreaks").textContent = n; }

  /* ---------- Pausas activas ---------- */
  var P = { r: 0, s: 0, left: 0, run: false, last: 0, done: false, timer: null };
  function curStep() { return D.rutinas[P.r].pasos[P.s]; }
  function totalSec(r) { return r.pasos.reduce(function (a, p) { return a + p.s; }, 0); }
  function setStep(i) { P.s = i; P.left = curStep().s * 1000; P.done = false; renderPlayer(); }
  function renderTabs() {
    $("#rTabs").innerHTML = D.rutinas.map(function (r, i) {
      return '<button class="tab" role="tab" aria-selected="' + (i === P.r) + '" data-i="' + i + '"><span aria-hidden="true">' + r.icono + "</span>" + esc(r.nombre) + ' <small class="muted" style="color:inherit;opacity:.75">' + mmss(totalSec(r) * 1000) + "</small></button>";
    }).join("");
  }
  $("#rTabs").addEventListener("click", function (e) {
    var b = e.target.closest(".tab"); if (!b) return;
    stopPlayer(); P.r = +b.dataset.i; P.s = 0; P.left = curStep().s * 1000; P.done = false; renderTabs(); renderPlayer();
  });
  function renderPlayer() {
    var r = D.rutinas[P.r], st = curStep(), el = $("#player");
    if (P.done) {
      el.innerHTML = '<div class="finish" style="grid-column:1/-1"><div class="big" aria-hidden="true">🎉</div><h3>¡Rutina completada!</h3><p class="muted">Terminaste «' + esc(r.nombre) + '» (' + mmss(totalSec(r) * 1000) + '). Tu cuerpo lo agradece. Descansos registrados hoy: <strong>' + getBreaks() + '</strong>.</p><div class="ctrls"><button class="btn btn--primary" id="pAgain">Repetir rutina</button><button class="btn btn--ghost" id="pNext">Probar otra rutina</button></div></div>';
      $("#pAgain").onclick = function () { P.s = 0; P.left = curStep().s * 1000; P.done = false; renderPlayer(); };
      $("#pNext").onclick = function () { P.r = (P.r + 1) % D.rutinas.length; P.s = 0; P.left = curStep().s * 1000; P.done = false; renderTabs(); renderPlayer(); };
      return;
    }
    var C = 2 * Math.PI * 92;
    el.innerHTML =
      '<div class="stage ' + (P.run ? "" : "paused") + ' a-' + st.anim + '">' +
      '<p class="eyebrow" style="margin:0">' + esc(r.nombre) + " · paso " + (P.s + 1) + " de " + r.pasos.length + "</p>" +
      '<div class="orbbox"><svg class="ring" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92" stroke="#fff"/><circle id="ringP" cx="100" cy="100" r="92" stroke="var(--accent)" stroke-linecap="round" stroke-dasharray="' + C + '" stroke-dashoffset="0"/></svg><div class="orb" aria-hidden="true">' + r.icono + "<i></i></div></div>" +
      '<div class="time" id="pTime" role="timer" aria-label="Tiempo restante del paso">' + mmss(P.left) + "</div>" +
      "<h3>" + esc(st.t) + "</h3><p>" + esc(st.txt) + "</p>" +
      '<div class="pbar" role="progressbar" aria-label="Progreso de la rutina" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="pBar"></i></div>' +
      '<div class="ctrls"><button class="btn btn--ghost btn--sm" id="pPrev" ' + (P.s === 0 ? "disabled" : "") + '>⏮ Anterior</button><button class="btn btn--primary" id="pGo">' + (P.run ? "⏸ Pausar" : "▶ " + (P.left < st.s * 1000 ? "Continuar" : "Iniciar")) + '</button><button class="btn btn--ghost btn--sm" id="pSkip">Siguiente ⏭</button></div>' +
      '<label class="check"><input type="checkbox" id="pSound" ' + (soundOn() ? "checked" : "") + "> Aviso sonoro al cambiar de paso</label></div>" +
      '<div><p class="muted small" style="margin-top:0">' + esc(r.resumen) + '</p><ol class="steps">' +
      r.pasos.map(function (p, i) { return '<li class="' + (i === P.s ? "cur" : i < P.s ? "done" : "") + '"><button data-s="' + i + '"><b>' + (i < P.s ? "✓" : i + 1) + "</b><span>" + esc(p.t) + "</span><small>" + p.s + " s</small></button></li>"; }).join("") + "</ol></div>";
    $("#pGo").onclick = function () { P.run ? stopPlayer(true) : startPlayer(); };
    $("#pPrev").onclick = function () { if (P.s > 0) setStep(P.s - 1); if (P.run) P.last = Date.now(); };
    $("#pSkip").onclick = function () { nextStep(false); };
    $("#pSound").onchange = function (e) { $("#fSound").checked = e.target.checked; };
    $$(".steps button", el).forEach(function (b) { b.onclick = function () { setStep(+b.dataset.s); if (P.run) P.last = Date.now(); }; });
    paintTime();
  }
  function paintTime() {
    var st = curStep(), t = $("#pTime"); if (!t) return;
    t.textContent = mmss(P.left);
    var frac = 1 - P.left / (st.s * 1000), C = 2 * Math.PI * 92, rp = $("#ringP");
    if (rp) rp.setAttribute("stroke-dashoffset", String(C * (1 - Math.min(1, Math.max(0, frac)))));
    var r = D.rutinas[P.r], before = 0; for (var i = 0; i < P.s; i++) before += r.pasos[i].s;
    var pct = Math.round((before + st.s * frac) / totalSec(r) * 100), bar = $("#pBar");
    if (bar) { bar.style.width = pct + "%"; bar.parentNode.setAttribute("aria-valuenow", pct); }
  }
  function startPlayer() {
    if (P.done) return; P.run = true; P.last = Date.now(); clearInterval(P.timer); P.timer = setInterval(tickPlayer, 200); renderPlayer();
  }
  function stopPlayer(rerender) { P.run = false; clearInterval(P.timer); if (rerender) renderPlayer(); }
  function nextStep(auto) {
    var r = D.rutinas[P.r];
    if (P.s < r.pasos.length - 1) { P.s++; P.left = curStep().s * 1000; P.last = Date.now(); if (auto && soundOn()) beep(1); renderPlayer(); }
    else { stopPlayer(); P.done = true; addBreak(); if (soundOn()) beep(3); renderPlayer(); }
  }
  function tickPlayer() {
    var now = Date.now(); P.left -= now - P.last; P.last = now;
    if (P.left <= 0) nextStep(true); else paintTime();
  }

  /* ---------- Alertas de fatiga ---------- */
  var A = { run: false, last: 0, work: 0, timer: null, demo: false, s: {} };
  var saved = store.get("nexora_alertas", {});
  D.alertas.forEach(function (a) {
    var sv = saved[a.id] || {};
    A.s[a.id] = { on: sv.on !== false, cada: sv.cada || a.cadaMin, desc: sv.desc || a.descansoSeg, left: 0, mode: "work", brk: 0, brkTotal: 0 };
    A.s[a.id].left = A.s[a.id].cada * 60000;
  });
  function saveAlerts() { var o = {}; D.alertas.forEach(function (a) { var s = A.s[a.id]; o[a.id] = { on: s.on, cada: s.cada, desc: s.desc }; }); store.set("nexora_alertas", o); }
  function renderAlerts() {
    $("#alerts").innerHTML = D.alertas.map(function (a) {
      var s = A.s[a.id];
      return '<article class="acard ' + (s.on ? "" : "off") + '" id="ac-' + a.id + '" style="--ac:' + a.color + '"><header><h3><span aria-hidden="true">' + a.icono + "</span> " + esc(a.nombre) + '</h3><label class="switch" title="Activar o desactivar"><input type="checkbox" data-k="on" data-id="' + a.id + '" ' + (s.on ? "checked" : "") + ' aria-label="Activar ' + esc(a.nombre) + '"><span></span></label></header>' +
        "<p>" + esc(a.desc) + '</p><div class="cd" id="cd-' + a.id + '">—<small>próximo aviso</small></div><div class="pbar"><i id="cb-' + a.id + '" style="width:0;background:' + a.color + '"></i></div>' +
        '<div class="row"><label>Cada (min)<input type="number" min="1" max="240" data-k="cada" data-id="' + a.id + '" value="' + s.cada + '"></label><label>Descanso (seg)<input type="number" min="5" max="1800" step="5" data-k="desc" data-id="' + a.id + '" value="' + s.desc + '"></label></div>' +
        '<div><button class="btn btn--ghost btn--sm" data-test="' + a.id + '">Probar alerta</button></div></article>';
    }).join("");
  }
  $("#alerts").addEventListener("change", function (e) {
    var t = e.target, id = t.dataset.id; if (!id) return; var s = A.s[id], k = t.dataset.k;
    if (k === "on") { s.on = t.checked; $("#ac-" + id).classList.toggle("off", !s.on); }
    else { var v = Math.max(+t.min, Math.min(+t.max, parseInt(t.value, 10) || +t.min)); t.value = v; s[k] = v; if (k === "cada" && s.mode === "work") s.left = v * 60000; }
    saveAlerts(); paintAlerts();
  });
  $("#alerts").addEventListener("click", function (e) { var b = e.target.closest("[data-test]"); if (b) { fire(b.dataset.test, true); } });
  function paintAlerts() {
    D.alertas.forEach(function (a) {
      var s = A.s[a.id], cd = $("#cd-" + a.id), cb = $("#cb-" + a.id); if (!cd) return;
      if (!A.run || !s.on) { cd.innerHTML = (s.on ? mmss(s.cada * 60000) : "—") + "<small>" + (s.on ? "al iniciar" : "desactivada") + "</small>"; cb.style.width = "0"; return; }
      if (s.mode === "break") { cd.innerHTML = mmss(s.brk) + "<small>descansando…</small>"; cb.style.width = (100 - s.brk / s.brkTotal * 100) + "%"; }
      else { cd.innerHTML = mmss(s.left) + "<small>próximo aviso</small>"; cb.style.width = (100 - s.left / (s.cada * 60000) * 100) + "%"; }
    });
  }
  var toasts = $("#toasts"), baseTitle = document.title;
  function setTitle() { document.title = toasts.children.length ? "⏰ ¡Hora de descansar! · " + baseTitle : baseTitle; }
  function fire(id, test) {
    var a = D.alertas.filter(function (x) { return x.id === id; })[0], s = A.s[id];
    if (!test) { s.mode = "break"; s.brkTotal = s.desc * 1000; s.brk = s.brkTotal; }
    var old = $("#t-" + id); if (old) old.remove();
    var t = document.createElement("div"); t.className = "toast"; t.id = "t-" + id; t.style.setProperty("--ac", a.color);
    t.innerHTML = "<h4>" + a.icono + " " + esc(a.nombre) + (test ? " (prueba)" : "") + "</h4><p>" + esc(a.msg) + '</p><div class="tb"><i id="tb-' + id + '" style="width:0"></i></div><div class="row"><button class="ok">Listo, ya descansé</button><button class="snz">Posponer 5 min</button></div>';
    var end = Date.now() + (test ? Math.min(s.desc, 20) : s.desc) * 1000, total = end - Date.now();
    var iv = setInterval(function () { var bar = $("#tb-" + id); if (!bar) { clearInterval(iv); return; } var p = 100 - (end - Date.now()) / total * 100; bar.style.width = Math.min(100, p) + "%"; if (p >= 100) { clearInterval(iv); } }, 250);
    function close(done, snooze) {
      clearInterval(iv); t.remove(); setTitle();
      if (!test) {
        if (snooze) { s.mode = "work"; s.left = 5 * 60000; }
        else { if (done) addBreak(); s.mode = "work"; s.left = s.cada * 60000; }
      }
    }
    $(".ok", t).onclick = function () { close(true, false); };
    $(".snz", t).onclick = function () { close(false, true); };
    toasts.appendChild(t); setTitle();
    if (soundOn()) beep(3);
    try { if ("Notification" in window && Notification.permission === "granted") new Notification(a.nombre, { body: a.msg }); } catch (e) { /* sin notificaciones */ }
    if (!test) s._close = function () { close(false, false); };
  }
  function tickAlerts() {
    var now = Date.now(), dt = now - A.last; A.last = now; A.work += dt;
    var f = A.demo ? 60 : 1;
    D.alertas.forEach(function (a) {
      var s = A.s[a.id]; if (!s.on) return;
      if (s.mode === "work") { s.left -= dt * f; if (s.left <= 0) fire(a.id, false); }
      else {
        s.brk -= dt;
        if (s.brk <= 0) { /* fin del descanso: vuelve a contar aunque no se pulse “Listo” */
          var t = $("#t-" + a.id); if (t) t.remove(); setTitle(); s.mode = "work"; s.left = s.cada * 60000; addBreak();
        }
      }
    });
    $("#stWork").textContent = Math.floor(A.work / 60000) + " min";
    paintAlerts();
  }
  $("#fStart").onclick = function () {
    if (A.run) return; A.run = true; A.last = Date.now();
    D.alertas.forEach(function (a) { var s = A.s[a.id]; s.mode = "work"; s.left = s.cada * 60000; });
    $("#fStart").disabled = true; $("#fStop").disabled = false; beep(1);
    try { if ("Notification" in window && Notification.permission === "default") Notification.requestPermission(); } catch (e) { /* ignorar */ }
    clearInterval(A.timer); A.timer = setInterval(tickAlerts, 500); paintAlerts();
  };
  $("#fStop").onclick = function () {
    A.run = false; clearInterval(A.timer); $("#fStart").disabled = false; $("#fStop").disabled = true;
    $$(".toast").forEach(function (t) { t.remove(); }); setTitle(); paintAlerts();
  };
  $("#fDemo").onchange = function (e) { A.demo = e.target.checked; };

  /* ---------- Glosario ---------- */
  var GL = { q: "", c: "" };
  function hl(text, q) {
    if (!q) return esc(text);
    var nt = norm(text), i = nt.indexOf(q), out = "", last = 0;
    while (i > -1) { out += esc(text.slice(last, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>"; last = i + q.length; i = nt.indexOf(q, last); }
    return out + esc(text.slice(last));
  }
  function renderGlos() {
    var q = norm(GL.q.trim());
    var r = D.glosario.filter(function (g) { return (!GL.c || g.c === GL.c) && (!q || norm(g.t + " " + g.d + " " + g.e).indexOf(q) > -1); });
    $("#gCount").textContent = r.length === D.glosario.length ? "30 términos" : pluralize(r.length, "término encontrado", "términos encontrados");
    $("#glos").innerHTML = r.length ? r.map(function (g) {
      return '<article class="gl"><div class="gl__img"><img src="img/glosario/' + pad(g.n) + '.webp" alt="Ilustración de ' + esc(g.t) + '" loading="lazy"></div><div class="gl__b"><div class="gl__top"><span class="gl__n">N.° ' + g.n + '</span><span class="tag">' + esc(g.c) + "</span></div><h3>" + hl(g.t, q) + "</h3><p>" + hl(g.d, q) + '</p><div class="ex"><b>Ejemplo en Nexora Soft</b>' + hl(g.e, q) + "</div></div></article>";
    }).join("") : '<div class="empty card" style="grid-column:1/-1">Ningún término coincide con «' + esc(GL.q) + "». Prueba con otra palabra, por ejemplo «riesgo» o «pausa».</div>";
  }
  function initGlos() {
    var cats = {}; D.glosario.forEach(function (g) { cats[g.c] = (cats[g.c] || 0) + 1; });
    bindChips(chipSet($("#gCat"), Object.keys(cats).map(function (c) { return [c, c, cats[c]]; }), "c", "Todos (30)"), function (v) { GL.c = v; renderGlos(); });
    $("#gSearch").addEventListener("input", function (e) { GL.q = e.target.value; renderGlos(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && modal.hidden) { e.preventDefault(); $("#gSearch").focus(); $("#glosario").scrollIntoView(); }
    });
    renderGlos();
  }

  /* ---------- Puesto ideal ---------- */
  var HS = { 1: [175, 245], 2: [592, 244], 3: [498, 150], 4: [392, 238], 5: [400, 72], 6: [372, 372], 7: [470, 310], 8: [262, 128] };
  function selPuesto(n) {
    var p = D.puesto.filter(function (x) { return x.n === n; })[0];
    $("#puestoDetail").innerHTML = '<p class="eyebrow">Punto ' + p.n + "</p><h3>" + esc(p.t) + "</h3><p>" + esc(p.v) + '</p><div class="meta"><strong>Medida o criterio:</strong> ' + esc(p.m) + "</div>";
    $$("#hotspots .hs").forEach(function (g) { g.classList.toggle("on", +g.dataset.n === n); g.setAttribute("aria-pressed", +g.dataset.n === n); });
    $$("#puestoList button").forEach(function (b) { b.classList.toggle("on", +b.dataset.n === n); });
  }
  function initPuesto() {
    var ns = "http://www.w3.org/2000/svg", g = $("#hotspots");
    D.puesto.forEach(function (p) {
      var el = document.createElementNS(ns, "g"); el.setAttribute("class", "hs"); el.dataset.n = p.n; el.setAttribute("tabindex", "0"); el.setAttribute("role", "button"); el.setAttribute("aria-label", "Punto " + p.n + ": " + p.t);
      el.innerHTML = '<circle cx="' + HS[p.n][0] + '" cy="' + HS[p.n][1] + '" r="14"></circle><text x="' + HS[p.n][0] + '" y="' + HS[p.n][1] + '">' + p.n + "</text>";
      el.addEventListener("click", function () { selPuesto(p.n); });
      el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selPuesto(p.n); } });
      g.appendChild(el);
    });
    $("#puestoList").innerHTML = D.puesto.map(function (p) { return '<li><button data-n="' + p.n + '"><b>' + p.n + "</b><span>" + esc(p.t) + "</span></button></li>"; }).join("");
    $("#puestoList").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) selPuesto(+b.dataset.n); });
    $("#medidas tbody").innerHTML = D.medidas.map(function (m) { return "<tr><td>" + esc(m[0]) + "</td><td>" + esc(m[1]) + "</td><td>" + esc(m[2]) + "</td></tr>"; }).join("");
    selPuesto(1);
  }

  /* ---------- Lista QA ---------- */
  var Q = store.get("nexora_qa", { meta: {}, r: {} });
  function qaId(ci, ii) { return "c" + ci + "-" + ii; }
  function qaStats() {
    var tot = 0, ans = 0, ok = 0, no = 0, cats = [];
    D.qa.forEach(function (c, ci) {
      var t = c.items.length, a = 0, o = 0, n = 0;
      c.items.forEach(function (_, ii) { var v = (Q.r[qaId(ci, ii)] || {}).v; if (v) { a++; if (v === "c") o++; if (v === "n") n++; } });
      tot += t; ans += a; ok += o; no += n; cats.push({ t: t, a: a, o: o, n: n, pct: o + n ? Math.round(o / (o + n) * 100) : null });
    });
    return { tot: tot, ans: ans, ok: ok, no: no, pct: ok + no ? Math.round(ok / (ok + no) * 100) : null, cats: cats };
  }
  function renderQA() {
    var open = $$("#qaList details").map(function (d) { return d.open; });
    $("#qaList").innerHTML = D.qa.map(function (c, ci) {
      return '<details class="qcat" ' + (open.length ? (open[ci] ? "open" : "") : (ci === 0 ? "open" : "")) + '><summary><span>' + esc(c.cat) + "<small>" + esc(c.ref) + '</small></span><span class="pill" id="pill' + ci + '"></span></summary>' +
        c.items.map(function (it, ii) {
          var id = qaId(ci, ii), r = Q.r[id] || {};
          return '<div class="qi"><p><strong>' + (ci + 1) + "." + (ii + 1) + "</strong> " + esc(it) + '</p><div class="opts" role="radiogroup" aria-label="Resultado del ítem ' + (ci + 1) + "." + (ii + 1) + '">' +
            [["c", "Cumple"], ["n", "No cumple"], ["a", "N/A"]].map(function (o) { return '<label class="opt"><input type="radio" name="' + id + '" value="' + o[0] + '" ' + (r.v === o[0] ? "checked" : "") + '><span class="' + o[0] + '">' + o[1] + "</span></label>"; }).join("") +
            '<button class="obsbtn" data-obs="' + id + '">' + (r.o ? "Editar observación" : "+ Observación") + "</button></div>" +
            (r.o !== undefined && (r.o || r.show) ? '<textarea class="obs" data-id="' + id + '" placeholder="Evidencia u observación…" aria-label="Observación del ítem ' + (ci + 1) + "." + (ii + 1) + '">' + esc(r.o || "") + "</textarea>" : "") + "</div>";
        }).join("") + "</details>";
    }).join("");
    paintQA();
  }
  function paintQA() {
    var s = qaStats(), col = s.pct == null ? "#6c7a89" : s.pct >= 90 ? "#2f9e44" : s.pct >= 70 ? "#e0a100" : "#c92a2a";
    var lab = s.pct == null ? "Sin evaluar" : s.pct >= 90 ? "Óptimo" : s.pct >= 70 ? "Aceptable, con mejoras" : "Crítico: intervenir";
    s.cats.forEach(function (c, i) { var p = $("#pill" + i); if (p) p.textContent = c.a + "/" + c.t + (c.pct != null ? " · " + c.pct + "%" : ""); });
    var C = 2 * Math.PI * 62, pct = s.pct == null ? 0 : s.pct;
    var fails = [];
    D.qa.forEach(function (c, ci) { c.items.forEach(function (it, ii) { var r = Q.r[qaId(ci, ii)]; if (r && r.v === "n") fails.push({ k: (ci + 1) + "." + (ii + 1), t: it, o: r.o }); }); });
    $("#qaScore").innerHTML = '<h3 style="margin:0">Resultado</h3><div class="gauge"><svg viewBox="0 0 150 150" aria-hidden="true"><circle cx="75" cy="75" r="62" stroke="#e6ecea"/><circle cx="75" cy="75" r="62" stroke="' + col + '" stroke-linecap="round" stroke-dasharray="' + C + '" stroke-dashoffset="' + (C * (1 - pct / 100)) + '"/></svg><strong>' + (s.pct == null ? "—" : s.pct + "%") + '</strong></div>' +
      '<div class="sem" style="--c:' + col + '">' + lab + "</div>" +
      '<p class="small muted" style="margin:0;text-align:center">' + s.ans + " de " + s.tot + " ítems respondidos · " + s.ok + " cumplen · " + s.no + " no cumplen</p>" +
      '<div class="mini">' + D.qa.map(function (c, i) { var p = s.cats[i].pct; return "<div><span>" + esc(c.cat) + "</span><b>" + (p == null ? "—" : p + "%") + '</b><span class="bar"><i style="width:' + (p || 0) + "%;background:" + (p == null ? "#c5ceca" : p >= 90 ? "#2f9e44" : p >= 70 ? "#e0a100" : "#c92a2a") + '"></i></span></div>'; }).join("") + "</div>" +
      (fails.length ? '<div><strong class="small">Acciones por corregir (' + fails.length + ')</strong><ul class="acts">' + fails.slice(0, 6).map(function (f) { return "<li><b>" + f.k + "</b> " + esc(f.t) + (f.o ? " <em class='muted'>— " + esc(f.o) + "</em>" : "") + "</li>"; }).join("") + (fails.length > 6 ? "<li>… y " + (fails.length - 6) + " más (ver resumen).</li>" : "") + "</ul></div>" : "") +
      '<div class="row"><button class="btn btn--primary btn--sm" id="qaCopy">Copiar resumen</button><button class="btn btn--ghost btn--sm" id="qaDemo">Cargar ejemplo</button><button class="btn btn--ghost btn--sm" id="qaReset">Reiniciar</button></div><textarea class="sumtxt" id="qaTxt" readonly hidden aria-label="Resumen de la auditoría"></textarea><p class="small muted" id="qaMsg" style="margin:0"></p>';
    $("#qaCopy").onclick = copyQA; $("#qaReset").onclick = function () { if (confirmReset()) { Q.r = {}; store.set("nexora_qa", Q); renderQA(); } };
    $("#qaDemo").onclick = loadDemoQA;
  }
  var resetArmed = 0;
  function confirmReset() { var now = Date.now(); if (now - resetArmed < 4000) { resetArmed = 0; return true; } resetArmed = now; $("#qaMsg").textContent = "Pulsa «Reiniciar» otra vez para borrar todas las respuestas."; return false; }
  function summaryText() {
    var s = qaStats(), L = ["LISTA DE CHEQUEO QA · ERGONOMÍA COGNITIVA Y PUESTO DE TRABAJO", "Empresa: Nexora Soft S.A.S."];
    var m = Q.meta || {}; L.push("Evaluado: " + (m.who || "—") + " | Área: " + (m.area || "—") + " | Auditor/a: " + (m.aud || "—") + " | Fecha: " + (m.date || "—"));
    L.push("Resultado: " + (s.pct == null ? "sin evaluar" : s.pct + "%") + " (" + s.ok + " cumplen, " + s.no + " no cumplen, " + s.ans + "/" + s.tot + " respondidos)", "");
    D.qa.forEach(function (c, ci) { L.push(c.cat + " — " + (s.cats[ci].pct == null ? "—" : s.cats[ci].pct + "%")); });
    var f = [];
    D.qa.forEach(function (c, ci) { c.items.forEach(function (it, ii) { var r = Q.r[qaId(ci, ii)]; if (r && r.v === "n") f.push("  • " + (ci + 1) + "." + (ii + 1) + " " + it + (r.o ? " (Obs.: " + r.o + ")" : "")); }); });
    L.push("", f.length ? "Ítems por corregir:" : "Sin ítems por corregir.");
    return L.concat(f).join("\n");
  }
  function copyQA() {
    var txt = summaryText(), ta = $("#qaTxt"), msg = $("#qaMsg");
    ta.value = txt; ta.hidden = false;
    var done = function () { msg.textContent = "Resumen copiado al portapapeles."; };
    var fallback = function () { ta.focus(); ta.select(); try { if (document.execCommand("copy")) { done(); return; } } catch (e) { /* ignorar */ } msg.textContent = "Selecciona el texto de arriba y cópialo (Ctrl+C)."; };
    try { navigator.clipboard.writeText(txt).then(done, fallback); } catch (e) { fallback(); }
  }
  function loadDemoQA() {
    Q.r = {}; var pattern = ["c", "c", "n", "c", "c", "a", "c", "n"];
    D.qa.forEach(function (c, ci) { c.items.forEach(function (_, ii) { Q.r[qaId(ci, ii)] = { v: pattern[(ci * 3 + ii) % pattern.length] }; }); });
    Q.r[qaId(0, 2)] = { v: "n", o: "Ejemplo de demostración: se ven horas extra en la semana de entrega." };
    store.set("nexora_qa", Q); renderQA(); $("#qaMsg").textContent = "Datos de ejemplo cargados solo para demostrar el cálculo.";
  }
  function initQA() {
    var m = Q.meta || {}; Q.meta = m;
    var map = { qaWho: "who", qaArea: "area", qaAud: "aud", qaDate: "date" };
    Object.keys(map).forEach(function (id) { var el = $("#" + id); el.value = m[map[id]] || (id === "qaDate" ? today() : ""); if (id === "qaDate" && !m.date) m.date = today(); el.addEventListener("input", function () { m[map[id]] = el.value; store.set("nexora_qa", Q); }); });
    var list = $("#qaList");
    list.addEventListener("change", function (e) {
      var r = e.target; if (r.type !== "radio") return; Q.r[r.name] = Q.r[r.name] || {}; Q.r[r.name].v = r.value; store.set("nexora_qa", Q); paintQA();
    });
    list.addEventListener("click", function (e) {
      var b = e.target.closest("[data-obs]"); if (!b) return; var id = b.dataset.obs; Q.r[id] = Q.r[id] || {}; Q.r[id].show = true; Q.r[id].o = Q.r[id].o || "";
      renderQA(); var t = $('textarea[data-id="' + id + '"]'); if (t) t.focus();
    });
    list.addEventListener("input", function (e) { var t = e.target; if (t.classList.contains("obs")) { Q.r[t.dataset.id].o = t.value; store.set("nexora_qa", Q); paintQA(); } });
    renderQA();
  }

  /* ---------- Emergencias ---------- */
  var E = { i: 0 };
  var WC = { "Cualquier trabajador": "#6c7a89", "Todos": "#6c7a89", "Personal TI": "#1971c2", "Líder de evacuación": "#e8590c", "Brigadista": "#c92a2a", "Coordinador SST": "#0b6e74", "Organismos de socorro": "#7048e8", "Fin": "#2f9e44" };
  function renderEmerg() {
    $("#eTabs").innerHTML = D.emergencias.map(function (e, i) { return '<button class="tab" role="tab" aria-selected="' + (i === E.i) + '" data-i="' + i + '"><span aria-hidden="true">' + e.icono + "</span>" + esc(e.nombre) + "</button>"; }).join("");
    $("#eSteps").innerHTML = D.emergencias[E.i].pasos.map(function (p, i, a) {
      var fin = p[0] === "Fin";
      return '<li class="' + (fin ? "fin" : "") + '"><span class="n">' + (fin ? "✓" : i + 1) + '</span><div class="box"><span class="who" style="--wc:' + (WC[p[0]] || "#6c7a89") + '">' + esc(fin ? "Fin del evento" : p[0]) + "</span><p>" + esc(p[1]) + "</p></div></li>";
    }).join("");
    $("#roles").innerHTML = D.roles.map(function (r) { return "<li><b>" + esc(r[0]) + "</b><span>" + esc(r[1]) + "</span></li>"; }).join("");
  }
  $("#eTabs").addEventListener("click", function (e) { var b = e.target.closest(".tab"); if (b) { E.i = +b.dataset.i; renderEmerg(); } });

  /* ---------- Navegación ---------- */
  function initNav() {
    var nav = $("#nav"), burger = $("#burger");
    burger.addEventListener("click", function () { var o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });
    var links = $$("a", nav), secs = links.map(function (a) { return $(a.getAttribute("href")); });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) { if (en.isIntersecting) { var i = secs.indexOf(en.target); links.forEach(function (l, j) { l.classList.toggle("on", j === i); }); } });
      }, { rootMargin: "-40% 0px -55% 0px" });
      secs.forEach(function (s) { if (s) io.observe(s); });
    }
  }

  /* ---------- Inicio ---------- */
  renderHome(); initMatrix(); initGallery(); renderTabs(); P.left = curStep().s * 1000; renderPlayer();
  renderAlerts(); paintAlerts(); $("#stBreaks").textContent = getBreaks(); initGlos(); initPuesto(); initQA(); renderEmerg(); initNav();
  window.__nexora = { H: H };
})();
