/* app.js – Värmeflödet. Vart tar värmen vägen?
   Allt ritas i koden (SVG). Ingen talsyntes: window.__rost spelar mp3 från ljud/. */
(function () {
'use strict';
const KS = window.KS;
const $ = id => document.getElementById(id);

const S = {
  fas: 'start', niva: 1, idx: -1, stjarnor: 0, prov: 0,
  svar: [], rattIndex: -1, ljud: true, klar: false
};
window.__game = { S, startaNiva, nasta, tryckSvar };

function slumpa(a) { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; } return r; }
function uppgifter(niva) { return KS.uppgifter.filter(u => u.niva === niva); }
function nivaObj(n) { return KS.nivaer.find(nv => nv.nr === n); }

function saga(text) {
  if (!S.ljud) return;
  if (window.__rost) window.__rost(text);
  else console.warn('saknar mp3:', text);
}
/* Nästa: rösten får läsa klart förklaringen tills barnet trycker. Ingen klocka går vidare. */
function visaNasta() {
  $('nastarad').hidden = false;
  $('nasta').scrollIntoView({ block: 'nearest' });
}

/* ---------- Kotten ---------- */
function kotten(uttryck) {
  const mun = {
    glad: '<path d="M38 52 Q50 64 62 52" fill="none" stroke="#4A2E19" stroke-width="4" stroke-linecap="round"/>',
    hejar: '<ellipse cx="50" cy="55" rx="9" ry="7" fill="#4A2E19"/>',
    tanker: '<path d="M36 54 Q50 50 64 54" fill="none" stroke="#4A2E19" stroke-width="4" stroke-linecap="round"/>',
    forvanad: '<circle cx="50" cy="55" r="6" fill="#4A2E19"/>',
    stjarna: '<path d="M38 52 Q50 66 62 52" fill="none" stroke="#4A2E19" stroke-width="5" stroke-linecap="round"/>'
  }[uttryck] || '';
  const ogon = uttryck === 'stjarna'
    ? '<g><path d="M33 38 l3 6 7 1 -5 5 1 7 -6 -4 -6 4 1 -7 -5 -5 7 -1z" fill="#F4B942"/><path d="M57 38 l3 6 7 1 -5 5 1 7 -6 -4 -6 4 1 -7 -5 -5 7 -1z" fill="#F4B942"/></g>'
    : '<circle cx="35" cy="40" r="9" fill="#FFFFFF"/><circle cx="65" cy="40" r="9" fill="#FFFFFF"/>' +
      '<circle cx="' + (uttryck === 'tanker' ? 37 : 35) + '" cy="' + (uttryck === 'forvanad' ? 42 : 40) + '" r="4.5" fill="#2B2118"/>' +
      '<circle cx="' + (uttryck === 'tanker' ? 63 : 65) + '" cy="' + (uttryck === 'forvanad' ? 42 : 40) + '" r="4.5" fill="#2B2118"/>';
  return '<svg viewBox="0 0 100 100" class="kotte" role="img" aria-label="Kotten">' +
    '<path d="M50 6 L86 78 A36 14 0 0 1 14 78 Z" fill="#8C5A2B"/>' +
    '<path d="M50 6 L60 78 L14 78 Z" fill="#A06B33"/>' +
    '<path d="M50 14 L44 30 M50 14 L57 32 M50 26 L40 44 M50 26 L61 46 M50 40 L37 60 M50 40 L64 62" stroke="#6E4420" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="50" cy="78" rx="36" ry="14" fill="#7A4A22"/>' + ogon + mun + '</svg>';
}

/* ---------- ljud utan filer ---------- */
let AC = null;
function blip(frek, langd) {
  if (!S.ljud) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = 'triangle'; o.frequency.value = frek;
    g.gain.setValueAtTime(0.06, AC.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, AC.currentTime + (langd || 0.12));
    o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime + (langd || 0.12));
  } catch (e) { /* ljud är aldrig krav */ }
}

/* ---------- bilder (allt i SVG) ---------- */
const M = '#9AA3A8', MD = '#6E787E', T = '#A9743F', TD = '#7A4F26';
function glasfyll(f) { return '<path d="M28 34 L34 88 Q50 93 66 88 L72 34 Z" fill="' + f + '" stroke="#B9C6C9" stroke-width="2.5"/>'; }

