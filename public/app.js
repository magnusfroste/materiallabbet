/* app.js – Materiallabbet. Utveckling av produkter och material, kemi åk 7–9
   (Lgr22 KE.7-9.1.7). Allt ritas i kod, ingen bildfil och ingen talsyntes –
   bara förinspelade mp3-filer via window.__rost. */
(function () {
'use strict';
const D = window.LF;
const $ = (s) => document.querySelector(s);

const S = { niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0, klar: false, ljud: true, vald: null };

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* Förklaringarna är långa (upp till ~150 tecken) och spelas som mp3: vänta in
   rösten i stället för att bytsa efter två sekunder. Uppskatting per tecken
   om filens längd ännu inte är läst. */
function lasTid(text) {
  let ms = 58 * text.length;
  const a = window.__rostSpelar && window.__rostSpelar();
  if (a && isFinite(a.duration) && a.duration > 0) ms = a.duration * 1000;
  return Math.min(12000, Math.max(2400, ms + 500));
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- canvas ---------- */
let duk, ctx, scen;
function layout() {
  if (!scen) return;
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

function rita(w, h) {
  ctx.clearRect(0, 0, w, h);
  const u = uppgift();
  const m = S.vald ? D.M[S.vald] : null;
  /* arbetsbänkens kant */
  ctx.fillStyle = '#F2EBDD';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(44,42,38,.10)';
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 28) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
  for (let y = 0; y < h; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

  /* produktens silhuett till vänster */
  const px = w * 0.19, py = h * 0.52, ps = Math.min(w * 0.15, h * 0.30);
  ctx.save();
  ctx.strokeStyle = 'rgba(44,42,38,.55)';
  ctx.fillStyle = 'rgba(255,255,255,.45)';
  ctx.lineWidth = Math.max(2, ps * 0.05);
  produkt(u.form, px, py, ps);
  ctx.restore();
  ctx.fillStyle = '#6E6758';
  ctx.font = '600 ' + Math.round(Math.min(w * 0.022, 16)) + 'px system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  ctx.fillText(u.produkt, px, Math.min(h - 22, py + ps * 0.92));

  /* materialprovet till höger */
  if (m) {
    const bw = Math.min(w * 0.46, 380), bh = Math.min(h * 0.62, 210);
    const bx = w * 0.46, by = (h - bh) / 2 - 4;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 12);
    ctx.clip();
    prov(m, bx, by, bw, bh);
    ctx.restore();
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 12);
    ctx.strokeStyle = 'rgba(44,42,38,.35)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#2C2A26';
    ctx.font = '700 ' + Math.round(Math.min(w * 0.026, 20)) + 'px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText(m.namn, bx + bw / 2, Math.min(h - 20, by + bh + 8));
  } else {
    ctx.fillStyle = 'rgba(44,42,38,.45)';
    ctx.font = '600 ' + Math.round(Math.min(w * 0.026, 19)) + 'px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('Tryck på ett material på hyllan', w * 0.66, h * 0.5);
  }
}

/* enkel silhuett per produkttyp */
function produkt(form, x, y, s) {
  const lin = ctx.lineWidth;
  if (form === 'ram') {
    ctx.beginPath();
    ctx.moveTo(x - s * 0.7, y + s * 0.5);
    ctx.lineTo(x, y - s * 0.6);
    ctx.lineTo(x + s * 0.7, y + s * 0.5);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - s * 0.35, y - s * 0.05); ctx.lineTo(x + s * 0.35, y - s * 0.05); ctx.stroke();
    ctx.beginPath(); ctx.arc(x - s * 0.45, y + s * 0.55, s * 0.22, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + s * 0.45, y + s * 0.55, s * 0.22, 0, Math.PI * 2); ctx.stroke();
  } else if (form === 'el') {
    ctx.beginPath(); ctx.roundRect(x - s * 0.55, y - s * 0.5, s * 1.1, s, s * 0.14); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - s * 0.2, y - s * 0.5); ctx.lineTo(x - s * 0.2, y - s * 0.72);
    ctx.moveTo(x + s * 0.2, y - s * 0.5); ctx.lineTo(x + s * 0.2, y - s * 0.72); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + s * 0.12, y - s * 0.25); ctx.lineTo(x - s * 0.08, y + s * 0.05);
    ctx.lineTo(x + s * 0.04, y + s * 0.05); ctx.lineTo(x - s * 0.12, y + s * 0.33); ctx.stroke();
  } else if (form === 'bygg') {
    ctx.beginPath(); ctx.roundRect(x - s * 0.75, y - s * 0.55, s * 1.5, s * 1.1, 6); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y - s * 0.55); ctx.lineTo(x, y + s * 0.55);
    ctx.moveTo(x - s * 0.75, y); ctx.lineTo(x + s * 0.75, y); ctx.stroke();
  } else if (form === 'grepp') {
    ctx.beginPath(); ctx.roundRect(x - s * 0.8, y - s * 0.16, s * 1.6, s * 0.32, s * 0.16); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(x - s * 0.22, y - s * 0.12, s * 0.44, s * 0.9, 6); ctx.stroke();
  } else if (form === 'pase') {
    ctx.beginPath();
    ctx.moveTo(x - s * 0.5, y - s * 0.25);
    ctx.lineTo(x + s * 0.5, y - s * 0.25);
    ctx.lineTo(x + s * 0.38, y + s * 0.6);
    ctx.lineTo(x - s * 0.38, y + s * 0.6);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y - s * 0.25, s * 0.3, Math.PI, 0); ctx.stroke();
  } else if (form === 'bat') {
    ctx.beginPath();
    ctx.moveTo(x - s * 0.85, y - s * 0.1);
    ctx.lineTo(x + s * 0.85, y - s * 0.1);
    ctx.lineTo(x + s * 0.5, y + s * 0.45);
    ctx.lineTo(x - s * 0.5, y + s * 0.45);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y - s * 0.1); ctx.lineTo(x, y - s * 0.7); ctx.lineTo(x + s * 0.45, y - s * 0.35); ctx.closePath(); ctx.stroke();
  } else if (form === 'plagg') {
    ctx.beginPath();
    ctx.moveTo(x - s * 0.28, y - s * 0.55);
    ctx.lineTo(x - s * 0.8, y - s * 0.2);
    ctx.lineTo(x - s * 0.55, y + s * 0.05);
    ctx.lineTo(x - s * 0.38, y - s * 0.06);
    ctx.lineTo(x - s * 0.38, y + s * 0.6);
    ctx.lineTo(x + s * 0.38, y + s * 0.6);
    ctx.lineTo(x + s * 0.38, y - s * 0.06);
    ctx.lineTo(x + s * 0.55, y + s * 0.05);
    ctx.lineTo(x + s * 0.8, y - s * 0.2);
    ctx.lineTo(x + s * 0.28, y - s * 0.55);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (form === 'tand') {
    ctx.beginPath();
    ctx.moveTo(x - s * 0.45, y - s * 0.45);
    ctx.quadraticCurveTo(x, y - s * 0.75, x + s * 0.45, y - s * 0.45);
    ctx.quadraticCurveTo(x + s * 0.55, y + s * 0.1, x + s * 0.25, y + s * 0.65);
    ctx.quadraticCurveTo(x + s * 0.1, y + s * 0.3, x, y + s * 0.05);
    ctx.quadraticCurveTo(x - s * 0.1, y + s * 0.3, x - s * 0.25, y + s * 0.65);
    ctx.quadraticCurveTo(x - s * 0.55, y + s * 0.1, x - s * 0.45, y - s * 0.45);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (form === 'flaska') {
    ctx.beginPath();
    ctx.moveTo(x - s * 0.2, y - s * 0.75);
    ctx.lineTo(x + s * 0.2, y - s * 0.75);
    ctx.lineTo(x + s * 0.22, y - s * 0.4);
    ctx.quadraticCurveTo(x + s * 0.45, y - s * 0.15, x + s * 0.42, y + s * 0.3);
    ctx.quadraticCurveTo(x + s * 0.4, y + s * 0.7, x, y + s * 0.7);
    ctx.quadraticCurveTo(x - s * 0.4, y + s * 0.7, x - s * 0.42, y + s * 0.3);
    ctx.quadraticCurveTo(x - s * 0.45, y - s * 0.15, x - s * 0.22, y - s * 0.4);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else {
    /* batteri */
    ctx.beginPath(); ctx.roundRect(x - s * 0.55, y - s * 0.45, s * 1.1, s * 0.9, 6); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(x - s * 0.16, y - s * 0.6, s * 0.32, s * 0.16, 3); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - s * 0.3, y - s * 0.1); ctx.lineTo(x + s * 0.3, y - s * 0.1); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - s * 0.3, y + s * 0.15); ctx.lineTo(x + s * 0.3, y + s * 0.15); ctx.stroke();
  }
  ctx.lineWidth = lin;
}

