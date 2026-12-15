import { LEVELS, buildUnits } from '../data/curriculum.js';
import { CONTENT } from '../data/units/index.js';
import { PHONEMES, MINIMAL_PAIRS } from '../data/phonetics.js';
import * as S from './store.js';
import { speak, englishVoices, ttsSupported, srSupported, recSupported } from './speech.js';
import { addCard, dueCards, review, cardStats } from './srs.js';
import { Session, esc, audioBtns, speakTools, wireSpeak, toast, shuffle, norm, typeLabel } from './exercises.js';

// ------------------------------------------------------------------
// Datos derivados
// ------------------------------------------------------------------
const UNITS = buildUnits();
const BY_ID = Object.fromEntries(UNITS.map(u => [u.id, u]));
const IDX = Object.fromEntries(UNITS.map((u, i) => [u.id, i]));
const PASS = { lesson: 80, 'module-test': 85, 'level-exam': 90 };
const levelOf = id => LEVELS.find(l => l.id === id);
const st = () => S.get();
const uState = id => st().units[id] || {};
const passed = id => uState(id).status === 'passed';
const hasContent = u => u.kind === 'lesson' ? !!CONTENT[u.id] : moduleLessons(u).every(x => CONTENT[x.id]);
const moduleLessons = u => UNITS.filter(x => x.level === u.level && x.module === u.module && x.kind === 'lesson');
const levelUnits = lv => UNITS.filter(x => x.level === lv);

function unlocked(u) {
  const i = IDX[u.id];
  if (i === 0) return true;
  if (u.kind === 'module-test') return moduleLessons(u).every(x => passed(x.id));
  if (u.kind === 'level-exam') return levelUnits(u.level).filter(x => x.kind === 'module-test').every(x => passed(x.id)) && moduleLessons(u).every(x => passed(x.id));
  return passed(UNITS[i - 1].id);
}
function status(u) {
  if (passed(u.id)) return 'passed';
  if (!hasContent(u)) return 'soon';
  if (!unlocked(u)) return 'locked';
  return uState(u.id).attempts?.length || uState(u.id).startedAt ? 'progress' : 'open';
}
const STATUS_LABEL = { passed: 'Aprobada', soon: 'En preparación', locked: 'Bloqueada', progress: 'En curso', open: 'Disponible' };
const STATUS_ICON = { passed: '✓', soon: '✎', locked: '🔒', progress: '◐', open: '○' };

function currentUnit() {
  return UNITS.find(u => !passed(u.id) && hasContent(u) && unlocked(u)) || UNITS.find(u => !passed(u.id)) || UNITS[0];
}
function currentLevel() {
  return LEVELS.find(l => !passed(`${l.id}-100`)) || LEVELS[LEVELS.length - 1];
}
const availableContent = () => UNITS.filter(u => CONTENT[u.id] && (unlocked(u) || passed(u.id) || st().settings.explore));
const allVocab = () => UNITS.filter(u => CONTENT[u.id]).flatMap(u => CONTENT[u.id].sections.filter(s => s.type === 'vocab').flatMap(s => s.items.map(it => ({ ...it, unit: u.id }))));

// ------------------------------------------------------------------
// Insignias (gamificación ligada al aprendizaje real)
// ------------------------------------------------------------------
const BADGES = [
  { id: 'first-step', icon: '🌱', name: 'Primer paso', desc: 'Aprobar tu primera unidad', test: s => Object.values(s.units).some(u => u.status === 'passed') },
  { id: 'perfect', icon: '💎', name: 'Perfección', desc: 'Sacar 100 % en un examen de unidad', test: s => Object.values(s.units).some(u => u.best === 100) },
  { id: 'streak3', icon: '🔥', name: 'Constancia', desc: 'Racha de 3 días', test: () => S.streak() >= 3 },
  { id: 'streak7', icon: '🌟', name: 'Una semana entera', desc: 'Racha de 7 días', test: () => S.streak() >= 7 },
  { id: 'streak30', icon: '👑', name: 'Hábito de oro', desc: 'Racha de 30 días', test: () => S.streak() >= 30 },
  { id: 'xp100', icon: '🎀', name: '100 XP', desc: 'Conseguir 100 puntos de experiencia', test: s => s.xp >= 100 },
  { id: 'xp1000', icon: '🏵️', name: '1000 XP', desc: 'Conseguir 1000 puntos de experiencia', test: s => s.xp >= 1000 },
  { id: 'reviewer', icon: '🃏', name: 'Memoria activa', desc: 'Completar 50 repasos de tarjetas', test: s => s.history.filter(h => h.type === 'review').length >= 50 },
  { id: 'collector', icon: '📒', name: 'Coleccionista', desc: 'Guardar 20 palabras en tu diccionario', test: s => s.dict.length >= 20 },
  { id: 'phonetics', icon: '👄', name: 'Oído fino', desc: '10 aciertos seguidos en pares mínimos', test: s => (s.bestPairs || 0) >= 10 },
  ...LEVELS.map(l => ({ id: 'medal-' + l.id, icon: '🏅', name: `Medalla ${l.id}`, desc: `Aprobar el examen integral del nivel ${l.id}`, test: s => s.units[`${l.id}-100`]?.status === 'passed' }))
];
function checkBadges() {
  const s = st(); const fresh = [];
  for (const b of BADGES) if (!s.badges[b.id] && b.test(s)) fresh.push(b);
  if (fresh.length) {
    S.update(s => fresh.forEach(b => s.badges[b.id] = S.today()));
    fresh.forEach(b => celebrate(`${b.icon} Nueva insignia: ${b.name}`));
  }
}

const MOTIVATION = [
  'Cada error es información, no un fracaso. Hoy sabes más que ayer.',
  'Diez minutos de práctica diaria valen más que dos horas una vez al mes.',
  'Tu acento no tiene que ser perfecto: tiene que ser claro. Y lo estás construyendo.',
  'Escuchar antes de leer: ese pequeño hábito cambia tu pronunciación.',
  'Little by little, a little becomes a lot. (Poco a poco, lo poco se vuelve mucho.)',
  'No compitas con nadie: compite con la versión de ti de la semana pasada.',
  'Repasar lo que olvidas es exactamente cómo se recuerda para siempre.'
];

// ------------------------------------------------------------------
// Iconos (SVG en línea, sin dependencias externas)
// ------------------------------------------------------------------
const I = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  path: '<path d="M5 19c0-4 4-4 7-7s3-7 7-7"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="5" r="2"/>',
  levels: '<path d="M4 20V14M10 20V9M16 20V5M22 20H2"/>',
  lessons: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M8 7h7M8 11h7"/>',
  grammar: '<path d="M4 7V5h16v2M9 19h6M12 5v14"/>',
  vocab: '<path d="M4 4h10l6 6v10H4z"/><path d="M14 4v6h6"/>',
  pron: '<path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  listening: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1"/><rect x="17" y="14" width="4" height="6" rx="1"/>',
  speaking: '<path d="M21 12a8 8 0 0 1-12 7l-5 1 1-4a8 8 0 1 1 16-4z"/>',
  reading: '<path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>',
  writing: '<path d="M4 20h4L20 8l-4-4L4 16z"/><path d="M14 6l4 4"/>',
  translation: '<path d="M3 5h10M8 3v2c0 5-3 9-5 10M5 9c1 3 4 5 7 6"/><path d="M13 21l4-10 4 10M14.5 18h5"/>',
  dict: '<path d="M6 3h12v18l-6-4-6 4z"/>',
  exercises: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h11"/>',
  exams: '<circle cx="12" cy="9" r="6"/><path d="M9 14l-2 7 5-3 5 3-2-7"/>',
  review: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>',
  stats: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  more: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>'
};
const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[n] || ''}</svg>`;

const NAV = [
  ['home', 'Inicio'], ['path', 'Mi ruta'], ['levels', 'Niveles'], ['lessons', 'Lecciones'],
  ['grammar', 'Gramática'], ['vocab', 'Vocabulario'], ['pron', 'Pronunciación'],
  ['listening', 'Listening'], ['speaking', 'Speaking'], ['reading', 'Reading'], ['writing', 'Writing'],
  ['translation', 'Traducción'], ['dict', 'Diccionario personal'], ['exercises', 'Ejercicios y juegos'],
  ['exams', 'Exámenes'], ['review', 'Repasos'], ['stats', 'Estadísticas'], ['settings', 'Configuración']
];

// ------------------------------------------------------------------
// Router
// ------------------------------------------------------------------
const main = () => document.getElementById('main');
const go = h => { location.hash = h; };
function route() {
  const [, view = 'home', arg = ''] = (location.hash || '#/home').split('/');
  const fn = VIEWS[view] || VIEWS.home;
  document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === view));
  document.body.classList.remove('nav-open');
  const m = main();
  m.innerHTML = '';
  const out = fn(decodeURIComponent(arg));
  if (typeof out === 'string') m.innerHTML = out;
  m.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say, { slow: b.dataset.slow === '1' }));
  AFTER[view]?.(decodeURIComponent(arg));
  m.focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
  checkBadges();
}

// ------------------------------------------------------------------
// Componentes
// ------------------------------------------------------------------
const pct = (a, b) => b ? Math.round((a / b) * 100) : 0;
const bar = (p, label = '') => `<div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(label)}"><span style="width:${Math.min(100, p)}%"></span></div>`;
const levelDone = lv => levelUnits(lv).filter(u => passed(u.id)).length;
const unitLink = u => `#/unit/${u.id}`;

function unitRow(u) {
  const s = status(u);
  return `<a class="unit-row s-${s}" href="${unitLink(u)}">
    <span class="u-ico" aria-hidden="true">${STATUS_ICON[s]}</span>
    <span class="u-id">${u.id}</span>
    <span class="u-t"><b>${esc(u.en)}</b><small>${esc(u.es)}</small></span>
    <span class="u-s">${STATUS_LABEL[s]}${uState(u.id).best ? ` · ${uState(u.id).best}%` : ''}</span></a>`;
}