function objekt(typ) {
  switch (typ) {
    case 'kopp':
      return '<path d="M24 34 L28 82 Q50 90 72 82 L76 34 Z" fill="#FFFDF6" stroke="#C9B79A" stroke-width="3"/>' +
        '<ellipse cx="50" cy="35" rx="26" ry="7" fill="#8B4A1E"/>' +
        '<path d="M76 46 q16 6 0 22" fill="none" stroke="#C9B79A" stroke-width="4"/>' +
        '<path d="M40 26 q4 -8 0 -14 M56 26 q4 -8 0 -14" stroke="#C9B79A" stroke-width="3" fill="none" stroke-linecap="round"/>';
    case 'sked-metall': case 'sked-tra': case 'sked-plast': {
      const f = typ === 'sked-metall' ? '#C3CCD1' : typ === 'sked-tra' ? T : '#4F9E9B';
      const k = typ === 'sked-metall' ? MD : typ === 'sked-tra' ? TD : '#2E6E6C';
      return '<ellipse cx="50" cy="30" rx="16" ry="20" fill="' + f + '" stroke="' + k + '" stroke-width="3"/>' +
        '<rect x="45" y="46" width="10" height="44" rx="5" fill="' + f + '" stroke="' + k + '" stroke-width="3"/>';
    }
    case 'potatis':
      return '<ellipse cx="50" cy="52" rx="34" ry="26" fill="#C89A5B" stroke="#8C6431" stroke-width="3" transform="rotate(-12 50 52)"/>' +
        '<circle cx="38" cy="44" r="3" fill="#8C6431"/><circle cx="60" cy="60" r="3" fill="#8C6431"/><circle cx="56" cy="40" r="2.5" fill="#8C6431"/>';
    case 'gaffel':
      return '<rect x="44" y="42" width="12" height="50" rx="6" fill="#C3CCD1" stroke="' + MD + '" stroke-width="3"/>' +
        '<rect x="32" y="16" width="5" height="28" rx="2" fill="#C3CCD1" stroke="' + MD + '" stroke-width="2"/>' +
        '<rect x="41" y="16" width="5" height="28" rx="2" fill="#C3CCD1" stroke="' + MD + '" stroke-width="2"/>' +
        '<rect x="50" y="16" width="5" height="28" rx="2" fill="#C3CCD1" stroke="' + MD + '" stroke-width="2"/>' +
        '<rect x="59" y="16" width="5" height="28" rx="2" fill="#C3CCD1" stroke="' + MD + '" stroke-width="2"/>';
    case 'hand':
      return '<path d="M30 88 q-6 -30 4 -46 q4 -8 10 -2 l4 8 l0 -26 q0 -8 8 -8 q8 0 8 8 l0 24 l4 -10 q6 -6 10 2 q3 6 0 14 l-2 12 q-2 20 -16 26 z" fill="#F0C3A0" stroke="#C98F6B" stroke-width="3"/>';
    case 'isbit':
      return '<path d="M30 26 L70 20 L78 62 L44 82 L26 58 Z" fill="#DCEFF4" stroke="#8FBFCB" stroke-width="3"/>' +
        '<path d="M30 26 L44 82 M70 20 L44 82" stroke="#B6DCE6" stroke-width="2.5" fill="none"/>';
    case 'glas':
      return glasfyll('#F4F7F2') + '<rect x="32" y="44" width="36" height="6" rx="3" fill="#D9E6E9"/>';
    case 'luft':
      return '<path d="M26 62 q-14 0 -14 -12 q0 -12 14 -12 q2 -14 18 -14 q16 0 18 14 q14 0 14 12 q0 12 -14 12 z" fill="#E7EEF1" stroke="#AEBFC6" stroke-width="3"/>' +
        '<path d="M30 74 q20 -6 40 0 M30 84 q20 -6 40 0" stroke="#AEBFC6" stroke-width="3" fill="none" stroke-linecap="round"/>';
    case 'bord':
      return '<rect x="10" y="44" width="80" height="12" rx="4" fill="#B07C4B" stroke="#7A4F26" stroke-width="3"/>' +
        '<rect x="22" y="56" width="9" height="34" fill="#8C5F35"/><rect x="69" y="56" width="9" height="34" fill="#8C5F35"/>';
    case 'metall': case 'koppar': case 'jarn': {
      const f = typ === 'metall' ? '#C3CCD1' : typ === 'koppar' ? '#C97B4A' : '#7B838A';
      const k = typ === 'metall' ? MD : typ === 'koppar' ? '#8E4E2A' : '#4E555A';
      return '<rect x="14" y="30" width="72" height="42" rx="8" fill="' + f + '" stroke="' + k + '" stroke-width="3"/>' +
        '<path d="M22 40 h40" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="5" stroke-linecap="round"/>' +
        (typ === 'jarn' ? '<circle cx="26" cy="60" r="3.5" fill="' + k + '"/><circle cx="74" cy="60" r="3.5" fill="' + k + '"/>' : '');
    }
    case 'tra':
      return '<rect x="14" y="30" width="72" height="42" rx="8" fill="' + T + '" stroke="' + TD + '" stroke-width="3"/>' +
        '<path d="M22 42 q18 5 34 0 M22 54 q20 5 40 0 M22 64 q16 4 30 0" stroke="' + TD + '" stroke-width="2" fill="none" stroke-opacity="0.6"/>';
    case 'plast':
      return '<rect x="14" y="30" width="72" height="42" rx="8" fill="#6FB3AE" stroke="#2E6E6C" stroke-width="3"/>' +
        '<path d="M22 40 h34" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="5" stroke-linecap="round"/>';
    case 'glas-material':
      return '<rect x="14" y="30" width="72" height="42" rx="8" fill="#DCEFF4" stroke="#8FBFCB" stroke-width="3"/>';
    case 'ull':
      return '<g fill="#F6EEDF" stroke="#C9B79A" stroke-width="3">' +
        '<circle cx="30" cy="46" r="14"/><circle cx="50" cy="38" r="16"/><circle cx="70" cy="46" r="14"/>' +
        '<circle cx="38" cy="62" r="14"/><circle cx="62" cy="62" r="14"/></g>' +
        '<path d="M30 46 q6 6 12 0 M52 34 q6 6 12 0" stroke="#C9B79A" stroke-width="2" fill="none"/>';
    case 'termos':
      return '<rect x="34" y="24" width="32" height="60" rx="8" fill="#4F9E9B" stroke="#2E6E6C" stroke-width="3"/>' +
        '<rect x="38" y="14" width="24" height="12" rx="5" fill="#2E6E6C"/>' +
        '<rect x="34" y="44" width="32" height="8" fill="#2E6E6C" stroke="#2E6E6C" stroke-width="2"/>' +
        '<path d="M42 58 h16" stroke="#E8F3F2" stroke-width="4" stroke-linecap="round"/>';
    case 'glasmugg':
      return '<path d="M30 30 L34 82 Q50 88 66 82 L70 30 Z" fill="#E9F4F6" stroke="#8FBFCB" stroke-width="3"/>' +
        '<path d="M30 30 L34 82 Q50 88 66 82 L70 30" fill="none" stroke="#C7E0E6" stroke-width="2"/>';
    case 'plastmugg':
      return '<path d="M30 30 L34 82 Q50 88 66 82 L70 30 Z" fill="#E76F51" stroke="#B4523A" stroke-width="3"/>' +
        '<ellipse cx="50" cy="31" rx="20" ry="5" fill="#B4523A"/>';
    case 'handtag-tra': case 'handtag-metall': case 'handtag-glas': {
      const f = typ === 'handtag-tra' ? T : typ === 'handtag-metall' ? '#C3CCD1' : '#DCEFF4';
      const k = typ === 'handtag-tra' ? TD : typ === 'handtag-metall' ? MD : '#8FBFCB';
      return '<rect x="10" y="40" width="80" height="20" rx="10" fill="' + f + '" stroke="' + k + '" stroke-width="3"/>' +
        '<circle cx="76" cy="50" r="5" fill="#FBF6EC" stroke="' + k + '" stroke-width="2.5"/>';
    }
    case 'jacka-dun': case 'jacka-tunn': case 'jacka-regn': {
      const f = typ === 'jacka-dun' ? '#C25B3F' : typ === 'jacka-tunn' ? '#8FA7B8' : '#4F6E8C';
      const k = typ === 'jacka-dun' ? '#8E3D28' : typ === 'jacka-tunn' ? '#5F7484' : '#33495C';
      let s = '<path d="M34 22 q16 -8 32 0 l12 12 -10 10 -2 42 h-32 l-2 -42 -10 -10 z" fill="' + f + '" stroke="' + k + '" stroke-width="3"/>' +
        '<path d="M50 20 l0 64" stroke="' + k + '" stroke-width="2.5"/>';
      if (typ === 'jacka-dun') s += '<path d="M28 40 h44 M26 54 h48 M26 68 h48" stroke="' + k + '" stroke-width="2" stroke-opacity="0.7"/>';
      if (typ === 'jacka-regn') s += '<path d="M40 26 l6 10 M56 26 l-6 10" stroke="' + k + '" stroke-width="2"/>';
      return s;
    }
    case 'fonster-tre': case 'fonster-ett': case 'fonster-oppet': {
      let s = '<rect x="14" y="16" width="72" height="68" rx="4" fill="#EAF4F6" stroke="#8A7F72" stroke-width="5"/>';
      if (typ === 'fonster-tre') s += '<path d="M26 16 v68 M74 16 v68 M14 44 h72 M14 58 h72" stroke="#B9D4DA" stroke-width="2.5"/>';
      if (typ === 'fonster-ett') s += '<path d="M50 16 v68" stroke="#8A7F72" stroke-width="4"/>';
      if (typ === 'fonster-oppet') s += '<path d="M14 16 L44 40 L44 82 L14 84 Z" fill="#CFE3E8" stroke="#8A7F72" stroke-width="3"/>' +
        '<path d="M60 30 q8 8 0 16" stroke="#E76F51" stroke-width="4" fill="none"/>';
      return s;
    }
    case 'underlag-tra': case 'underlag-metall': {
      const f = typ === 'underlag-tra' ? T : '#C3CCD1';
      const k = typ === 'underlag-tra' ? TD : MD;
      return '<ellipse cx="50" cy="58" rx="38" ry="18" fill="' + f + '" stroke="' + k + '" stroke-width="3"/>' +
        '<ellipse cx="50" cy="52" rx="38" ry="18" fill="' + f + '" stroke="' + k + '" stroke-width="3"/>' +
        (typ === 'underlag-tra' ? '<path d="M24 50 q26 8 52 0" stroke="' + TD + '" stroke-width="2" fill="none"/>' : '<path d="M26 44 h34" stroke="#FFF" stroke-opacity="0.6" stroke-width="4" stroke-linecap="round"/>');
    }
    case 'gryta':
      return '<path d="M22 40 h56 l-6 44 h-44 z" fill="#B9C2C7" stroke="' + MD + '" stroke-width="3"/>' +
        '<rect x="18" y="30" width="64" height="10" rx="5" fill="#8D979D"/>' +
        '<path d="M18 46 q-10 6 0 14 M82 46 q10 6 0 14" stroke="' + MD + '" stroke-width="4" fill="none"/>' +
        '<path d="M44 20 q6 -8 0 -14 M58 20 q6 -8 0 -14" stroke="#C9B79A" stroke-width="3" fill="none" stroke-linecap="round"/>';
    default:
      return '<rect x="14" y="30" width="72" height="42" rx="8" fill="#DDD" stroke="#999" stroke-width="3"/>';
  }
}