/* materialprovets yta */
function prov(m, x, y, w, h) {
  ctx.fillStyle = m.farg;
  ctx.fillRect(x, y, w, h);
  const fam = m.familj;
  if (fam === 'metall') {
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, 'rgba(255,255,255,.55)');
    g.addColorStop(0.45, 'rgba(255,255,255,.05)');
    g.addColorStop(0.55, 'rgba(0,0,0,.10)');
    g.addColorStop(1, 'rgba(255,255,255,.30)');
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    ctx.fillRect(x + w * 0.08, y + h * 0.10, w * 0.84, h * 0.06);
  } else if (fam === 'plast') {
    ctx.fillStyle = 'rgba(255,255,255,.40)';
    ctx.beginPath(); ctx.ellipse(x + w * 0.32, y + h * 0.30, w * 0.22, h * 0.14, -0.4, 0, Math.PI * 2); ctx.fill();
  } else if (fam === 'glas') {
    ctx.fillStyle = 'rgba(255,255,255,.45)';
    ctx.beginPath(); ctx.moveTo(x + w * 0.15, y + h); ctx.lineTo(x + w * 0.38, y); ctx.lineTo(x + w * 0.48, y); ctx.lineTo(x + w * 0.25, y + h); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 2;
    ctx.strokeRect(x + 3, y + 3, w - 6, h - 6);
  } else if (fam === 'tra') {
    ctx.strokeStyle = 'rgba(90,55,25,.28)'; ctx.lineWidth = 2;
    for (let k = 1; k < 6; k += 1) {
      ctx.beginPath();
      ctx.moveTo(x, y + (h * k) / 6);
      ctx.bezierCurveTo(x + w * 0.3, y + (h * k) / 6 - 8, x + w * 0.7, y + (h * k) / 6 + 8, x + w, y + (h * k) / 6);
      ctx.stroke();
    }
  } else if (fam === 'textil') {
    ctx.fillStyle = 'rgba(255,255,255,.28)';
    for (let ix = 0; ix < w; ix += 10) {
      for (let iy = 0; iy < h; iy += 10) {
        ctx.beginPath(); ctx.arc(x + ix + ((iy / 10) % 2) * 5, y + iy, 2.2, 0, Math.PI * 2); ctx.fill();
      }
    }
  } else if (fam === 'keramik') {
    ctx.fillStyle = 'rgba(120,110,95,.18)';
    for (let k = 0; k < 90; k += 1) {
      const rx = x + ((k * 37) % 100) / 100 * w;
      const ry = y + ((k * 61) % 100) / 100 * h;
      ctx.beginPath(); ctx.arc(rx, ry, 1.6, 0, Math.PI * 2); ctx.fill();
    }
  } else if (fam === 'fiber') {
    ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 3;
    for (let k = -h; k < w; k += 12) {
      ctx.beginPath(); ctx.moveTo(x + k, y); ctx.lineTo(x + k + h, y + h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + k + h, y); ctx.lineTo(x + k, y + h); ctx.stroke();
    }
  } else if (fam === 'batteri') {
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 3;
    for (let k = 1; k < 4; k += 1) {
      ctx.beginPath(); ctx.moveTo(x + (w * k) / 4, y + h * 0.18); ctx.lineTo(x + (w * k) / 4, y + h * 0.82); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,255,255,.75)';
    ctx.font = '700 ' + Math.round(h * 0.20) + 'px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('+', x + w * 0.5, y + h * 0.5);
  }
}