function vocabCard(it) {
  const fav = st().favorites[it.en];
  return `<article class="vcard">
    <div class="vrow"><span class="lbl">ENGLISH</span><span class="ven">${esc(it.en)}</span>
      <button class="star ${fav ? 'on' : ''}" data-fav="${esc(it.en)}" aria-label="Favorito" aria-pressed="${!!fav}">★</button></div>
    <div class="vrow"><span class="lbl">ESPAÑOL</span><span>${esc(it.es)}</span></div>
    <div class="vrow"><span class="lbl">CÓMO SUENA</span><span class="approx">${esc(it.sounds || '—')}</span></div>
    <div class="vrow"><span class="lbl">IPA</span><span class="ipa">/${esc(it.ipa || '')}/</span>${it.verified ? `<span class="verified" title="Contrastado con ${esc(it.verified)}">✓ ${esc(it.verified)}</span>` : ''}</div>
    <div class="vrow"><span class="lbl">AUDIO</span>${audioBtns(it.en)}</div>
    ${it.ex ? `<div class="vex"><button class="mini" data-say="${esc(it.ex)}" aria-label="Escuchar ejemplo">🔊</button> <i>${esc(it.ex)}</i><br><span class="muted">${esc(it.exEs || '')}</span></div>` : ''}
    ${it.notes ? `<p class="vnote">💡 ${esc(it.notes)}</p>` : ''}
    <button class="btn ghost small" data-addcard='${esc(JSON.stringify({ en: it.en, es: it.es, ipa: it.ipa, unit: it.unit || '' }))}'>+ Añadir a mis repasos</button>
  </article>`;
}

function wireCommon(root = main()) {
  root.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say, { slow: b.dataset.slow === '1' }));
  root.querySelectorAll('[data-fav]').forEach(b => b.onclick = () => {
    S.update(s => { if (s.favorites[b.dataset.fav]) delete s.favorites[b.dataset.fav]; else s.favorites[b.dataset.fav] = true; });
    b.classList.toggle('on'); b.setAttribute('aria-pressed', b.classList.contains('on'));
  });
  root.querySelectorAll('[data-addcard]').forEach(b => b.onclick = () => {
    const v = JSON.parse(b.dataset.addcard);
    addCard({ id: 'w:' + v.en, kind: 'word', front: v.en, back: v.es, ipa: v.ipa, say: v.en, unit: v.unit });
    b.textContent = '✓ En tus repasos'; b.disabled = true;
  });
}

function calendar(year, month) {
  const first = new Date(year, month, 1);
  const days = new Date(year, month + 1, 0).getDate();
  const offset = (first.getDay() + 6) % 7;
  const names = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
  const t = S.today();
  let cells = names.map(n => `<span class="cal-h">${n}</span>`).join('');
  for (let i = 0; i < offset; i++) cells += '<span></span>';
  for (let d = 1; d <= days; d++) {
    const k = S.today(new Date(year, month, d));
    const rec = st().days[k]; const min = rec ? Math.round(rec.sec / 60) : 0;
    const lvl = !rec ? 0 : min >= st().settings.dailyGoalMin ? 3 : min >= 10 || rec.answers >= 10 ? 2 : 1;
    const plan = st().plans[k];
    cells += `<button class="cal-d l${lvl} ${k === t ? 'today' : ''} ${plan ? 'plan' : ''}" data-day="${k}" title="${k}: ${min} min${plan ? ' · ' + esc(plan) : ''}">${d}</button>`;
  }
  const mn = first.toLocaleDateString('es', { month: 'long', year: 'numeric' }); const mname = mn.charAt(0).toUpperCase() + mn.slice(1);
  return `<div class="cal" data-y="${year}" data-m="${month}"><div class="cal-top"><button class="mini" data-cal="-1" aria-label="Mes anterior">‹</button><b>${mname}</b><button class="mini" data-cal="1" aria-label="Mes siguiente">›</button></div><div class="cal-grid">${cells}</div>
  <p class="small muted">Color = días estudiados (más intenso = meta diaria cumplida). Toca un día para planificar.</p></div>`;
}
function wireCalendar(root) {
  root.querySelectorAll('[data-cal]').forEach(b => b.onclick = () => {
    const c = root.querySelector('.cal'); let y = +c.dataset.y, m = +c.dataset.m + +b.dataset.cal;
    if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; }
    c.outerHTML = calendar(y, m); wireCalendar(root);
  });
  root.querySelectorAll('[data-day]').forEach(b => b.onclick = () => {
    const k = b.dataset.day;
    const v = prompt(`Plan de estudio para el ${k} (deja vacío para borrar):`, st().plans[k] || '');
    if (v === null) return;
    S.update(s => { if (v.trim()) s.plans[k] = v.trim(); else delete s.plans[k]; });
    const c = root.querySelector('.cal'); c.outerHTML = calendar(+c.dataset.y, +c.dataset.m); wireCalendar(root);
  });
}

// ------------------------------------------------------------------
// Vistas
// ------------------------------------------------------------------
const VIEWS = {};
const AFTER = {};

VIEWS.home = () => {
  const s = st(); const cu = currentUnit(); const lv = currentLevel();
  const done = UNITS.filter(u => passed(u.id)).length;
  const wk = S.weekStats(); const todayMin = Math.round(S.day().sec / 60);
  const cs = cardStats();
  const name = s.profile.name;
  const hour = new Date().getHours();
  const hello = hour < 12 ? 'Good morning' : hour < 19 ? 'Good afternoon' : 'Good evening';
  const nextTests = UNITS.filter(u => u.kind !== 'lesson' && u.level === lv.id && !passed(u.id)).slice(0, 2);
  const weak = Object.entries(s.units).filter(([, u]) => u.status !== 'passed' && u.attempts?.length).map(([id]) => BY_ID[id]);
  const errorsByUnit = {};
  s.errors.slice(-200).forEach(e => { if (e.unit) errorsByUnit[e.unit] = (errorsByUnit[e.unit] || 0) + 1; });
  const topErr = Object.entries(errorsByUnit).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const now = new Date();
  return `
  <section class="hero card">
    <div class="hero-text">
      <p class="eyebrow">${hello}${name ? ', ' + esc(name) : ''} ✿</p>
      <h1>${name ? 'Tu academia te espera' : 'Bienvenida a My English World'}</h1>
      ${!name ? `<form class="inline-form" id="nameForm"><label for="nm">¿Cómo te llamas?</label><input id="nm" class="inp" placeholder="Tu nombre" autocomplete="given-name"><button class="btn soft">Guardar</button></form>` : ''}
      <p class="muted">${MOTIVATION[now.getDate() % MOTIVATION.length]}</p>
      <div class="hero-cta"><a class="btn primary big" href="${unitLink(cu)}">Continuar aprendiendo →</a>
      <a class="btn soft" href="#/review">Repasar (${cs.due})</a></div>
    </div>
    <div class="hero-level"><span class="lvl-badge c-${lv.color}">${lv.id}</span><b>${esc(lv.nameEs)}</b>
      <small>${levelDone(lv.id)} / 100 unidades</small>${bar(levelDone(lv.id), 'Progreso del nivel')}</div>
  </section>

  <section class="grid stats4">
    <div class="card stat"><span class="stat-n">${s.xp}</span><span>XP</span></div>
    <div class="card stat"><span class="stat-n">${S.streak()}🔥</span><span>días de racha</span></div>
    <div class="card stat"><span class="stat-n">${done}</span><span>de 700 unidades</span></div>
    <div class="card stat"><span class="stat-n">${todayMin}′</span><span>hoy · meta ${s.settings.dailyGoalMin}′</span></div>
  </section>

  <section class="grid two">
    <div class="card">
      <h2>Lección en curso</h2>
      <p class="eyebrow">${cu.id} · ${esc(cu.moduleEs)}</p>
      <h3>${esc(cu.en)}</h3><p class="muted">${esc(cu.es)}</p>
      <p><span class="pill s-${status(cu)}">${STATUS_LABEL[status(cu)]}</span></p>
      ${status(cu) === 'soon' ? '<p class="small muted">Ya completaste todo el contenido escrito hasta ahora. Mientras se prepara esta unidad, aprovecha los repasos, la pronunciación y los juegos.</p>' : ''}
      <a class="btn primary" href="${unitLink(cu)}">Abrir lección</a>
    </div>
    <div class="card">
      <h2>Objetivos de la semana</h2>
      <p>Minutos de estudio: <b>${wk.min} / ${s.settings.weeklyGoalMin}</b></p>${bar(pct(wk.min, s.settings.weeklyGoalMin), 'Minutos semanales')}
      <p>Unidades aprobadas: <b>${wk.units} / ${s.settings.weeklyGoalUnits}</b></p>${bar(pct(wk.units, s.settings.weeklyGoalUnits), 'Unidades semanales')}
      <p class="small muted">Cambia tus metas en <a href="#/settings">Configuración</a>.</p>
    </div>
  </section>

  <section class="grid two">
    <div class="card">${calendar(now.getFullYear(), now.getMonth())}</div>
    <div class="card">
      <h2>Para hoy</h2>
      <ul class="todo">
        <li><a href="#/review">🃏 <b>${cs.due}</b> tarjetas de vocabulario y errores para repasar</a></li>
        ${nextTests.map(u => `<li><a href="${unitLink(u)}">📝 Próxima evaluación: ${esc(u.es)} <span class="muted">(${STATUS_LABEL[status(u)]})</span></a></li>`).join('')}
        ${weak.slice(0, 3).map(u => `<li><a href="${unitLink(u)}">↻ Repite el examen de <b>${esc(u.en)}</b> (mejor nota ${uState(u.id).best}%, se aprueba con ${PASS.lesson}%)</a></li>`).join('')}
        ${topErr.map(([id, n]) => `<li><a href="${unitLink(BY_ID[id])}">⚠️ ${n} errores recientes en <b>${esc(BY_ID[id].en)}</b>: repasa la explicación</a></li>`).join('')}
        ${s.plans[S.today()] ? `<li>📅 Tu plan de hoy: ${esc(s.plans[S.today()])}</li>` : ''}
      </ul>
      <h3 class="mt">Insignias</h3>
      <div class="badges-mini">${BADGES.filter(b => s.badges[b.id]).map(b => `<span title="${esc(b.name)}">${b.icon}</span>`).join('') || '<span class="muted small">Aprueba tu primera unidad para ganar la primera.</span>'}</div>
    </div>
  </section>
  ${!s.lastBackup || (Date.now() - new Date(s.lastBackup)) > 14 * 864e5 ? `<section class="card notice">💾 Tu progreso se guarda <b>solo en este navegador</b>. Haz una copia de seguridad de vez en cuando: <a href="#/settings">Exportar mis datos</a>.</section>` : ''}`;
};
AFTER.home = () => {
  const f = document.getElementById('nameForm');
  if (f) f.onsubmit = e => { e.preventDefault(); const v = f.querySelector('input').value.trim(); if (v) { S.update(s => s.profile.name = v); route(); } };
  wireCalendar(main());
};

