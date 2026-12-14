// Persistencia local del progreso (localStorage) + copia de seguridad JSON/CSV.
// Todo se guarda en ESTE navegador y ESTE dispositivo. No hay servidor.

const KEY = 'mew-state-v1';

export const today = (d = new Date()) => {
  const z = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
};

const DEFAULT = () => ({
  v: 1,
  createdAt: new Date().toISOString(),
  profile: { name: '' },
  settings: {
    theme: 'light', font: 1, rate: 0.9, voice: '', accent: 'en-US',
    explore: false, dailyGoalMin: 20, weeklyGoalMin: 150, weeklyGoalUnits: 3, sounds: true
  },
  units: {},       // id -> { status, best, attempts:[{d,score}], startedAt, passedAt, practice }
  xp: 0,
  badges: {},      // id -> fecha
  days: {},        // 'YYYY-MM-DD' -> { sec, xp, answers, correct }
  cards: {},       // id -> tarjeta de repetición espaciada
  errors: [],      // registro de errores
  dict: [],        // diccionario personal
  favorites: {},   // palabra -> true
  notes: {},       // unidad -> texto
  bookmarks: {},   // unidad -> true
  plans: {},       // 'YYYY-MM-DD' -> texto (calendario)
  history: [],     // eventos de estudio [{t, type, id, score}]
  current: 'A0-001'
});

let state = load();
const listeners = new Set();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT();
    return merge(DEFAULT(), JSON.parse(raw));
  } catch (e) {
    console.error('No se pudo leer el progreso', e);
    return DEFAULT();
  }
}

function merge(base, data) {
  const out = { ...base, ...data };
  out.settings = { ...base.settings, ...(data.settings || {}) };
  out.profile = { ...base.profile, ...(data.profile || {}) };
  return out;
}

let saveTimer = null;
export function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { alertStorage(e); }
  }, 150);
}
function alertStorage(e) {
  console.error(e);
  document.dispatchEvent(new CustomEvent('mew-toast', { detail: '⚠️ No se pudo guardar: el almacenamiento del navegador está lleno o bloqueado. Exporta una copia en Configuración.' }));
}

export const get = () => state;
export function update(fn) { fn(state); save(); listeners.forEach(l => l(state)); }
export const subscribe = fn => listeners.add(fn);

// Pide al navegador que no borre los datos automáticamente (si lo permite).
export async function requestPersistence() {
  if (!navigator.storage || !navigator.storage.persist) return 'unsupported';
  try {
    if (await navigator.storage.persisted()) return 'granted';
    return (await navigator.storage.persist()) ? 'granted' : 'denied';
  } catch { return 'unsupported'; }
}

export function day(d = today()) {
  if (!state.days[d]) state.days[d] = { sec: 0, xp: 0, answers: 0, correct: 0 };
  return state.days[d];
}

export function addXP(n) {
  update(s => { s.xp += n; day().xp += n; });
}

export function log(type, id, extra = {}) {
  update(s => {
    s.history.push({ t: new Date().toISOString(), type, id, ...extra });
    if (s.history.length > 3000) s.history.splice(0, s.history.length - 3000);
  });
}

export function streak() {
  let n = 0;
  const d = new Date();
  // Si hoy aún no estudiaste, la racha cuenta hasta ayer.
  if (!studied(today(d))) d.setDate(d.getDate() - 1);
  while (studied(today(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
const studied = k => state.days[k] && (state.days[k].sec >= 60 || state.days[k].answers > 0);

export function weekStats() {
  const now = new Date();
  const start = new Date(now);
  start.setDate(now.getDate() - ((now.getDay() + 6) % 7)); // lunes
  let sec = 0; let units = 0;
  for (let i = 0; i < 7; i++) {
    const d = new Date(start); d.setDate(start.getDate() + i);
    const k = today(d);
    if (state.days[k]) sec += state.days[k].sec;
  }
  const startKey = today(start);
  for (const u of Object.values(state.units)) if (u.passedAt && u.passedAt.slice(0, 10) >= startKey) units++;
  return { min: Math.round(sec / 60), units, start: startKey };
}

// ---------- Copias de seguridad ----------
export function exportJSON() {
  const blob = new Blob([JSON.stringify({ app: 'my-english-world', exportedAt: new Date().toISOString(), state }, null, 2)], { type: 'application/json' });
  download(blob, `my-english-world-backup-${today()}.json`);
}

export function exportCSV() {
  const rows = [['tipo', 'english', 'español', 'ipa', 'unidad', 'próximo repaso', 'intervalo (días)', 'fallos']];
  for (const c of Object.values(state.cards)) rows.push(['tarjeta', c.front, c.back, c.ipa || '', c.unit || '', c.due || '', c.interval || 0, c.lapses || 0]);
  for (const w of state.dict) rows.push(['diccionario', w.en, w.es, w.ipa || '', '', '', '', '']);
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  download(new Blob(['﻿' + csv], { type: 'text/csv' }), `my-english-world-vocabulario-${today()}.csv`);
}

export function download(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

export async function importJSON(file) {
  const text = await file.text();
  const data = JSON.parse(text);
  const incoming = data && data.app === 'my-english-world' ? data.state : data;
  if (!incoming || typeof incoming !== 'object' || !incoming.units || !incoming.settings) throw new Error('El archivo no parece una copia de My English World.');
  state = merge(DEFAULT(), incoming);
  localStorage.setItem(KEY, JSON.stringify(state));
  listeners.forEach(l => l(state));
}

export function resetAll() {
  localStorage.removeItem(KEY);
  state = DEFAULT();
  listeners.forEach(l => l(state));
}