function pil(rikt) {
  const y = 50;
  let s = '';
  if (rikt === 'ab') {
    s = '<line x1="38" y1="' + y + '" x2="62" y2="' + y + '" stroke="#0E7C7B" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M62 42 L74 50 L62 58 Z" fill="#0E7C7B"/>';
  } else if (rikt === 'ba') {
    s = '<line x1="62" y1="' + y + '" x2="38" y2="' + y + '" stroke="#0E7C7B" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M38 42 L26 50 L38 58 Z" fill="#0E7C7B"/>';
  } else if (rikt === 'bada') {
    s = '<line x1="34" y1="' + y + '" x2="66" y2="' + y + '" stroke="#0E7C7B" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M66 42 L78 50 L66 58 Z" fill="#0E7C7B"/><path d="M34 42 L22 50 L34 58 Z" fill="#0E7C7B"/>';
  } else {
    s = '<line x1="34" y1="' + y + '" x2="66" y2="' + y + '" stroke="#8A7F72" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M56 42 L68 50 L56 58" fill="none" stroke="#8A7F72" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M40 30 L60 70" stroke="#E76F51" stroke-width="5" stroke-linecap="round"/>';
  }
  return s;
}

function bild(spec, stor) {
  const vb = stor ? '0 0 100 100' : '0 0 100 100';
  let s = '<svg viewBox="' + vb + '" class="bild" aria-hidden="true">';
  if (spec.typ === 'par') {
    s += '<g transform="translate(2,12) scale(0.42)">' + objekt(spec.a) + '</g>';
    s += '<g transform="translate(56,12) scale(0.42)">' + objekt(spec.b) + '</g>';
    s += pil(spec.rikt);
  } else if (spec.typ === 'rad') {
    s += '<g transform="translate(0,18) scale(0.30)">' + objekt(spec.a) + '</g>';
    s += '<g transform="translate(35,18) scale(0.30)">' + objekt(spec.b) + '</g>';
    s += '<g transform="translate(70,18) scale(0.30)">' + objekt(spec.c) + '</g>';
  } else {
    s += objekt(spec.typ);
  }
  return s + '</svg>';
}