VIEWS.path = () => {
  const lv = currentLevel();
  return `<header class="page-h"><h1>Mi ruta de aprendizaje</h1><p class="muted">Nivel ${lv.id} · ${esc(lv.nameEs)}. Cada unidad se desbloquea al aprobar la anterior con ${PASS.lesson}%.</p></header>
  <div class="level-tabs">${LEVELS.map(l => `<a class="chip ${l.id === lv.id ? 'on' : ''}" href="#/level/${l.id}">${l.id}</a>`).join('')}</div>
  <div class="path">${lv.modules.map((m, mi) => {
    const us = UNITS.filter(u => u.level === lv.id && u.module === mi + 1);
    return `<section class="path-mod card"><h3><span class="mod-n">${mi + 1}</span> ${esc(m.t.split(' | ')[1])}</h3>
      <div class="nodes">${us.map(u => `<a class="node s-${status(u)} ${u.kind !== 'lesson' ? 'test' : ''}" href="${unitLink(u)}" title="${esc(u.en)} — ${STATUS_LABEL[status(u)]}"><span>${u.kind === 'lesson' ? u.n : u.kind === 'level-exam' ? '🏆' : '★'}</span></a>`).join('')}</div>
      ${bar(pct(us.filter(u => passed(u.id)).length, 10), 'Progreso del módulo')}</section>`;
  }).join('')}</div>`;
};

VIEWS.levels = () => `<header class="page-h"><h1>Niveles</h1><p class="muted">Siete niveles según el Marco Común Europeo de Referencia (MCER/CEFR). A0 es una preparación previa a A1. Completar lecciones no equivale a certificar un nivel: el dominio se demuestra en los exámenes integrales y, si lo necesitas oficialmente, en un examen externo reconocido.</p></header>
  <div class="grid levels">${LEVELS.map(l => `<a class="card level-card c-${l.color}" href="#/level/${l.id}">
    <span class="lvl-badge c-${l.color}">${l.id}</span><h2>${esc(l.nameEs)}</h2><p class="eyebrow">${esc(l.name)}</p>
    <p>${esc(l.goal)}</p>${bar(levelDone(l.id), 'Progreso')}<small>${levelDone(l.id)} / 100 · ${levelUnits(l.id).filter(u => CONTENT[u.id]).length} con contenido</small></a>`).join('')}</div>`;

VIEWS.level = id => {
  const l = levelOf(id) || LEVELS[0];
  return `<header class="page-h"><p class="eyebrow"><a href="#/levels">Niveles</a> › ${l.id}</p><h1>${l.id} · ${esc(l.nameEs)}</h1><p>${esc(l.goal)}</p></header>
  <section class="card"><h2>Al terminar este nivel podrás…</h2><ul class="check">${l.canDo.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
  <p class="small muted">Criterios: unidad ≥ ${PASS.lesson}% · evaluación de módulo ≥ ${PASS['module-test']}% · examen integral ≥ ${PASS['level-exam']}%.</p></section>
  ${l.modules.map((m, mi) => `<section class="card"><h2><span class="mod-n">${mi + 1}</span> ${esc(m.t.split(' | ')[1])} <small class="muted">${esc(m.t.split(' | ')[0])}</small></h2>
  <div class="unit-list">${UNITS.filter(u => u.level === l.id && u.module === mi + 1).map(unitRow).join('')}</div></section>`).join('')}`;
};

VIEWS.lessons = () => `<header class="page-h"><h1>Lecciones</h1><p class="muted">Las 700 unidades del programa. Busca por título en inglés o en español.</p></header>
  <div class="filters"><input id="q" class="inp" placeholder="Buscar: alphabet, verbo to be, pasado…" aria-label="Buscar lección">
  <select id="lv" class="inp" aria-label="Nivel"><option value="">Todos los niveles</option>${LEVELS.map(l => `<option>${l.id}</option>`).join('')}</select>
  <select id="stf" class="inp" aria-label="Estado"><option value="">Todos los estados</option>${Object.entries(STATUS_LABEL).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select>
  <label class="chk"><input type="checkbox" id="bm"> Solo marcadas</label></div>
  <div id="list" class="unit-list"></div>`;
AFTER.lessons = () => {
  const draw = () => {
    const q = norm(document.getElementById('q').value), lv = document.getElementById('lv').value, sf = document.getElementById('stf').value, bm = document.getElementById('bm').checked;
    const list = UNITS.filter(u => (!lv || u.level === lv) && (!sf || status(u) === sf) && (!bm || st().bookmarks[u.id]) && (!q || norm(u.en + ' ' + u.es + ' ' + u.id + ' ' + u.moduleEs).includes(q)));
    document.getElementById('list').innerHTML = list.slice(0, 300).map(unitRow).join('') + (list.length > 300 ? `<p class="muted">… y ${list.length - 300} más. Afina la búsqueda.</p>` : '') || '<p class="muted">Sin resultados.</p>';
  };
  ['q', 'lv', 'stf', 'bm'].forEach(id => document.getElementById(id).oninput = draw);
  draw();
};