/* ---------- spel ---------- */
function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }
function material(id) { return D.M[id]; }

function visaPrickar() {
  const box = $('#prickar');
  box.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i || (k === S.i && S.klar)) i.className = 'gjord';
    else if (k === S.i) i.className = 'nu';
    box.appendChild(i);
  });
}

function punkt(min) {
  let s = '';
  for (let k = 1; k <= 5; k += 1) s += k <= min ? '●' : '○';
  return s;
}

function visaKrav() {
  const u = uppgift();
  const rad = $('#kravRad');
  rad.innerHTML = '';
  u.krav.forEach(function (p) {
    const el = document.createElement('span');
    el.className = 'krav';
    el.innerHTML = D.DIM[p[0]].namn + ' <b aria-label="minst ' + p[1] + ' av 5">' + punkt(p[1]) + '</b>';
    rad.appendChild(el);
  });
}

function visaMatare() {
  const u = uppgift();
  const box = $('#matare');
  box.innerHTML = '';
  if (!S.vald) return;
  const v = material(S.vald).v;
  u.krav.forEach(function (p) {
    const dim = p[0], min = p[1], val = v[dim];
    const row = document.createElement('div');
    row.className = 'matare';
    let bar = '';
    for (let k = 1; k <= 5; k += 1) {
      let klass = '';
      if (k <= val) klass = k >= min ? 'fylld' : 'under';
      bar += '<i class="' + klass + '"></i>';
    }
    row.innerHTML = '<span class="namn">' + D.DIM[dim].namn + '</span>' +
      '<span class="bar" aria-hidden="true">' + bar + '</span>' +
      '<span class="dom' + (val >= min ? '' : ' nej') + '">' + (val >= min ? '✓' : 'nej') + '</span>';
    row.setAttribute('aria-label', D.DIM[dim].namn + ': ' + val + ' av 5, krav minst ' + min);
    box.appendChild(row);
  });
}