/* ---------- skärmar ---------- */
function visaStart() {
  S.fas = 'start';
  $('startskarm').hidden = false; $('spel').hidden = true; $('ruta').hidden = true; $('nivaVal').hidden = true; $('hud').hidden = true;
  $('startkotte').innerHTML = kotten('hejar');
}
function startaNiva(n) {
  S.fas = 'spel'; S.niva = n; S.idx = -1;
  $('startskarm').hidden = true; $('spel').hidden = false; $('ruta').hidden = true; $('nivaVal').hidden = true; $('hud').hidden = false;
  $('nivaKnapp').textContent = String(n);
  saga(nivaObj(n).intro);
  window.skolappar && window.skolappar.event && window.skolappar.event('level', n);
  nasta();
}
function nasta() {
  S.prov = 0; S.klar = false;
  const lista = uppgifter(S.niva);
  S.idx++;
  if (S.idx >= lista.length) { $('nastarad').hidden = true; nivaKlar(); return; }
  const u = lista[S.idx];
  $('nastarad').hidden = true;
  $('forklaring').textContent = '';
  $('svarsrad').innerHTML = '';
  $('fraga').textContent = u.fraga;
  $('scen').innerHTML = u.scen.typ === 'par' ? bild(u.scen, true) : '';
  $('scen').hidden = u.scen.typ !== 'par';
  saga(u.fraga);
  const alt = slumpa([u.ratt].concat(u.fel));
  S.rattIndex = alt.indexOf(u.ratt);
  byggSvar(alt);
  $('prickar').textContent = '●'.repeat(S.idx) + '○'.repeat(lista.length - S.idx);
  window.skolappar && window.skolappar.event && window.skolappar.event('round_start');
}