// ---------------- Unidad ----------------
VIEWS.unit = id => {
  const u = BY_ID[id]; if (!u) return '<p>Unidad no encontrada.</p>';
  S.update(s => s.current = id);
  const lv = levelOf(u.level); const s = status(u); const c = CONTENT[id];
  const head = `<header class="page-h unit-h"><p class="eyebrow"><a href="#/level/${u.level}">${u.level} · ${esc(lv.nameEs)}</a> › Módulo ${u.module}: ${esc(u.moduleEs)} › ${u.id}</p>
    <h1>${esc(u.en)}</h1><p class="sub">${esc(u.es)}</p>
    <div class="unit-tools"><span class="pill s-${s}">${STATUS_LABEL[s]}${uState(id).best ? ` · mejor nota ${uState(id).best}%` : ''}</span>
    <button class="btn ghost small" id="bmk" aria-pressed="${!!st().bookmarks[id]}">${st().bookmarks[id] ? '🔖 Marcada' : '🔖 Marcar'}</button>
    ${c ? '<button class="btn ghost small" id="print">⬇︎ Descargar / imprimir</button>' : ''}</div></header>`;
  const prev = UNITS[IDX[id] - 1], next = UNITS[IDX[id] + 1];
  const navBtns = `<nav class="unit-nav">${prev ? `<a class="btn ghost" href="${unitLink(prev)}">← ${prev.id}</a>` : '<span></span>'}${next ? `<a class="btn ghost" href="${unitLink(next)}">${next.id} →</a>` : ''}</nav>`;

  if (u.kind !== 'lesson') return head + testUnitBody(u) + navBtns;
  if (!c) return head + `<section class="card soon"><h2>✎ Unidad en preparación</h2><p>Esta unidad forma parte del índice maestro, pero su contenido todavía no está escrito. Se desarrollará en orden, después de las anteriores, con explicación, vocabulario, pronunciación, práctica y examen completos.</p><p class="muted">No se muestra contenido de relleno para no hacerte estudiar algo incompleto.</p></section>` + navBtns;
  if (s === 'locked' && !st().settings.explore) {
    const p = UNITS[IDX[id] - 1];
    return head + `<section class="card"><h2>🔒 Unidad bloqueada</h2><p>Se desbloquea cuando apruebes <a href="${unitLink(p)}">${p.id} · ${esc(p.en)}</a> con ${PASS.lesson}% o más.</p><p class="small muted">Si quieres echar un vistazo sin avanzar, activa el <a href="#/settings">modo exploración</a> (no cuenta como aprobada).</p></section>` + navBtns;
  }
  if (!uState(id).startedAt) S.update(st => { st.units[id] = { ...(st.units[id] || {}), startedAt: new Date().toISOString(), status: st.units[id]?.status || 'progress' }; });

  const secs = c.sections.map((sec, k) => renderSection(sec, k)).join('');
  const toc = [['intro', 'Presentación'], ...c.sections.map((sec, k) => [`s${k}`, sec.title?.replace(/^\d+\.\s*/, '') || (sec.type === 'secrets' ? 'English Secrets' : 'Sección')]), ['practice', 'Práctica'], ['test', 'Examen final'], ['summary', 'Resumen'], ['notes', 'Mis notas']];
  return head + `<nav class="toc" aria-label="Secciones">${toc.map(([a, t]) => `<a href="#" data-jump="${a}">${esc(t)}</a>`).join('')}</nav>
  <section class="card" id="intro"><h2>Presentación</h2>
    <dl class="meta"><dt>Nivel</dt><dd>${u.level} · ${esc(lv.nameEs)}</dd><dt>Objetivo</dt><dd>${esc(c.objective)}</dd>
    <dt>Qué aprenderás</dt><dd><ul>${c.learn.map(x => `<li>${esc(x)}</li>`).join('')}</ul></dd>
    <dt>Para qué te servirá</dt><dd>${esc(c.realLife)}</dd><dt>Conocimientos previos</dt><dd>${c.prereq.map(esc).join(', ')}</dd></dl>
    <p class="small muted">Puedes hacer el examen final directamente si crees que ya dominas el tema: funciona como evaluación inicial.</p></section>
  ${secs}
  <section class="card" id="practice"><h2>Práctica</h2><p>${c.practice.length} actividades. Las respuestas se muestran solo después de que respondas. La práctica no cuenta para aprobar.</p><div class="session-box"><button class="btn primary" id="startPractice">Empezar práctica</button></div></section>
  <section class="card" id="test"><h2>Examen final</h2><p>${c.test.length} preguntas · se aprueba con <b>${PASS.lesson}%</b>. Intentos: ${uState(id).attempts?.length || 0}.</p><div class="session-box"><button class="btn primary" id="startTest">Empezar examen</button></div></section>
  <section class="card" id="summary"><h2>Resumen y repaso</h2>
    <h3>Reglas imprescindibles</h3><ul class="check">${c.summary.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
    <h3>Vocabulario clave</h3><p>${c.sections.filter(x => x.type === 'vocab').flatMap(x => x.items).map(v => `<button class="chip" data-say="${esc(v.en)}">${esc(v.en)}</button>`).join(' ')}</p>
    <h3>Errores que debes evitar</h3><ul class="cross">${c.summary.avoid.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
    <h3>Lo que debes recordar</h3><p class="remember">${esc(c.summary.remember)}</p>
    <h3>Indicador de dominio</h3>${masteryMeter(id)}
    <h3>Fuentes consultadas</h3><ul class="sources">${c.sources.map(x => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.name)}</a></li>`).join('')}</ul>
    <p class="small muted">Estado de verificación: ${esc(c.verification)}</p></section>
  <section class="card" id="notes"><h2>Mis notas</h2><textarea id="noteBox" class="inp" rows="4" placeholder="Escribe aquí tus notas de esta lección. Se guardan solas.">${esc(st().notes[id] || '')}</textarea></section>` + navBtns;
};

function masteryMeter(id) {
  const us = uState(id); const best = us.best || 0;
  const label = !us.attempts?.length ? 'Sin evaluar todavía' : best >= 90 ? 'Dominada' : best >= PASS.lesson ? 'Aprobada: repasa para consolidar' : best >= 50 ? 'Comprensión parcial' : 'Necesitas estudiarla de nuevo';
  return `<div class="mastery">${bar(best, 'Dominio')}<p><b>${label}</b>${us.attempts?.length ? ` · mejor nota ${best}% en ${us.attempts.length} intento(s)` : ''}</p></div>`;
}

function renderSection(sec, k) {
  const id = `s${k}`;
  switch (sec.type) {
    case 'text': case 'grammar':
      return `<section class="card prose ${sec.type}" id="${id}"><h2>${esc(sec.title)}</h2>${sec.html}</section>`;
    case 'vocab':
      return `<section class="card" id="${id}"><h2>${esc(sec.title)}</h2><div class="vgrid">${sec.items.map(vocabCard).join('')}</div></section>`;
    case 'pron':
      return `<section class="card prose pron" id="${id}"><h2>${esc(sec.title)}</h2>${sec.html}
        <div class="pron-list">${(sec.items || []).map(p => `<div class="pron-item"><b>${esc(p.en)}</b> <span class="ipa">/${esc(p.ipa)}/</span>${audioBtns(p.en)}</div>`).join('')}</div>
        <details class="speak-box"><summary>🎙️ Practicar en voz alta y escucharme</summary>${speakTools()}</details></section>`;
    case 'secrets':
      return `<section class="card secrets" id="${id}"><h2>ENGLISH SECRETS ✨</h2>${sec.items.map(s => `<div class="secret"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div>`).join('')}</section>`;
    case 'dialogue':
      return `<section class="card" id="${id}"><h2>${esc(sec.title)}</h2><div class="dialogue">${sec.lines.map(l => `<div class="line ${l.who === 'You' ? 'me' : ''}"><span class="who">${esc(l.who)}</span><p><button class="mini" data-say="${esc(l.en)}" aria-label="Escuchar">🔊</button> ${esc(l.en)}<br><small class="muted">${esc(l.es)}</small></p></div>`).join('')}</div>
        <button class="btn soft small" data-say="${esc(sec.lines.map(l => l.en).join(' '))}">🔊 Escuchar el diálogo completo</button></section>`;
    default: return '';
  }
}

AFTER.unit = id => {
  const u = BY_ID[id]; const c = CONTENT[id]; const m = main();
  wireCommon(m);
  m.querySelectorAll('.speak-box').forEach(b => wireSpeak(b, ''));
  m.querySelectorAll('[data-jump]').forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById(a.dataset.jump)?.scrollIntoView({ behavior: 'smooth' }); });
  const bmk = document.getElementById('bmk');
  if (bmk) bmk.onclick = () => { S.update(s => { if (s.bookmarks[id]) delete s.bookmarks[id]; else s.bookmarks[id] = true; }); route(); };
  document.getElementById('print')?.addEventListener('click', () => { document.querySelectorAll('details').forEach(d => d.open = true); window.print(); });
  const nb = document.getElementById('noteBox');
  if (nb) nb.oninput = () => S.update(s => s.notes[id] = nb.value);
  if (u.kind !== 'lesson') return wireTestUnit(u);
  if (!c) return;
  const tag = list => list.map(e => ({ ...e, _unit: id }));
  document.getElementById('startPractice')?.addEventListener('click', e => {
    new Session(e.target.parentElement, tag(c.practice), { mode: 'practice', unit: id, onFinish: r => {
      S.update(s => { s.units[id] = { ...(s.units[id] || {}), practice: Math.max(r.score, s.units[id]?.practice || 0) }; });
      S.log('practice', id, { score: r.score });
      r.root.innerHTML = `<button class="btn soft" onclick="location.reload()">Repetir práctica</button> <a class="btn primary" href="#" data-jump2="test">Ir al examen final</a>`;
      r.root.querySelector('[data-jump2]').onclick = ev => { ev.preventDefault(); document.getElementById('test').scrollIntoView({ behavior: 'smooth' }); };
    } });
  });
  document.getElementById('startTest')?.addEventListener('click', e => {
    new Session(e.target.parentElement, tag(shuffle(c.test)), { mode: 'test', unit: id, onFinish: r => finishTest(u, r) });
  });
};

function finishTest(u, r) {
  const id = u.id; const need = PASS[u.kind];
  const ok = r.score >= need; const was = passed(id);
  S.update(s => {
    const cur = s.units[id] || {};
    s.units[id] = { ...cur, best: Math.max(cur.best || 0, r.score), attempts: [...(cur.attempts || []), { d: new Date().toISOString(), score: r.score }],
      status: ok || cur.status === 'passed' ? 'passed' : 'progress', passedAt: cur.passedAt || (ok ? new Date().toISOString() : undefined) };
  });
  S.log('test', id, { score: r.score });
  if (ok && !was) {
    S.addXP(50 + (r.score === 100 ? 20 : 0));
    // El vocabulario de la unidad pasa al sistema de repaso espaciado.
    const c = CONTENT[id];
    if (c) c.sections.filter(x => x.type === 'vocab').flatMap(x => x.items).forEach(v => addCard({ id: 'w:' + v.en, kind: 'word', front: v.en, back: v.es, ipa: v.ipa, say: v.en, unit: id }));
    celebrate(`🎉 ¡Unidad ${id} aprobada con ${r.score}%!`);
  }
  const next = UNITS[IDX[id] + 1];
  r.root.innerHTML = ok
    ? `<p class="fb ok"><b>Aprobada.</b> Necesitabas ${need}% y obtuviste ${r.score}%. El vocabulario se ha añadido a tus repasos.</p>${next ? `<a class="btn primary" href="${unitLink(next)}">Siguiente unidad →</a>` : ''}`
    : `<p class="fb ko"><b>Aún no.</b> Necesitas ${need}% y obtuviste ${r.score}%. Revisa la lista de arriba y la explicación, haz la práctica otra vez y vuelve a intentarlo. Tus errores ya están en tus repasos.</p><button class="btn soft" id="retry">Volver a la lección</button>`;
  r.root.querySelector('#retry')?.addEventListener('click', () => route());
  checkBadges();
}

function testPool(u) {
  const src = u.kind === 'module-test' ? moduleLessons(u) : levelUnits(u.level).filter(x => x.kind === 'lesson');
  return src.filter(x => CONTENT[x.id]).flatMap(x => CONTENT[x.id].test.filter(e => !e.local).map(e => ({ ...e, _unit: x.id })));
}
function testUnitBody(u) {
  const need = PASS[u.kind]; const s = status(u);
  const isLevel = u.kind === 'level-exam';
  const desc = isLevel
    ? `Examen integral del nivel ${u.level}: gramática, vocabulario, reading y listening (calificados automáticamente, ${need}% para aprobar) + writing y speaking (autoevaluados con rúbrica, porque la app no puede calificarlos de forma objetiva).`
    : `Evaluación acumulativa del módulo ${u.module}: preguntas de las 9 unidades. Se aprueba con ${need}%.`;
  let body = `<section class="card"><h2>${isLevel ? '🏆' : '★'} ${esc(u.es)}</h2><p>${desc}</p>`;
  if (s === 'soon') body += `<p class="muted">Disponible cuando estén escritas las unidades de ${isLevel ? 'este nivel' : 'este módulo'}.</p>`;
  else if (s === 'locked') body += `<p>🔒 Aprueba primero ${isLevel ? 'todas las unidades y evaluaciones de módulo del nivel' : 'las 9 unidades del módulo'}.</p>`;
  else body += `<div class="session-box"><button class="btn primary" id="startModTest">Empezar evaluación</button></div>`;
  if (isLevel && s !== 'soon') body += `<details class="mt"><summary>Rúbrica de writing y speaking</summary><ul><li>¿Cumplí la tarea completa?</li><li>¿Usé las estructuras del nivel sin errores que impidan entender?</li><li>¿Pronuncié con claridad los sonidos trabajados (grábate y compara con el modelo)?</li><li>¿Usé vocabulario variado del nivel?</li></ul><p class="small muted">Para una evaluación oficial de tu nivel, considera un examen externo (por ejemplo, de Cambridge English, IELTS o TOEFL).</p></details>`;
  return body + '</section>';
}
function wireTestUnit(u) {
  document.getElementById('startModTest')?.addEventListener('click', e => {
    const pool = shuffle(testPool(u)).slice(0, u.kind === 'level-exam' ? 40 : 20);
    new Session(e.target.parentElement, pool, { mode: 'test', unit: u.id, onFinish: r => finishTest(u, r) });
  });
}

// ---------------- Gramática ----------------
VIEWS.grammar = () => {
  const built = UNITS.filter(u => CONTENT[u.id]).flatMap(u => CONTENT[u.id].sections.map((s, k) => ({ u, s, k })).filter(x => ['grammar', 'text'].includes(x.s.type)));
  return `<header class="page-h"><h1>Gramática</h1><p class="muted">Explicaciones ya escritas y el mapa gramatical completo del programa.</p></header>
  <section class="card"><h2>Explicaciones disponibles</h2><div class="unit-list">${built.map(x => `<a class="unit-row" href="#/unit/${x.u.id}"><span class="u-id">${x.u.id}</span><span class="u-t"><b>${esc(x.s.title)}</b><small>${esc(x.u.es)}</small></span></a>`).join('')}</div></section>
  ${LEVELS.map(l => `<section class="card"><h2>${l.id} · ${esc(l.nameEs)}</h2><div class="gram-map">${l.modules.map((m, mi) => `<div><h4>${esc(m.t.split(' | ')[1])}</h4><ul>${m.u.map((t, ui) => { const id = `${l.id}-${String(mi * 10 + ui + 1).padStart(3, '0')}`; return `<li><a href="#/unit/${id}">${esc(t.split(' | ')[0])}</a></li>`; }).join('')}</ul></div>`).join('')}</div></section>`).join('')}`;
};

// ---------------- Vocabulario ----------------
VIEWS.vocab = () => `<header class="page-h"><h1>Vocabulario</h1><p class="muted">Todas las palabras de las unidades escritas, con pronunciación. ★ = favoritas.</p></header>
  <div class="filters"><input id="vq" class="inp" placeholder="Buscar palabra en inglés o español" aria-label="Buscar palabra"><label class="chk"><input type="checkbox" id="vf"> Solo favoritas</label></div><div id="vlist" class="vgrid"></div>`;
AFTER.vocab = () => {
  const all = allVocab();
  const draw = () => {
    const q = norm(document.getElementById('vq').value), f = document.getElementById('vf').checked;
    const list = all.filter(v => (!f || st().favorites[v.en]) && (!q || norm(v.en + ' ' + v.es).includes(q)));
    const el = document.getElementById('vlist'); el.innerHTML = list.map(vocabCard).join('') || '<p class="muted">Sin resultados.</p>'; wireCommon(el);
  };
  document.getElementById('vq').oninput = draw; document.getElementById('vf').onchange = draw; draw();
};

// ---------------- Pronunciación ----------------
VIEWS.pron = () => {
  const grp = (g, t) => `<h3>${t}</h3><div class="ipa-grid">${PHONEMES.filter(p => p.group === g).map(p => `<button class="ipa-key es-${p.es}" data-ph="${esc(p.ipa)}"><span class="sym">/${esc(p.ipa)}/</span><small>${esc(p.key)}</small></button>`).join('')}</div>`;
  return `<header class="page-h"><h1>Pronunciación</h1><p class="muted">Biblioteca fonética del inglés americano general. Toca un símbolo para verlo y escucharlo.</p></header>
  <section class="card notice small">🔊 El audio usa la voz sintética de tu navegador (${ttsSupported() ? 'disponible' : 'no disponible en este navegador'}). La calidad varía según el dispositivo. Los sonidos aislados no se pueden sintetizar bien, por eso se escuchan siempre dentro de palabras.</section>
  <section class="card"><p class="legend"><span class="es-no">●</span> no existe en español <span class="es-similar">●</span> parecido <span class="es-yes">●</span> existe</p>
  ${grp('vowel', 'Vocales')}${grp('diphthong', 'Diptongos')}${grp('consonant', 'Consonantes')}<div id="phDetail" class="ph-detail" aria-live="polite"></div>
  <p class="small muted">Inventario según la clave americana del <a href="https://www.oxfordlearnersdictionaries.com/about/pronunciation_american_english" target="_blank" rel="noopener">Oxford Learner's Dictionaries</a>. Otros diccionarios usan notaciones algo distintas (por ejemplo /iː/ en lugar de /i/).</p></section>
  <section class="card"><h2>Juego: pares mínimos</h2><p>Escucharás una de dos palabras que solo se diferencian en un sonido. Elige cuál oíste.</p><div id="mp"></div></section>
  <section class="card"><h2>Grábate y compárate</h2><p>Escribe cualquier palabra o frase, escucha el modelo y grábate.</p><input id="freeTxt" class="inp" value="Three free thinkers" aria-label="Texto para practicar">${audioBtns('Three free thinkers').replace(/data-say="[^"]*"/g, 'data-free')}<div id="freeSpeak">${speakTools()}</div></section>`;
};
AFTER.pron = () => {
  const d = document.getElementById('phDetail');
  document.querySelectorAll('[data-ph]').forEach(b => b.onclick = () => {
    const p = PHONEMES.find(x => x.ipa === b.dataset.ph); const pair = PHONEMES.find(x => x.ipa === p.pair);
    d.innerHTML = `<div class="card inner fade-in"><h3><span class="ipa big">/${esc(p.ipa)}/</span> como en <i>${esc(p.key)}</i></h3>
      <p>${esc(p.tip)}</p><div class="chips">${p.words.map(w => `<button class="chip" data-say="${esc(w)}">🔊 ${esc(w)}</button>`).join('')}</div>
      ${pair ? `<p class="mt">Compáralo con <b>/${esc(pair.ipa)}/</b>: ${pair.words.map(w => `<button class="chip" data-say="${esc(w)}">🔊 ${esc(w)}</button>`).join('')}</p>` : ''}</div>`;
    wireCommon(d); d.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
  let streak = 0;
  const mp = document.getElementById('mp');
  const round = () => {
    const p = MINIMAL_PAIRS[Math.floor(Math.random() * MINIMAL_PAIRS.length)];
    const target = Math.random() < .5 ? p.a : p.b;
    mp.innerHTML = `<p>Racha: <b>${streak}</b></p><div class="audio-row"><button class="btn audio" id="mpPlay">🔊 Escuchar</button><button class="btn audio soft" id="mpSlow">🐢 Lento</button></div><div class="opts two">${[p.a, p.b].map(w => `<button class="opt" data-mp="${w}">${w}</button>`).join('')}</div><div class="ex-feedback"></div>`;
    document.getElementById('mpPlay').onclick = () => speak(target);
    document.getElementById('mpSlow').onclick = () => speak(target, { slow: true });
    setTimeout(() => speak(target), 250);
    mp.querySelectorAll('[data-mp]').forEach(b => b.onclick = () => {
      const ok = b.dataset.mp === target;
      streak = ok ? streak + 1 : 0;
      S.update(s => { s.bestPairs = Math.max(s.bestPairs || 0, streak); const dd = S.day(); dd.answers++; if (ok) dd.correct++; });
      if (ok) S.addXP(1);
      mp.querySelector('.ex-feedback').innerHTML = `<div class="fb ${ok ? 'ok' : 'ko'}">${ok ? '¡Bien!' : `Era <b>${target}</b>.`} ${esc(p.a)} /${esc(p.sounds[0])}/ = ${esc(p.es.split(' / ')[0])} · ${esc(p.b)} /${esc(p.sounds[1])}/ = ${esc(p.es.split(' / ')[1])}
        <div class="chips">${[p.a, p.b].map(w => `<button class="chip" data-say="${w}">🔊 ${w}</button>`).join('')}</div><button class="btn primary small" id="mpNext">Otra →</button></div>`;
      wireCommon(mp); document.getElementById('mpNext').onclick = round; checkBadges();
    });
  };
  round();
  const ft = document.getElementById('freeTxt');
  document.querySelectorAll('[data-free]').forEach((b, k) => b.onclick = () => speak(ft.value, { slow: k === 1 }));
  wireSpeak(document.getElementById('freeSpeak'), ft.value);
  ft.oninput = () => wireSpeak(document.getElementById('freeSpeak'), ft.value);
};

// ---------------- Destrezas (Listening, Speaking, Reading, Writing, Traducción) ----------------
const SKILLS = {
  listening: { t: 'Listening', d: 'Comprensión auditiva: escucha palabras, letras y frases y demuestra que las entiendes.', types: ['listen', 'listen-type'] },
  speaking: { t: 'Speaking', d: 'Expresión oral: escucha modelos, repítelos y grábate. No se califica: la app no puede medir objetivamente tu pronunciación.', types: ['speak'] },
  reading: { t: 'Reading', d: 'Comprensión lectora: diálogos y textos de las unidades, y preguntas de comprensión.', types: ['mc'] },
  writing: { t: 'Writing', d: 'Expresión escrita: corrige errores, completa y construye oraciones; escribe textos libres y compáralos con un modelo.', types: ['fix', 'fill', 'order', 'write'] },
  translation: { t: 'Traducción', d: 'Traduce en ambas direcciones. Cada ejercicio acepta varias respuestas correctas y explica por qué.', types: ['translate'] }
};
function skillView(key) {
  const sk = SKILLS[key]; const units = availableContent();
  const items = units.flatMap(u => [...CONTENT[u.id].practice, ...(passed(u.id) ? CONTENT[u.id].test : [])].filter(e => !e.local && sk.types.includes(e.type)).map(e => ({ ...e, _unit: u.id })));
  const extra = key === 'speaking' ? units.flatMap(u => CONTENT[u.id].sections.filter(s => s.type === 'vocab').flatMap(s => s.items.filter(i => !i.letter).map(i => ({ type: 'speak', say: i.ex || i.en, es: i.exEs || i.es, _unit: u.id })))) : [];
  const reading = key === 'reading' ? units.flatMap(u => CONTENT[u.id].sections.filter(s => s.type === 'dialogue').map(s => ({ u, s }))) : [];
  return `<header class="page-h"><h1>${sk.t}</h1><p class="muted">${sk.d}</p></header>
  ${reading.length ? `<section class="card"><h2>Textos para leer</h2>${reading.map(({ u, s }) => `<details class="read"><summary>${u.id} · ${esc(s.title)}</summary><div class="dialogue">${s.lines.map(l => `<div class="line ${l.who === 'You' ? 'me' : ''}"><span class="who">${esc(l.who)}</span><p><button class="mini" data-say="${esc(l.en)}">🔊</button> ${esc(l.en)}<br><details class="tr"><summary class="small">ver traducción</summary><small class="muted">${esc(l.es)}</small></details></p></div>`).join('')}</div></details>`).join('')}</section>` : ''}
  <section class="card"><h2>Sesión de práctica</h2><p>${items.length + extra.length} actividades disponibles de las unidades que tienes abiertas.</p>
  <div class="session-box">${items.length + extra.length ? '<button class="btn primary" id="skillGo">Empezar (10 al azar)</button>' : '<p class="muted">Abre tu primera unidad para desbloquear actividades.</p>'}</div></section>
  ${key === 'writing' ? `<section class="card"><h2>Diario en inglés</h2><p>Escribe libremente. Consejo: usa solo lo que ya estudiaste y relee en voz alta. Se guarda en tus notas.</p><textarea id="journal" class="inp" rows="6" placeholder="Hello! My name is…">${esc(st().notes._journal || '')}</textarea></section>` : ''}`;
}
Object.keys(SKILLS).forEach(k => {
  VIEWS[k] = () => skillView(k);
  AFTER[k] = () => {
    wireCommon();
    const units = availableContent(); const sk = SKILLS[k];
    const items = units.flatMap(u => [...CONTENT[u.id].practice, ...(passed(u.id) ? CONTENT[u.id].test : [])].filter(e => !e.local && sk.types.includes(e.type)).map(e => ({ ...e, _unit: u.id })));
    const extra = k === 'speaking' ? units.flatMap(u => CONTENT[u.id].sections.filter(s => s.type === 'vocab').flatMap(s => s.items.filter(i => !i.letter).map(i => ({ type: 'speak', say: i.ex || i.en, es: i.exEs || i.es, _unit: u.id })))) : [];
    document.getElementById('skillGo')?.addEventListener('click', e => new Session(e.target.parentElement, shuffle([...items, ...extra]).slice(0, 10), { mode: 'practice', onFinish: r => { S.log('skill', k, { score: r.score }); r.root.innerHTML = '<button class="btn soft" id="again">Otra sesión</button>'; r.root.querySelector('#again').onclick = route; } }));
    const j = document.getElementById('journal'); if (j) j.oninput = () => S.update(s => s.notes._journal = j.value);
  };
});

// ---------------- Diccionario personal ----------------
VIEWS.dict = () => `<header class="page-h"><h1>Diccionario personal</h1><p class="muted">Tus palabras, con tus notas. Funciona sin internet. Puedes enviarlas a tus repasos.</p></header>
  <section class="card"><form id="dForm" class="dict-form">
    <input class="inp" name="en" placeholder="English" required aria-label="Palabra en inglés" autocapitalize="off">
    <input class="inp" name="es" placeholder="Español (significado en este contexto)" required aria-label="Traducción">
    <input class="inp" name="ipa" placeholder="IPA (opcional, cópiala de un diccionario)" aria-label="IPA">
    <input class="inp" name="notes" placeholder="Ejemplo o nota" aria-label="Nota">
    <button class="btn primary">Guardar palabra</button></form>
    <p class="small muted">Consejo: consulta la pronunciación en <a href="https://dictionary.cambridge.org/" target="_blank" rel="noopener">Cambridge</a> u <a href="https://www.oxfordlearnersdictionaries.com/" target="_blank" rel="noopener">Oxford Learner's</a> y guarda también el contexto donde la encontraste.</p></section>
  <div class="filters"><input id="dq" class="inp" placeholder="Buscar en mi diccionario" aria-label="Buscar"><label class="chk"><input type="checkbox" id="df"> Solo favoritas</label></div>
  <div id="dList" class="dict-list"></div>`;
AFTER.dict = () => {
  const draw = () => {
    const q = norm(document.getElementById('dq').value), f = document.getElementById('df').checked;
    const list = st().dict.filter(w => (!f || w.fav) && (!q || norm(w.en + ' ' + w.es + ' ' + w.notes).includes(q))).slice().reverse();
    const el = document.getElementById('dList');
    el.innerHTML = list.map(w => `<div class="card dict-item"><div><b class="ven">${esc(w.en)}</b> ${w.ipa ? `<span class="ipa">/${esc(w.ipa.replace(/^\/|\/$/g, ''))}/</span>` : ''}<br>${esc(w.es)}${w.notes ? `<br><small class="muted">${esc(w.notes)}</small>` : ''}<br><small class="muted">Añadida el ${esc(w.date)}</small></div>
      <div class="dict-act"><button class="mini" data-say="${esc(w.en)}" aria-label="Escuchar">🔊</button><button class="star ${w.fav ? 'on' : ''}" data-dfav="${w.id}" aria-label="Favorita">★</button><button class="mini" data-dcard="${w.id}" title="Añadir a repasos">🃏</button><button class="mini" data-ddel="${w.id}" aria-label="Eliminar">🗑</button></div></div>`).join('') || '<p class="muted">Todavía no has guardado palabras.</p>';
    wireCommon(el);
    el.querySelectorAll('[data-dfav]').forEach(b => b.onclick = () => { S.update(s => { const w = s.dict.find(x => x.id === b.dataset.dfav); w.fav = !w.fav; }); draw(); });
    el.querySelectorAll('[data-ddel]').forEach(b => b.onclick = () => { if (confirm('¿Eliminar esta palabra de tu diccionario?')) { S.update(s => s.dict = s.dict.filter(x => x.id !== b.dataset.ddel)); draw(); } });
    el.querySelectorAll('[data-dcard]').forEach(b => b.onclick = () => { const w = st().dict.find(x => x.id === b.dataset.dcard); addCard({ id: 'd:' + w.id, kind: 'word', front: w.en, back: w.es, ipa: w.ipa, say: w.en }); toast('Añadida a tus repasos.'); });
  };
  document.getElementById('dForm').onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target);
    S.update(s => s.dict.push({ id: Date.now().toString(36), en: f.get('en').trim(), es: f.get('es').trim(), ipa: f.get('ipa').trim(), notes: f.get('notes').trim(), date: S.today(), fav: false }));
    e.target.reset(); draw(); checkBadges();
  };
  document.getElementById('dq').oninput = draw; document.getElementById('df').onchange = draw; draw();
};