function visaHylla() {
  const u = uppgift();
  const box = $('#hylla');
  box.innerHTML = '';
  u.hylla.forEach(function (id) {
    const m = material(id);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'mat' + (S.vald === id ? ' vald' : '');
    b.dataset.id = id;
    b.setAttribute('aria-pressed', S.vald === id ? 'true' : 'false');
    b.innerHTML = '<span class="prov" style="background:' + m.farg + '"></span><span>' + m.namn + '</span>';
    b.addEventListener('click', function () { valjMaterial(id); });
    box.appendChild(b);
  });
}

function valjMaterial(id) {
  if (S.klar) return;
  S.vald = id;
  visaHylla();
  visaMatare();
  $('#valj').disabled = false;
  layout();
}

function startaBild(tyst) {
  const u = uppgift();
  S.fel = 0; S.klar = false; S.vald = null;
  $('#produkt').textContent = 'Uppdrag: ' + u.produkt;
  $('#fragText').textContent = u.fraga;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#valj').disabled = true;
  const kk = $('#kotte');
  kk.innerHTML = kotten('tanker');
  kk.className = '';
  visaKrav();
  visaHylla();
  visaMatare();
  visaPrickar();
  layout();
  if (!tyst) tala(u.fraga);
}

function startaNiva(nr, tyst) {
  S.niva = nr; S.i = 0;
  S.stjarnor[nr] = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function valj() {
  if (S.klar) return;
  const u = uppgift();
  if (!S.vald) { $('#svarText').textContent = D.FRASER.valjforst; tala(D.FRASER.valjforst); return; }
  const v = material(S.vald).v;
  const klarar = u.krav.every(function (p) { return v[p[0]] >= p[1]; });
  if (klarar) {
    S.klar = true;
    if (S.fel === 0) {
      S.stjarnor[S.niva] += 1;
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    $('#svarText').textContent = u.bra;
    $('#svarText').className = 'ratt';
    const kk = $('#kotte');
    kk.innerHTML = kotten('firar'); kk.className = 'hopp';
    tala(u.bra);
    skicka('round_done', Math.round(((S.niva * 5 + S.i + 1) / D.ANTAL) * 100));
    $('#valj').disabled = true;
    visaPrickar();
    layout();
    setTimeout(function () { if (S.klar) stegaVidare(); }, lasTid(u.bra));
    return;
  }
  S.fel += 1;
  if (S.fel === 1) {
    $('#svarText').textContent = niva().fel1;
    $('#svarText').className = '';
    tala(niva().fel1);
    return;
  }
  S.klar = true;
  $('#svarText').textContent = u.fel2;
  $('#svarText').className = '';
  tala(u.fel2);
  skicka('hint');
  $('#valj').disabled = true;
  Array.prototype.forEach.call(document.querySelectorAll('.mat'), function (x) {
    x.disabled = true;
    if (x.dataset.id === u.ratt) x.classList.add('pulse');
  });
  visaPrickar();
  layout();
  setTimeout(function () { if (S.klar) stegaVidare(); }, lasTid(u.fel2));
}

function stegaVidare() {
  S.i += 1;
  if (S.i >= niva().uppgifter.length) return klartNiva();
  startaBild();
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' + D.ANTAL + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  duk = $('#duk'); ctx = duk.getContext('2d'); scen = $('#scen');
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', starta);
  $('#valj').addEventListener('click', valj);
  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
  });
  $('#rutaKnapp').addEventListener('click', function () {
    const sista = S.niva === D.nivaer.length - 1;
    if (sista) { S.stjarnor = [0, 0, 0]; startaNiva(0); }
    else startaNiva(S.niva + 1);
  });
  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length);
  });
  window.addEventListener('resize', layout);
  window.__game = { S: S, startaNiva: startaNiva, valj: valj, valjMaterial: valjMaterial,
    niva: niva, uppgift: uppgift, material: material, layout: layout };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
}
document.addEventListener('DOMContentLoaded', init);
})();