function byggSvar(alt) {
  const rad = $('svarsrad');
  rad.innerHTML = '';
  alt.forEach((kort, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'svar';
    b.innerHTML = bild(kort) + '<span class="namn">' + kort.namn + '</span>';
    b.setAttribute('aria-label', kort.namn);
    b.addEventListener('click', () => tryckSvar(i, b));
    rad.appendChild(b);
  });
  S.svar = alt;
}

/* ---------- svar ---------- */
function tryckSvar(i, knapp) {
  if (S.fas !== 'spel' || S.klar) return;
  blip(440, 0.08);
  if (i === S.rattIndex) rattSvar(knapp); else felSvar(knapp);
}
function rattSvar(knapp) {
  S.klar = true;
  const u = uppgifter(S.niva)[S.idx];
  if (!u) return;
  if (knapp) knapp.classList.add('ratt');
  $('kottenSpel').innerHTML = kotten('stjarna');
  const stjarna = S.prov === 0;
  if (stjarna) { S.stjarnor++; blip(880, 0.18); setTimeout(() => blip(1320, 0.22), 120); }
  $('stjarnText').textContent = String(S.stjarnor);
  $('forklaring').textContent = (stjarna ? '★ ' : '') + u.forkl;
  saga(KS.fraser.ratt);
  const niva = S.niva, idx = S.idx;
  window.setTimeout(() => { if (S.fas === 'spel' && S.klar && S.niva === niva && S.idx === idx) saga(u.forkl); }, 900);
  visaNasta();
}
function felSvar(knapp) {
  S.prov++;
  $('kottenSpel').innerHTML = kotten('forvanad');
  blip(220, 0.15);
  if (knapp) knapp.classList.add('fel');
  if (S.prov === 1) {
    $('forklaring').textContent = KS.fraser.fel1;
    saga(KS.fraser.fel1);
  } else {
    $('forklaring').textContent = KS.fraser.fel2;
    saga(KS.fraser.fel2);
    window.skolappar && window.skolappar.event && window.skolappar.event('hint');
    const knappar = document.querySelectorAll('#svarsrad .svar');
    if (knappar[S.rattIndex]) knappar[S.rattIndex].classList.add('puls');
  }
  window.setTimeout(() => { if (knapp) knapp.classList.remove('fel'); }, 600);
}