// ---------------- Ejercicios y juegos ----------------
VIEWS.exercises = () => `<header class="page-h"><h1>Ejercicios y juegos</h1><p class="muted">Todo sale de las unidades que tienes abiertas: los juegos refuerzan, no sustituyen, las lecciones.</p></header>
  <section class="grid three">
    <button class="card game" data-game="mix"><span class="g-ico">🎯</span><h3>Práctica mixta</h3><p>12 ejercicios variados.</p></button>
    <button class="card game" data-game="roulette"><span class="g-ico">🎡</span><h3>Ruleta de preguntas</h3><p>Gira y responde.</p></button>
    <button class="card game" data-game="vocab"><span class="g-ico">⏱️</span><h3>Desafío de vocabulario</h3><p>60 segundos, ¿cuántas aciertas?</p></button>
    <button class="card game" data-game="surprise"><span class="g-ico">🎁</span><h3>Examen sorpresa</h3><p>5 preguntas de unidades aprobadas.</p></button>
    <button class="card game" data-game="flash"><span class="g-ico">🃏</span><h3>Tarjetas de memoria</h3><p>Ir a tus repasos.</p></button>
    <button class="card game" data-game="pairs"><span class="g-ico">👂</span><h3>Reto de pronunciación</h3><p>Pares mínimos.</p></button>
  </section><section class="card" id="gameBox" hidden></section>`;
AFTER.exercises = () => {
  const box = document.getElementById('gameBox');
  const pool = (onlyPassed = false) => availableContent().filter(u => !onlyPassed || passed(u.id)).flatMap(u => [...CONTENT[u.id].practice, ...CONTENT[u.id].test].filter(e => !e.local && e.type !== 'speak' && e.type !== 'write').map(e => ({ ...e, _unit: u.id })));
  document.querySelectorAll('[data-game]').forEach(b => b.onclick = () => {
    const g = b.dataset.game; box.hidden = false; box.scrollIntoView({ behavior: 'smooth' });
    if (g === 'flash') return go('#/review');
    if (g === 'pairs') return go('#/pron');
    if (g === 'mix') return startIn(box, shuffle(pool()).slice(0, 12), 'Práctica mixta');
    if (g === 'surprise') { const p = pool(true); if (!p.length) { box.innerHTML = '<p>Aprueba al menos una unidad para desbloquear los exámenes sorpresa.</p>'; return; } return startIn(box, shuffle(p).slice(0, 5), 'Examen sorpresa'); }
    if (g === 'roulette') return roulette(box, pool());
    if (g === 'vocab') return vocabChallenge(box);
  });
};
function startIn(box, items, title) {
  if (!items.length) { box.innerHTML = '<p>Abre tu primera unidad para desbloquear actividades.</p>'; return; }
  box.innerHTML = `<h2>${esc(title)}</h2><div class="session-box"></div>`;
  new Session(box.querySelector('.session-box'), items, { mode: 'practice', onFinish: r => { S.log('game', title, { score: r.score }); r.root.innerHTML = '<button class="btn soft" id="again">Otra vez</button>'; r.root.querySelector('#again').onclick = () => startIn(box, shuffle(items), title); } });
}
function roulette(box, pool) {
  if (!pool.length) { box.innerHTML = '<p>Abre tu primera unidad para desbloquear la ruleta.</p>'; return; }
  const cats = [...new Set(pool.map(p => p.type))];
  box.innerHTML = `<h2>🎡 Ruleta de preguntas</h2><div class="wheel-wrap"><div class="wheel" id="wheel">${cats.map((c, i) => `<span style="--i:${i};--n:${cats.length}">${esc(typeLabel(c))}</span>`).join('')}</div><div class="wheel-pin">▼</div></div><button class="btn primary" id="spin">Girar</button><div class="session-box mt"></div>`;
  let rot = 0;
  document.getElementById('spin').onclick = () => {
    const k = Math.floor(Math.random() * cats.length);
    rot += 1440 + (360 - (k * 360 / cats.length)) - (rot % 360);
    const w = document.getElementById('wheel'); w.style.transform = `rotate(${rot}deg)`;
    setTimeout(() => { const q = shuffle(pool.filter(p => p.type === cats[k]))[0]; new Session(box.querySelector('.session-box'), [q], { mode: 'practice', onFinish: r => r.root.innerHTML = '<p>¡Gira otra vez!</p>' }); }, 2100);
  };
}
function vocabChallenge(box) {
  const words = allVocab().filter(v => availableContent().some(u => u.id === v.unit));
  if (words.length < 4) { box.innerHTML = '<p>Necesitas al menos una unidad con vocabulario abierta.</p>'; return; }
  let score = 0, left = 60; let timer;
  const q = () => {
    const w = words[Math.floor(Math.random() * words.length)];
    const opts = shuffle([w, ...shuffle(words.filter(x => x.es !== w.es)).slice(0, 3)]);
    box.querySelector('.vc').innerHTML = `<p class="big-en">${esc(w.en)} <button class="mini" data-say="${esc(w.en)}">🔊</button></p><div class="opts">${opts.map(o => `<button class="opt" data-v="${esc(o.es)}">${esc(o.es)}</button>`).join('')}</div>`;
    wireCommon(box);
    box.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { const ok = b.dataset.v === w.es; if (ok) { score++; S.addXP(1); } b.classList.add(ok ? 'right' : 'wrong'); setTimeout(q, ok ? 250 : 700); });
  };
  box.innerHTML = `<h2>⏱️ Desafío de vocabulario</h2><p>Tiempo: <b id="vcT">60</b> s · Aciertos: <b id="vcS">0</b></p><div class="vc"></div>`;
  q();
  timer = setInterval(() => {
    left--; const t = document.getElementById('vcT'); if (!t) return clearInterval(timer);
    t.textContent = left; document.getElementById('vcS').textContent = score;
    if (left <= 0) { clearInterval(timer); box.querySelector('.vc').innerHTML = `<p class="big-en">${score} aciertos 🎉</p><button class="btn soft" id="vcA">Jugar otra vez</button>`; box.querySelector('#vcA').onclick = () => vocabChallenge(box); S.log('game', 'vocab', { score }); }
  }, 1000);
}