/* ---------- klar ---------- */
function nivaKlar() {
  S.klar = true;
  $('svarsrad').innerHTML = '';
  $('scen').hidden = true;
  saga(KS.fraser['klar' + S.niva]);
  $('kottenSpel').innerHTML = kotten('hejar');
  if (S.niva < 3) {
    $('forklaring').textContent = 'Nivå ' + S.niva + ' är klar!';
    window.setTimeout(() => startaNiva(S.niva + 1), 1800);
  } else {
    S.fas = 'slut';
    window.skolappar && window.skolappar.event && window.skolappar.event('round_done', Math.round(100 * S.stjarnor / 15));
    $('rutaText').textContent = 'Alla nivåer är klara!';
    $('rutaSiffra').textContent = '★ ' + S.stjarnor + ' av 15';
    $('ruta').hidden = false;
    saga(KS.fraser.slut);
  }
}

/* ---------- kopplingar ---------- */
function koppla() {
  $('spela').addEventListener('click', () => { blip(660, 0.1); startaNiva(1); });
  $('nivaKnapp').addEventListener('click', () => { $('nivaVal').hidden = false; });
  $('ljud').addEventListener('click', () => {
    S.ljud = !S.ljud;
    if (!S.ljud && window.__rostStopp) window.__rostStopp();
    $('ljud').textContent = S.ljud ? '🔊' : '🔇';
    $('ljud').setAttribute('aria-pressed', String(S.ljud));
    $('ljud').setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) window.skolappar && window.skolappar.event && window.skolappar.event('sound_off');
  });
  $('stangNivaVal').addEventListener('click', () => { $('nivaVal').hidden = true; });
  document.querySelectorAll('#nivaVal .nivaknapp').forEach(k => {
    k.addEventListener('click', () => { S.stjarnor = 0; $('stjarnText').textContent = '0'; startaNiva(parseInt(k.dataset.niva, 10)); });
  });
  $('nasta').addEventListener('click', () => { if (S.fas === 'spel' && S.klar) nasta(); });
  $('igen').addEventListener('click', () => { S.stjarnor = 0; $('stjarnText').textContent = '0'; startaNiva(1); });
}

document.addEventListener('DOMContentLoaded', () => {
  $('startkotte').innerHTML = kotten('hejar');
  $('kottenSpel').innerHTML = kotten('tanker');
  $('rutaKotte').innerHTML = kotten('stjarna');
  $('stjarnText').textContent = '0';
  visaStart();
  koppla();
});
})();