// ---------------- Exámenes ----------------
VIEWS.exams = () => {
  const tried = UNITS.filter(u => uState(u.id).attempts?.length);
  return `<header class="page-h"><h1>Exámenes</h1><p class="muted">Criterios transparentes: unidad ≥ ${PASS.lesson}% · evaluación de módulo ≥ ${PASS['module-test']}% · examen integral de nivel ≥ ${PASS['level-exam']}%. Aprobar un examen demuestra el contenido evaluado; la competencia comunicativa real se demuestra usando el idioma.</p></header>
  <section class="card"><h2>Mis resultados</h2>${tried.length ? `<table class="t"><tr><th>Unidad</th><th>Mejor</th><th>Intentos</th><th>Estado</th></tr>${tried.map(u => `<tr><td><a href="${unitLink(u)}">${u.id} · ${esc(u.en)}</a></td><td>${uState(u.id).best}%</td><td>${uState(u.id).attempts.length}</td><td>${STATUS_LABEL[status(u)]}</td></tr>`).join('')}</table>` : '<p class="muted">Aún no has hecho ningún examen.</p>'}</section>
  <section class="card"><h2>Evaluaciones de módulo y de nivel</h2><div class="unit-list">${UNITS.filter(u => u.kind !== 'lesson' && u.level === currentLevel().id).map(unitRow).join('')}</div></section>`;
};

// ---------------- Repasos (repetición espaciada) ----------------
VIEWS.review = () => {
  const cs = cardStats();
  const errs = st().errors.slice(-300);
  const conf = {};
  errs.forEach(e => { const k = `${e.expected}`; conf[k] = conf[k] || { n: 0, e }; conf[k].n++; });
  const topConf = Object.values(conf).filter(x => x.n >= 2).sort((a, b) => b.n - a.n).slice(0, 8);
  return `<header class="page-h"><h1>Repasos</h1><p class="muted">Repetición espaciada: lo que recuerdas bien vuelve cada vez más tarde; lo que olvidas vuelve pronto.</p></header>
  <section class="grid stats4"><div class="card stat"><span class="stat-n">${cs.due}</span><span>para hoy</span></div><div class="card stat"><span class="stat-n">${cs.learning}</span><span>aprendiendo</span></div><div class="card stat"><span class="stat-n">${cs.mastered}</span><span>dominadas (≥21 días)</span></div><div class="card stat"><span class="stat-n">${cs.total}</span><span>tarjetas</span></div></section>
  <section class="card"><h2>Repaso de hoy</h2><div id="srsBox"></div></section>
  <section class="card"><h2>Lo que más te cuesta</h2>${cs.hard.length ? `<ul>${cs.hard.slice(0, 10).map(c => `<li><b>${esc(c.front)}</b> → ${esc(c.back)} <span class="muted">(${c.lapses} olvidos)</span></li>`).join('')}</ul>` : '<p class="muted">Nada todavía. ¡Bien!</p>'}
  ${topConf.length ? `<h3>Errores que repites</h3><ul>${topConf.map(x => `<li>${x.n}× <b>${esc(x.e.expected)}</b>${x.e.explain ? ` — <span class="muted">${esc(x.e.explain)}</span>` : ''}</li>`).join('')}</ul>` : ''}</section>`;
};
AFTER.review = () => {
  const box = document.getElementById('srsBox');
  let queue = dueCards(40);
  const next = () => {
    if (!queue.length) { box.innerHTML = `<p class="center big-en">✨ Al día ✨</p><p class="center muted">No tienes más tarjetas para hoy. Las tarjetas aparecen al aprobar unidades, al fallar preguntas y al añadirlas tú.</p>`; return; }
    const c = queue[0];
    box.innerHTML = `<div class="flash fade-in"><p class="small muted">${c.kind === 'error' ? 'Pregunta que fallaste' : '¿Qué significa?'}${c.unit ? ' · ' + c.unit : ''}</p>
      <p class="big-en">${esc(c.front)}</p>${c.say ? `<button class="mini" data-say="${esc(c.say)}">🔊</button>` : ''}
      <button class="btn primary" id="show">Mostrar respuesta</button><div id="back" hidden><p class="answer">${esc(c.back)}${c.ipa ? ` <span class="ipa">/${esc(c.ipa)}/</span>` : ''}</p>${c.note ? `<p class="muted small">${esc(c.note)}</p>` : ''}
      <div class="grade"><button class="btn g0" data-g="0">No lo recordé</button><button class="btn g3" data-g="3">Difícil</button><button class="btn g4" data-g="4">Bien</button><button class="btn g5" data-g="5">Fácil</button></div></div></div>`;
    wireCommon(box);
    if (c.say && c.kind === 'word') speak(c.say);
    document.getElementById('show').onclick = e => { e.target.hidden = true; document.getElementById('back').hidden = false; };
    box.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
      const g = +b.dataset.g; review(c.id, g); S.log('review', c.id, { g }); S.addXP(1);
      queue.shift(); if (g < 3) queue.push(st().cards[c.id]);
      checkBadges(); next();
    });
  };
  next();
};

// ---------------- Estadísticas ----------------
VIEWS.stats = () => {
  const s = st(); const days = [];
  for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = S.today(d); days.push({ k, min: Math.round((s.days[k]?.sec || 0) / 60) }); }
  const max = Math.max(10, ...days.map(d => d.min));
  const tot = Object.values(s.days).reduce((a, d) => ({ sec: a.sec + d.sec, ans: a.ans + d.answers, ok: a.ok + d.correct }), { sec: 0, ans: 0, ok: 0 });
  const tried = Object.entries(s.units).filter(([, u]) => u.attempts?.length);
  const dom = tried.filter(([, u]) => u.best >= 90), part = tried.filter(([, u]) => u.best >= 50 && u.best < 90), redo = tried.filter(([, u]) => u.best < 50);
  const errByType = {}; s.errors.forEach(e => errByType[e.type] = (errByType[e.type] || 0) + 1);
  return `<header class="page-h"><h1>Estadísticas</h1></header>
  <section class="grid stats4"><div class="card stat"><span class="stat-n">${Math.round(tot.sec / 3600 * 10) / 10} h</span><span>tiempo total</span></div><div class="card stat"><span class="stat-n">${pct(tot.ok, tot.ans)}%</span><span>aciertos (${tot.ans} respuestas)</span></div><div class="card stat"><span class="stat-n">${s.xp}</span><span>XP</span></div><div class="card stat"><span class="stat-n">${S.streak()}</span><span>días de racha</span></div></section>
  <section class="card"><h2>Minutos por día (últimas 2 semanas)</h2><div class="chart">${days.map(d => `<div class="col" title="${d.k}: ${d.min} min"><span style="height:${(d.min / max) * 100}%"></span><small>${d.k.slice(8)}</small></div>`).join('')}</div><p class="small muted">El tiempo se cuenta mientras la app está abierta y la usas (se pausa tras 2 minutos sin actividad).</p></section>
  <section class="grid three"><div class="card"><h3>✅ Domino</h3>${dom.map(([id]) => `<a href="#/unit/${id}">${id}</a>`).join(', ') || '<span class="muted">—</span>'}</div>
  <div class="card"><h3>◐ Entiendo parcialmente</h3>${part.map(([id, u]) => `<a href="#/unit/${id}">${id}</a> (${u.best}%)`).join(', ') || '<span class="muted">—</span>'}</div>
  <div class="card"><h3>↻ Debo estudiar de nuevo</h3>${redo.map(([id, u]) => `<a href="#/unit/${id}">${id}</a> (${u.best}%)`).join(', ') || '<span class="muted">—</span>'}</div></section>
  <section class="card"><h2>Panel de errores</h2>${Object.keys(errByType).length ? `<ul>${Object.entries(errByType).sort((a, b) => b[1] - a[1]).map(([t, n]) => `<li>${esc(typeLabel(t))}: <b>${n}</b></li>`).join('')}</ul><h3>Últimos errores</h3><ul class="review-list">${s.errors.slice(-8).reverse().map(e => `<li>${e.unit ? `<a href="#/unit/${e.unit}">${e.unit}</a> · ` : ''}${esc(e.q)}<br>Tu respuesta: ${esc(e.given)} · Correcta: <b>${esc(e.expected)}</b></li>`).join('')}</ul>` : '<p class="muted">Sin errores registrados todavía.</p>'}</section>
  <section class="card"><h2>Insignias y medallas</h2><div class="badges">${BADGES.map(b => `<div class="badge ${s.badges[b.id] ? 'on' : ''}"><span>${b.icon}</span><b>${esc(b.name)}</b><small>${esc(b.desc)}</small>${s.badges[b.id] ? `<small>✓ ${s.badges[b.id]}</small>` : ''}</div>`).join('')}</div></section>`;
};

// ---------------- Configuración ----------------
VIEWS.settings = () => {
  const s = st().settings;
  const voices = englishVoices();
  return `<header class="page-h"><h1>Configuración</h1></header>
  <section class="card"><h2>Perfil y apariencia</h2><div class="form">
    <label>Nombre <input class="inp" id="setName" value="${esc(st().profile.name)}"></label>
    <label>Tema <select class="inp" id="setTheme"><option value="light" ${s.theme === 'light' ? 'selected' : ''}>Claro</option><option value="dark" ${s.theme === 'dark' ? 'selected' : ''}>Oscuro</option><option value="auto" ${s.theme === 'auto' ? 'selected' : ''}>Según el sistema</option></select></label>
    <label>Tamaño de letra <input type="range" id="setFont" min="0.9" max="1.4" step="0.05" value="${s.font}"></label></div></section>
  <section class="card"><h2>Audio</h2><div class="form">
    <label>Acento preferido <select class="inp" id="setAccent"><option value="en-US" ${s.accent === 'en-US' ? 'selected' : ''}>Americano (en-US)</option><option value="en-GB" ${s.accent === 'en-GB' ? 'selected' : ''}>Británico (en-GB)</option></select></label>
    <label>Voz <select class="inp" id="setVoice"><option value="">Automática</option>${voices.map(v => `<option ${v.name === s.voice ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></label>
    <label>Velocidad normal <input type="range" id="setRate" min="0.6" max="1.2" step="0.05" value="${s.rate}"></label>
    <button class="btn soft" data-say="Hello! Welcome to My English World.">🔊 Probar voz</button></div>
    <p class="small muted">${voices.length} voces en inglés encontradas en este dispositivo. Síntesis de voz: ${ttsSupported() ? 'sí' : 'no'} · Grabación: ${recSupported() ? 'sí' : 'no'} · Reconocimiento de voz: ${srSupported() ? 'sí (puede requerir internet y enviar audio al proveedor del navegador)' : 'no'}.</p></section>
  <section class="card"><h2>Metas</h2><div class="form">
    <label>Minutos al día <input class="inp" type="number" min="5" max="240" id="setDaily" value="${s.dailyGoalMin}"></label>
    <label>Minutos a la semana <input class="inp" type="number" min="10" max="2000" id="setWeekly" value="${s.weeklyGoalMin}"></label>
    <label>Unidades a la semana <input class="inp" type="number" min="1" max="30" id="setUnits" value="${s.weeklyGoalUnits}"></label></div></section>
  <section class="card"><h2>Modo exploración</h2><label class="chk"><input type="checkbox" id="setExplore" ${s.explore ? 'checked' : ''}> Permitir ver unidades bloqueadas (no cuentan como aprobadas y no desbloquean nada)</label></section>
  <section class="card"><h2>Mis datos y copias de seguridad</h2>
    <p>Tu progreso se guarda en el <b>almacenamiento local de este navegador</b>, en este dispositivo. No se sincroniza solo entre tu iPhone y tu laptop. Para pasar tu progreso de un dispositivo a otro: exporta aquí y luego importa el archivo en el otro.</p>
    <p id="persist" class="small muted"></p>
    <div class="btn-row"><button class="btn primary" id="expJ">⬇︎ Exportar copia completa (JSON)</button><button class="btn soft" id="expC">⬇︎ Exportar vocabulario (CSV)</button>
    <label class="btn soft">⬆︎ Importar copia<input type="file" id="imp" accept="application/json,.json" hidden></label></div>
    ${st().lastBackup ? `<p class="small muted">Última copia exportada: ${new Date(st().lastBackup).toLocaleString('es')}</p>` : ''}
    <details class="mt"><summary>Borrar todo mi progreso</summary><p>Esto no se puede deshacer. Exporta una copia antes.</p><button class="btn danger" id="reset">Borrar todo</button></details></section>
  <section class="card"><h2>Qué funciona y qué no (transparencia)</h2><ul class="small">
    <li><b>Sin costo y sin internet</b> (después de la primera visita): lecciones, ejercicios, exámenes, repasos, diccionario, estadísticas, voz del navegador (si el sistema tiene voces instaladas), grabarte.</li>
    <li><b>Necesita internet</b>: la primera carga y las actualizaciones; el reconocimiento de voz en Chrome; los enlaces a diccionarios externos.</li>
    <li><b>No implementado (requeriría servidor)</b>: sincronización automática entre dispositivos, notificaciones push con la app cerrada, tutor de conversación con IA. Ninguna función esencial depende de ellos.</li></ul></section>`;
};
AFTER.settings = () => {
  wireCommon();
  const set = (k, v) => { S.update(s => s.settings[k] = v); applySettings(); };
  document.getElementById('setName').onchange = e => S.update(s => s.profile.name = e.target.value.trim());
  document.getElementById('setTheme').onchange = e => set('theme', e.target.value);
  document.getElementById('setFont').oninput = e => set('font', +e.target.value);
  document.getElementById('setAccent').onchange = e => set('accent', e.target.value);
  document.getElementById('setVoice').onchange = e => set('voice', e.target.value);
  document.getElementById('setRate').onchange = e => set('rate', +e.target.value);
  document.getElementById('setDaily').onchange = e => set('dailyGoalMin', Math.max(5, +e.target.value));
  document.getElementById('setWeekly').onchange = e => set('weeklyGoalMin', Math.max(10, +e.target.value));
  document.getElementById('setUnits').onchange = e => set('weeklyGoalUnits', Math.max(1, +e.target.value));
  document.getElementById('setExplore').onchange = e => set('explore', e.target.checked);
  document.getElementById('expJ').onclick = () => { S.update(s => s.lastBackup = new Date().toISOString()); S.exportJSON(); };
  document.getElementById('expC').onclick = () => S.exportCSV();
  document.getElementById('imp').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    if (!confirm('Importar reemplazará el progreso actual de este dispositivo por el del archivo. ¿Continuar?')) return;
    try { await S.importJSON(f); applySettings(); toast('Copia importada correctamente.'); route(); } catch (err) { toast('No se pudo importar: ' + err.message); }
  };
  document.getElementById('reset').onclick = () => { if (confirm('¿Seguro? Se borrará todo tu progreso en este dispositivo.')) { S.resetAll(); applySettings(); go('#/home'); } };
  S.requestPersistence().then(r => {
    const msgs = { granted: '✓ El navegador marcó tus datos como persistentes (no los borrará automáticamente por falta de espacio).', denied: 'El navegador no concedió almacenamiento persistente. Instala la app en tu pantalla de inicio y exporta copias periódicamente.', unsupported: 'Este navegador no informa sobre almacenamiento persistente. Exporta copias periódicamente.' };
    document.getElementById('persist').textContent = msgs[r];
  });
};

// ------------------------------------------------------------------
// Búsqueda global, temporizador, tiempo de estudio, celebraciones
// ------------------------------------------------------------------
function search(q) {
  q = norm(q); if (q.length < 2) return [];
  const u = UNITS.filter(x => norm(x.en + ' ' + x.es + ' ' + x.id).includes(q)).slice(0, 8).map(x => ({ h: unitLink(x), t: `${x.id} · ${x.en}`, s: x.es }));
  const v = allVocab().filter(x => norm(x.en + ' ' + x.es).includes(q)).slice(0, 5).map(x => ({ h: `#/unit/${x.unit}`, t: `${x.en} /${x.ipa}/`, s: x.es }));
  const d = st().dict.filter(x => norm(x.en + ' ' + x.es).includes(q)).slice(0, 5).map(x => ({ h: '#/dict', t: x.en, s: `Mi diccionario: ${x.es}` }));
  return [...v, ...d, ...u];
}

function celebrate(msg) {
  toast(msg);
  const c = document.createElement('div'); c.className = 'confetti'; c.setAttribute('aria-hidden', 'true');
  c.innerHTML = Array.from({ length: 24 }, (_, i) => `<i style="--x:${Math.random() * 100}vw;--d:${Math.random() * .6}s;--c:${['#f4a7bb', '#c9b3ec', '#a8d5ef', '#f8d9a0'][i % 4]}"></i>`).join('');
  document.body.appendChild(c); setTimeout(() => c.remove(), 2600);
}

function applySettings() {
  const s = st().settings;
  const dark = s.theme === 'dark' || (s.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.style.setProperty('--fs', s.font);
}

let lastActive = Date.now();
['click', 'keydown', 'touchstart', 'scroll'].forEach(e => addEventListener(e, () => lastActive = Date.now(), { passive: true }));
setInterval(() => {
  if (document.visibilityState === 'visible' && Date.now() - lastActive < 120000) S.update(() => { S.day().sec += 15; });
}, 15000);

// Temporizador de estudio (Pomodoro)
let tLeft = 25 * 60, tRun = null;
function timerUI() {
  const m = String(Math.floor(tLeft / 60)).padStart(2, '0'), s = String(tLeft % 60).padStart(2, '0');
  document.getElementById('tDisp').textContent = `${m}:${s}`;
  document.getElementById('timerBtn').querySelector('span').textContent = tRun ? `${m}:${s}` : '';
}
function beep() { try { const a = new AudioContext(); const o = a.createOscillator(); const g = a.createGain(); o.frequency.value = 660; g.gain.value = .08; o.connect(g).connect(a.destination); o.start(); setTimeout(() => { o.frequency.value = 880; }, 200); setTimeout(() => { o.stop(); a.close(); }, 500); } catch { } }

function initShell() {
  const nav = NAV.map(([k, t]) => `<a href="#/${k}" data-nav="${k}">${icon(k)}<span>${t}</span></a>`).join('');
  document.getElementById('sideNav').innerHTML = nav;
  document.getElementById('bottomNav').innerHTML = [['home', 'Inicio'], ['path', 'Ruta'], ['review', 'Repasos'], ['pron', 'Sonidos']].map(([k, t]) => `<a href="#/${k}" data-nav="${k}">${icon(k)}<span>${t}</span></a>`).join('') + `<button id="moreBtn" aria-label="Más secciones">${icon('more')}<span>Más</span></button>`;
  document.getElementById('moreBtn').onclick = () => document.body.classList.toggle('nav-open');
  document.getElementById('menuBtn').onclick = () => document.body.classList.toggle('nav-open');
  document.getElementById('scrim').onclick = () => document.body.classList.remove('nav-open');
  document.getElementById('themeBtn').onclick = () => { const d = document.documentElement.dataset.theme === 'dark'; S.update(s => s.settings.theme = d ? 'light' : 'dark'); applySettings(); };
  const tb = document.getElementById('timerBtn'), tp = document.getElementById('timerPanel');
  tb.onclick = () => { tp.hidden = !tp.hidden; };
  document.getElementById('tStart').onclick = () => {
    if (tRun) { clearInterval(tRun); tRun = null; document.getElementById('tStart').textContent = 'Continuar'; return timerUI(); }
    document.getElementById('tStart').textContent = 'Pausa';
    tRun = setInterval(() => { tLeft--; timerUI(); if (tLeft <= 0) { clearInterval(tRun); tRun = null; beep(); celebrate('⏰ ¡Sesión completada! Descansa 5 minutos.'); tLeft = 25 * 60; document.getElementById('tStart').textContent = 'Empezar'; timerUI(); } }, 1000);
  };
  document.getElementById('tReset').onclick = () => { clearInterval(tRun); tRun = null; tLeft = (+document.getElementById('tMin').value || 25) * 60; document.getElementById('tStart').textContent = 'Empezar'; timerUI(); };
  document.getElementById('tMin').onchange = e => { if (!tRun) { tLeft = (+e.target.value || 25) * 60; timerUI(); } };
  timerUI();
  const sq = document.getElementById('globalSearch'), sr = document.getElementById('searchResults');
  sq.oninput = () => { const r = search(sq.value); sr.hidden = !r.length; sr.innerHTML = r.map(x => `<a href="${x.h}"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></a>`).join(''); };
  sr.onclick = () => { sr.hidden = true; sq.value = ''; };
  sq.onkeydown = e => { if (e.key === 'Escape') { sr.hidden = true; sq.blur(); } if (e.key === 'Enter') { const a = sr.querySelector('a'); if (a) { location.hash = a.getAttribute('href'); sr.hidden = true; sq.value = ''; } } };
  document.addEventListener('click', e => { if (!e.target.closest('.search')) sr.hidden = true; if (!e.target.closest('#timerPanel, #timerBtn')) tp.hidden = true; });
  let tt;
  document.addEventListener('mew-toast', e => { const t = document.getElementById('toast'); t.textContent = e.detail; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3500); });
  S.subscribe(() => { document.getElementById('xpTop').textContent = `${st().xp} XP · ${S.streak()}🔥`; });
  document.getElementById('xpTop').textContent = `${st().xp} XP · ${S.streak()}🔥`;
}

applySettings();
initShell();
addEventListener('hashchange', route);
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applySettings);
route();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch(e => console.warn('SW', e));
}

// Útil para pruebas automáticas
window.__MEW = { UNITS, CONTENT, S };
